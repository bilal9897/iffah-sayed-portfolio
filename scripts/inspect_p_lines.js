const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
const lines = p.split('\n');
console.log(lines.slice(2530, 2550).join('\n'));

