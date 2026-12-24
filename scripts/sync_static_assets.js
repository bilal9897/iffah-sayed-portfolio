const fs = require('fs');
const path = require('path');

function copyRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dst)) fs.mkdirSync(dst, { recursive: true });
    for (const file of fs.readdirSync(src)) {
      copyRecursive(path.join(src, file), path.join(dst, file));
    }
  } else {
    fs.copyFileSync(src, dst);
  }
}

async function syncAll() {
  console.log('1. Syncing public assets to out/ and .build_cache/ ...');
  const targets = ['out', '.build_cache'];

  for (const t of targets) {
    if (!fs.existsSync(t)) fs.mkdirSync(t, { recursive: true });

    // Copy biodiversity media
    copyRecursive('public/images/biodiversity', path.join(t, 'images', 'biodiversity'));
    copyRecursive('public/images/new post', path.join(t, 'images', 'new post'));

    // Copy favicon files
    const favs = [
      'favicon.ico', 'favicon.png', 'favicon-32x32.png', 'favicon-16x16.png',
      'icon.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
      'favicon-cutout.png', 'favicon-cutout-32.png'
    ];
    for (const f of favs) {
      const p = path.join('public', f);
      if (fs.existsSync(p)) {
        fs.copyFileSync(p, path.join(t, f));
      }
    }

    // Copy biodiversity-hotspot-explorer.html
    const caseStudyHtml = 'public/biodiversity-hotspot-explorer.html';
    if (fs.existsSync(caseStudyHtml)) {
      fs.copyFileSync(caseStudyHtml, path.join(t, 'biodiversity-hotspot-explorer.html'));

      // Also create t/biodiversity-hotspot-explorer/index.html
      const subDir = path.join(t, 'biodiversity-hotspot-explorer');
      if (!fs.existsSync(subDir)) fs.mkdirSync(subDir, { recursive: true });
      fs.copyFileSync(caseStudyHtml, path.join(subDir, 'index.html'));

      // Also create t/projects/biodiversity-hotspot-explorer/index.html
      const projDir = path.join(t, 'projects', 'biodiversity-hotspot-explorer');
      if (!fs.existsSync(projDir)) fs.mkdirSync(projDir, { recursive: true });
      fs.copyFileSync(caseStudyHtml, path.join(projDir, 'index.html'));
    }

    // Copy portfolio.html
    fs.copyFileSync('portfolio.html', path.join(t, 'portfolio.html'));
  }

  console.log('Sync complete!');
}

syncAll().catch(console.error);

