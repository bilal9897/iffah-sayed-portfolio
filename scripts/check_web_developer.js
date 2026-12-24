const fs = require('fs');

const devHtml = fs.readFileSync('out/web-developer/index.html', 'utf8');
console.log('out/web-developer/index.html has "Biodiversity":', devHtml.includes('Biodiversity'));
console.log('out/web-developer/index.html has "Pilikula":', devHtml.includes('Pilikula'));
console.log('First 500 chars of out/web-developer/index.html:\n', devHtml.slice(0, 500));

