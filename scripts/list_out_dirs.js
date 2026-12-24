const fs = require('fs');

console.log('Folders in out:');
fs.readdirSync('out').forEach(f => {
  if (fs.statSync('out/' + f).isDirectory()) {
    console.log(' - ' + f);
  }
});

