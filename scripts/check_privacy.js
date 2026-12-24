const fs = require('fs');

let found = false;
for (const f of fs.readdirSync('src', { recursive: true })) {
  if (f.endsWith('.tsx') || f.endsWith('.ts')) {
    const c = fs.readFileSync('src/' + f, 'utf8');
    if (c.includes('id="privacy"') || c.includes("id='privacy'")) {
      console.log('Found privacy in:', f);
      found = true;
    }
  }
}
if (!found) console.log('NO #privacy ELEMENT IN CODEBASE!');

