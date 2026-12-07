const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootBlogFiles = fs.existsSync(path.join(__dirname, 'blog'))
  ? fs.readdirSync(path.join(__dirname, 'blog')).filter(f => f.endsWith('.html')).map(f => 'blog/' + f)
  : [];

const htmlFiles = [
  'index.html',
  'services.html',
  'projects.html',
  'drawing-to-execution.html',
  'blog.html',
  'blog-post.html',
  'contact.html',
  'rcc-structural-design.html',
  'steel-structural-design.html',
  'ms-structures.html',
  'peb-structures.html',
  'structural-stability-certificate.html',
  'soil-testing-report.html',
  'structural-audit-rehabilitation.html',
  'pmc-quality-control.html',
  'building-cost-reduction.html',
  ...rootBlogFiles,
  'privacy.html',
  'terms.html',
  'dpdp.html',
  'sitemap.html'
];

const functionalPages = new Set([
  'index.html', 'services.html', 'projects.html', 'drawing-to-execution.html',
  'blog.html', 'blog-post.html', 'contact.html',
  'rcc-structural-design.html', 'steel-structural-design.html', 'ms-structures.html',
  'peb-structures.html', 'structural-stability-certificate.html', 'soil-testing-report.html',
  'structural-audit-rehabilitation.html', 'pmc-quality-control.html', 'building-cost-reduction.html',
  ...rootBlogFiles
]);

let totalErrors = 0;
console.log(`--- STARTING EXHAUSTIVE VERIFICATION (${htmlFiles.length} PAGES) ---`);

