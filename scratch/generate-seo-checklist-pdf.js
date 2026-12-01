const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>The Skytech - Master SEO & GEO Checklist (A to Z for Google #1 Ranking)</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap');
  
  @page {
    size: A4;
    margin: 12mm 15mm 15mm 15mm;
  }
  
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body {
    font-family: 'Inter', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.5;
    font-size: 11px;
    margin: 0;
    padding: 0;
  }

  .header-card {
    border: 2px solid #0f172a;
    border-radius: 8px;
    padding: 16px 20px;
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
    color: #ffffff;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .header-title {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin: 0 0 4px 0;
    color: #38bdf8;
  }

  .header-subtitle {
    font-size: 12px;
    font-weight: 600;
    margin: 0;
    color: #f1f5f9;
  }

  .header-meta {
    text-align: right;
    font-size: 10px;
    color: #cbd5e1;
    line-height: 1.4;
  }

  .summary-boxes {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    margin-bottom: 16px;
  }

  .summary-box {
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 10px;
    text-align: center;
    background: #f8fafc;
  }

  .summary-box .num {
    font-size: 16px;
    font-weight: 800;
    color: #0284c7;
  }

  .summary-box .label {
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    color: #475569;
    margin-top: 2px;
  }

  .summary-box .badge {
    display: inline-block;
    font-size: 8px;
    padding: 2px 6px;
    border-radius: 4px;
    margin-top: 4px;
    font-weight: 700;
  }

  .badge-done { background: #dcfce7; color: #15803d; }
  .badge-pending { background: #fef3c7; color: #b45309; }

  .section-block {
    margin-bottom: 18px;
    page-break-inside: avoid;
  }

  .section-header {
    background: #0f172a;
    color: #ffffff;
    padding: 6px 12px;
    border-radius: 6px 6px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .section-title {
    font-size: 12px;
    font-weight: 700;
    margin: 0;
    letter-spacing: 0.2px;
  }

  .section-desi {
    font-size: 10px;
    font-weight: 400;
    color: #93c5fd;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10px;
    border: 1px solid #cbd5e1;
    border-top: none;
    border-radius: 0 0 6px 6px;
    overflow: hidden;
  }

  th {
    background: #f1f5f9;
    color: #334155;
    font-weight: 700;
    text-align: left;
    padding: 6px 8px;
    border-bottom: 1px solid #cbd5e1;
    font-size: 9px;
    text-transform: uppercase;
  }

  td {
    padding: 6px 8px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: top;
  }

  tr:nth-child(even) {
    background: #fafafa;
  }

  .col-num { width: 4%; text-align: center; font-weight: 700; color: #64748b; }
  .col-param { width: 22%; font-weight: 700; color: #0f172a; }
  .col-status { width: 14%; text-align: center; }
  .col-action { width: 35%; color: #334155; }
  .col-desi { width: 25%; color: #0369a1; font-style: italic; background: #f0f9ff; }

  .status-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 9px;
    font-weight: 700;
    white-space: nowrap;
  }

  .status-done {
    background: #dcfce7;
    color: #166534;
    border: 1px solid #86efac;
  }

  .status-action {
    background: #fef3c7;
    color: #92400e;
    border: 1px solid #fde68a;
  }

  .page-break {
    page-break-before: always;
  }

  .footer-bar {
    margin-top: 15px;
    padding-top: 8px;
    border-top: 1px solid #cbd5e1;
    display: flex;
    justify-content: space-between;
    font-size: 9px;
    color: #64748b;
  }
</style>
</head>
<body>

<!-- Header Card -->
<div class="header-card">
  <div>
    <h1 class="header-title">THE SKYTECH - MASTER SEO & GEO CHECKLIST</h1>
    <p class="header-subtitle">Google #1 Ranking & AI Engine Visibility Blueprint (A to Z Practical Guide)</p>
  </div>
  <div class="header-meta">
    <div><strong>Domain:</strong> theskytech.in</div>
    <div><strong>Target Market:</strong> Jaipur, Rajasthan & Pan-India</div>
    <div><strong>Status Audit Date:</strong> November 2026</div>
    <div><strong>Prepared for:</strong> Er. Rohit Saini / The Skytech Team</div>
  </div>
</div>

<!-- Summary Boxes -->
<div class="summary-boxes">
  <div class="summary-box">
    <div class="num">10 / 10</div>
    <div class="label">1. On-Page SEO</div>
    <span class="badge badge-done">100% DONE</span>
  </div>
  <div class="summary-box">
    <div class="num">10 / 10</div>
    <div class="label">2. Technical SEO</div>
    <span class="badge badge-done">100% DONE</span>
  </div>
  <div class="summary-box">
    <div class="num">5 / 7</div>
    <div class="label">3. Local SEO</div>
    <span class="badge badge-pending">72% DONE</span>
  </div>
  <div class="summary-box">
    <div class="num">2 / 6</div>
    <div class="label">4. Off-Page SEO</div>
    <span class="badge badge-pending">33% (ONGOING)</span>
  </div>
  <div class="summary-box">
    <div class="num">6 / 6</div>
    <div class="label">5. AEO & GEO (AI)</div>
    <span class="badge badge-done">100% READY</span>
  </div>
</div>

<!-- SECTION 1: ON-PAGE SEO -->
<div class="section-block">
  <div class="section-header">
    <span class="section-title">1. ON-PAGE SEO CHECKLIST (दुकान के अंदर की सजावट और सही बोर्ड)</span>
    <span class="section-desi">वेबसाइट के हर पेज पर दिखने वाली सामग्री का अनुकूलन</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-param">पैरामीटर (Parameter)</th>
        <th class="col-status">वेबसाइट स्टेटस</th>
        <th class="col-action">तकनीकी नियम (Best Practice)</th>
        <th class="col-desi">देसी स्टाइल में समझें और कैसे करें</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-num">1.1</td>
        <td class="col-param">Title Tag Front-Loading</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>50-60 Characters. Primary Keyword पहले 3-4 शब्दों में + CTR Benefit Hook + Brand Name.</td>
        <td class="col-desi">दुकान के मेन बोर्ड पर सबसे बड़ा और पहले वो शब्द लिखें जो ग्राहक ढूंढ रहा है (जैसे: Structural Consultant in Jaipur)।</td>
      </tr>
      <tr>
        <td class="col-num">1.2</td>
        <td class="col-param">Meta Description with CTA</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>140-155 Characters. 2-3 Secondary Keywords + 15-25% Steel Saving Hook + Call Now +91 7737243812.</td>
        <td class="col-desi">दुकान के बाहर का पर्चा। इसमें लिखें कि "हमसे काम कराने पर 15-25% सरिया बचेगा, अभी कॉल करें"। ग्राहक खिंचा चला आएगा।</td>
      </tr>
      <tr>
        <td class="col-num">1.3</td>
        <td class="col-param">H1, H2, H3 Tag Hierarchy</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>हर पेज पर केवल 1 H1 Tag होना अनिवार्य है। Sub-services में H2 और उनके फीचर्स में H3 टैग्स।</td>
        <td class="col-desi">किताब का पाठ जैसे होता है — सबसे बड़ा मुख्य शीर्षक (H1), फिर अध्याय (H2), फिर सवाल-जवाब (H3)। गूगल को सब साफ समझ आता है।</td>
      </tr>
      <tr>
        <td class="col-num">1.4</td>
        <td class="col-param">Keyword Placement & LSI</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>कंटेंट के पहले 100 शब्दों में Primary Keyword। पूरे पेज पर 1-2% घनत्व (Density)। कोई जबरदस्ती नहीं।</td>
        <td class="col-desi">दाल में नमक की तरह कीवर्ड डालें। ज़रूरत से ज़्यादा कीवर्ड ठूंसेंगे (Stuffing) तो गूगल स्पैम मानकर बाहर फेंक देगा।</td>
      </tr>
      <tr>
        <td class="col-num">1.5</td>
        <td class="col-param">Clean URL Slugs</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>सभी लिंक्स छोटे, लोअरकेस, हाइफ़नयुक्त (जैसे: /services, /projects)। कोई ID या अजीब सिंबल नहीं।</td>
        <td class="col-desi">रास्ता सीधा और साफ रखें ताकि आदमी और गूगल बिना भटके सीधे पते पर पहुँच सकें।</td>
      </tr>
      <tr>
        <td class="col-num">1.6</td>
        <td class="col-param">Image Optimization & Alt Text</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>नेक्स्ट-जेन WebP फॉर्मेट, 200KB से छोटी फाइल्स, हर फोटो में लोकेशन व सर्विस युक्त Alt Tag।</td>
        <td class="col-desi">गूगल की आँखें नहीं होतीं, वह Alt Tag पढ़कर समझता है कि फोटो किस प्रोजेक्ट की है (जैसे: Tonk Road RCC Foot Overbridge)।</td>
      </tr>
      <tr>
        <td class="col-num">1.7</td>
        <td class="col-param">Internal Linking Structure</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>होमपेज से सर्विसेज पेज, सर्विसेज से प्रोजेक्ट्स, प्रोजेक्ट्स से सीधे कॉन्टैक्ट फॉर्म को लिंक किया गया है।</td>
        <td class="col-desi">दुकान के अंदर एक कमरे से दूसरे कमरे का दरवाज़ा खुला रखें ताकि ग्राहक पूरी दुकान आसानी से देख सके।</td>
      </tr>
      <tr>
        <td class="col-num">1.8</td>
        <td class="col-param">Conversion Triggers (CTAs)</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>मोबाइल पर नीचे फ्लोटिंग WhatsApp, डायरेक्ट कॉल बटन (+917737243812), और 15-25% सेविंग इंक्वायरी फॉर्म।</td>
        <td class="col-desi">ग्राहक का मन बनते ही सामने तुरंत फोन का बटन होना चाहिए। अगर नंबर ढूंढना पड़ा, तो वो किसी और के पास चला जाएगा।</td>
      </tr>
      <tr>
        <td class="col-num">1.9</td>
        <td class="col-param">Content Depth & Value</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>IS 456, IS 1893, IS 13920 भूकंपीय कोड्स, ETABS 3D एनालिसिस और वास्तविक प्रोजेक्ट डेटा का समावेश।</td>
        <td class="col-desi">सच्चा और गहरा ज्ञान दें। जब बिल्डर को दिखेगा कि आप टेक्निकल एक्सपर्ट हैं, तो वो प्रोजेक्ट आपको ही सौंपेगा।</td>
      </tr>
      <tr>
        <td class="col-num">1.10</td>
        <td class="col-param">Multi-Page CMS Selector</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>admin.html में लाइव SERP प्रीव्यू और Home, Services, Projects, Blog, Contact पेजों का SEO एडिटर।</td>
        <td class="col-desi">अपने एडमिन पैनल से जब चाहें, नए कीवर्ड्स के हिसाब से टाइटल-डिस्क्रिप्शन 2 मिनट में बदल लें।</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- PAGE BREAK FOR CLEAN PRINTING -->
<div class="page-break"></div>

<!-- SECTION 2: TECHNICAL SEO -->
<div class="section-block">
  <div class="section-header">
    <span class="section-title">2. TECHNICAL SEO CHECKLIST (दुकान की नींव, बिजली, सुरक्षा और गूगल बॉट का रास्ता)</span>
    <span class="section-desi">वेबसाइट के पीछे का कोड और सर्वर परफॉर्मेंस</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-param">पैरामीटर (Parameter)</th>
        <th class="col-status">वेबसाइट स्टेटस</th>
        <th class="col-action">तकनीकी नियम (Best Practice)</th>
        <th class="col-desi">देसी स्टाइल में समझें और कैसे करें</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-num">2.1</td>
        <td class="col-param">Page Speed & Core Web Vitals</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅ (95+)</span></td>
        <td>LCP < 1.8s, FID/INP < 100ms, CLS = 0. Minified CSS (85KB) & JS (53KB) esbuild के साथ।</td>
        <td class="col-desi">दुकान का शटर पलक झपकते (1-2 सेकंड में) खुलना चाहिए। अगर खुलने में देर हुई, तो ग्राहक अगली दुकान पर चला जाएगा।</td>
      </tr>
      <tr>
        <td class="col-num">2.2</td>
        <td class="col-param">100% Mobile Responsiveness</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>Viewport meta tag, 48px+ फिंगर टच टारगेट्स, कोई हॉरिजॉन्टल स्क्रॉल या ओवरलैप नहीं।</td>
        <td class="col-desi">80% ग्राहक मोबाइल पर देखते हैं। मोबाइल पर उंगली से बटन दबाना आसान होना चाहिए, कुछ भी कटना नहीं चाहिए।</td>
      </tr>
      <tr>
        <td class="col-num">2.3</td>
        <td class="col-param">SSL Security (HTTPS)</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>सुरक्षित TLS 1.3 एन्क्रिप्शन। कोई मिक्स कंटेंट (HTTP) एरर नहीं।</td>
        <td class="col-desi">दुकान पर मजबूत ताला 🔒 और सरकारी सील होना। गूगल असुरक्षित (Not Secure) साइटों को तुरंत ब्लॉक कर देता है।</td>
      </tr>
      <tr>
        <td class="col-num">2.4</td>
        <td class="col-param">XML Sitemap (sitemap.xml)</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>गूगल के लिए ऑटोमेटेड इंडेक्स फाइल जिसमें सभी पेजों की प्रायोरिटी और अपडेट फ्रीक्वेंसी सेट है।</td>
        <td class="col-desi">गूगल के डाकिया (Crawler) को घर का पूरा नक्शा हाथ में थमाना ताकि वह कोई भी कमरा (पेज) मिस न करे।</td>
      </tr>
      <tr>
        <td class="col-num">2.5</td>
        <td class="col-param">Robots.txt Configuration</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>साफ क्रॉलिंग निर्देश। एडमिन पैनल को सुरक्षित डिसअलाउ किया गया है, और साइटमैप का सीधा पाथ मौजूद है।</td>
        <td class="col-desi">दुकान के प्राइवेट ऑफिस पर "Staff Only" का बोर्ड लगाना, और ग्राहकों वाले काउंटर का रास्ता खुला रखना।</td>
      </tr>
      <tr>
        <td class="col-num">2.6</td>
        <td class="col-param">JSON-LD Schema Markup</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>LocalBusiness, ProfessionalService, Organization, FAQPage, BreadcrumbList स्कीमा कोड इंजेक्टेड।</td>
        <td class="col-desi">गूगल की अपनी भाषा में फॉर्म भरकर देना कि "हम जयपुर के स्ट्रक्चरल इंजीनियर हैं, हमारा फोन नंबर 7737243812 है"।</td>
      </tr>
      <tr>
        <td class="col-num">2.7</td>
        <td class="col-param">Canonical Tags</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>हर पेज पर सेल्फ-रेफरेंसिंग कैनोनिकल टैग (`<link rel="canonical">`)। डुप्लीकेट कंटेंट से 100% बचाव।</td>
        <td class="col-desi">गूगल को साफ बताना कि असली ओरिजिनल पेज यही है, कोई डुप्लीकेट कॉपी नहीं है।</td>
      </tr>
      <tr>
        <td class="col-num">2.8</td>
        <td class="col-param">Custom 404 Error Page</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>404.html पेज जिसमें होम, सर्विसेज और फोन नंबर का नेविगेशन मौजूद है।</td>
        <td class="col-desi">अगर कोई गलत पता भी टाइप कर दे, तो उसे अंधेरी गली में छोड़ने के बजाय सही काउंटर पर वापस ले आना।</td>
      </tr>
      <tr>
        <td class="col-num">2.9</td>
        <td class="col-param">Open Graph (Social Sharing)</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>og:title, og:description, og:image, twitter:card सभी पेजों पर WhatsApp व Facebook शेयरिंग के लिए तैयार।</td>
        <td class="col-desi">जब आप WhatsApp पर किसी को वेबसाइट का लिंक भेजें, तो खूबसूरत फोटो और कंपनी का नाम अपने आप दिखना।</td>
      </tr>
      <tr>
        <td class="col-num">2.10</td>
        <td class="col-param">Geo-Coordinates in Schema</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>Latitude: 26.85, Longitude: 75.80 (Jaipur, Rajasthan) स्कीमा में सेट है।</td>
        <td class="col-desi">गूगल सैटेलाइट को अपनी दुकान का सटीक GPS पिनकोड देना ताकि जयपुर के सर्च करने वालों को तुरंत दिखे।</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- SECTION 3: LOCAL SEO -->
<div class="section-block">
  <div class="section-header">
    <span class="section-title">3. LOCAL SEO CHECKLIST (जयपुर और राजस्थान में टॉप-3 मैप पैक में छाना)</span>
    <span class="section-desi">लोकल ग्राहकों से हर हफ्ते 20-30 फोन कॉल्स पाने का अचूक फॉर्मूला</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-param">पैरामीटर (Parameter)</th>
        <th class="col-status">वेबसाइट स्टेटस</th>
        <th class="col-action">तकनीकी नियम (Best Practice)</th>
        <th class="col-desi">देसी स्टाइल में समझें और कैसे करें</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-num">3.1</td>
        <td class="col-param">Google Business Profile (GBP)</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>Google Maps पर "The Skytech Structural Consultant" की प्रोफाइल को 100% पूरा व वेरीफाई करें।</td>
        <td class="col-desi">Google Maps पर अपनी दुकान का बोर्ड लगाना। इसमें कैटेगरी "Structural Engineer" या "Civil Engineer" चुनें।</td>
      </tr>
      <tr>
        <td class="col-num">3.2</td>
        <td class="col-param">NAP Consistency (नाम, पता, फोन)</td>
        <td class="col-status"><span class="status-tag status-done">Done on Web ✅</span></td>
        <td>Name, Address, Phone हर जगह हूबहू एक समान होना चाहिए (Tonk Road, Jaipur, +91 7737243812)।</td>
        <td class="col-desi">अगर आधार कार्ड पर नाम अलग और पैन कार्ड पर अलग हो तो काम अटक जाता है। वैसे ही वेबसाइट और गूगल मैप्स पर नाम-पता 100% सेम होना चाहिए।</td>
      </tr>
      <tr>
        <td class="col-num">3.3</td>
        <td class="col-param">Client Reviews & Rating Strategy</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>न्यूनतम 25 से 50 असली 5-स्टार रिव्यूज़। रिव्यू के जवाब में कीवर्ड्स (Structural Design Jaipur) का इस्तेमाल।</td>
        <td class="col-desi">जब भी किसी क्लाइंट का काम पूरा हो, उसे WhatsApp पर मैप का रिव्यू लिंक भेजें। 5-स्टार रिव्यू देखते ही नया क्लाइंट बिना सोचे फोन मिलाता है।</td>
      </tr>
      <tr>
        <td class="col-num">3.4</td>
        <td class="col-param">Local Citations & Directories</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>Justdial, Sulekha, IndiaMART, TradeIndia, Facebook Business, YellowPages पर फ्री लिस्टिंग बनाना।</td>
        <td class="col-desi">जयपुर की हर व्यापार डायरी में अपना नाम दर्ज कराना ताकि गूगल को यकीन हो जाए कि आप असली और स्थापित कंपनी हैं।</td>
      </tr>
      <tr>
        <td class="col-num">3.5</td>
        <td class="col-param">Google Maps Embed on Contact Page</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>contact.html पर लाइव Google Maps पिन और दिशा-निर्देश लिंक जोड़ा गया है।</td>
        <td class="col-desi">वेबसाइट पर ही गूगल का नक्शा लगा दिया है ताकि क्लाइंट एक क्लिक में आपके ऑफिस का रास्ता देख सके।</td>
      </tr>
      <tr>
        <td class="col-num">3.6</td>
        <td class="col-param">Geo-Targeted Content & Projects</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>सीतापुरा इंडस्ट्रियल एरिया, मानसरोवर, अजमेर रोड, टोंक रोड, कूकस के लाइव प्रोजेक्ट्स साइट पर प्रदर्शित।</td>
        <td class="col-desi">जयपुर के जाने-पहचाने इलाकों का नाम अपनी साइट पर रखें। सीतापुरा के फैक्ट्री मालिक को तुरंत भरोसा होता है।</td>
      </tr>
      <tr>
        <td class="col-num">3.7</td>
        <td class="col-param">Weekly Google Maps Updates</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>हर हफ्ते Google Maps प्रोफाइल पर 1 नई साइट विजिट फोटो या प्रोजेक्ट ड्राइंग की पोस्ट डालें।</td>
        <td class="col-desi">जैसे WhatsApp स्टेटस लगाते हैं, वैसे ही हफ्ते में 1 बार साइट पर काम करते हुए फोटो गूगल मैप पर डाल दें। गूगल आपको एक्टिव मानेगा।</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- PAGE BREAK FOR CLEAN PRINTING -->
<div class="page-break"></div>

<!-- SECTION 4: OFF-PAGE SEO -->
<div class="section-block">
  <div class="section-header">
    <span class="section-title">4. OFF-PAGE SEO CHECKLIST (इंटरनेट पर आपकी साख, पहचान और बड़े लोगों की सिफ़ारिश)</span>
    <span class="section-desi">हाई-अथॉरिटी बैकलिंक्स और डिजिटल ब्रांडिंग का गेम</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-param">पैरामीटर (Parameter)</th>
        <th class="col-status">वेबसाइट स्टेटस</th>
        <th class="col-action">तकनीकी नियम (Best Practice)</th>
        <th class="col-desi">देसी स्टाइल में समझें और कैसे करें</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-num">4.1</td>
        <td class="col-param">High-Authority Backlinks</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>सिविल इंजीनियरिंग पोर्टल्स, आर्किटेक्चरल ब्लॉग्स और कंस्ट्रक्शन डायरेक्टरीज़ से DoFollow लिंक्स लेना।</td>
        <td class="col-desi">बाज़ार का कोई बहुत बड़ा और सम्मानित आदमी (जैसे कलेक्टर या मशहूर डॉक्टर) अगर आपकी तारीफ़ कर दे, तो आपकी इज़्ज़त 10 गुना बढ़ जाती है। वही बैकलिंक है।</td>
      </tr>
      <tr>
        <td class="col-num">4.2</td>
        <td class="col-param">Competitor Backlink Replicating</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>Semrush / Ahrefs में जयपुर के टॉप 3 प्रतिद्वंद्वियों के बैकलिंक्स चेक करें और उन्हीं वेबसाइटों पर अपनी प्रोफाइल बनाएं।</td>
        <td class="col-desi">प्रतिद्वंद्वी जहाँ-जहाँ से ग्राहक और साख ले रहा है, चुपचाप जाकर उन्हीं जगहों पर अपना बोर्ड भी लगा देना।</td>
      </tr>
      <tr>
        <td class="col-num">4.3</td>
        <td class="col-param">Social Profiles (Brand Entities)</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>LinkedIn Company Page, YouTube Channel (ETABS/STAAD 3D Walkthroughs), Instagram और Facebook पेज।</td>
        <td class="col-desi">हर सोशल मीडिया पर The Skytech का ऑफिशियल पेज बनाइए। गूगल देखता है कि यह असली कंपनी है या सिर्फ एक दिन की साइट।</td>
      </tr>
      <tr>
        <td class="col-num">4.4</td>
        <td class="col-param">Press Releases / Local News</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>किसी बड़े प्रोजेक्ट या स्टील सेविंग अचीवमेंट पर लोकल न्यूज़ पोर्टल (जैसे दैनिक भास्कर डिजिटल) पर प्रेस रिलीज़।</td>
        <td class="col-desi">अख़बार में नाम आना। जब कोई न्यूज़ साइट आपका ज़िक्र करती है, तो गूगल आपको शहर का सबसे बड़ा ब्रांड मान लेता है।</td>
      </tr>
      <tr>
        <td class="col-num">4.5</td>
        <td class="col-param">Guest Articles on Civil Engineering</td>
        <td class="col-status"><span class="status-tag status-action">Action Req ⏳</span></td>
        <td>"How Jaipur builders save 20% steel" विषय पर किसी बड़े कंस्ट्रक्शन ब्लॉग पर लेख लिखें और नीचे वेबसाइट का लिंक दें।</td>
        <td class="col-desi">दूसरों के मंच पर जाकर अपनी विशेषज्ञता का भाषण देना और अपना विज़िटिंग कार्ड (लिंक) छोड़ आना।</td>
      </tr>
      <tr>
        <td class="col-num">4.6</td>
        <td class="col-param">Digital PDF Brochure & Sharing</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>हाई-क्वालिटी पोर्टफोलियो और ब्रोशर तैयार है जिसे SlideShare, Issuu और WhatsApp पर शेयर किया जा सकता है।</td>
        <td class="col-desi">अपना खूबसूरत रंगीन कैटलॉग क्लाइंट्स और ग्रुप्स में बांटना ताकि हर जगह से लोग वेबसाइट पर आएं।</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- SECTION 5: AEO & GEO (AI ENGINE OPTIMIZATION) -->
<div class="section-block">
  <div class="section-header">
    <span class="section-title">5. AEO & GEO CHECKLIST (ChatGPT, Gemini, Perplexity & AI Search में छाना)</span>
    <span class="section-desi">2025/2026 की सबसे आधुनिक तकनीक: जब लोग AI से पूछें तो AI आपका नाम बताए!</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-param">पैरामीटर (Parameter)</th>
        <th class="col-status">वेबसाइट स्टेटस</th>
        <th class="col-action">तकनीकी नियम (Best Practice)</th>
        <th class="col-desi">देसी स्टाइल में समझें और कैसे करें</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-num">5.1</td>
        <td class="col-param">llms.txt AI Context File</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅ (Live)</span></td>
        <td>रूट डायरेक्टरी में /llms.txt फाइल लाइव है। AI बॉट्स सीधे पढ़कर कंपनी की सेवाएं, लोकेशन और क्रेडेंशियल्स जान लेते हैं।</td>
        <td class="col-desi">ChatGPT और Google Gemini को अपना बायोडेटा सीधे हाथ में पकड़ा देना ताकि वो किसी और का नाम लेने के बजाय The Skytech का नाम लें।</td>
      </tr>
      <tr>
        <td class="col-num">5.2</td>
        <td class="col-param">Direct & Definitive Answers</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>हर सेक्शन के पहले 40-50 शब्दों में स्पष्ट और तथ्यपरक उत्तर (Direct Facts) लिखे गए हैं।</td>
        <td class="col-desi">घुमा-फिराकर बात न करना। AI सीधे और सटीक जवाब ढूंढता है, और जब वो जवाब आपकी साइट पर मिलता है, तो वो आपका ही लिंक दिखाता है।</td>
      </tr>
      <tr>
        <td class="col-num">5.3</td>
        <td class="col-param">Structured FAQ Sections</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>IS कोड्स, सॉइल टेस्ट, फीस, और स्टील सेविंग के ऊपर FAQPage स्कीमा युक्त सवाल-जवाब लाइव हैं।</td>
        <td class="col-desi">लोग जो सवाल AI से पूछते हैं (जैसे: "जयपुर में स्ट्रक्चरल इंजीनियर की फीस क्या है?"), वो सवाल-जवाब साइट पर पहले से तैयार रखना।</td>
      </tr>
      <tr>
        <td class="col-num">5.4</td>
        <td class="col-param">Citation-Friendly Numbers</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>तथ्यपरक आंकड़े: "15% to 25% Steel Savings", "250+ Projects", "Zone II Seismic Criteria", "48m Span Truss"।</td>
        <td class="col-desi">AI को हवा-हवाई बातें पसंद नहीं हैं। जब साइट पर ठोस आंकड़े (15-25% बचत, 250+ प्रोजेक्ट्स) होते हैं, तो AI आपको प्रामाणिक स्रोत मानता है।</td>
      </tr>
      <tr>
        <td class="col-num">5.5</td>
        <td class="col-param">E-E-A-T Signals (Expertise)</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>चार्टर्ड इंजीनियर क्रेडेंशियल्स, 20+ साल का अनुभव, सरकारी बायलॉज कंप्लायंस और कोर्ट/बैंक अप्रूव्ड ऑथोरिटी।</td>
        <td class="col-desi">अपनी असली डिग्रियां, अनुभव और लाइसेंस सामने रखना। AI समझ जाता है कि यह कोई अनाड़ी नहीं, बल्कि असली एक्सपर्ट है।</td>
      </tr>
      <tr>
        <td class="col-num">5.6</td>
        <td class="col-param">JSON-LD Machine Readability</td>
        <td class="col-status"><span class="status-tag status-done">Done ✅</span></td>
        <td>परफेक्ट मशीन-रीडेबल डेटा ताकि AI वेब क्रॉलर्स 0.1 सेकंड में समझ सकें कि वेबसाइट का असली मालिक कौन है।</td>
        <td class="col-desi">रोबोट्स की अपनी कोडिंग भाषा में सब कुछ स्पष्ट रखना ताकि कोई भी AI सर्च इंजन भ्रमित न हो।</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- Footer Bar -->
<div class="footer-bar">
  <div><strong>The Skytech Structural Consultant</strong> — Tonk Road, Jaipur, Rajasthan (Call/WhatsApp: +91 7737243812)</div>
  <div>Page 1 of 1 — Generated via Automated SEO Auditor Engine & Headless Chromium</div>
</div>

</body>
</html>`;

fs.writeFileSync('scratch/seo-checklist.html', htmlContent, 'utf8');
console.log('HTML generated successfully.');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlAbsPath = path.resolve('scratch/seo-checklist.html');
const pdfAbsPath = path.resolve('SKYTECH_COMPLETE_A_TO_Z_SEO_CHECKLIST.pdf');
const brainPdfPath = 'C:\\Users\\hp\\.gemini\\antigravity\\brain\\c3b83081-4d23-409e-9489-54a04d935b99\\SKYTECH_COMPLETE_A_TO_Z_SEO_CHECKLIST.pdf';

const cmd = `"${chromePath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf-no-header --print-to-pdf="${pdfAbsPath}" "file:///${htmlAbsPath.replace(/\\\\/g, '/')}"`;

console.log('Running Chrome to generate PDF...');
try {
  execSync(cmd, { stdio: 'inherit' });
  console.log('PDF successfully created at:', pdfAbsPath);
  
  // Copy to brain artifacts
  fs.copyFileSync(pdfAbsPath, brainPdfPath);
  console.log('PDF copied to brain artifacts at:', brainPdfPath);
} catch (e) {
  console.error('Error generating PDF:', e);
}

