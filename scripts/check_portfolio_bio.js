const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
console.log('portfolio.html has Biodiversity:', p.includes('Biodiversity'));
console.log('portfolio.html has Hotspot:', p.includes('Hotspot'));
console.log('portfolio.html has Pilikula:', p.includes('Pilikula'));
console.log('portfolio.html has Vanguard:', p.includes('Vanguard') || p.includes('VANGUARD'));

