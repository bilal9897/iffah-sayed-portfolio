const fs = require('fs');
const path = require('path');

const assetReferences = new Map();

function scanDir(dir) {
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css') || file.endsWith('.html') || file.endsWith('.json')) {
      const fullPath = path.join(dir, file);
      const content = fs.readFileSync(fullPath, 'utf8');

      // Look for string literals containing /images, /web-developer, .png, .jpg, .webp, .mp4, .ico
      const regex = /(?:\/|src=["'])(?:images|web-developer|card|fonts|icons|[a-zA-Z0-9_-]+)\/[a-zA-Z0-9_\-\s%./]+\.(?:webp|png|jpg|jpeg|mp4|ico|svg|json)|["']\/[a-zA-Z0-9_\-.]+\.(?:webp|png|jpg|jpeg|mp4|ico|svg)["']/g;
      let match;
      while ((match = regex.exec(content)) !== null) {
        const ref = match[0].replace(/^[src="']+/, '').replace(/["']$/, '');
        if (!assetReferences.has(ref)) {
          assetReferences.set(ref, []);
        }
        assetReferences.get(ref).push(fullPath);
      }
    }
  }
}

scanDir('src');
console.log('--- Asset References in src/ ---');
for (const [ref, files] of assetReferences.entries()) {
  console.log(`${ref} -> referenced in ${files.length} file(s):`);
  files.forEach(f => console.log('    ' + f));
}

