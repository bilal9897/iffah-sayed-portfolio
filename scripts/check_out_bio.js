const fs = require('fs');

const html = fs.readFileSync('out/biodiversity-hotspot-explorer/index.html', 'utf8');
console.log('out/biodiversity-hotspot-explorer/index.html length:', html.length);
console.log('Title:', html.match(/<title>(.*?)<\/title>/)?.[1]);
console.log('Includes Pilikula:', html.includes('Pilikula'));
console.log('Includes Hotspot:', html.includes('Hotspot'));
console.log('Includes kiosk-home-dashboard:', html.includes('kiosk-home-dashboard'));

