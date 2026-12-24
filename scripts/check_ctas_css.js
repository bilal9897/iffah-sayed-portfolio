const fs = require('fs');

const css = fs.readFileSync('src/styles/components.css', 'utf8');
const lines = css.split('\n');
lines.forEach((l, i) => {
  if (l.includes('cta-talk-btn') || l.includes('cta-explore-btn') || l.includes('ctas')) {
    console.log(`L${i+1}: ${l.trim().slice(0, 140)}`);
  }
});

