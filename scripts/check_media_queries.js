const fs = require('fs');

function checkMediaQueries(file) {
  const c = fs.readFileSync(file, 'utf8');
  const matches = c.match(/@media[^{]+/g) || [];
  console.log(`Media queries in ${file}:`);
  const unique = [...new Set(matches.map(m => m.trim()))];
  unique.forEach(m => console.log('  ' + m));
}

checkMediaQueries('src/styles/components.css');
checkMediaQueries('src/styles/room.css');
checkMediaQueries('src/styles/case-study.css');

