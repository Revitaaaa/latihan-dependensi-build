const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(
  path.join(__dirname, '..', 'src', 'index.js'),
  path.join(outDir, 'index.js')
);
console.log('Build selesai: dist/index.js');