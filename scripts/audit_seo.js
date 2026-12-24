const fs = require('fs');
const path = require('path');

function checkRoutes(dir, base = '') {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      checkRoutes(full, path.join(base, entry));
    } else if (entry === 'page.tsx' || entry === 'layout.tsx' || entry === 'not-found.tsx') {
      const content = fs.readFileSync(full, 'utf8');
      const hasMetadata = content.includes('export const metadata') || content.includes('generateMetadata');
      const hasJsonLd = content.includes('application/ld+json');
      const hasH1 = content.includes('<h1');
      console.log(`Route: ${base || '/'} (${entry})`);
      console.log(`  - Has metadata: ${hasMetadata}`);
      console.log(`  - Has JSON-LD: ${hasJsonLd}`);
      console.log(`  - Has <h1>: ${hasH1}`);
    }
  }
}

console.log('=== SEO Route Audit ===');
checkRoutes('src/app');

