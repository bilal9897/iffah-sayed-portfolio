const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
const lines = p.split('\n');
lines.forEach((l, i) => {
  if (l.includes('Web Development') && (l.includes('INFO') || l.includes('headline') || l.includes('End to end') || l.includes('Zerodha'))) {
    console.log(`L${i+1}: ${l.trim().slice(0, 120)}`);
  }
});

