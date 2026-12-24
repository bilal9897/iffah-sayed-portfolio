const http = require('http');
const fs = require('fs');
const path = require('path');

function resolvePath(urlPath) {
  let cleanUrl = urlPath.split('?')[0];
  let p = path.join('out', cleanUrl);

  // If exact file exists
  if (fs.existsSync(p) && !fs.statSync(p).isDirectory()) {
    return p;
  }
  // If directory with index.html
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    const idx = path.join(p, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }
  // If .html exists
  if (fs.existsSync(p + '.html')) {
    return p + '.html';
  }
  return null;
}

const tests = [
  '/',
  '/web-developer',
  '/web-developer/',
  '/biodiversity-hotspot-explorer',
  '/biodiversity-hotspot-explorer/',
  '/developer',
  '/developer/',
  '/photographer',
  '/photographer/',
  '/contact',
  '/projects/biodiversity-hotspot-explorer',
  '/projects/biodiversity-hotspot-explorer/'
];

console.log('Testing static path resolution in out/:');
let allPassed = true;
tests.forEach(t => {
  const resolved = resolvePath(t);
  if (resolved) {
    console.log(`[PASS] ${t} -> ${resolved}`);
  } else {
    console.log(`[FAIL] ${t} -> NOT FOUND`);
    allPassed = false;
  }
});

console.log('All routes resolved successfully:', allPassed);

