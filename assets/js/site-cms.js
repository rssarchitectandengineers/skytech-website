/**
 * The Skytech - Dynamic Site CMS & Modular Page Builder Runtime
 * Enables drag & drop section reordering, real-time visual customizer, and cloud sync via Supabase.
 * Zero-dependency, ultra-lightweight, 100% Mobile & Desktop friendly.
 */

const SUPABASE_STORAGE_CONFIG_URL = 'https://fzfdddlkclluqpiyjrtx.supabase.co/storage/v1/object/public/skytech-media/site-cms-config.json';

export const DEFAULT_SITE_CMS_CONFIG = {
  version: 1,
  updatedAt: new Date().toISOString(),
  business: {
    primaryPhone: '+91-7737243812',
    phoneRaw: '917737243812',
    email: 'skytechjpr@gmail.com',
    whatsapp: '917737243812',
    address: 'Govindam Tower, Kalwar Road, Jhotwara, Jaipur, Rajasthan 302012',
    experienceYears: '15+',
    projectsCount: '500+',
    steelSavings: '7%–12%'
  },
  socialIcons: {
    youtube: true,
    facebook: true,
    instagram: true,
    whatsapp: true,
    floatingWhatsapp: true
  },
  announcement: {
    enabled: false,
    text: '⚡ Free Structural Drawing Vetting & Steel Optimization Audit for Jaipur Projects',
    linkText: 'Claim Free Audit →',
    linkUrl: 'contact.html'
  },
  seo: {
    home: {
        metaTitle: 'The Skytech | Structural Consultant in Jaipur (RCC & PEB)',
        metaDesc: 'Chartered Structural Engineers in Jaipur for IS 456 RCC, PEB sheds, NDT audits & potential steel savings of 7%–12% (project-specific).'
      },
      services: {
        metaTitle: 'Structural Engineering Services Jaipur | The Skytech',
        metaDesc: 'Complete structural consultancy in Jaipur: 3D ETABS/STAAD modeling, RCC & PEB sheds, forensic NDT audits & statutory IS-code stability reports.'
      },
      projects: {
        metaTitle: 'Structural Engineering Projects Jaipur | The Skytech',
        metaDesc: 'Explore completed commercial high-rises, industrial PEB sheds, luxury villas & infrastructure across Jaipur & Rajasthan with potential steel savings of 7%–12%.'
      },
      blog: {
        metaTitle: 'Structural Engineering Blog & IS Guides | The Skytech',
        metaDesc: 'Expert IS 456 & IS 1893 structural design guides, 3D FEM value engineering case studies & PEB cost comparisons by The Skytech.'
      },
      contact: {
        metaTitle: 'Contact The Skytech Jaipur | Structural Consultant',
        metaDesc: 'Book a free structural drawing audit, site inspection, or project consultation with licensed engineers at The Skytech Jaipur. Call +91-7737243812.'
      }
  },
  hero: {
    tagline: 'Leading Structural Engineering Consultants in Jaipur',
    headline: 'Potential Steel Savings of 7%–12% Through Structural Design Optimization',
    description: 'Licensed Chartered Structural Engineers delivering IS-compliant RCC frames, high-span PEB industrial structures, and drawing value re-engineering across Rajasthan.',
    primaryBtnText: 'Get Free Drawing Audit',
    primaryBtnUrl: 'contact.html',
    secondaryBtnText: 'Explore Projects',
    secondaryBtnUrl: 'projects.html'
  },
  stats: [
    { id: 'stat-exp', number: '15+', label: 'Years Experience' },
    { id: 'stat-projects', number: '500+', label: 'Projects Completed' },
    { id: 'stat-savings', number: '7%–12%', label: 'Potential Steel Savings' },
    { id: 'stat-compliance', number: '100%', label: 'IS Code Compliance' }
  ],
  // Default homepage section order and visibility
  sectionOrder: [
    { id: 'hero', name: 'Hero 3D Showcase Banner', icon: '🖼️', visible: true },
    { id: 'seo-overview', name: 'SEO Overview & Services Strip', icon: '⚡', visible: true },
    { id: 'hero-stats', name: 'Key Achievements & Stats Counters', icon: '📊', visible: true },
    { id: 'about', name: 'About The Skytech & Leadership', icon: '🏛️', visible: true },
    { id: 'services', name: 'Core Engineering Expertise Grid', icon: '🛠️', visible: true },
    { id: 'projects', name: 'Featured Projects Showcase', icon: '🏗️', visible: true },
    { id: 'why-choose-us', name: 'Why Choose The Skytech & Workflow', icon: '⭐', visible: true },
    { id: 'blog', name: 'Technical Engineering Blog Feed', icon: '✍️', visible: true },
    { id: 'faq', name: 'Frequently Asked Questions (FAQ)', icon: '❓', visible: true }
  ]
};

