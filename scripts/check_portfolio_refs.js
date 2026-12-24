const fs = require('fs');

const p = fs.readFileSync('portfolio.html', 'utf8');
const regex = /(?:\/|src=["'])(?:images|web-developer|card|fonts|icons|[a-zA-Z0-9_-]+)\/[a-zA-Z0-9_\-\s%./]+\.(?:webp|png|jpg|jpeg|mp4|ico|svg|json)|["']\/[a-zA-Z0-9_\-.]+\.(?:webp|png|jpg|jpeg|mp4|ico|svg)["']/g;
let match;
const refs = new Set();
while ((match = regex.exec(p)) !== null) {
  refs.add(match[0].replace(/^[src="']+/, '').replace(/["']$/, ''));
}
console.log('portfolio.html references:', [...refs]);

