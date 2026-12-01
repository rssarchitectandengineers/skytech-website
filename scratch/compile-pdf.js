const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const html = path.resolve('scratch/seo-checklist.html');
const pdf = path.resolve('SKYTECH_COMPLETE_A_TO_Z_SEO_CHECKLIST.pdf');
const brainPdf = 'C:\\Users\\hp\\.gemini\\antigravity\\brain\\c3b83081-4d23-409e-9489-54a04d935b99\\SKYTECH_COMPLETE_A_TO_Z_SEO_CHECKLIST.pdf';

const cmd = `"${chrome}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf-no-header --print-to-pdf="${pdf}" "file:///${html.replace(/\\/g, '/')}"`;

console.log('Executing:', cmd);
execSync(cmd, { stdio: 'inherit' });

if (fs.existsSync(pdf)) {
  const stat = fs.statSync(pdf);
  console.log(`PDF successfully created: ${pdf} (${stat.size} bytes)`);
  fs.copyFileSync(pdf, brainPdf);
  console.log(`PDF copied to artifact dir: ${brainPdf}`);
} else {
  console.error('PDF file was not created!');
}

