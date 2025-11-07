const fs = require('fs');
const path = require('path');

const files = [
  path.join(__dirname, '..', 'pages', '_app.tsx'),
  path.join(__dirname, '..', 'pages', 'index.tsx'),
  path.join(__dirname, '..', 'pages', 'product.tsx'),
];

files.forEach((f) => {
  if (!fs.existsSync(f)) {
    console.log('missing:', f);
    return;
  }
  const buf = fs.readFileSync(f);
  if (buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    console.error('BOM FOUND in', f);
    process.exitCode = 2;
  } else {
    console.log('OK:', f);
  }
});
