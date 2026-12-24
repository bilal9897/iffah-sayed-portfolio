const fs = require('fs');

const css = fs.readFileSync('src/styles/case-study.css', 'utf8');
const lines = css.split('\n');
lines.forEach((l, i) => {
  if (l.match(/width:\s*\d{3,}px/) && !l.includes('max-width') && !l.includes('min-width')) {
    console.log(`Line ${i+1}: ${l.trim()}`);
  }
});

