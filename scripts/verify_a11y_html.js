const fs = require('fs');

const files = [
  'out/index.html',
  'out/web-developer/index.html',
  'out/developer/index.html',
  'out/biodiversity-hotspot-explorer/index.html',
  'out/contact/index.html',
  'out/privacy/index.html'
];

let totalChecks = 0;
let failedChecks = 0;

files.forEach(f => {
  if (!fs.existsSync(f)) {
    console.log('File does not exist:', f);
    return;
  }
  const html = fs.readFileSync(f, 'utf8');

  // 1. Check role="switch" has aria-checked
  const switches = html.match(/role=["']switch["'][^>]*>/g) || [];
  switches.forEach(s => {
    totalChecks++;
    if (!s.includes('aria-checked')) {
      console.log('FAIL: switch missing aria-checked in', f, s);
      failedChecks++;
    }
  });

  // 2. Check role="dialog" has aria-modal and label
  const dialogs = html.match(/role=["']dialog["'][^>]*>/g) || [];
  dialogs.forEach(d => {
    totalChecks++;
    if (!d.includes('aria-modal') || (!d.includes('aria-labelledby') && !d.includes('aria-label'))) {
      console.log('FAIL: dialog missing aria-modal/label in', f, d);
      failedChecks++;
    }
  });

  // 3. Check skip link target exists
  const skip = html.match(/href=["']#([a-zA-Z0-9_-]+)["'][^>]*class=["'][^"']*skip/);
  if (skip) {
    totalChecks++;
    const targetId = skip[1];
    if (!html.includes('id="' + targetId + '"') && !html.includes("id='" + targetId + "'")) {
      console.log('FAIL: skip target #' + targetId + ' not found in', f);
      failedChecks++;
    }
  }

  // 4. Check for unlabelled buttons
  const buttons = html.match(/<button[^>]*>[\s\S]*?<\/button>/g) || [];
  buttons.forEach(btn => {
    totalChecks++;
    const opening = btn.match(/<button[^>]*>/)?.[0] || '';
    const hasAria = opening.includes('aria-label=') || opening.includes('aria-labelledby=');
    const text = btn.replace(/<[^>]+>/g, '').trim();
    if (!hasAria && !text) {
      console.log('FAIL: empty button without label in', f, opening);
      failedChecks++;
    }
  });

  // 5. Check images have alt attribute
  const imgs = html.match(/<img[^>]*>/g) || [];
  imgs.forEach(img => {
    totalChecks++;
    if (!img.includes('alt=')) {
      console.log('FAIL: img missing alt in', f, img);
      failedChecks++;
    }
  });
});

console.log('Verification finished! Total checks:', totalChecks, 'Failures:', failedChecks);

