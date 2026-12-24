const fs = require('fs');

function searchRefs(dir) {
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    if (f.endsWith('.tsx') || f.endsWith('.ts') || f.endsWith('.css') || f.endsWith('.html')) {
      const c = fs.readFileSync(dir + '/' + f, 'utf8');
      if (c.includes('card_front') || c.includes('card_back') || c.includes('/card/')) {
        console.log(`Found reference in ${dir}/${f}`);
      }
    }
  }
}

searchRefs('src');
searchRefs('public');

