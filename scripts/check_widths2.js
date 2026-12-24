const fs = require('fs');

const css = fs.readFileSync('src/styles/case-study.css', 'utf8');
const lines = css.split('\n');
lines.forEach((l, i) => {
  if (l.includes('980px') || l.includes('1040px') || l.includes('820px')) {
    console.log(`Line ${i+1}: ${l.trim()}`);
  }
});

