const fs = require('fs');

const html = fs.readFileSync('out/web-developer/index.html', 'utf8');
console.log('Includes "Biodiversity Hotspot Explorer":', html.includes('Biodiversity Hotspot Explorer'));
console.log('Includes "kiosk-home-dashboard":', html.includes('kiosk-home-dashboard'));
console.log('Includes "Zerodha":', html.includes('Zerodha'));

// Find all project titles
const matches = html.match(/<h3[^>]*>.*?<\/h3>/g);
console.log('H3 titles in out/web-developer/index.html:', matches);

