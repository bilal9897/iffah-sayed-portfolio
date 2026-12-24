const fs = require('fs');

console.log('=== Checking files ===');
const indexHtml = fs.readFileSync('out/index.html', 'utf8');
console.log('out/index.html length:', indexHtml.length);
console.log('out/index.html has "web-developer":', indexHtml.includes('web-developer'));
console.log('out/index.html has "biodiversity":', indexHtml.includes('biodiversity'));

const portfolioHtml = fs.readFileSync('portfolio.html', 'utf8');
console.log('portfolio.html length:', portfolioHtml.length);
console.log('portfolio.html has "web-developer":', portfolioHtml.includes('web-developer'));
console.log('portfolio.html has "biodiversity":', portfolioHtml.includes('biodiversity'));

console.log('out/web-developer/index.html exists:', fs.existsSync('out/web-developer/index.html'));
console.log('out/web-developer.html exists:', fs.existsSync('out/web-developer.html'));
console.log('out/biodiversity-hotspot-explorer/index.html exists:', fs.existsSync('out/biodiversity-hotspot-explorer/index.html'));
console.log('out/biodiversity-hotspot-explorer.html exists:', fs.existsSync('out/biodiversity-hotspot-explorer.html'));

