const fs = require('fs');

function auditA11y(dir) {
  const issues = [];
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    if (f.endsWith('.tsx')) {
      const full = dir + '/' + f;
      const c = fs.readFileSync(full, 'utf8');

      // 1. Images without alt or with empty alt
      const imgMatches = c.match(/<img[^>]*>/g) || [];
      imgMatches.forEach(img => {
        if (!img.includes('alt=')) {
          issues.push({ file: f, type: 'Missing alt attribute', snippet: img });
        }
      });

      // 2. Buttons without accessible name
      const btnMatches = c.match(/<button[^>]*>[\s\S]*?<\/button>/g) || [];
      btnMatches.forEach(btn => {
        const opening = btn.match(/<button[^>]*>/)?.[0] || '';
        const hasAriaLabel = opening.includes('aria-label=') || opening.includes('aria-labelledby=');
        const innerText = btn.replace(/<[^>]+>/g, '').trim();
        if (!hasAriaLabel && !innerText) {
          issues.push({ file: f, type: 'Empty button without accessible label', snippet: opening });
        }
      });

      // 3. Inputs without associated labels
      const inputMatches = c.match(/<input[^>]*>/g) || [];
      inputMatches.forEach(inp => {
        if (!inp.includes('id=') && !inp.includes('aria-label=')) {
          issues.push({ file: f, type: 'Input without id or aria-label', snippet: inp });
        }
      });
    }
  }
  return issues;
}

const issues = auditA11y('src');
console.log('A11y issues found:', issues.length);
issues.forEach(i => console.log(`[${i.type}] in ${i.file}: ${i.snippet.slice(0, 80)}`));

