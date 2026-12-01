const esbuild = require('esbuild');
const fs = require('fs');

console.log('Building minified assets with esbuild...');

// 1. Minify CSS
const cssSource = fs.readFileSync('assets/css/style.css', 'utf8');
const minCss = esbuild.transformSync(cssSource, {
  loader: 'css',
  minify: true,
  legalComments: 'none'
});
fs.writeFileSync('assets/css/style.min.css', minCss.code, 'utf8');
console.log(`CSS: ${(cssSource.length / 1024).toFixed(1)} KB -> ${(minCss.code.length / 1024).toFixed(1)} KB (Saved ${((cssSource.length - minCss.code.length) / 1024).toFixed(1)} KB)`);

// 2. Bundle & Minify JS (includes site-cms.js to eliminate extra mobile HTTP waterfall)
const jsRawLen = fs.statSync('assets/js/main.js').size + fs.statSync('assets/js/site-cms.js').size;
esbuild.buildSync({
  entryPoints: ['assets/js/main.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  legalComments: 'none',
  outfile: 'assets/js/main.min.js'
});
const minJsLen = fs.statSync('assets/js/main.min.js').size;
console.log(`JS (bundled): ${(jsRawLen / 1024).toFixed(1)} KB -> ${(minJsLen / 1024).toFixed(1)} KB (Saved ${((jsRawLen - minJsLen) / 1024).toFixed(1)} KB)`);

console.log('Build complete!');
