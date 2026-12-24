import https from 'https';
import fs from 'fs';

https.get('https://therishithakor.com/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/id="figBase"[^>]+src="([^"]+)"/);
    if (match) {
      console.log('src starts with:', match[1].substring(0, 50));
      if (match[1].startsWith('data:image/webp;base64,')) {
        const b64 = match[1].replace('data:image/webp;base64,', '');
        fs.writeFileSync('public/images/hero_portrait_live.webp', Buffer.from(b64, 'base64'));
        console.log('Saved live hero_portrait_live.webp, size:', b64.length);
      } else {
        console.log('External src:', match[1]);
      }
    } else {
      console.log('No figBase match');
    }
  });
});
