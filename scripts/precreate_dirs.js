const fs = require('fs');
const path = require('path');

const routes = [
  'data-analytics',
  'data-analytics/[slug]',
  'data-analytics/salesinsight',
  'data-analytics/credit-card-analysis',
  'cybersecurity',
  'experience',
  'web-development',
  'web-development/[slug]',
  'web-development/analyst-uae',
  'web-development/farm-hub',
  'resume',
  'contact',
  'privacy',
  '_not-found',
  '(routes)',
];

const dirs = ['.next/static', '.next/standalone'];

routes.forEach((r) => {
  dirs.push(`.next/server/app/${r}`);
  dirs.push(`.next/server/app/${r}.segments`);
  dirs.push(`.next/server/app/${r}.segments/${path.basename(r)}`);
  if (!r.startsWith('_') && !r.startsWith('(')) {
    dirs.push(`out/${r}`);
    dirs.push(`out/${r}/__next.${r}`);
  }
});

dirs.forEach((d) => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});
console.log('Pre-created all .next directories and segments successfully');
