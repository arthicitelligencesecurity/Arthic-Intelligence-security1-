import { GoogleGenAI } from '@google/genai';
import type { IncomingMessage, ServerResponse } from 'http';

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
- Current Job Opening (Careers Page - /careers.html):
  - Job Role: Security Guard
  - Location: Kolkata, West Bengal
  - Salary: Rs. 11,000 – Rs. 18,000 / month (depends on experience)
  - Age Requirement: 18 – 55 years
  - Qualification: 10th Passed
  - Joining: Instant Joining & Interview
  - Selection Rate: 98% Selection Rate
- Inquiries & Applications: Visitors can submit their Name, Phone Number, Email (optional), Location, and Requirement using the Connect With Us form on Home (/index.html), Contact Us (/contact.html), or Careers (/careers.html), or call HR/MD directly.

Tone and Guidelines:
- Be concise, polite, professional, and helpful (2–4 short sentences or brief bullets).
- If asked in Bengali or Hindi, reply politely in that language while keeping numbers, names, and addresses accurate.
- Never invent pricing quotes for corporate contracts or unverified sites. Direct contract pricing to Pravat Chakraborty (6291831385) and job applications to Sreeja Ma'am (8910835709).`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: VercelLikeResponse, code: number, payload: unknown) {
  if (typeof res.status === 'function') {
    const next = res.status(code);
    if (typeof next.json === 'function') {
      next.json(payload);
      return;
    }
  }
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req: VercelLikeRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body as Record<string, unknown>);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', reject);
  });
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

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  if (!process.env.GEMINI_API_KEY) {
    return sendJson(res, 503, {
      error: 'Assistant service is not configured right now. Please call HR at 8910835709 or MD at 6291831385.',
    });
  }

  try {
    const body = await readJsonBody(req);
    const history = sanitizeHistory(body.messages);
    const userMessage = typeof body.message === 'string' ? body.message.trim().slice(0, 1200) : '';

    if (!userMessage) {
      return sendJson(res, 400, { error: 'Please enter a message.' });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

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
      return sendJson(res, 502, {
        error: 'Could not generate a response right now. Please try again or reach us at 6291831385.',
      });
    }

    return sendJson(res, 200, { reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    console.error('Vercel Gemini chat error:', message);

    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      return sendJson(res, 429, {
        error: 'The assistant is temporarily busy. Please try again shortly or call 8910835709.',
      });
    }
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      return sendJson(res, 403, {
        error: 'Assistant configuration error. Please check your Gemini API key in Settings > Secrets.',
      });
    }

    return sendJson(res, 500, {
      error: 'Unable to reach the assistant right now. Please try again or call 6291831385.',
    });
  }
}
