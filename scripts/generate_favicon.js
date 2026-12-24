const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputWebp = 'C:/Users/ASUS/.gemini/antigravity/brain/a043451d-6092-4c7b-8095-807662ecff13/.user_uploaded/media_1793644222472_eb62f3bb.webp';
const scratchDir = 'C:/Users/ASUS/.gemini/antigravity/brain/a043451d-6092-4c7b-8095-807662ecff13/scratch';

async function main() {
  if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });

  // 1. Tightly framed headshot crop:
  // Center: x = 435, top: 165, size 380x380
  const cropBuffer = await sharp(inputWebp)
    .extract({ left: 245, top: 165, width: 380, height: 380 })
    .png()
    .toBuffer();

  // 2. Pure cutout transparent versions
  await sharp(cropBuffer).resize(64, 64).png().toFile(path.join(scratchDir, 'fav_cutout_64.png'));
  await sharp(cropBuffer).resize(32, 32).png().toFile(path.join(scratchDir, 'fav_cutout_32.png'));

  // 3. Circular badge on warm cream (#F5F2EB) with subtle dark glassy outline
  const circleSvg = Buffer.from(`
    <svg width="380" height="380" viewBox="0 0 380 380" xmlns="http://www.w3.org/2000/svg">
      <circle cx="190" cy="190" r="186" fill="#F4F1EA" stroke="rgba(26,23,21,0.18)" stroke-width="6"/>
    </svg>
  `);
  const circleBase = await sharp(circleSvg).png().toBuffer();
  const circleAvatar = await sharp(circleBase)
    .composite([{ input: cropBuffer, blend: 'over' }])
    .png()
    .toBuffer();

  await sharp(circleAvatar).resize(64, 64).png().toFile(path.join(scratchDir, 'fav_circle_64.png'));
  await sharp(circleAvatar).resize(32, 32).png().toFile(path.join(scratchDir, 'fav_circle_32.png'));
  await sharp(circleAvatar).resize(180, 180).png().toFile(path.join(scratchDir, 'fav_circle_180.png'));

  console.log('Successfully generated preview icons!');
}

main().catch(console.error);

