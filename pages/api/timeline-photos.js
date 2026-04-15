import fs from 'node:fs';
import path from 'node:path';

function getTimelineDirs() {
  return [
    path.join(process.cwd(), 'private', 'alice-images'),
    path.join(process.cwd(), 'public', 'images', 'Alice'),
  ];
}

function isAllowedImageName(name) {
  return /^[\w.-]+\.(jpe?g|png|webp|gif)$/i.test(name);
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.body?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);

  if (!expectedCode) {
    return res.status(500).json({ ok: false, error: 'Missing ANNIVERSARY_CODE' });
  }

  if (submittedCode !== expectedCode) {
    return res.status(401).json({ ok: false });
  }

  const filesByName = new Map();
  getTimelineDirs().forEach((imagesDir) => {
    let files = [];
    try {
      files = fs.readdirSync(imagesDir);
    } catch {
      files = [];
    }
    files.forEach((file) => {
      if (!filesByName.has(file)) filesByName.set(file, true);
    });
  });

  const grouped = {};
  Array.from(filesByName.keys()).forEach((file) => {
    if (!isAllowedImageName(file)) return;
    const m = file.match(/^(\d{4})_w_Alice/i);
    if (!m) return;
    const year = m[1];
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push({
      file,
      src: `/api/timeline-photo?file=${encodeURIComponent(file)}&code=${submittedCode}`,
    });
  });

  const timelineRows = Object.entries(grouped)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, photos]) => ({
      year,
      photos: photos.sort((p1, p2) => p1.file.localeCompare(p2.file)),
    }));

  return res.status(200).json({ ok: true, timelineRows });
}
