const fs = require('fs');

console.log('--- _headers ---');
if (fs.existsSync('out/_headers')) {
  console.log(fs.readFileSync('out/_headers', 'utf8'));
} else {
  console.log('NOT FOUND');
}

console.log('--- _redirects ---');
if (fs.existsSync('out/_redirects')) {
  console.log(fs.readFileSync('out/_redirects', 'utf8'));
} else {
  console.log('NOT FOUND');
}

