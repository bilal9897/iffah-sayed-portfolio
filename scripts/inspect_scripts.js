const fs = require('fs');

const html = fs.readFileSync('out/web-developer/index.html', 'utf8');
const scripts = html.match(/src="[^"]*"/g);
console.log('Scripts:', scripts);

