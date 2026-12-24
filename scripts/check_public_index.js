const fs = require('fs');

const p = fs.readFileSync('public/index.html', 'utf8');
console.log('public/index.html length:', p.length);
console.log('Title in public/index.html:', p.match(/<title>(.*?)<\/title>/)?.[1]);
console.log('Has __next:', p.includes('__next'));

