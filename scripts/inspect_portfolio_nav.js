const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
const lines = p.split('\n');
console.log('Searching for web-developer in portfolio.html:');
lines.forEach((l, idx) => {
  if (l.includes('web-developer') || l.includes('door') && l.includes('click')) {
    console.log(`Line ${idx + 1}: ${l.trim().slice(0, 150)}`);
  }
});

