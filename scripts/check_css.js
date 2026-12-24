const fs = require('fs');

function checkCss(file) {
  const content = fs.readFileSync(file, 'utf8');
  console.log(`Checking ${file} (${content.length} bytes):`);
  // Check for overflow-x hidden on body or html
  console.log(' - Mentions overflow-x:', content.includes('overflow-x'));
  // Check for viewport width issues 100vw causing scrollbars
  const vw100 = (content.match(/width:\s*100vw/g) || []).length;
  console.log(' - Instances of 100vw:', vw100);
  // Check for hardcoded px widths
  const largePx = content.match(/width:\s*\d{3,}px/g) || [];
  console.log(' - Large px widths:', largePx.slice(0, 5));
}

checkCss('src/styles/case-study.css');
checkCss('src/styles/components.css');
checkCss('src/styles/room.css');