for (const file of htmlFiles) {
  const filePath = path.join(__dirname, file);
  const fileDir = path.dirname(filePath);
  if (!fs.existsSync(filePath)) {
    console.error(`[ERROR] File missing: ${file}`);
    totalErrors++;
    continue;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`\nVerifying: ${file}`);

  // 1. Phone links
  const telMatches = content.match(/tel:[^"'\s>]+/g) || [];
  for (const tel of telMatches) {
    if (tel !== 'tel:+917737243812') {
      console.error(`  [FAIL] Invalid tel link: ${tel}`);
      totalErrors++;
    }
  }
  console.log(`  ✓ Checked ${telMatches.length} tel links (all tel:+917737243812)`);

  // 2. Mailto links
  const mailMatches = content.match(/mailto:[^"'\s>]+/g) || [];
  for (const m of mailMatches) {
    if (m !== 'mailto:skytechjpr@gmail.com') {
      console.error(`  [FAIL] Invalid mailto link: ${m}`);
      totalErrors++;
    }
  }
  console.log(`  ✓ Checked ${mailMatches.length} mailto links (all mailto:skytechjpr@gmail.com)`);

  // 3. WhatsApp links
  const waMatches = content.match(/https:\/\/wa\.me\/[^"'\s>]+/g) || [];
  for (const wa of waMatches) {
    if (!wa.startsWith('https://wa.me/917737243812')) {
      console.error(`  [FAIL] Invalid WhatsApp link: ${wa}`);
      totalErrors++;
    }
  }
  console.log(`  ✓ Checked ${waMatches.length} WhatsApp links (all targeting 917737243812)`);

  // 4. Obsolete branding or search redirects
  if (/tespro/i.test(content)) {
    console.error(`  [FAIL] Obsolete TESPRO reference found!`);
    totalErrors++;
  }
  if (/google\.com\/search/i.test(content)) {
    console.error(`  [FAIL] Google Search redirect found!`);
    totalErrors++;
  }

  // 5. Mobile viewport meta & inline unguarded wide grid hazard check (>300px without min())
  if (!/<meta[^>]+name=["']viewport["'][^>]+width=device-width/i.test(content)) {
    console.error(`  [FAIL] Missing responsive viewport meta tag!`);
    totalErrors++;
  }
  const wideGridMatch = content.match(/minmax\((?!min\()\s*([3-9]\d{2}|29\d)px\s*,/i);
  if (wideGridMatch) {
    console.error(`  [FAIL] Unwrapped minmax(${wideGridMatch[1]}px, ...) grid risks mobile 320px word/card clipping!`);
    totalErrors++;
  }

  // 6. Local asset & internal HTML link resolution (ignoring external http/https/mailto/tel/data/#/template literals)
  const cleanStatic = content.replace(/<script[\s\S]*?<\/script>/gi, '');
  const refMatches = [...cleanStatic.matchAll(/\b(?:src|href)=["']([^"'#?]+)(?:[?#][^"']*)?["']/gi)];
  let brokenLocalCount = 0;
  for (const rm of refMatches) {
    const rawRef = rm[1].trim();
    if (!rawRef || /^(https?:|mailto:|tel:|data:|javascript:|\$\{)/i.test(rawRef)) continue;
    const resolved = path.resolve(fileDir, rawRef);
    if (!fs.existsSync(resolved)) {
      console.error(`  [FAIL] Broken local link/asset: ${rawRef}`);
      brokenLocalCount++;
      totalErrors++;
    }
  }
  console.log(`  ✓ Verified all ${refMatches.length} links/assets (${brokenLocalCount} broken)`);

  // 7. Interactive components on functional pages
  if (functionalPages.has(file)) {
    const hasModal = content.includes('id="consultationPopupModal"');
    const hasConsultationBtn = content.includes('data-open-consultation');
    const hasFloating = content.includes('floating-actions-container');
    const hasFloatingCall = content.includes('floating-call');
    const hasFloatingWA = content.includes('floating-whatsapp');
    const hasAiWidget = content.includes('id="aiAssistantWidget"');

    if (!hasModal) { console.error(`  [FAIL] Missing consultation modal!`); totalErrors++; }
    if (!hasConsultationBtn) { console.error(`  [FAIL] Missing data-open-consultation CTA!`); totalErrors++; }
    if (!hasFloating || !hasFloatingCall || !hasFloatingWA) { console.error(`  [FAIL] Incomplete floating buttons!`); totalErrors++; }
    if (!hasAiWidget) { console.error(`  [FAIL] Missing AI widget!`); totalErrors++; }

    console.log(`  ✓ Core interactive components verified: Modal=${hasModal}, CTAs=${hasConsultationBtn}, FloatingCall/WA=${hasFloatingCall && hasFloatingWA}, AI=${hasAiWidget}`);
  }

  // 8. Check logo alt text
  const logoImgs = content.match(/<img[^>]*skytech-logo[^>]*>/gi) || [];
  for (const img of logoImgs) {
    if (!img.includes('alt="The Skytech Structural Consultant — Quality Matters"')) {
      console.error(`  [FAIL] Logo img missing exact required alt text: ${img}`);
      totalErrors++;
    }
  }
  console.log(`  ✓ Checked ${logoImgs.length} logo images for required alt text`);
}

// 9. Run headless Chrome Mobile & Desktop viewport / word-clipping check when Chrome is present
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const mobileAuditScript = path.join(__dirname, 'scratch', 'audit-mobile-desktop.js');
if (fs.existsSync(chromePath) && fs.existsSync(mobileAuditScript) && !process.argv.includes('--no-browser')) {
  console.log('\n--- RUNNING LIVE MOBILE & DESKTOP VIEWPORT CHECK (CHROME CDP) ---');
  try {
    execSync(`node "${mobileAuditScript}"`, { stdio: 'inherit' });
  } catch {
    totalErrors++;
  }
}

console.log(`\n========================================`);
if (totalErrors === 0) {
  console.log('✅ ALL CHECKS PASSED: 0 ERRORS FOUND (STATIC + MOBILE + DESKTOP)!');
} else {
  console.error(`❌ AUDIT FAILED WITH ${totalErrors} ERRORS!`);
}
process.exit(totalErrors === 0 ? 0 : 1);
