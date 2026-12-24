const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('out/web-developer');
console.log('out/web-developer entries:');
files.forEach(f => {
  const stat = fs.statSync(path.join('out/web-developer', f));
  console.log(`${f} [${stat.isDirectory() ? 'DIR' : 'FILE'}, ${stat.size} bytes]`);
});

