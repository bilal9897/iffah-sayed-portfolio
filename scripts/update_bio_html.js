const fs = require('fs');
let c = fs.readFileSync('public/biodiversity-hotspot-explorer.html', 'utf8');
c = c.replace(/src="\/images\/projects\/biodiversity\/biodiversity-hotspot-explorer-og\.jpg"/g, 'src="/images/projects/biodiversity/biodiversity-hotspot-explorer-home.webp"');
c = c.replace(/poster="\/images\/projects\/biodiversity\/biodiversity-hotspot-explorer-og\.jpg"/g, 'poster="/images/projects/biodiversity/biodiversity-hotspot-explorer-home.webp"');
fs.writeFileSync('public/biodiversity-hotspot-explorer.html', c);
console.log('Done cleanly restoring media in public/biodiversity-hotspot-explorer.html');

