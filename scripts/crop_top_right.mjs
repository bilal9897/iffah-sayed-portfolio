import sharp from 'sharp';

async function run() {
  const meta = await sharp('C:/Users/ASUS/.gemini/antigravity-ide/brain/48382f93-0335-4d8e-8ddf-0cf776b0abb0/top_header_1793562171483.png').metadata();
  console.log('Image dimensions:', meta.width, meta.height);

  // Crop top right 400x400
  await sharp('C:/Users/ASUS/.gemini/antigravity-ide/brain/48382f93-0335-4d8e-8ddf-0cf776b0abb0/top_header_1793562171483.png')
    .extract({ left: meta.width - 400, top: 0, width: 400, height: 400 })
    .toFile('public/top_right_crop.png');
  console.log('Saved public/top_right_crop.png');
}

run();
