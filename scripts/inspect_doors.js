const fs = require('fs');

const d = fs.readFileSync('src/components/animations/DoorsSection.tsx', 'utf8');
const lines = d.split('\n');
console.log(lines.slice(110, 205).join('\n'));

