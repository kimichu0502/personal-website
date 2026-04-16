import fs from 'node:fs';
import path from 'node:path';

export default function handler(req, res) {
  const filePath = path.join(process.cwd(), 'public', 'images', 'Alice', 'IMG_2981.JPG');

  try {
    const img = fs.readFileSync(filePath);
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(img);
  } catch {
    res.status(404).json({ error: 'Cake image not found' });
  }
}
