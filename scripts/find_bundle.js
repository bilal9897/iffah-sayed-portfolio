const fs = require('fs');
const path = require('path');

function searchDir(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      searchDir(full);
    } else if (f.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('Biodiversity') || content.includes('Zerodha')) {
        console.log(`Found in ${full}: Biodiversity=${content.includes('Biodiversity')}, Zerodha=${content.includes('Zerodha')}`);
      }
    }
  }
}

searchDir('out/_next/static/chunks');

