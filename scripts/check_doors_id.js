const fs = require('fs');
let found = false;
for (const f of fs.readdirSync('src', { recursive: true })) {
  if (f.endsWith('.tsx') || f.endsWith('.ts')) {
    const c = fs.readFileSync('src/' + f, 'utf8');
    if (c.includes('id="doors"') || c.includes("id='doors'")) {
      console.log('Found id="doors" in:', f);
      found = true;
    }
  }
}
if (!found) console.log('NO ELEMENT WITH id="doors" FOUND IN SRC!');

