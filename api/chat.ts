import type { IncomingMessage, ServerResponse } from 'http';

interface VercelLikeRequest extends IncomingMessage {
  method?: string;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

export default function handler(_req: VercelLikeRequest, res: VercelLikeResponse) {
  if (typeof res.status === 'function') {
    const next = res.status(503);
    if (typeof next.json === 'function') {
      next.json({ error: 'This website is currently closed.' });
      return;
    }
  }
  res.statusCode = 503;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ error: 'This website is currently closed.' }));
}
