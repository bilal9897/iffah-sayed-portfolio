import fs from 'fs';

const html = fs.readFileSync('portfolio.html', 'utf8');
const match = html.match(/id="figBase"[^>]+src="data:image\/webp;base64,([^"]+)"/);
if (match) {
  fs.writeFileSync('public/images/hero_portrait_base.webp', Buffer.from(match[1], 'base64'));
  console.log('Saved public/images/hero_portrait_base.webp successfully!');
} else {
  console.error('Could not find figBase in portfolio.html');
}
