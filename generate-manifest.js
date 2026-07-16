// Run this after adding/removing files in images/, then commit + push.
//   node generate-manifest.js
const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, 'images');
const OUT_FILE = path.join(IMAGES_DIR, 'manifest.json');
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

const files = fs
  .readdirSync(IMAGES_DIR)
  .filter((f) => EXTENSIONS.has(path.extname(f).toLowerCase()));

fs.writeFileSync(OUT_FILE, JSON.stringify(files, null, 2) + '\n');
console.log('Wrote images/manifest.json with ' + files.length + ' file(s).');
