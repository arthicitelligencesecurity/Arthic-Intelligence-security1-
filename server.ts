import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const COMPANY_SYSTEM_INSTRUCTION = `You are the official virtual assistant for Arthic Intelligence Security & Labour Sourcing (OPC) Pvt. Ltd., a security and manpower service provider based in Sodepur, Kolkata, West Bengal.

Use ONLY these verified company details when answering questions:
- Company Name: Arthic Intelligence Security & Labour Sourcing (OPC) Pvt. Ltd. (also known as Arthic Intelligence Security)
- Established: Serving clients since 2018. Incorporated on August 6, 2019 (registered with ROC Kolkata).
- Specialization: Guard services for residential, corporate, and commercial needs, plus warehouse labour sourcing, facility helpers, and housekeeping staff.
- Registered Office: F-16, School Road, P.O. Sodepur, Kolkata, North 24 Parganas, West Bengal – 700110.
- GST Number: 19AASCA5919M1ZU
- CIN Number: U52601WB2019OPC233303
- Official Email: arthicintelligencesecurity@gmail.com
- HR Contact: Sreeja Ma'am — Phone: 8910835709 (for hiring, interviews, careers, and guard recruitment).
- Managing Director: Pravat Chakraborty — Phone: 6291831385 (for corporate contracts, deployments, and business partnerships).
- Active Major Client Sites:
  1. Om's Skylark (Paikpara, Dum Dum, Kolkata)
  2. Zepto Warehouse (Kalindi, Birati, Uttarpara, and surrounding hubs)
  3. Blinkit Warehouse (Greater Kolkata logistics hubs)
  4. Plastofab (Sodepur, North 24 Parganas)
- Services Offered:
  1. Security Guards (Residential societies, corporate offices, commercial complexes, gate & visitor access control, night patrol)
  2. Warehouse & Industrial Labour Sourcing (Packing, sorting, loading/unloading, shift manpower for quick-commerce and manufacturing)
  3. Facility Helpers & Support Staff (Office runners, dispatch helpers, utility assistants)
  4. Housekeeping & Maintenance Assistants (Lobby upkeep, sanitation, common-area care)
- Current Job Opening (Careers Page):
  - Job Role: Security Guard
  - Location: Kolkata, West Bengal
  - Salary: Rs. 11,000 – Rs. 18,000 / month (depends on experience)
  - Age Requirement: 18 – 55 years
  - Qualification: 10th Passed
  - Joining: Instant Joining & Interview
  - Selection Rate: 98% Selection Rate
- Inquiries & Applications: Visitors can submit their Name, Phone Number, Email (optional), Location, and Requirement using the Connect With Us form on the Home, Contact Us, or Careers pages, or call HR/MD directly.

Tone and Guidelines:
- Be concise, polite, professional, and helpful. Keep replies focused (usually 2–4 short sentences or brief bullet points).
- If asked in Bengali or Hindi, reply politely in that language if possible, while keeping numbers, names, and addresses accurate.
- Never invent pricing quotes for corporate security contracts, office hours not listed, or unverified client sites. For contract pricing, direct the user to Pravat Chakraborty (6291831385) or the Contact Us form.
- For job applications, direct the applicant to Sreeja Ma'am (8910835709) or the Careers page application form.`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeHistory(raw: unknown): ChatMessageInput[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is ChatMessageInput =>
        typeof item === 'object' &&
        item !== null &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0,
    )
    .slice(-12)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 1200),
    }));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'Assistant service is not configured right now. Please call HR at 8910835709 or MD at 6291831385.',
        });
      }

      const history = sanitizeHistory(req.body?.messages);
      const userMessage = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1200) : '';

      if (!userMessage) {
        return res.status(400).json({ error: 'Please enter a message.' });
      }

      const transcript = history
        .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.text}`)
        .join('\n');

      const promptInput = transcript
        ? `Previous conversation:\n${transcript}\n\nVisitor: ${userMessage}\n\nRespond to the visitor's latest message directly.`
        : userMessage;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: COMPANY_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'minimal' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'Could not generate a response right now. Please try again or reach us at 6291831385.',
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini chat error:', message);

      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error: 'The assistant is temporarily busy. Please try again shortly or call 8910835709.',
        });
      }
      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        return res.status(403).json({
          error: 'Assistant configuration error. Please check your Gemini API key in Settings > Secrets.',
        });
      }

      return res.status(500).json({
        error: 'Unable to reach the assistant right now. Please try again or call 6291831385.',
      });
    }
  });

  const mpaAliases: Record<string, string> = {
    '/home': '/index.html',
    '/services': '/services.html',
    '/sites': '/sites.html',
    '/careers': '/careers.html',
    '/contact': '/contact.html',
  };

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use((req, _res, next) => {
      const urlPath = req.url.split('?')[0];
      if (mpaAliases[urlPath]) {
        const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        req.url = `${mpaAliases[urlPath]}${query}`;
      }
      next();
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { extensions: ['html'] }));
    app.get(Object.keys(mpaAliases), (req, res) => {
      const target = mpaAliases[req.path];
      res.sendFile(path.join(distDir, target));
    });
    app.get('/', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.status(404).sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