/**
 * Hydrates the DOM based on CMS Configuration
 */
export function applySiteCmsConfig(config) {
  if (!config) return;

  // 1. Reorder & Toggle Sections on Homepage (without moving DOM nodes unnecessarily)
  const mainContent = document.querySelector('main');
  if (mainContent && Array.isArray(config.sectionOrder)) {
    const resolvedSections = [];
    config.sectionOrder.forEach(secItem => {
      let secEl = document.getElementById(secItem.id);
      if (!secEl && secItem.id === 'hero-stats') {
        secEl = document.querySelector('.hero-stats-section');
      }
      if (secEl && secEl.parentElement === mainContent) {
        const targetDisplay = secItem.visible === false ? 'none' : '';
        if (secEl.style.display !== targetDisplay) {
          secEl.style.display = targetDisplay;
        }
        resolvedSections.push(secEl);
      }
    });

    // Only reorder DOM nodes if actual order differs from configured order
    const currentSections = Array.from(mainContent.children).filter(el => resolvedSections.includes(el));
    const needsReorder = resolvedSections.length === currentSections.length &&
      resolvedSections.some((el, idx) => currentSections[idx] !== el);
    if (needsReorder) {
      resolvedSections.forEach(secEl => mainContent.appendChild(secEl));
    }
  }

  // 2. Hydrate Global Business Contact Info
  if (config.business) {
    const { primaryPhone, phoneRaw, email, whatsapp, address } = config.business;

    // Update all tel: links safely (preserve SVG icons & tooltips)
    if (primaryPhone || phoneRaw) {
      const cleanRaw = phoneRaw || primaryPhone.replace(/[^0-9]/g, '');
      document.querySelectorAll('a[href^="tel:"]').forEach(el => {
        el.href = `tel:+${cleanRaw}`;

        // Icon-only floating or social circle buttons: only update tooltip/aria-label, never innerText
        if (el.classList.contains('floating-btn') || el.classList.contains('social-circle-link')) {
          const tip = el.querySelector('.floating-btn-tooltip');
          if (tip && primaryPhone) tip.textContent = `Call ${primaryPhone}`;
          return;
        }

        // Links containing an SVG icon + span text
        if (el.querySelector('svg')) {
          const labelSpan = Array.from(el.querySelectorAll('span')).find(sp =>
            !sp.classList.contains('floating-btn-tooltip') &&
            (sp.textContent.includes('7737243812') || sp.textContent.includes('+91'))
          );
          if (labelSpan && primaryPhone) {
            labelSpan.textContent = labelSpan.textContent.trim().startsWith('Call') ? `Call ${primaryPhone}` : primaryPhone;
          }
          return;
        }

        if (primaryPhone && (el.textContent.includes('7737243812') || el.textContent.includes('+91'))) {
          el.textContent = primaryPhone;
        }
      });
    }

    // Update all WhatsApp links
    if (whatsapp) {
      const waNumber = whatsapp.replace(/[^0-9]/g, '');
      document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]').forEach(el => {
        try {
          const url = new URL(el.href);
          const textParam = url.searchParams.get('text') || '';
          el.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(textParam || 'Hello Skytech Team, I need structural consultation.')}`;
        } catch (e) {}
      });
    }

    // Update all mailto: links safely (preserve SVG icons)
    if (email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
        el.href = `mailto:${email}`;
        if (el.classList.contains('floating-btn') || el.classList.contains('social-circle-link')) {
          return;
        }
        if (el.querySelector('svg')) {
          const labelSpan = Array.from(el.querySelectorAll('span')).find(sp => sp.textContent.includes('@'));
          if (labelSpan) labelSpan.textContent = email;
          return;
        }
        if (el.textContent.includes('@')) {
          el.textContent = email;
        }
      });
    }

    // Update all [data-cms-address] elements & JSON-LD PostalAddress when changed via Admin CMS
    if (address && address.trim()) {
      const cleanAddr = address.trim();
      document.querySelectorAll('[data-cms-address]').forEach(el => {
        el.textContent = cleanAddr;
      });
      document.querySelectorAll('.map-container-frame iframe').forEach(frame => {
        const expected = 'https://maps.google.com/maps?q=' + encodeURIComponent(cleanAddr) + '&t=&z=15&ie=UTF8&iwloc=&output=embed';
        if (frame.getAttribute('src') !== expected) {
          frame.setAttribute('src', expected);
        }
      });
      document.querySelectorAll('script[type="application/ld+json"]').forEach(sc => {
        try {
          const parsed = JSON.parse(sc.textContent);
          let modified = false;
          const visit = (node) => {
            if (!node || typeof node !== 'object') return;
            if (node['@type'] === 'PostalAddress') {
              const pinMatch = cleanAddr.match(/\b(\d{6})\b/);
              if (pinMatch) node.postalCode = pinMatch[1];
              node.streetAddress = cleanAddr.replace(/,?\s*Jaipur.*$/i, '').trim() || cleanAddr;
              modified = true;
            }
            Object.values(node).forEach(visit);
          };
          visit(parsed);
          if (modified) sc.textContent = JSON.stringify(parsed);
        } catch (e) {}
      });
    }
  }

  // 2b. Toggle Social Media Icons (Header Top Bar, Footer & Floating WhatsApp)
  const socialCfg = Object.assign({}, DEFAULT_SITE_CMS_CONFIG.socialIcons, config.socialIcons || {});
  const toggleSocialMatches = (selector, visible) => {
    document.querySelectorAll(selector).forEach(el => {
      el.style.display = visible === false ? 'none' : '';
    });
  };
  toggleSocialMatches('a.social-circle-link[aria-label="YouTube"], a.social-circle-link[title="YouTube"], a.social-circle-link[href*="youtube.com"]', socialCfg.youtube);
  toggleSocialMatches('a.social-circle-link[aria-label="Facebook"], a.social-circle-link[title="Facebook"], a.social-circle-link[href*="facebook.com"]', socialCfg.facebook);
  toggleSocialMatches('a.social-circle-link[aria-label="Instagram"], a.social-circle-link[title="Instagram"], a.social-circle-link[href*="instagram.com"]', socialCfg.instagram);
  toggleSocialMatches('a.social-circle-link.top-wa-circle, a.social-circle-link[aria-label="WhatsApp"], a.social-circle-link[title="WhatsApp"]', socialCfg.whatsapp);
  toggleSocialMatches('.floating-whatsapp', socialCfg.floatingWhatsapp);

  // Hide empty wrapper rows when all child icons are hidden (keeps header/footer tidy on Mobile & Desktop)
  document.querySelectorAll('.top-bar-right').forEach(container => {
    const icons = Array.from(container.querySelectorAll('.social-circle-link'));
    if (icons.length > 0) {
      const anyVisible = icons.some(el => el.style.display !== 'none');
      container.style.display = anyVisible ? '' : 'none';
    }
  });
  document.querySelectorAll('footer').forEach(footer => {
    const sampleLink = footer.querySelector('.social-circle-link');
    if (sampleLink && sampleLink.parentElement) {
      const wrap = sampleLink.parentElement;
      const icons = Array.from(wrap.querySelectorAll('.social-circle-link'));
      const anyVisible = icons.some(el => el.style.display !== 'none');
      wrap.style.display = anyVisible ? 'flex' : 'none';
    }
  });

  // 3. Hydrate Hero Section
  if (config.hero) {
    const heroTitle = document.querySelector('.hero-clean-title, .hero-slide-title');
    if (heroTitle && config.hero.headline) {
      heroTitle.innerText = config.hero.headline;
    }
    const heroDesc = document.querySelector('.hero-clean-desc, .hero-slide-desc');
    if (heroDesc && config.hero.description) {
      heroDesc.innerText = config.hero.description;
    }
    const heroTag = document.querySelector('.hero-badge, .hero-tagline');
    if (heroTag && config.hero.tagline) {
      heroTag.innerText = config.hero.tagline;
    }
  }

  // 4. Hydrate Stats Counters
  if (Array.isArray(config.stats)) {
    const statCards = document.querySelectorAll('.hero-stat-card');
    config.stats.forEach((st, idx) => {
      if (statCards[idx]) {
        const numEl = statCards[idx].querySelector('.hero-stat-number, .stat-number');
        if (numEl && st.number) numEl.innerText = st.number;
        const lblEl = statCards[idx].querySelector('.hero-stat-label, .stat-label');
        if (lblEl && st.label) lblEl.innerText = st.label;
      }
    });
  }

  // 5. Hydrate Top Announcement Bar
  if (config.announcement) {
    let barEl = document.getElementById('skytechAnnouncementBar');
    if (config.announcement.enabled) {
      if (!barEl) {
        barEl = document.createElement('div');
        barEl.id = 'skytechAnnouncementBar';
        barEl.style.cssText = 'background: linear-gradient(90deg, #0284c7, #0369a1); color: #ffffff; padding: 0.45rem 1rem; font-size: 0.85rem; text-align: center; font-weight: 600; position: relative; z-index: 10001; display: flex; align-items: center; justify-content: center; gap: 0.75rem; flex-wrap: wrap;';
        document.body.prepend(barEl);
      }
      barEl.style.display = 'flex';
      barEl.innerHTML = `
        <span>${config.announcement.text}</span>
        ${config.announcement.linkText ? `<a href="${config.announcement.linkUrl || 'contact.html'}" style="color: #fef08a; text-decoration: underline; font-weight: 700;">${config.announcement.linkText}</a>` : ''}
      `;
    } else if (barEl) {
      barEl.style.display = 'none';
    }
  }

  // 6. Hydrate SEO Meta Tags strictly on managed CMS routes (never overwrite dedicated service/blog/gallery pages)
  if (config.seo) {
    const path = window.location.pathname.toLowerCase();
    let pageKey = null;
    if (path === '/' || path === '' || /\/index\.html$/.test(path)) pageKey = 'home';
    else if (/\/services\.html$/.test(path)) pageKey = 'services';
    else if (/\/projects\.html$/.test(path)) pageKey = 'projects';
    else if (/\/blog\.html$/.test(path)) pageKey = 'blog';
    else if (/\/contact\.html$/.test(path)) pageKey = 'contact';

    const pageSeo = pageKey && config.seo[pageKey]
      ? config.seo[pageKey]
      : (pageKey === 'home' && config.seo.metaTitle ? { metaTitle: config.seo.metaTitle, metaDesc: config.seo.metaDesc } : null);

    if (pageSeo) {
      if (pageSeo.metaTitle) {
        document.title = pageSeo.metaTitle;
        const ogTitle = document.getElementById('ogTitle') || document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', pageSeo.metaTitle);
        const twTitle = document.getElementById('twTitle') || document.querySelector('meta[name="twitter:title"]');
        if (twTitle) twTitle.setAttribute('content', pageSeo.metaTitle);
      }
      if (pageSeo.metaDesc) {
        const mDesc = document.getElementById('metaDesc') || document.querySelector('meta[name="description"]');
        if (mDesc) mDesc.setAttribute('content', pageSeo.metaDesc);
        const ogDesc = document.getElementById('ogDesc') || document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', pageSeo.metaDesc);
        const twDesc = document.getElementById('twDesc') || document.querySelector('meta[name="twitter:description"]');
        if (twDesc) twDesc.setAttribute('content', pageSeo.metaDesc);
      }
    }
  }
}

/**
 * Initializes Site CMS runtime on any page
 */
export async function initSiteCms() {
  // 1. Register Live Preview listener immediately (before async network calls)
  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKYTECH_CMS_PREVIEW_UPDATE') {
      applySiteCmsConfig(event.data.config);
    }
  });

  // 2. Instant Cached Load from localStorage (Zero Latency)
  let activeConfig = null;
  try {
    const cached = localStorage.getItem('skytech_site_cms_config');
    if (cached) {
      activeConfig = JSON.parse(cached);
      applySiteCmsConfig(activeConfig);
    }
  } catch (e) {
    console.warn('CMS localStorage notice:', e);
  }

  // 3. Fetch Latest Cloud Configuration from Supabase Storage (Async Sync)
  try {
    const res = await fetch(`${SUPABASE_STORAGE_CONFIG_URL}?v=${Date.now()}`);
    if (res.ok) {
      const cloudConfig = await res.json();
      if (cloudConfig && typeof cloudConfig === 'object') {
        localStorage.setItem('skytech_site_cms_config', JSON.stringify(cloudConfig));
        applySiteCmsConfig(cloudConfig);
      }
    }
  } catch (err) {
    // If offline or network issue, fallback is already rendered
    console.log('Site CMS cloud load notice (using fallback):', err.message);
  }
}

