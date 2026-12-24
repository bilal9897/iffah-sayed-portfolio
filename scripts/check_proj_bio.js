const fs = require('fs');

const p = 'out/projects/biodiversity-hotspot-explorer/index.html';
console.log(p, 'exists:', fs.existsSync(p));
if (fs.existsSync(p)) {
  const html = fs.readFileSync(p, 'utf8');
  console.log('Length:', html.length);
  console.log('Title:', html.match(/<title>(.*?)<\/title>/)?.[1]);
}

