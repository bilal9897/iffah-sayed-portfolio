const fs = require('fs');

const chunk = fs.readFileSync('out/_next/static/chunks/app/web-developer/page-1604cc9cb9ff4af1.js', 'utf8');
console.log('Chunk has Biodiversity:', chunk.includes('Biodiversity'));
console.log('Chunk has Pilikula:', chunk.includes('Pilikula'));
console.log('Chunk has Zerodha:', chunk.includes('Zerodha'));

