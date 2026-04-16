import fs from 'node:fs';
import path from 'node:path';

function parseJsonObject(raw) {
  if (!raw || typeof raw !== 'string') return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}

function readTimelineNotesRawFromEnvFile() {
  const envPath = path.join(process.cwd(), '.env.local');
  let content = '';
  try {
    content = fs.readFileSync(envPath, 'utf8');
  } catch {
    return '';
  }

  const lines = content.split(/\r?\n/);
  const prefix = 'TIMELINE_NOTES_JSON=';
  const startIdx = lines.findIndex((line) => line.startsWith(prefix));
  if (startIdx === -1) return '';

  const first = lines[startIdx].slice(prefix.length);
  if (!first.trim().startsWith('{')) return first.trim();

  // Support readable multi-line JSON in .env.local.
  let candidate = first;
  let braceBalance = 0;
  let inString = false;
  let escaped = false;

  const scan = (text) => {
    for (const ch of text) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inString = !inString;
        continue;
      }
      if (!inString) {
        if (ch === '{') braceBalance += 1;
        if (ch === '}') braceBalance -= 1;
      }
    }
  };

  scan(first);
  for (let i = startIdx + 1; i < lines.length && braceBalance > 0; i += 1) {
    candidate += `\n${lines[i]}`;
    scan(lines[i]);
  }

  return braceBalance === 0 ? candidate.trim() : '';
}

function parseNotesFromEnv() {
  const fromEnv = parseJsonObject(process.env.TIMELINE_NOTES_JSON);
  if (Object.keys(fromEnv).length > 0) return fromEnv;

  const fromFileRaw = readTimelineNotesRawFromEnvFile();
  return parseJsonObject(fromFileRaw);
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.body?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);

  if (!expectedCode) {
    return res.status(503).json({
      ok: false,
      error: 'misconfigured',
      detail: 'Set ANNIVERSARY_CODE in Vercel environment variables.',
    });
  }

  if (submittedCode !== expectedCode) {
    return res.status(401).json({ ok: false });
  }

  return res.status(200).json({ ok: true, notes: parseNotesFromEnv() });
}
