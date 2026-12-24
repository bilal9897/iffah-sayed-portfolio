const fs = require('fs');

const html = fs.readFileSync('out/web-developer/index.html', 'utf8');
console.log('out/web-developer/index.html length:', html.length);
console.log('Title:', html.match(/<title>(.*?)<\/title>/)?.[1]);
console.log('Includes biodiversity-hotspot-explorer link:', html.includes('biodiversity-hotspot-explorer'));
console.log('Includes kiosk-home-dashboard:', html.includes('kiosk-home-dashboard'));
console.log('Includes Pilikula:', html.includes('Pilikula'));

