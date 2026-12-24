const fs = require('fs');

console.log('out/index.html:', fs.statSync('out/index.html').mtime);
console.log('out/web-developer/index.html:', fs.statSync('out/web-developer/index.html').mtime);
console.log('out/biodiversity-hotspot-explorer.html:', fs.statSync('out/biodiversity-hotspot-explorer.html').mtime);
console.log('portfolio.html:', fs.statSync('portfolio.html').mtime);

