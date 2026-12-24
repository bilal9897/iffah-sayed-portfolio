const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
console.log('portfolio.html size:', p.length);
console.log('Title in portfolio.html:', p.match(/<title>(.*?)<\/title>/)?.[1]);

