const fs = require('fs');

function findH1(dir) {
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    if (f.endsWith('.tsx')) {
      const c = fs.readFileSync(dir + '/' + f, 'utf8');
      if (c.includes('<h1')) {
        console.log(`Found <h1> in ${f}`);
        const lines = c.split('\n');
        lines.forEach(l => {
          if (l.includes('<h1')) console.log('   ', l.trim());
        });
      }
    }
  }
}

findH1('src');

