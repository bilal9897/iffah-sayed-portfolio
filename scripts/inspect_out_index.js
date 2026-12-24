const fs = require('fs');

const indexHtml = fs.readFileSync('out/index.html', 'utf8');
console.log('out/index.html starts with:');
console.log(indexHtml.slice(0, 300));
console.log('Does out/index.html contain "portfolio.html"?', indexHtml.includes('portfolio.html'));
console.log('Does out/index.html contain "__next"?', indexHtml.includes('__next') || indexHtml.includes('_next'));

