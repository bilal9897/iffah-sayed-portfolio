const fs = require('fs');

const d = fs.readFileSync('src/components/animations/DoorsSection.tsx', 'utf8');
console.log('DoorsSection has "DOORS":', d.includes('DOORS'));
const lines = d.split('\n');
lines.forEach((l, i) => {
  if (l.includes('subtitle') || l.includes('door.title') || l.includes('DOORS.map')) {
    console.log(`L${i+1}: ${l.trim()}`);
  }
});

