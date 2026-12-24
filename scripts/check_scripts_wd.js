const fs = require('fs');

const files = fs.readdirSync('scripts');
for (const f of files) {
  if (f.endsWith('.js') || f.endsWith('.py') || f.endsWith('.mjs')) {
    const text = fs.readFileSync('scripts/' + f, 'utf8');
    if (text.includes('web-developer/index.html')) {
      console.log('Script modifies web-developer/index.html:', f);
    }
  }
}

