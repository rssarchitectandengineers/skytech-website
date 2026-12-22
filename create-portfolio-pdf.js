const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const QRCode = require('qrcode');

/**
 * Word-wraps text cleanly inside maxWidth so PDF lines never clip off-page or overlap.
 */
function wrapText(text, font, size, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawWrappedText(page, text, opts) {
  const { x, y, font, size, color, maxWidth, lineHeight = size + 3.5 } = opts;
  const lines = wrapText(text, font, size, maxWidth);
  lines.forEach((line, idx) => {
    page.drawText(line, { x, y: y - idx * lineHeight, size, font, color });
  });
  return y - lines.length * lineHeight;
}

function drawFooter(page, pageNum, totalPages, fontRegular, textMuted, width) {
  page.drawLine({
    start: { x: 50, y: 44 },
    end: { x: width - 50, y: 44 },
    color: rgb(0.88, 0.91, 0.95),
    thickness: 0.75,
  });
  page.drawText('The Skytech Structural Consultant   |   Govindam Tower, Kalwar Road, Jhotwara, Jaipur   |   https://theskytech.in', {
    x: 50,
    y: 28,
    size: 7.5,
    font: fontRegular,
    color: textMuted,
  });
  page.drawText(`Page ${pageNum} of ${totalPages}`, {
    x: width - 92,
    y: 28,
    size: 7.5,
    font: fontRegular,
    color: textMuted,
  });
}

async function generatePortfolio() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle('The Skytech Structural Consultant - Corporate Capability Profile & Portfolio');
  pdfDoc.setAuthor('The Skytech Structural Consultant, Jaipur');
  pdfDoc.setSubject('IS-Compliant RCC Structural Engineering, PEB Design, Value Engineering & NDT Audits');

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const primaryBlue = rgb(0.012, 0.412, 0.631); // #0369a1
  const darkNavy = rgb(0.043, 0.082, 0.137);    // #0b1523
  const skyCyan = rgb(0.22, 0.74, 0.97);        // #38bdf8
  const textDark = rgb(0.06, 0.09, 0.16);
  const textMuted = rgb(0.32, 0.39, 0.49);
  const bgLight = rgb(0.97, 0.985, 0.996);
  const borderLight = rgb(0.85, 0.90, 0.95);

  const A4 = [595.28, 841.89];
  const TOTAL_PAGES = 4;

  // Generate QR Code linking to https://theskytech.in/
  const qrPngBuffer = await QRCode.toBuffer('https://theskytech.in/', {
    width: 180,
    margin: 1,
    color: { dark: '#0b1523', light: '#ffffff' },
  });
  const qrImage = await pdfDoc.embedPng(qrPngBuffer);

  // =============================================================
  // PAGE 1: COVER PAGE & EXECUTIVE OVERVIEW
  // =============================================================
  const page1 = pdfDoc.addPage(A4);
  const { width, height } = page1.getSize();

  page1.drawRectangle({ x: 0, y: height - 10, width, height: 10, color: primaryBlue });
  page1.drawRectangle({ x: 0, y: height - 320, width, height: 310, color: darkNavy });

  // Blueprint grid accents
  for (let i = 45; i < width; i += 65) {
    page1.drawLine({
      start: { x: i, y: height - 320 },
      end: { x: i, y: height - 10 },
      color: rgb(0.09, 0.16, 0.25),
      thickness: 0.5,
    });
  }

  page1.drawText('THE SKYTECH', {
    x: 50,
    y: height - 92,
    size: 40,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page1.drawText('STRUCTURAL CONSULTANT', {
    x: 52,
    y: height - 120,
    size: 13.5,
    font: fontBold,
    color: skyCyan,
  });
  page1.drawText('QUALITY MATTERS   |   IS-COMPLIANT RCC & PEB ENGINEERING', {
    x: 52,
    y: height - 138,
    size: 9,
    font: fontRegular,
    color: rgb(0.78, 0.85, 0.92),
  });

  page1.drawLine({
    start: { x: 50, y: height - 158 },
    end: { x: 340, y: height - 158 },
    color: skyCyan,
    thickness: 2,
  });

  page1.drawText('CORPORATE CAPABILITY PROFILE &', {
    x: 50,
    y: height - 200,
    size: 15,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page1.drawText('STRUCTURAL ENGINEERING PORTFOLIO', {
    x: 50,
    y: height - 224,
    size: 17.5,
    font: fontBold,
    color: skyCyan,
  });
  drawWrappedText(
    page1,
    'Comprehensive Structural Design, 3D Finite Element Analysis, Value Re-Engineering & NDT Stability Audits across Rajasthan & India',
    { x: 50, y: height - 254, font: fontRegular, size: 10.5, color: rgb(0.85, 0.91, 0.96), maxWidth: width - 100, lineHeight: 14 }
  );

  // About Section
  page1.drawText('ABOUT THE SKYTECH STRUCTURAL CONSULTANT', {
    x: 50,
    y: height - 365,
    size: 13.5,
    font: fontBold,
    color: darkNavy,
  });

  const introParagraph =
    'The Skytech is a leading structural engineering consultancy headquartered in Jaipur, Rajasthan, delivering safe, optimized, and economical structural solutions across India. With 15+ years of engineering leadership and 500+ completed structural projects, our licensed Chartered Structural Engineers specialize in IS 456 RCC frames, structural steel, clear-span Pre-Engineered Buildings (PEB), Non-Destructive Testing (NDT), Form 2 Stability Certificates, and 3D FEM drawing optimization targeting potential steel savings of 7%-12% (project-specific, subject to load verification).';

  drawWrappedText(page1, introParagraph, {
    x: 50,
    y: height - 390,
    font: fontRegular,
    size: 10,
    color: textDark,
    maxWidth: width - 100,
    lineHeight: 15,
  });

  // 4 Key Achievement Metrics (100% synced with Live Website)
  const metricBoxY = height - 575;
  page1.drawRectangle({
    x: 50,
    y: metricBoxY,
    width: width - 100,
    height: 70,
    color: bgLight,
    borderColor: borderLight,
    borderWidth: 1,
  });

  const metrics = [
    { num: '15+ Years', label: 'Engineering Experience' },
    { num: '500+ Projects', label: 'Projects Completed' },
    { num: '7%-12%', label: 'Potential Steel Savings' },
    { num: '100% Code', label: 'IS Code Compliance' },
  ];

  metrics.forEach((m, idx) => {
    const colW = (width - 120) / 4;
    const xOffset = 62 + idx * colW;
    page1.drawText(m.num, { x: xOffset, y: metricBoxY + 42, size: 12.5, font: fontBold, color: primaryBlue });
    page1.drawText(m.label, { x: xOffset, y: metricBoxY + 20, size: 8, font: fontRegular, color: textMuted });
  });

  // Industrial & Urban Service Corridors Strip
  page1.drawRectangle({
    x: 50,
    y: metricBoxY - 82,
    width: width - 100,
    height: 62,
    color: rgb(0.94, 0.976, 1),
    borderColor: rgb(0.73, 0.9, 0.99),
    borderWidth: 1,
  });
  page1.drawText('JAIPUR HQ & REGIONAL ENGINEERING SERVICE CORRIDORS', {
    x: 62,
    y: metricBoxY - 36,
    size: 8.5,
    font: fontBold,
    color: primaryBlue,
  });
  drawWrappedText(
    page1,
    'Serving Sitapura Industrial Area, VKI Industrial Area, Mahindra World City, Neemrana, Bhiwadi, Chopanki, Khuskhera, Kishangarh, Ajmer, Sikar, Jodhpur, Udaipur, Kota, Bikaner & Delhi NCR.',
    { x: 62, y: metricBoxY - 52, font: fontRegular, size: 8.5, color: textDark, maxWidth: width - 124, lineHeight: 12 }
  );

  // Headquarters Bottom Banner + QR Code
  page1.drawRectangle({
    x: 50,
    y: 55,
    width: width - 100,
    height: 92,
    color: darkNavy,
  });

  page1.drawText('HEADQUARTERS & CONSULTATION CONTACT', {
    x: 65,
    y: 125,
    size: 9,
    font: fontBold,
    color: skyCyan,
  });
  page1.drawText('Phone / WhatsApp: +91-7737243812   |   Email: skytechjpr@gmail.com', {
    x: 65,
    y: 106,
    size: 9.2,
    font: fontRegular,
    color: rgb(1, 1, 1),
  });
  page1.drawText('Office: Govindam Tower, Kalwar Road, Jhotwara, Jaipur, Rajasthan 302012', {
    x: 65,
    y: 88,
    size: 9,
    font: fontRegular,
    color: rgb(0.88, 0.93, 0.98),
  });
  page1.drawText('Website: https://theskytech.in   |   Hours: Mon - Sat (9:00 AM - 7:30 PM)', {
    x: 65,
    y: 70,
    size: 8.5,
    font: fontBold,
    color: skyCyan,
  });

  // QR Code Box inside right side of bottom banner
  page1.drawRectangle({ x: width - 134, y: 65, width: 72, height: 72, color: rgb(1, 1, 1) });
  page1.drawImage(qrImage, { x: width - 130, y: 69, width: 64, height: 64 });

  // =============================================================
  // PAGE 2: CORE SERVICES SPECTRUM & IS CODES COMPLIANCE
  // =============================================================
  const page2 = pdfDoc.addPage(A4);
  page2.drawRectangle({ x: 0, y: height - 52, width, height: 52, color: darkNavy });
  page2.drawText('THE SKYTECH STRUCTURAL CONSULTANT', { x: 50, y: height - 32, size: 11.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('PORTFOLIO & SERVICE CATALOGUE', { x: width - 228, y: height - 32, size: 9.5, font: fontBold, color: skyCyan });

  page2.drawText('OUR 10 CORE STRUCTURAL ENGINEERING SERVICES', {
    x: 50,
    y: height - 86,
    size: 13.5,
    font: fontBold,
    color: primaryBlue,
  });

  const services = [
    { title: '1. RCC Structural Design', desc: 'Design of multi-storey foundations, shear walls, flat slabs & transfer girders strictly compliant with IS 456:2000 & IS 13920:2016.' },
    { title: '2. Steel Structure Design', desc: 'Heavy industrial sheds, portal frames, pipe racks, EOT crane girders & long-span trusses engineered to IS 800:2007.' },
    { title: '3. Building Cost Reduction (Approved Drawing Audit)', desc: '3D FEM stiffness-matrix modeling & SP 34 bar curtailment targeting potential steel savings of 7%-12% (project-specific load verification).' },
    { title: '4. Pre-Engineered Building (PEB) Design', desc: 'Clear-span industrial warehouses, logistics parks, factory sheds & cold storage using built-up tapered sections.' },
    { title: '5. Mild Steel (MS) Structural Frameworks', desc: 'Modular MS mezzanine extensions, industrial platforms, factory galleries, stair towers & utility canopies.' },
    { title: '6. Structural Audit & Non-Destructive Testing (NDT)', desc: 'Rebound Hammer, Ultrasonic Pulse Velocity (UPV), rebar covermeter scanning, carbonation & core strength testing.' },
    { title: '7. Structural Stability Certificate (Form 2 / Form B)', desc: 'Chartered Engineer inspections & statutory stability sign-off for JDA, RIICO, Nagar Nigam, factories & banks.' },
    { title: '8. Retrofitting & Structural Strengthening', desc: 'Seismic retrofitting, RCC column jacketing with micro-concrete, CFRP carbon-fiber wrapping & steel flange enhancement.' },
    { title: '9. Project Management Consultancy (PMC & QA/QC)', desc: 'Site supervision, Bar Bending Schedule (BBS) verification, slump & cube testing oversight & pour clearances.' },
    { title: '10. Geotechnical Soil Investigation & SBC Reports', desc: 'Borehole drilling, Standard Penetration Tests (SPT), Safe Bearing Capacity (SBC) & foundation recommendations.' },
  ];

  let servY = height - 110;
  services.forEach(s => {
    page2.drawRectangle({
      x: 50,
      y: servY - 46,
      width: width - 100,
      height: 54,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });
    page2.drawText(s.title, { x: 62, y: servY - 8, size: 9.8, font: fontBold, color: darkNavy });
    drawWrappedText(page2, s.desc, {
      x: 62,
      y: servY - 23,
      font: fontRegular,
      size: 8.3,
      color: textMuted,
      maxWidth: width - 124,
      lineHeight: 11,
    });
    servY -= 60;
  });

  // IS Codes Box cleanly wrapped
  page2.drawRectangle({
    x: 50,
    y: 64,
    width: width - 100,
    height: 62,
    color: rgb(0.95, 0.97, 0.99),
    borderColor: borderLight,
    borderWidth: 1,
  });
  page2.drawText('INDIAN STANDARD (IS) COMPLIANCE BENCHMARKS', {
    x: 62,
    y: 110,
    size: 9.5,
    font: fontBold,
    color: darkNavy,
  });
  drawWrappedText(
    page2,
    'IS 456:2000 (Plain & Reinforced Concrete)  |  IS 800:2007 (Steel Design)  |  IS 1893:2016 (Seismic Design Criteria)  |  IS 13920:2016 (Ductile Detailing)  |  IS 875 Part 1-5 (Loads & Wind Code)  |  IS 2950 & IS 2131 (Geotech)  |  NBC 2016',
    { x: 62, y: 95, font: fontRegular, size: 8, color: textMuted, maxWidth: width - 124, lineHeight: 11 }
  );

  drawFooter(page2, 2, TOTAL_PAGES, fontRegular, textMuted, width);

  // =============================================================
  // PAGE 3: KEY COMPLETED PROJECTS (100% SYNCED WITH LIVE WEBSITE)
  // =============================================================
  const page3 = pdfDoc.addPage(A4);
  page3.drawRectangle({ x: 0, y: height - 52, width, height: 52, color: darkNavy });
  page3.drawText('THE SKYTECH STRUCTURAL CONSULTANT', { x: 50, y: height - 32, size: 11.5, font: fontBold, color: rgb(1, 1, 1) });
  page3.drawText('COMPLETED PROJECTS PORTFOLIO', { x: width - 220, y: height - 32, size: 9.5, font: fontBold, color: skyCyan });

  page3.drawText('KEY COMPLETED PROJECTS (MATCHING LIVE WEBSITE SHOWCASE)', {
    x: 50,
    y: height - 84,
    size: 13,
    font: fontBold,
    color: primaryBlue,
  });
  page3.drawText('Representative sample from 500+ delivered residential, commercial, PEB industrial, institutional & infrastructure structures.', {
    x: 50,
    y: height - 101,
    size: 8.5,
    font: fontRegular,
    color: textMuted,
  });

  const projects = [
    {
      title: '1. Luxury Villas Design at National Highway',
      loc: 'Delhi / Jaipur',
      type: 'Residential Villa / Apartment',
      area: '10,000 sq ft',
      highlight: '5% Savings (up to Rs. 6 Lakhs)',
      specs: 'Framed RCC structural design with rebar curtailment and member-size value optimization for luxury residential construction.',
    },
    {
      title: '2. Overhead Highway RCC Foot Overbridge',
      loc: 'Tonk Road Highway Junction, Jaipur',
      type: 'Infrastructure',
      area: 'Span: 48 meters',
      highlight: 'Zero Rework with Precision BBS',
      specs: 'Municipal pedestrian infrastructure bridging a high-traffic 6-lane national highway corridor using composite steel-concrete girders on cylindrical RCC piers.',
    },
    {
      title: '3. RIICO Heavy PEB Industrial Shed',
      loc: 'Sitapura Industrial Area, Jaipur',
      type: 'Industrial (PEB)',
      area: '85,000 sq ft  |  Clear Height: 11.5m',
      highlight: '11.5% Tonnage Reduction via Built-Up Tapered Sections',
      specs: 'Custom engineered manufacturing plant featuring a 36-meter clear-span Pre-Engineered Steel Frame with integrated 15T EOT crane girders.',
    },
    {
      title: '4. Aravalli Greens Luxury Residential Villas',
      loc: 'Mansarovar Extension, Jaipur',
      type: 'Residential',
      area: '42,000 sq ft (12 Villas)  |  B+G+2 Floors',
      highlight: '8.4% Cement & Rebar Efficiency',
      specs: 'Gated luxury villa enclave engineered with monolithic RCC beam-column frames, flat plates, cantilevered balconies & column-free interiors.',
    },
    {
      title: '5. St. Xavier Modern Academic Campus',
      loc: 'Ajmer Road, Jaipur',
      type: 'Institutional',
      area: '120,000 sq ft  |  G+4 + Auditorium',
      highlight: '10.4% Material Savings on Framing',
      specs: 'Multi-storey campus serving 2,500 students with heavy RCC framing and long-span prestressed concrete auditorium beams.',
    },
    {
      title: '6. The Rajmahal Commercial Complex',
      loc: 'Jaipur, Rajasthan',
      type: 'Commercial',
      area: '145,000 sq ft  |  G+12 Floors',
      highlight: '9.6% Steel Optimization via 3D FEM Re-Engineering',
      specs: 'Landmark corporate & retail tower featuring earthquake-resistant RCC shear-wall frame, post-tensioned slabs & IS 13920 ductile detailing.',
    },
  ];

  let prjY = height - 122;
  projects.forEach(p => {
    const cardH = 92;
    page3.drawRectangle({
      x: 50,
      y: prjY - cardH + 10,
      width: width - 100,
      height: cardH,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });
    page3.drawRectangle({ x: 50, y: prjY - cardH + 10, width: 4, height: cardH, color: primaryBlue });

    page3.drawText(p.title, { x: 64, y: prjY - 6, size: 10.5, font: fontBold, color: darkNavy });
    page3.drawText(`${p.type}  |  Location: ${p.loc}  |  Area: ${p.area}`, {
      x: 64,
      y: prjY - 22,
      size: 8.2,
      font: fontBold,
      color: primaryBlue,
    });
    drawWrappedText(page3, p.specs, {
      x: 64,
      y: prjY - 38,
      font: fontRegular,
      size: 8.3,
      color: textMuted,
      maxWidth: width - 128,
      lineHeight: 11.5,
    });
    page3.drawText(`Key Outcome: ${p.highlight}`, {
      x: 64,
      y: prjY - 70,
      size: 8.2,
      font: fontBold,
      color: rgb(0.016, 0.471, 0.341), // #047857 WCAG emerald
    });

    prjY -= cardH + 13;
  });

  drawFooter(page3, 3, TOTAL_PAGES, fontRegular, textMuted, width);

  // =============================================================
  // PAGE 4: ENGINEERING WORKFLOW, DELIVERABLES & CONSULTATION CTA
  // =============================================================
  const page4 = pdfDoc.addPage(A4);
  page4.drawRectangle({ x: 0, y: height - 52, width, height: 52, color: darkNavy });
  page4.drawText('THE SKYTECH STRUCTURAL CONSULTANT', { x: 50, y: height - 32, size: 11.5, font: fontBold, color: rgb(1, 1, 1) });
  page4.drawText('METHODOLOGY & DELIVERABLES', { x: width - 215, y: height - 32, size: 9.5, font: fontBold, color: skyCyan });

  page4.drawText('OUR PROVEN 4-STEP ENGINEERING WORKFLOW', {
    x: 50,
    y: height - 88,
    size: 13.5,
    font: fontBold,
    color: primaryBlue,
  });

  const steps = [
    {
      num: 'STEP 01',
      title: 'Consultation & Architectural Plan Study',
      desc: 'Thorough review of architectural drawings, geotechnical soil SBC reports, site conditions, project budget & load criteria.',
    },
    {
      num: 'STEP 02',
      title: '3D FEM Analysis & Steel Optimization',
      desc: 'Full 3D Finite Element modeling in ETABS, STAAD.Pro & SAFE for gravity, wind & IS 1893 seismic loads plus value re-engineering.',
    },
    {
      num: 'STEP 03',
      title: 'Execution-Ready GFC Drawings & BBS',
      desc: 'Detailed Column Center-Line, Footing/Raft, Plinth, Slab Reinforcement drawings & Bar Bending Schedules (BBS) eliminating site ambiguity.',
    },
    {
      num: 'STEP 04',
      title: 'Site Inspection & Quality Vetting',
      desc: 'Pre-casting rebar, cover block & slump/cube verification audits, NDT evaluation, and Chartered Structural Engineer Form 2 sign-off.',
    },
  ];

  let stpY = height - 122;
  steps.forEach(st => {
    const boxH = 66;
    page4.drawRectangle({
      x: 50,
      y: stpY - boxH + 10,
      width: width - 100,
      height: boxH,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });
    page4.drawRectangle({ x: 62, y: stpY - 14, width: 62, height: 18, color: primaryBlue });
    page4.drawText(st.num, { x: 73, y: stpY - 9, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
    page4.drawText(st.title, { x: 136, y: stpY - 9, size: 10.5, font: fontBold, color: darkNavy });
    drawWrappedText(page4, st.desc, {
      x: 62,
      y: stpY - 28,
      font: fontRegular,
      size: 8.5,
      color: textMuted,
      maxWidth: width - 124,
      lineHeight: 12,
    });
    stpY -= boxH + 14;
  });

  // Standard Drawing & Audit Deliverables Box
  page4.drawText('TYPICAL TECHNICAL DELIVERABLE PACKAGES', {
    x: 50,
    y: stpY - 12,
    size: 12,
    font: fontBold,
    color: darkNavy,
  });

  const deliverables = [
    '• 01. Complete GFC Drawing Set: Excavation, Column Center-Line, Footing/Raft, Plinth & Floor Beam/Slab Schedules (AutoCAD DWG + Signed PDF).',
    '• 02. Bar Bending Schedule (BBS) Package: Bar-by-bar cutting lengths, Ld/lap zones, dia-wise tonnage (MT/kg) & 3D FEM curtailment sheets.',
    '• 03. Statutory Structural Stability Certificate: Licensed Engineer Form 2 / NBC 2016 safety reports & NDT readings for JDA, RIICO, Nagar Nigam & Banks.',
  ];

  let delY = stpY - 34;
  deliverables.forEach(d => {
    delY = drawWrappedText(page4, d, {
      x: 55,
      y: delY,
      font: fontRegular,
      size: 8.8,
      color: textDark,
      maxWidth: width - 110,
      lineHeight: 12.5,
    });
    delY -= 8;
  });

  // Final Call to Action Banner + QR Code
  page4.drawRectangle({
    x: 50,
    y: 72,
    width: width - 100,
    height: 112,
    color: darkNavy,
  });
  page4.drawText('REQUEST A STRUCTURAL CONSULTATION OR SECOND-OPINION AUDIT', {
    x: 65,
    y: 162,
    size: 9.8,
    font: fontBold,
    color: skyCyan,
  });
  drawWrappedText(
    page4,
    'Share your architectural plans or approved GFC drawings for an independent 3D FEM structural check or new project proposal.',
    { x: 65, y: 144, font: fontRegular, size: 8.8, color: rgb(1, 1, 1), maxWidth: width - 220, lineHeight: 12.5 }
  );
  page4.drawText('Call / WhatsApp: +91-7737243812   |   Email: skytechjpr@gmail.com', {
    x: 65,
    y: 108,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page4.drawText('HQ: Govindam Tower, Kalwar Road, Jhotwara, Jaipur, Rajasthan 302012', {
    x: 65,
    y: 90,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.85, 0.9, 0.95),
  });

  page4.drawRectangle({ x: width - 138, y: 84, width: 78, height: 78, color: rgb(1, 1, 1) });
  page4.drawImage(qrImage, { x: width - 134, y: 88, width: 70, height: 70 });

  drawFooter(page4, 4, TOTAL_PAGES, fontRegular, textMuted, width);

  const pdfBytes = await pdfDoc.save();

  // Write to all 3 locations (Root, assets/docs, and public/ so Vite dist & static server stay identical)
  fs.writeFileSync(path.join(__dirname, 'SkyTech-Structural-Consultancy-Portfolio.pdf'), pdfBytes);
  fs.writeFileSync(path.join(__dirname, 'assets', 'docs', 'SkyTech-Structural-Consultancy-Portfolio.pdf'), pdfBytes);
  fs.writeFileSync(path.join(__dirname, 'public', 'SkyTech-Structural-Consultancy-Portfolio.pdf'), pdfBytes);
  console.log('Portfolio PDF (4 pages) successfully generated across root, assets/docs, and public!');
}

generatePortfolio().catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
