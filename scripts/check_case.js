const fs = require('fs');

const idx = fs.readFileSync('out/index.html', 'utf8');
console.log('out/index.html has "Biodiversity":', idx.includes('Biodiversity'));
console.log('out/index.html has "Pilikula":', idx.includes('Pilikula'));

