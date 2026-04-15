import fs from 'node:fs';
import path from 'node:path';

function getTimelineDirs() {
  return [
    path.join(process.cwd(), 'private', 'alice-images'),
    path.join(process.cwd(), 'public', 'images', 'Alice'),
  ];
}

function getMimeType(fileName) {
  const ext = path.extname(fileName).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'application/octet-stream';
}

function isAllowedImageName(name) {
  return /^[\w.-]+\.(jpe?g|png|webp|gif)$/i.test(name);
}

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.query?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);
  if (!expectedCode) {
    return res.status(500).json({ ok: false, error: 'Missing ANNIVERSARY_CODE' });
  }
  if (submittedCode !== expectedCode) {
    return res.status(401).json({ ok: false });
  }

  const file = String(req.query?.file ?? '');
  if (!isAllowedImageName(file)) {
    return res.status(400).json({ ok: false, error: 'Invalid filename' });
  }

  for (const dir of getTimelineDirs()) {
    const filePath = path.join(dir, file);
    try {
      const img = fs.readFileSync(filePath);
      res.setHeader('Content-Type', getMimeType(file));
      res.setHeader('Cache-Control', 'private, max-age=600');
      return res.status(200).send(img);
    } catch {
      // Try next directory
    }
  }

  return res.status(404).json({ ok: false, error: 'Image not found' });
}
