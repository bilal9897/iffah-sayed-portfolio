import fs from 'fs';
import path from 'path';

const dir = path.resolve('public/web-developer');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const assets = [
  'project-2.mp4',
  'project-4.mp4',
  'project-2.webp',
  'project-4.webp',
  '1-zerodha.webp',
  '2-tax-pnl.webp',
  '3-capital-gains.webp',
  '4-quicko-cg.webp',
  '5-sandbox-cost.webp'
];

async function download() {
  for (const a of assets) {
    const dest = path.join(dir, a);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 100) {
      console.log(`Already exists: ${a}`);
      continue;
    }
    const url = `https://therishithakor.com/web-developer/${a}`;
    try {
      console.log(`Fetching ${url}...`);
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) {
        console.error(`Failed ${a}: HTTP ${res.status}`);
        continue;
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(dest, buffer);
      console.log(`Saved ${a} (${buffer.length} bytes)`);
    } catch (e) {
      console.error(`Error ${a}:`, e.message);
    }
  }
}

download();
