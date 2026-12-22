/**
 * The Skytech Structural Consultant - Main Interactive Logic
 * Quality Matters | Jaipur, Rajasthan
 */

import { initSiteCms } from './site-cms.js';

document.addEventListener('DOMContentLoaded', () => {
  // Normalize direct /index.html hits to clean root "/" in address bar (preserves query & hash; keeps admin preview intact)
  if (
    window.location.protocol !== 'file:' &&
    /\/index\.html$/i.test(window.location.pathname) &&
    !window.location.search.includes('preview=') &&
    typeof window.history?.replaceState === 'function'
  ) {
    const cleanRoot = (window.location.pathname.replace(/index\.html$/i, '') || '/') + window.location.search + window.location.hash;
    window.history.replaceState(null, '', cleanRoot);
  }
  initSiteCms();
  initStickyHeader();
  initMobileNav();
  initHeroSlider();
  initBlogSlider();
  initBackToTop();
  initHistoryBackSupport();
  initCopyButtons();
  initSmartContactActions();
  initConsultationPopup();
  initConsultationForms();
  initProjectFilters();
  initProjectModal();
  initServiceModal();
  initStatsCounter();
  initSmoothScroll();
  initFaqAccordion();
  initServiceHashNavigation();
  initServiceLocationsTabs();
  initInstantPagePrefetch();
  initPortfolioLeadGate();
  initAboutVideoPlayer();
});

/* -------------------------------------------------------------
 * 1. Sticky Header & Scroll Effects
 * ------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* -------------------------------------------------------------
 * 2. Mobile Navigation Toggle (Accordion with default collapsed state)
 * ------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const dropdownParents = document.querySelectorAll('.has-dropdown');

  if (!mainNav) return;

  // By default on mobile, always keep Services dropdown collapsed
  const collapseAllDropdowns = () => {
    dropdownParents.forEach(dp => dp.classList.remove('expanded'));
  };

  collapseAllDropdowns();

  const openDrawer = (pushHistory = true) => {
    mainNav.classList.add('mobile-active');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    collapseAllDropdowns();
    if (pushHistory && !(history.state && history.state.mobileMenu)) {
      try { history.pushState({ mobileMenu: true }, ''); } catch (e) {}
    }
  };

  const closeDrawer = (popHistory = true) => {
    if (!mainNav.classList.contains('mobile-active')) return;
    mainNav.classList.remove('mobile-active');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    collapseAllDropdowns();
    const remainingModal = document.querySelector('.modal-overlay.active, .dte-lightbox.active');
    if (!remainingModal) {
      document.body.style.overflow = '';
    }
    if (popHistory && history.state && history.state.mobileMenu) {
      window.history.back();
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mainNav.classList.contains('mobile-active')) {
        closeDrawer(true);
      } else {
        openDrawer(true);
      }
    });
  }

  // Handle drawer top close button (X)
  document.addEventListener('click', (e) => {
    const dClose = e.target.closest('.drawer-close-btn');
    if (dClose) {
      e.preventDefault();
      e.stopPropagation();
      closeDrawer(true);
    }
  });

  // Handle nav link clicks
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const parent = link.closest('.has-dropdown');
      // If user taps specifically on Services parent on mobile, toggle collapse
      if (parent && window.innerWidth <= 991 && (e.target === link || link.contains(e.target))) {
        e.preventDefault();
        parent.classList.toggle('expanded');
        return;
      }
      // When tapping other navigation links (Home, Projects, Blog, Contact),
      // allow normal link navigation, collapse dropdown and clean up drawer class
      collapseAllDropdowns();
      mainNav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    });
  });

  // Also support tapping the dropdown arrow directly
  document.querySelectorAll('.dropdown-arrow').forEach(arrow => {
    arrow.addEventListener('click', (e) => {
      const parent = arrow.closest('.has-dropdown');
      if (parent && window.innerWidth <= 991) {
        e.preventDefault();
        e.stopPropagation();
        parent.classList.toggle('expanded');
      }
    });
  });

  // Handle individual dropdown service items:
  // Allow natural navigation to services.html#<service-id>
  const serviceItems = document.querySelectorAll('.dropdown-service-item');
  serviceItems.forEach(item => {
    item.addEventListener('click', () => {
      collapseAllDropdowns();
      mainNav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    });
  });

  // Multi-Level Hierarchy Dropdown Interaction (Scoped per .hierarchy-dropdown: Engineering Expertise & Drawing to Execution)
  const hierarchyContainers = document.querySelectorAll('.hierarchy-dropdown');

  hierarchyContainers.forEach(dropdownEl => {
    const groups = dropdownEl.querySelectorAll('.hierarchy-cat-group');
    if (!groups.length) return;

    const checkContainerDesktopHierarchy = () => {
      if (window.innerWidth > 991) {
        const anyActive = Array.from(groups).some(g => g.classList.contains('active'));
        if (!anyActive) {
          groups[0].classList.add('active');
        }
      } else {
        groups.forEach(g => g.classList.remove('active'));
      }
    };

    checkContainerDesktopHierarchy();
    window.addEventListener('resize', checkContainerDesktopHierarchy);

    groups.forEach(group => {
      group.addEventListener('mouseenter', () => {
        if (window.innerWidth > 991) {
          groups.forEach(g => g.classList.remove('active'));
          group.classList.add('active');
        }
      });

      const catHeader = group.querySelector('.hierarchy-cat-header');
      if (catHeader) {
        catHeader.addEventListener('click', (e) => {
          if (window.innerWidth <= 991) {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = group.classList.contains('mobile-open');
            groups.forEach(g => {
              g.classList.remove('mobile-open');
              g.classList.remove('active');
            });
            if (!isOpen) {
              group.classList.add('mobile-open');
            }
          }
        });
      }
    });
  });

  // Tapping any hierarchy sub-link closes mobile drawer and allows normal navigation
  document.querySelectorAll('.hierarchy-sub-link').forEach(subLink => {
    subLink.addEventListener('click', () => {
      collapseAllDropdowns();
      mainNav.classList.remove('mobile-active');
      document.body.style.overflow = '';
    });
  });

  // Tap outside menu closes drawer
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 991 && mainNav.classList.contains('mobile-active')) {
      if (!mainNav.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
        closeDrawer(true);
      }
    }
  });

  // Sync drawer open/closed state cleanly with history state (without polluting URLs with #menu)
  const syncDrawerWithState = () => {
    if (window.innerWidth <= 991) {
      collapseAllDropdowns();
      if (history.state && history.state.mobileMenu) {
        openDrawer(false);
      } else {
        closeDrawer(false);
      }
    }
  };

  window.addEventListener('popstate', syncDrawerWithState);
  window.addEventListener('pageshow', () => {
    collapseAllDropdowns();
    if (!(history.state && history.state.mobileMenu)) {
      closeDrawer(false);
      if (!document.querySelector('.modal-overlay.active, .dte-lightbox.active')) {
        document.body.style.overflow = '';
      }
    }
  });
}

/* ----------
 * Back to Top (Scroll to Top) Floating Button Logic
 * ------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  const handleScroll = () => {
    if (window.scrollY > 250) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* -------------------------------------------------------------
 * Mobile Browser Back Button & History Navigation Handler
 * Prevents mobile back button from exiting the website when a
 * modal is open.
 * ------------------------------------------------------------- */
function initHistoryBackSupport() {
  window.addEventListener('popstate', () => {
    // If any modal is active, close it!
    const activeModal = document.querySelector('.modal-overlay.active');
    if (activeModal) {
      activeModal.classList.remove('active');
      const mainNav = document.querySelector('.main-nav.mobile-active');
      if (!mainNav) document.body.style.overflow = '';
      if (activeModal.id === 'consultationPopupModal') {
        sessionStorage.setItem('skytech_consultation_dismissed', 'true');
      }
      return;
    }
  });
}

/* -------------------------------------------------------------
 * 3. Copy Contact Info (Phone & Email) with Toast & Fallback
 * ------------------------------------------------------------- */
function initCopyButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-badge-btn, .btn-copy-contact, [data-copy]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const textToCopy = btn.getAttribute('data-copy');
    if (!textToCopy) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        fallbackCopyText(textToCopy);
      });
    } else {
      fallbackCopyText(textToCopy);
    }
  });
}

function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(`Copied to clipboard: ${text}`);
  } catch (err) {
    showToast(`Copied: ${text}`);
  }
  document.body.removeChild(textArea);
}

function showToast(message) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* -------------------------------------------------------------
 * 4. Consultation Popup Modal (Auto-open once per session & Global Delegation)
 * ------------------------------------------------------------- */
function initConsultationPopup() {
  const popupModal = document.getElementById('consultationPopupModal');
  if (!popupModal) return;

  const closeBtns = popupModal.querySelectorAll('.close-modal-btn');

  // Non-intrusive trigger: never block on initial page load.
  // Open once per session after 20s delay OR 50% scroll depth engagement (after >= 8s on page).
  const isBlogReader = window.location.pathname.includes('blog-post.html');
  let autoPopupDone = Boolean(sessionStorage.getItem('skytech_consultation_dismissed'));
  const loadedAt = Date.now();
  let delayTimer = null;

  const cleanupAutoTriggers = () => {
    if (delayTimer) {
      clearTimeout(delayTimer);
      delayTimer = null;
    }
    window.removeEventListener('scroll', onScrollEngage);
    document.removeEventListener('mouseleave', onExitIntent);
  };

  const triggerNonIntrusivePopup = () => {
    if (autoPopupDone || sessionStorage.getItem('skytech_consultation_dismissed')) return;
    if (
      popupModal.classList.contains('active') ||
      document.querySelector('.modal-overlay.active, .dte-lightbox.active, .main-nav.mobile-active')
    ) return;
    autoPopupDone = true;
    cleanupAutoTriggers();
    openModal(popupModal);
  };

  const onScrollEngage = () => {
    const minWait = 8000;
    const minScrollRatio = 0.50;
    if (autoPopupDone || (Date.now() - loadedAt) < minWait) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if ((window.scrollY / maxScroll) >= minScrollRatio) {
      triggerNonIntrusivePopup();
    }
  };

  const onExitIntent = (e) => {
    if (autoPopupDone || (Date.now() - loadedAt) < 8000) return;
    if (e.clientY <= 0) {
      triggerNonIntrusivePopup();
    }
  };

  if (!autoPopupDone && !isBlogReader) {
    delayTimer = setTimeout(triggerNonIntrusivePopup, 20000);
    window.addEventListener('scroll', onScrollEngage, { passive: true });
    document.addEventListener('mouseleave', onExitIntent);
  }

  // Global Click Event Delegation for [data-open-consultation]
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-consultation]');
    if (trigger) {
      e.preventDefault();
      autoPopupDone = true;
      cleanupAutoTriggers();
      
      // If AI Assistant is currently open, close it
      const aiWidget = document.getElementById('aiAssistantWidget');
      if (aiWidget && aiWidget.classList.contains('active')) {
        aiWidget.classList.remove('active');
      }

      // If service is specified via data-service attribute, pre-select it
      const serviceVal = trigger.getAttribute('data-service');
      if (serviceVal) {
        const serviceSelect = popupModal.querySelector('[name="service"]');
        if (serviceSelect) {
          for (let i = 0; i < serviceSelect.options.length; i++) {
            if (serviceSelect.options[i].value.toLowerCase().includes(serviceVal.toLowerCase()) || 
                serviceSelect.options[i].text.toLowerCase().includes(serviceVal.toLowerCase())) {
              serviceSelect.selectedIndex = i;
              break;
            }
          }
        }
      }

      openModal(popupModal);
    }
  });

  // Close triggers
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(popupModal);
      sessionStorage.setItem('skytech_consultation_dismissed', 'true');
    });
  });

  // Click outside to close
  popupModal.addEventListener('click', (e) => {
    if (e.target === popupModal) {
      closeModal(popupModal);
      sessionStorage.setItem('skytech_consultation_dismissed', 'true');
    }
  });

  // Escape key listener for accessible dismissal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-overlay.active');
      if (activeModal) {
        closeModal(activeModal);
        if (activeModal.id === 'consultationPopupModal') {
          sessionStorage.setItem('skytech_consultation_dismissed', 'true');
        }
      }
    }
  });
}

function openModal(modal) {
  if (!modal) return;
  const openDrawerEl = document.querySelector('.main-nav.mobile-active');
  const hadOpenDrawer = Boolean(openDrawerEl);
  if (openDrawerEl) {
    openDrawerEl.classList.remove('mobile-active');
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.has-dropdown.expanded').forEach(dp => dp.classList.remove('expanded'));
  }
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  try {
    if (hadOpenDrawer && window.history.state && window.history.state.mobileMenu) {
      window.history.replaceState({ modalOpen: true, modalId: modal.id }, '');
    } else {
      window.history.pushState({ modalOpen: true, modalId: modal.id }, '');
    }
  } catch (err) {}
}

function closeModal(modal, triggerHistory = true) {
  if (!modal) return;
  modal.classList.remove('active');
  const remainingModal = document.querySelector('.modal-overlay.active');
  const mainNav = document.querySelector('.main-nav.mobile-active');
  if (!remainingModal && !mainNav) {
    document.body.style.overflow = '';
  }
  if (triggerHistory && window.history.state && window.history.state.modalOpen) {
    try {
      window.history.back();
    } catch (err) {}
  }
}

/* -------------------------------------------------------------
 * 5. Consultation Forms Validation & Submission
 * ------------------------------------------------------------- */
function initConsultationForms() {
  const forms = document.querySelectorAll('.consultation-enquiry-form');

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('[name="fullName"]');
      const countryCode = form.querySelector('[name="countryCode"]') ? form.querySelector('[name="countryCode"]').value : '+91';
      const phoneInput = form.querySelector('[name="phone"]');
      const emailInput = form.querySelector('[name="email"]');
      const serviceSelect = form.querySelector('[name="service"]');
      const detailsInput = form.querySelector('[name="details"]');

      // Validation: Full Name
      if (!nameInput || !nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showToast('Please enter your full name (minimum 2 characters).');
        if (nameInput) nameInput.focus();
        return;
      }

      // Validation: Phone Number
      const phoneRegex = /^[0-9]{8,14}$/;
      const cleanPhone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
      if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
        showToast('Please enter a valid phone number (at least 10 digits).');
        if (phoneInput) phoneInput.focus();
        return;
      }

      // Validation: Email (Optional, but validate if provided)
      const emailVal = emailInput && emailInput.value.trim() ? emailInput.value.trim() : '';
      if (emailVal) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
          showToast('Please enter a valid email address.');
          emailInput.focus();
          return;
        }
      }

      // Validation: Service Required
      if (!serviceSelect || !serviceSelect.value) {
        showToast('Please select the structural service required.');
        if (serviceSelect) serviceSelect.focus();
        return;
      }

      const fullName = nameInput.value.trim();
      const fullPhoneNumber = `${countryCode} ${cleanPhone}`;
      const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
      const details = detailsInput && detailsInput.value.trim() ? detailsInput.value.trim() : 'Structural consultation requested via website';

      // Submit state
      const submitBtn = form.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.innerHTML : 'Submit Enquiry';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Enquiry & Alerting Team...';
      }

      // 1. WhatsApp Message Text for immediate notification on Phone (+91-7737243812)
      const waMessage = 
`*🏗️ NEW CONSULTATION ENQUIRY - The Skytech STRUCTURAL*
---------------------------------------
👤 *Client Name:* ${fullName}
📞 *Phone Number:* ${fullPhoneNumber}
✉️ *Email:* ${emailVal || 'Not Provided'}
⚙️ *Service Required:* ${serviceName}
📍 *Project Details:* ${details}
---------------------------------------
_Sent via The Skytech Consultant Website_`;

      const waUrl = `https://wa.me/917737243812?text=${encodeURIComponent(waMessage)}`;
      const mailtoUrl = `mailto:skytechjpr@gmail.com?subject=${encodeURIComponent(`New Structural Lead: ${fullName} (${serviceName})`)}&body=${encodeURIComponent(waMessage)}`;

      // 2. PRIVATE SECURE MOBILE PUSH NOTIFICATION (Telegram Bot & Direct WhatsApp)
      // Completely eliminates ntfy.sh public feed - delivers only genuine leads to owner's private device
      sendMobileLeadNotification({
        fullName,
        cleanPhone,
        fullPhoneNumber,
        emailVal,
        serviceName,
        details
      });

      // 3. Automated Email Dispatch to skytechjpr@gmail.com
      try {
        fetch('https://formsubmit.co/ajax/skytechjpr@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `🚨 New Lead: ${fullName} (${serviceName}) - Phone: ${fullPhoneNumber}`,
            _template: 'table',
            _captcha: 'false',
            'Client Name': fullName,
            'Phone Number': fullPhoneNumber,
            'Email Address': emailVal || 'Not Provided',
            'Service Required': serviceName,
            'Project Details': details,
            'Website Page': window.location.href,
            'Timestamp': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          })
        }).catch(err => {
          console.warn('FormSubmit notice:', err);
        });
      } catch (err) {
        console.warn('Email dispatch notice:', err);
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origText;
      }

      // 4. Show clean, professional confirmation screen (No manual action buttons or WhatsApp redirects)
      const formParent = form.parentElement;
      formParent.innerHTML = `
        <div style="text-align: center; padding: 2rem 1.25rem;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: #dcfce7; color: #16a34a; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 1.25rem;">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h3 style="font-size: 1.4rem; color: #0b1523; font-weight: 800; margin-bottom: 0.5rem;">Enquiry Submitted Successfully!</h3>
          <p style="font-size: 0.92rem; color: #475569; margin-bottom: 1.5rem; line-height: 1.6;">
            Thank you <strong>${fullName}</strong>. Your structural consultation request has been submitted directly to The Skytech Structural Engineers. Our senior team will review your requirements and connect with you shortly.
          </p>

          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; text-align: left; font-size: 0.85rem;">
            <div style="margin-bottom: 6px; color: #64748b;"><strong>Client:</strong> <span style="color: #0f172a; font-weight: 600;">${fullName}</span></div>
            <div style="margin-bottom: 6px; color: #64748b;"><strong>Phone:</strong> <span style="color: #0284c7; font-weight: 700;">${fullPhoneNumber}</span></div>
            <div style="margin-bottom: 6px; color: #64748b;"><strong>Service:</strong> <span style="color: #0f172a; font-weight: 600;">${serviceName}</span></div>
            <div style="color: #64748b;"><strong>Status:</strong> <span style="color: #16a34a; font-weight: 700;">● Dispatched to The Skytech Engineering Team</span></div>
          </div>

          <button type="button" class="btn-consultation-primary close-parent-modal-btn" style="width: 100%; justify-content: center; padding: 0.85rem 1.5rem; font-size: 0.95rem; font-weight: 700; border-radius: 8px;">
            <span>Done / Close Window</span>
          </button>
        </div>
      `;

      // Bind close button
      const closeBtn = formParent.querySelector('.close-parent-modal-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          const modal = formParent.closest('.modal-overlay');
          if (modal) closeModal(modal);
        });
      }

      sessionStorage.setItem('skytech_consultation_dismissed', 'true');
      showToast('Enquiry received! Sent directly to The Skytech team.');
    });
  });
}

/* -------------------------------------------------------------
 * 6. Projects Filtering & Navigation
 * ------------------------------------------------------------- */
const PROJECTS_DATA = [
  {
    id: '1f3473e8-66a9-487d-86a0-6cd702580456',
    title: 'Luxury Villas Design at National Highway',
    category: 'residential',
    categoryName: 'Residential Villa / Apartment',
    location: 'Delhi / Jaipur',
    image: 'assets/images/project-residential.jpg',
    area: '10,000 sq ft',
    floors: 'G + 2 Floors',
    system: 'Framed structural design',
    steelSavings: '5% Savings (up to ₹6 Lakhs)',
    codes: 'IS 456, IS 1893, IS 13920, NBC 2016',
    description: 'Framed structural design with steel optimization.'
  },
  {
    id: 'prj-5',
    title: 'Overhead Highway RCC Foot Overbridge',
    category: 'infrastructure',
    categoryName: 'Infrastructure',
    location: 'Tonk Road Highway Junction, Jaipur',
    image: 'assets/images/project-infrastructure.jpg',
    area: 'Span: 48 meters',
    floors: 'Pedestrian Truss + Pier Cap',
    system: 'Composite Steel-Concrete Girder on Cylindrical RCC Piers',
    steelSavings: 'Zero Rework with Precision BBS',
    codes: 'IRC:112-2020, IRC:6-2017, IS 1893',
    description: 'Municipal pedestrian infrastructure bridging a high-traffic 6-lane national highway corridor with composite steel-concrete superstructure.'
  },
  {
    id: 'prj-2',
    title: 'RIICO Heavy PEB Industrial Shed',
    category: 'industrial',
    categoryName: 'Industrial',
    location: 'Sitapura Industrial Area, Jaipur',
    image: 'assets/images/project-industrial.jpg',
    area: '85,000 sq ft',
    floors: 'Clear Height: 11.5m',
    system: 'Clear-Span Pre-Engineered Steel Frame with EOT Crane Girders (15T)',
    steelSavings: '11.5% Tonnage Reduction via Built-Up Tapered Sections',
    codes: 'IS 800:2007 (Limit State), IS 875 Part 3 (Wind Speed 47 m/s)',
    description: 'Custom engineered industrial manufacturing plant featuring a 36-meter clear span without intermediate columns.'
  },
  {
    id: 'prj-3',
    title: 'Aravalli Greens Luxury Residential Villas',
    category: 'residential',
    categoryName: 'Residential',
    location: 'Mansarovar Extension, Jaipur',
    image: 'assets/images/project-residential.jpg',
    area: '42,000 sq ft (12 Villas)',
    floors: 'Basement + G + 2 Floors',
    system: 'Monolithic RCC Beam-Column Frame with Flat Plates',
    steelSavings: '8.4% Cement & Rebar Efficiency',
    codes: 'IS 456, IS 1893:2016, IS 13920:2016, NBC 2016',
    description: 'A boutique gated villa enclave designed with cantilevered balconies, column-free internal living spaces, and optimized structural wall arrangements.'
  },
  {
    id: 'prj-4',
    title: 'St. Xavier Modern Academic Campus',
    category: 'institutional',
    categoryName: 'Institutional',
    location: 'Ajmer Road, Jaipur',
    image: 'assets/images/project-institutional.jpg',
    area: '120,000 sq ft',
    floors: 'G + 4 Floors + Auditorium',
    system: 'Heavy RCC Frame with Large-Span Prestressed Auditorium Beams',
    steelSavings: '10.4% Material Savings on Framing',
    codes: 'IS 456:2000, IS 13920, NBC 2016',
    description: 'Multi-storey institutional campus accommodating 2,500 students with large-span lecture halls, laboratories, and an acoustically optimized column-free auditorium.'
  },
  {
    id: 'prj-1',
    title: 'The Rajmahal Commercial Complex',
    category: 'commercial',
    categoryName: 'Commercial',
    location: 'Jaipur, Rajasthan',
    image: 'assets/images/project-commercial.jpg',
    area: '145,000 sq ft',
    floors: 'G + 12 Floors',
    system: 'Earthquake-Resistant RCC Frame with Post-Tensioned Slabs',
    steelSavings: '9.6% Steel Optimization via 3D FEM Re-Engineering',
    codes: 'IS 456:2000, IS 1893:2016 (Zone II), IS 13920',
    description: 'A landmark commercial mixed-use retail and corporate tower engineered strictly to IS 1893:2016 seismic criteria and IS 13920 ductile detailing.'
  },
  {
    id: 'prj-6',
    title: 'Heritage Hotel & Royal Resort',
    category: 'commercial',
    categoryName: 'Commercial',
    location: 'Kukas, Jaipur',
    image: 'assets/images/consultation-thumb.jpg',
    area: '95,000 sq ft',
    floors: 'G + 3 Floors with Cantilever Terraces',
    system: 'Hybrid Stone Masonry & RCC Frame with Traditional Jali Integration',
    steelSavings: '11% Cost Efficiency',
    codes: 'IS 456, IS 1905, NBC 2016',
    description: 'A 5-star luxury heritage resort blending traditional Rajasthani architectural facades with modern ductile structural frames and cantilevered infinity pool support beams.'
  }
];

let ACTIVE_PROJECTS = [...PROJECTS_DATA];

function formatProjectLocation(loc) {
  if (!loc) return 'Jaipur, Rajasthan';
  return String(loc)
    .replace(/\bjaipur\b/gi, 'Jaipur')
    .replace(/\bdelhi\b/gi, 'Delhi')
    .replace(/\brajasthan\b/gi, 'Rajasthan')
    .replace(/\s*\/\s*/g, ' / ')
    .trim();
}

function formatProjectArea(area) {
  if (!area) return 'Custom Scope';
  return String(area)
    .replace(/^(\d{4,6})\s*sqft$/i, (_, n) => Number(n).toLocaleString('en-IN') + ' sq ft')
    .replace(/\bsqft\b/gi, 'sq ft')
    .trim();
}

function formatProjectSavings(savings) {
  if (!savings) return 'Optimized Structural Design';
  let out = String(savings).trim();
  out = out.replace(/\bupto\b/gi, 'up to');
  // Normalize currency formatting cleanly without ever splitting multi-digit Lakh numbers (e.g., ₹12.4 Lakhs)
  out = out.replace(/(^|[\s(])(?:rs\.?|inr)\s*(\d+(?:\.\d+)?)\s*lakhs?\b/gi, (_, pre, amt) => `${pre}₹${amt} Lakhs`);
  out = out.replace(/(^|[\s(])₹?\s*(\d+(?:\.\d+)?)\s*lakhs?\b/gi, (_, pre, amt) => `${pre}₹${amt} Lakhs`);
  out = out.replace(/₹\s*₹/g, '₹');
  return out;
}

async function fetchLiveProjects() {
  const SUPABASE_URL = 'https://fzfdddlkclluqpiyjrtx.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_Psu9GXnSc_MXGNgQxP6-Dg_W14RBCVq';
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/projects?status=eq.published&order=created_at.desc`, {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`
      }
    });
    if (!res.ok) return;
    const remote = await res.json();
    if (!remote || remote.length === 0) return;

    const mappedRemote = remote.map(p => ({
      id: p.id,
      title: p.title,
      category: p.category,
      categoryName: p.category_name || (p.category.charAt(0).toUpperCase() + p.category.slice(1)),
      location: formatProjectLocation(p.location),
      image: p.image_url || 'assets/images/project-commercial.jpg',
      area: formatProjectArea(p.area),
      floors: p.floors || 'Engineered Structure',
      system: p.system || (p.description ? p.description.slice(0, 75) + '...' : 'Engineered RCC / Steel Frame per IS Codes'),
      steelSavings: formatProjectSavings(p.steel_savings),
      codes: 'IS 456, IS 1893, IS 800, NBC 2016',
      description: p.description || 'Structural consultancy and engineering design by The Skytech.'
    }));

    // Merge: Put newly added remote projects first, avoid duplicate IDs
    const remoteIds = new Set(mappedRemote.map(x => x.id));
    const combined = [...mappedRemote, ...PROJECTS_DATA.filter(x => !remoteIds.has(x.id))];
    ACTIVE_PROJECTS = combined;

    // Refresh current filter view
    const activePill = document.querySelector('.filter-pill.active');
    const filterValue = activePill ? activePill.getAttribute('data-filter') : 'all';
    if (filterValue === 'all') {
      renderProjects(ACTIVE_PROJECTS);
    } else {
      renderProjects(ACTIVE_PROJECTS.filter(p => p.category === filterValue));
    }
  } catch (err) {
    console.warn('Live projects sync notice:', err);
  }
}

function initProjectFilters() {
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;

  renderProjects(ACTIVE_PROJECTS);
  fetchLiveProjects();

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filterValue = pill.getAttribute('data-filter');
      if (filterValue === 'all') {
        renderProjects(ACTIVE_PROJECTS);
      } else {
        const filtered = ACTIVE_PROJECTS.filter(p => p.category === filterValue);
        renderProjects(filtered);
      }
    });
  });

  // Carousel navigation arrows
  const prevBtn = document.querySelector('.arrow-btn.prev');
  const nextBtn = document.querySelector('.arrow-btn.next');
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      projectsGrid.scrollBy({ left: -340, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      projectsGrid.scrollBy({ left: 340, behavior: 'smooth' });
    });
  }

  // Delegated click listener for viewing project modal specifications (avoids duplicate listeners)
  projectsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view-project]');
    if (btn) {
      const prjId = btn.getAttribute('data-view-project');
      const found = ACTIVE_PROJECTS.find(x => x.id === prjId);
      if (found) showProjectModalDetails(found);
    }
  });
}

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const fallbackSrc = 'assets/images/project-commercial.jpg';

  grid.innerHTML = projects.map(p => {
    const isRemote = (p.image || '').startsWith('http');
    const safeTitleAttr = (p.title || 'The Skytech Project').replace(/"/g, '&quot;');
    const imgHtml = isRemote
      ? `<img src="${p.image}" alt="${safeTitleAttr} - Structural Design by The Skytech" title="${safeTitleAttr} — The Skytech Jaipur" loading="lazy" width="400" height="200" style="object-fit:cover; width:100%; height:100%;" decoding="async" onerror="this.onerror=null; this.src='${fallbackSrc}';">`
      : `<picture>
          <source srcset="${(p.image || '').replace('.jpg', '.webp')}" type="image/webp">
          <img src="${p.image}" alt="${safeTitleAttr} - Structural Design by The Skytech" title="${safeTitleAttr} — The Skytech Jaipur" loading="lazy" width="400" height="200" decoding="async" onerror="this.onerror=null; const p=this.closest('picture'); if(p){p.querySelectorAll('source').forEach(s=>s.remove());} this.src='${fallbackSrc}';">
        </picture>`;

    return `
    <article class="project-card" data-project-id="${p.id}">
      <div class="project-card-image">
        ${imgHtml}
        <span class="project-category-tag">${p.categoryName}</span>
      </div>
      <div class="project-card-body">
        <h3 class="project-card-title">${p.title}</h3>
        <div class="project-card-location">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>${p.location}</span>
        </div>
        <div class="project-specs-list">
          <div><strong>Area:</strong> ${p.area}</div>
          <div><strong>System:</strong> ${(p.system || '').split('with')[0]}</div>
          <div style="color: #0369a1; font-weight: 700;">★ ${p.steelSavings}</div>
        </div>
        <button type="button" class="btn-view-project" data-view-project="${p.id}">
          View Full Specifications →
        </button>
      </div>
    </article>
  `;
  }).join('');
}

/* -------------------------------------------------------------
 * 7. Project Details Modal
 * ------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('projectDetailsModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeModal(modal));
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

function showProjectModalDetails(project) {
  const modal = document.getElementById('projectDetailsModal');
  const container = document.getElementById('projectModalBody');
  if (!modal || !container) return;

  const isRemote = (project.image || '').startsWith('http');
  const fallbackSrc = 'assets/images/project-commercial.jpg';
  const imgMarkup = isRemote
    ? `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" decoding="async" onerror="this.onerror=null; this.src='${fallbackSrc}';">`
    : `<picture>
        <source srcset="${(project.image || '').replace('.jpg', '.webp')}" type="image/webp">
        <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" decoding="async" onerror="this.onerror=null; const p=this.closest('picture'); if(p){p.querySelectorAll('source').forEach(s=>s.remove());} this.src='${fallbackSrc}';">
      </picture>`;

  container.innerHTML = `
    <div style="position: relative; height: 280px; overflow: hidden; border-radius: 14px 14px 0 0;">
      ${imgMarkup}
      <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(11,21,35,0.92)); padding: 1.5rem; color: #fff;">
        <span class="project-category-tag" style="position: static; display: inline-block; margin-bottom: 0.5rem;">${project.categoryName}</span>
        <h3 style="font-size: 1.6rem; font-weight: 800; color: #fff;">${project.title}</h3>
        <p style="font-size: 0.85rem; color: #bae6fd;">📍 ${project.location}</p>
      </div>
    </div>
    <div style="padding: 2rem;">
      <p style="font-size: 0.95rem; color: #334155; line-height: 1.6; margin-bottom: 1.5rem;">
        ${project.description}
      </p>

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.75rem; background: #f8fafc; padding: 1.25rem; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div>
          <span style="font-size: 0.72rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Built-up Area</span>
          <p style="font-size: 0.95rem; font-weight: 700; color: #0f172a;">${project.area}</p>
        </div>
        <div>
          <span style="font-size: 0.72rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Floors / Elevation</span>
          <p style="font-size: 0.95rem; font-weight: 700; color: #0f172a;">${project.floors}</p>
        </div>
        <div style="grid-column: span 2;">
          <span style="font-size: 0.72rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Structural Framing System</span>
          <p style="font-size: 0.95rem; font-weight: 700; color: #0369a1;">${project.system}</p>
        </div>
        <div style="grid-column: span 2;">
          <span style="font-size: 0.72rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Value Re-Engineering & Savings</span>
          <p style="font-size: 0.95rem; font-weight: 700; color: #047857;">✔ ${project.steelSavings}</p>
        </div>
        <div style="grid-column: span 2;">
          <span style="font-size: 0.72rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Indian Standard Codes Complied</span>
          <p style="font-size: 0.85rem; font-weight: 600; color: #475569;">${project.codes}</p>
        </div>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <button type="button" class="btn-consultation-primary" data-open-consultation style="flex-grow: 1; justify-content: center;">
          Inquire Similar Structural Project →
        </button>
        <a href="https://wa.me/917737243812?text=${encodeURIComponent(`Hello The Skytech, I am interested in your project: ${project.title}`)}" target="_blank" rel="noopener noreferrer" class="btn-portfolio-outline" style="color: #25d366; border-color: #25d366;">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  `;

  openModal(modal);

  // Re-bind consultation trigger inside modal
  const cBtn = container.querySelector('[data-open-consultation]');
  if (cBtn) {
    cBtn.addEventListener('click', () => {
      closeModal(modal);
      const cModal = document.getElementById('consultationPopupModal');
      if (cModal) openModal(cModal);
    });
  }
}

/* -------------------------------------------------------------
 * 8. Service Details Modal for All 10 Services
 * ------------------------------------------------------------- */
const SERVICES_DATA = {
  'rcc-structural-design': {
    title: 'RCC Structural Design',
    icon: `<path d="M4 22h16M4 2v20M20 2v20M8 2v20M12 2v20M16 2v20M4 6h16M4 10h16M4 14h16M4 18h16"/>`,
    tagline: 'Precision Concrete Engineering from Foundation to Crown',
    overview: 'Our Reinforced Cement Concrete (RCC) structural design combines advanced 3D finite element modeling (FEM) with rigorous adherence to IS 456:2000 and IS 13920:2016 ductile detailing.',
    deliverables: [
      'Comprehensive 3D Structural Analysis & Load Combinations (Seismic, Wind, Gravity)',
      'Substructure & Foundation Design (Isolated, Combined, Mat/Raft, Deep Piles)',
      'Shear Wall & Core Design for High-Rise Wind & Seismic Lateral Resistance',
      'Execution-Ready GFC Drawings with Detailed Bar Bending Schedules (BBS)',
      'Quantities Optimization: Balanced Steel Tonnage to Concrete Volume'
    ],
    codes: 'IS 456:2000, IS 1893:2016, IS 13920:2016, IS 875 Parts 1-5'
  },
  'steel-structure-design': {
    title: 'Steel Structural Design',
    icon: `<path d="M2 20h20M7 20V4l5 4 5-4v16M2 8h20M2 14h20"/>`,
    tagline: 'High-Strength, Long-Span Industrial & Commercial Steel Structures',
    overview: 'Engineered for optimal strength-to-weight ratios, our structural steel designs span industrial factory workshops, heavy conveyor trusses, multi-storey steel framing, and pipe racks per IS 800:2007 (Limit State Method).',
    deliverables: [
      'Portal Frame & Heavy Truss Analysis under High Velocity Wind Loads',
      'Moment Connection & Bolted/Welded Joint Engineering (HSFG Bolts)',
      'Base Plate & Anchor Bolt Anchorage Modeling',
      'Fabrication & Erection Shop Drawings with Complete Part Assemblies',
      'Optimization against Buckling, Deflection, and Lateral Torsional Buckling'
    ],
    codes: 'IS 800:2007, IS 808, IS 875 (Wind up to 50 m/s), AWS D1.1'
  },
  'building-cost-reduction': {
    title: 'Building Cost Reduction (Approved Drawings)',
    icon: `<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>`,
    tagline: 'Potential Steel Savings of 7%–12% Through Structural Design Optimization',
    overview: 'Have existing approved drawings that appear over-designed or heavily reinforced? The Skytech specializes in value engineering and re-analysis of approved drawings to streamline reinforcement and eliminate unnecessary structural tonnage.',
    deliverables: [
      'Independent Peer Review and Over-Design Diagnostic Audit',
      'Re-Analysis of Spans, Column Axial Load Distribution & Slab Thicknesses',
      'BBS Rationalization: Standardizing Bar Lengths to Eliminate Lap Wastage',
      'Formal Structural Safety & Code Compliance Certification',
      'Average Documented Client Savings: ₹8 to ₹25 per Square Foot'
    ],
    codes: 'Full compliance with original statutory approval codes'
  },
  'peb-design': {
    title: 'Pre-Engineered Building (PEB) Design',
    icon: `<path d="M3 21h18M3 10l9-7 9 7v11H3V10zM9 21v-6h6v6"/>`,
    tagline: 'Accelerated Industrial Construction with Custom Tapered Sections',
    overview: 'Pre-Engineered Steel Buildings (PEB) are the modern choice for logistics hubs, manufacturing factories, cold storage, and sports stadiums requiring clear column-free spans.',
    deliverables: [
      'Tapered Built-Up Plate Primary Rafter & Column Design',
      'Secondary Cold-Formed Z & C Purlin Optimization per IS 801',
      'EOT Crane Gantry Girder & Surge Load Engineering',
      'Anchor Bolt Layouts & Heavy Foundation Concrete Pad Designs',
      'Fast-Track Fabrication Deliverables & Erection Staging Guidance'
    ],
    codes: 'IS 800:2007, MBMA (Metal Building Manufacturers Association), IS 875'
  },
  'structural-audit': {
    title: 'Structural Audit and Assessment',
    icon: `<path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>`,
    tagline: 'Comprehensive Structural Health & Integrity Certification',
    overview: 'Periodic structural audits are vital for aging buildings, commercial complexes, and industrial plants. The Skytech conducts rigorous site inspections, Non-Destructive Testing (NDT), and structural health reports.',
    deliverables: [
      'Rebound Hammer Testing for Concrete Surface Hardness & Uniformity',
      'Ultrasonic Pulse Velocity (UPV) Testing to Detect Internal Voids & Cracks',
      'Cover Meter & Rebar Corrosion Potential Mapping',
      'Structural Distress & Settlement Mapping',
      'Certified Audit Report with Recommended Remedial Measures'
    ],
    codes: 'IS 13311 (Parts 1 & 2), SP 25 (Handbook on Causes and Prevention of Cracks)'
  },
  'structural-stability': {
    title: 'Structural Stability Assessment',
    icon: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>`,
    tagline: 'Statutory Safety Endorsements & Peer Review Certificates',
    overview: 'We provide formal Structural Stability Certificates required by municipal authorities, factory inspectorates, financial institutions, and insurance assessors for commercial and industrial occupancy.',
    deliverables: [
      'Live Load Capacity Verification for Additional Floors or Heavy Machinery',
      'Earthquake Resistance Classification per IS 1893:2016',
      'Third-Party Peer Review & Endorsement for Municipal Approvals',
      'Fire-Damaged or Cyclone-Affected Structure Capacity Re-Certification',
      'Statutory Stability Certificate signed by Licensed Structural Engineer'
    ],
    codes: 'National Building Code 2016 (Part 6), State Municipal Building Byelaws'
  },
  'retrofitting-strengthening': {
    title: 'Retrofitting and Structural Strengthening',
    icon: `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
    tagline: 'Extending Life & Load Capacity of Existing Concrete & Steel',
    overview: 'When structures need to bear higher loads or have suffered distress, demolition is not the answer. The Skytech delivers state-of-the-art structural retrofitting and seismic rehabilitation solutions.',
    deliverables: [
      'RCC Column & Beam Jacketing with Micro-Concrete',
      'Carbon Fiber Reinforced Polymer (CFRP) Composite Wrapping',
      'Steel Section Flange Plating & External Post-Tensioning',
      'Foundation Underpinning and Micro-Piling',
      'Detailed Execution Drawings with Surface Preparation Procedures'
    ],
    codes: 'IS 15988:2013 (Seismic Evaluation and Strengthening), ACI 440.2R'
  },
  'project-management-pmc': {
    title: 'Project Management Consultancy (PMC)',
    icon: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>`,
    tagline: 'End-to-End On-Site Engineering Supervision & Quality Control',
    overview: 'A brilliant structural design requires flawless site execution. The Skytech PMC ensures that the contractor adheres precisely to engineering drawings, bar schedules, and concrete pouring standards.',
    deliverables: [
      'Pre-Pour Reinforcement Inspection and Checksheet Sign-Off',
      'Verification of Bar Diameters, Spacing, Clear Cover, and Lap Splices',
      'Formwork Stability and De-Shuttering Period Surveillance',
      'Contractor Bill Certification against Actual Site Progress',
      'Zero-Defect Handover Assistance'
    ],
    codes: 'IS 456 Section 10 (Quality Assurance), CPWD Specifications'
  },
  'quality-control': {
    title: 'Quality Control',
    icon: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4"/>`,
    tagline: 'Zero-Defect Quality Assurance Protocols for Construction Materials',
    overview: 'We establish rigorous Quality Assurance and Quality Control (QA/QC) regimes on site, verifying concrete grades, rebar tensile strength, aggregate gradations, and water-cement ratios.',
    deliverables: [
      'Concrete Mix Design Verification (M25, M30, M40, M50+)',
      'Slump Cone Testing & Fresh Concrete Workability Monitoring',
      '7-Day and 28-Day Concrete Cube Compressive Strength Audits',
      'Rebar Tensile and Bend/Rebend Laboratory Test Audits',
      'Comprehensive QA/QC Register and Material Compliance Logbook'
    ],
    codes: 'IS 10262 (Concrete Mix Proportioning), IS 516 (Methods of Tests for Strength)'
  },
  'soil-investigation': {
    title: 'Soil Investigation & Geotechnical Consultancy',
    icon: `<path d="M2 17l10 5 10-5M2 12l10 5 10-5M2 7l10 5 10-5"/>`,
    tagline: 'Safe, Economical Foundations Built on Verified Ground Data',
    overview: 'A building is only as strong as the ground beneath it. The Skytech provides complete geotechnical investigations, bore hole drilling, soil testing, and Safe Bearing Capacity (SBC) recommendations.',
    deliverables: [
      'Rotary & Percussion Borehole Drilling with Core Recovery',
      'Standard Penetration Tests (SPT) & Dynamic Cone Penetration Tests',
      'Laboratory Soil Mechanics (Grain Size, Atterberg Limits, Triaxial Shear)',
      'Water Table Fluctuation and Chemical Aggressiveness Analysis',
      'SBC Recommendation Report for Isolated, Raft, or Friction Pile Foundations'
    ],
    codes: 'IS 1892 (Subsurface Investigation), IS 2131 (SPT), IS 6403 (Bearing Capacity)'
  }
};

function initServiceModal() {
  const modal = document.getElementById('serviceDetailsModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });

  // Attach ONLY to service grid cards on homepage, NEVER dropdown navigation links!
  document.querySelectorAll('.service-card[data-service-key]').forEach(item => {
    item.addEventListener('click', (e) => {
      const targetAnchor = e.target.closest('a');
      if (targetAnchor && targetAnchor.getAttribute('href') && !targetAnchor.getAttribute('href').startsWith('#')) {
        return;
      }
      e.preventDefault();
      const serviceKey = item.getAttribute('data-service-key');
      const service = SERVICES_DATA[serviceKey];
      if (service) showServiceModalDetails(service);
    });
  });
}

function showServiceModalDetails(service) {
  const modal = document.getElementById('serviceDetailsModal');
  const container = document.getElementById('serviceModalBody');
  if (!modal || !container) return;

  container.innerHTML = `
    <div style="background: linear-gradient(135deg, #0b1523 0%, #15243a 100%); padding: 2rem; color: #fff; border-radius: 14px 14px 0 0;">
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
        <div style="width: 48px; height: 48px; border-radius: 10px; background: rgba(14,165,233,0.2); border: 1.5px solid #38bdf8; color: #38bdf8; display: flex; align-items: center; justify-content: center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${service.icon}
          </svg>
        </div>
        <div>
          <span style="font-size: 0.75rem; text-transform: uppercase; color: #38bdf8; font-weight: 700; letter-spacing: 1.5px;">The Skytech Service Excellence</span>
          <h3 style="font-size: 1.6rem; font-weight: 800; color: #fff;">${service.title}</h3>
        </div>
      </div>
      <p style="font-size: 0.95rem; color: #cbd5e1; font-weight: 500;">${service.tagline}</p>
    </div>

    <div style="padding: 2rem;">
      <p style="font-size: 0.95rem; color: #334155; line-height: 1.65; margin-bottom: 1.5rem;">
        ${service.overview}
      </p>

      <h4 style="font-size: 1rem; font-weight: 800; color: #0b1523; margin-bottom: 0.85rem;">Key Engineering Deliverables:</h4>
      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.65rem; margin-bottom: 1.75rem;">
        ${service.deliverables.map(d => `
          <li style="display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.88rem; color: #475569;">
            <span style="color: #0369a1; font-weight: 800; margin-top: 2px;">✔</span>
            <span>${d}</span>
          </li>
        `).join('')}
      </ul>

      <div style="background: #f0f9ff; border: 1px solid #bae6fd; padding: 1rem; border-radius: 8px; margin-bottom: 2rem;">
        <span style="font-size: 0.72rem; text-transform: uppercase; color: #0369a1; font-weight: 800; letter-spacing: 1px; display: block; margin-bottom: 3px;">Governing Design Codes & Standards:</span>
        <span style="font-size: 0.84rem; font-weight: 600; color: #0c4a6e;">${service.codes}</span>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <button type="button" class="btn-consultation-primary" data-open-consultation style="flex-grow: 1; justify-content: center;">
          Request Consultation for ${service.title} →
        </button>
        <a href="https://wa.me/917737243812?text=${encodeURIComponent(`Hello The Skytech, I want to consult about: ${service.title}`)}" target="_blank" rel="noopener noreferrer" class="btn-portfolio-outline" style="color: #25d366; border-color: #25d366;">
          WhatsApp Quick Chat
        </a>
      </div>
    </div>
  `;

  openModal(modal);

  const cBtn = container.querySelector('[data-open-consultation]');
  if (cBtn) {
    cBtn.addEventListener('click', () => {
      closeModal(modal);
      const cModal = document.getElementById('consultationPopupModal');
      if (cModal) {
        // Pre-select service in form
        const select = cModal.querySelector('[name="service"]');
        if (select) {
          for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].text.includes(service.title.split(' ')[0])) {
              select.selectedIndex = i;
              break;
            }
          }
        }
        openModal(cModal);
      }
    });
  }
}

/* -------------------------------------------------------------
 * 9. Animated Statistics Counter
 * ------------------------------------------------------------- */
function initStatsCounter() {
  const statValues = document.querySelectorAll('.stat-value');
  if (!statValues.length) return;

  let hasAnimated = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-counter-grid');
  if (statsSection) observer.observe(statsSection);

  function animateCounters() {
    statValues.forEach(elem => {
      const targetStr = elem.getAttribute('data-target') || elem.textContent;
      const targetNum = parseInt(targetStr.replace(/[^0-9]/g, ''), 10);
      const suffix = targetStr.includes('+') ? '+' : targetStr.includes('%') ? '%' : '';
      let current = 0;
      const step = Math.max(1, Math.floor(targetNum / 30));
      const interval = setInterval(() => {
        current += step;
        if (current >= targetNum) {
          elem.textContent = `${targetNum}${suffix}`;
          clearInterval(interval);
        } else {
          elem.textContent = `${current}${suffix}`;
        }
      }, 40);
    });
  }
}

/* -------------------------------------------------------------
 * 10. Smooth Scrolling for Anchor Links
 * ------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        const headerOffset = 80;
        const elemPosition = targetElem.getBoundingClientRect().top;
        const offsetPosition = elemPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* -------------------------------------------------------------
 * 11. Smart Desktop / Mobile Contact Protocol Routing
 * Prevents OS / Chrome Profile Picker popups on Desktop PCs
 * Directly routes WhatsApp Web & Gmail Web on Desktop
 * ------------------------------------------------------------- */
function initSmartContactActions() {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || (window.innerWidth <= 768 && ('ontouchstart' in window));

  // Smart WhatsApp: On desktop PCs bypass intermediate landing page, go directly to web.whatsapp.com
  document.addEventListener('click', (e) => {
    const waLink = e.target.closest('a[href*="wa.me/"]');
    if (waLink && !isMobile) {
      e.preventDefault();
      try {
        const url = new URL(waLink.href);
        const phone = url.pathname.replace(/^\//, '');
        const text = url.searchParams.get('text') || '';
        const webUrl = `https://web.whatsapp.com/send?phone=${phone}${text ? `&text=${encodeURIComponent(text)}` : ''}`;
        window.open(webUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        window.open(waLink.href, '_blank', 'noopener,noreferrer');
      }
    }
  });

  // Smart Phone Click: On desktop PCs without cellular capability, opening raw tel: triggers Chrome profile dialogs
  // Show clean interactive desktop contact action card instead
  document.addEventListener('click', (e) => {
    const telLink = e.target.closest('a[href^="tel:"]');
    if (telLink && !isMobile) {
      if (telLink.closest('#desktopActionModal')) return;
      e.preventDefault();
      openDesktopActionModal('phone', '+91-7737243812');
    }
  });

  // Smart Email Click: On desktop PCs, provide 1-click Gmail Web compose or copy
  document.addEventListener('click', (e) => {
    const mailLink = e.target.closest('a[href^="mailto:"]');
    if (mailLink && !isMobile) {
      if (mailLink.closest('#desktopActionModal')) return;
      e.preventDefault();
      openDesktopActionModal('mail', 'skytechjpr@gmail.com');
    }
  });
}

function openDesktopActionModal(type, value) {
  let modal = document.getElementById('desktopActionModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'desktopActionModal';
    modal.className = 'modal-overlay';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.close-modal-btn')) {
        closeModal(modal);
      }
    });
  }

  if (type === 'phone') {
    modal.innerHTML = `
      <div class="desktop-action-card">
        <button type="button" class="modal-close-btn close-modal-btn" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div class="desktop-action-icon phone">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1.01A11.36 11.36 0 0 1 8.5 3.99c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
          </svg>
        </div>
        <h3 class="desktop-action-title">The Skytech Structural Engineer</h3>
        <p class="desktop-action-value">+91-7737243812</p>
        <div class="desktop-action-buttons">
          <a href="https://web.whatsapp.com/send?phone=917737243812&text=Hello%20The%20Skytech%2C%20I%20would%20like%20to%20enquire%20about%20your%20structural%20consultancy%20services." target="_blank" rel="noopener noreferrer" class="btn-desktop-act primary-wa">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.07c-.24.67-1.4 1.24-1.92 1.28-.48.04-1.07.06-3.48-.94-2.88-1.2-4.75-4.14-4.89-4.33-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.19.01.44-.07.69.52.25.6.86 2.1.94 2.25.07.16.12.35.02.55-.1.2-.15.32-.3.5-.15.17-.32.39-.46.52-.15.15-.31.31-.13.62.17.3 1.09 1.79 2.34 2.91 1.61 1.43 2.97 1.87 3.39 2.08.42.2.66.18.91-.11.25-.28 1.07-1.25 1.36-1.68.29-.42.57-.35.96-.21.39.14 2.47 1.17 2.89 1.38.42.21.7.31.81.49.1.18.1.96-.14 1.63z"/></svg>
            <span>Chat on WhatsApp Web</span>
          </a>
          <button type="button" class="btn-desktop-act secondary-copy" data-copy="+917737243812">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span>Copy Phone Number</span>
          </button>
          <a href="tel:+917737243812" class="btn-desktop-act tertiary-dial" onclick="window.location.href='tel:+917737243812';">
            <span>Or launch your PC calling app (Phone Link / Skype)</span>
          </a>
        </div>
      </div>
    `;
  } else {
    modal.innerHTML = `
      <div class="desktop-action-card">
        <button type="button" class="modal-close-btn close-modal-btn" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div class="desktop-action-icon mail">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <h3 class="desktop-action-title">Email The Skytech Engineering</h3>
        <p class="desktop-action-value">skytechjpr@gmail.com</p>
        <div class="desktop-action-buttons">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=skytechjpr@gmail.com&su=Structural%20Engineering%20Consultancy%20Enquiry" target="_blank" rel="noopener noreferrer" class="btn-desktop-act primary-gmail">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.263H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>
            <span>Compose in Gmail Web</span>
          </a>
          <button type="button" class="btn-desktop-act secondary-copy" data-copy="skytechjpr@gmail.com">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span>Copy Email Address</span>
          </button>
          <a href="mailto:skytechjpr@gmail.com" class="btn-desktop-act tertiary-dial" onclick="window.location.href='mailto:skytechjpr@gmail.com';">
            <span>Or launch your PC default mail client (Outlook / Windows Mail)</span>
          </a>
        </div>
      </div>
    `;
  }

  openModal(modal);
}

/* -------------------------------------------------------------
 * 12. Official Telegram Private Lead Alert System
 * 100% Private, Official & Secure: Delivers real-time phone alerts
 * with custom ringtone, client contact info, and 1-tap Call/WhatsApp buttons
 * ------------------------------------------------------------- */
const TELEGRAM_ALERT_CONFIG = {
  enabled: true,
  // The Skytech Official Telegram Bot API Token & Chat ID
  botToken: '9115205736:AAH6xdmfePDFdJeEp9rDz1AqMP-fYz-Fug8', 
  chatId: '5018364349'
};


/* -------------------------------------------------------------
 * 12B. Supabase Cloud Database Dispatcher
 * ------------------------------------------------------------- */
const SUPABASE_CONFIG = {
  url: 'https://fzfdddlkclluqpiyjrtx.supabase.co',
  key: 'sb_publishable_Psu9GXnSc_MXGNgQxP6-Dg_W14RBCVq'
};

function saveLeadToSupabase(lead) {
  if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.key) return;
  try {
    fetch(`${SUPABASE_CONFIG.url}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_CONFIG.key,
        'Authorization': `Bearer ${SUPABASE_CONFIG.key}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        full_name: lead.fullName,
        phone: lead.fullPhoneNumber,
        email: lead.emailVal || null,
        service: lead.serviceName || 'Structural Consultation',
        project_details: lead.details || '',
        source_page: window.location.pathname || 'Homepage',
        status: 'New'
      })
    }).catch(err => {
      console.warn('Supabase lead save notice:', err);
    });
  } catch (err) {
    console.warn('Supabase dispatch notice:', err);
  }
}

function sendMobileLeadNotification(lead) {
  saveLeadToSupabase(lead);
  if (!TELEGRAM_ALERT_CONFIG.enabled || !TELEGRAM_ALERT_CONFIG.botToken) return;

  // Sanitize phone number for WhatsApp link to prevent duplicate country codes
  let phoneForWa = lead.cleanPhone;
  if (phoneForWa.length === 12 && phoneForWa.startsWith('91')) {
    phoneForWa = phoneForWa.substring(2);
  } else if (phoneForWa.length === 11 && phoneForWa.startsWith('0')) {
    phoneForWa = phoneForWa.substring(1);
  }

  const tgText = `🚨 <b>NEW STRUCTURAL CONSULTATION LEAD!</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `👤 <b>Client:</b> ${lead.fullName}\n` +
    `📞 <b>Phone:</b> ${lead.fullPhoneNumber}\n` +
    `✉️ <b>Email:</b> ${lead.emailVal || 'Not Provided'}\n` +
    `⚙️ <b>Service:</b> ${lead.serviceName}\n` +
    `📍 <b>Project:</b> ${lead.details}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🕒 <i>Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</i>\n` +
    `🌐 <i>Website: The Skytech Structural Consultant</i>`;

  fetch(`https://api.telegram.org/bot${TELEGRAM_ALERT_CONFIG.botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_ALERT_CONFIG.chatId,
      text: tgText,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '💬 Chat with Client on WhatsApp', url: `https://wa.me/91${phoneForWa}` }
          ]
        ]
      }
    })
  }).catch(err => {
    console.warn('Telegram notification notice:', err);
  });
}

/* -------------------------------------------------------------
 * 13. Instant Page Prefetcher (Zero-Delay Navigation)
 * Prefetches HTML pages on link hover/touch for instant page loading
 * ------------------------------------------------------------- */
function initInstantPagePrefetch() {
  const prefetched = new Set();
  const prefetchUrl = (url) => {
    if (!url || prefetched.has(url) || url.startsWith('#') || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('http')) return;
    prefetched.add(url);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  };

  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
      a.addEventListener('mouseenter', () => prefetchUrl(href), { passive: true, once: true });
      a.addEventListener('touchstart', () => prefetchUrl(href), { passive: true, once: true });
    }
  });
}

/* -------------------------------------------------------------
 * 14. Service Hash Anchor Navigation & Visual Focus
 * Scrolls smoothly to targeted service card on services.html
 * ------------------------------------------------------------- */
function initServiceHashNavigation() {
  const highlightTargetCard = () => {
    const hash = window.location.hash;
    if (!hash || hash === '#menu') return;
    const targetId = hash.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl && targetEl.classList.contains('service-detail-card')) {
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetEl.classList.add('service-card-highlighted');
        setTimeout(() => {
          targetEl.classList.remove('service-card-highlighted');
        }, 2500);
      }, 150);
    }
  };

  highlightTargetCard();
  window.addEventListener('hashchange', highlightTargetCard);
}


/* -------------------------------------------------------------
 * Hero 3D Automatic Slider Controller (Referencing hidpl.com & Desktop/2.mp4)
 * ------------------------------------------------------------- */
function initHeroSlider() {
  const container = document.querySelector('.hero-slider-section');
  if (!container) return;

  const slides = container.querySelectorAll('.hero-slide');
  const dots = container.querySelectorAll('.hero-dot');
  const prevBtn = container.querySelector('.hero-slider-prev');
  const nextBtn = container.querySelector('.hero-slider-next');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoSlideTimer = null;
  const slideInterval = 5000; // 5 seconds auto transition

  const showSlide = (index) => {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    slides.forEach((slide, i) => {
      if (i === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    showSlide(currentIndex + 1);
  };

  const prevSlide = () => {
    showSlide(currentIndex - 1);
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    autoSlideTimer = setInterval(nextSlide, slideInterval);
  };

  const stopAutoSlide = () => {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      startAutoSlide();
    });
  });

  // Pause on hover
  container.addEventListener('mouseenter', stopAutoSlide);
  container.addEventListener('mouseleave', startAutoSlide);

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoSlide();
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    startAutoSlide();
  }, { passive: true });

  // Start auto play
  showSlide(0);
  startAutoSlide();
}

/* -------------------------------------------------------------
 * Blog & Updates 3D Automatic Slider (Referencing hidpl.com)
 * ------------------------------------------------------------- */
function initBlogSlider() {
  const container = document.querySelector('.blog-slider-section');
  if (!container) return;

  const track = container.querySelector('.blog-slider-track');
  const items = container.querySelectorAll('.blog-slide-item');
  const dots = container.querySelectorAll('.blog-dot');
  const prevBtn = container.querySelector('.blog-slider-prev');
  const nextBtn = container.querySelector('.blog-slider-next');

  if (!track || !items.length) return;

  let currentIndex = 0;
  let autoTimer = null;
  const interval = 5500; // 5.5 seconds auto transition

  const getVisibleCount = () => {
    const w = window.innerWidth;
    if (w <= 640) return 1;
    if (w <= 991) return 2;
    return 3;
  };

  const getMaxIndex = () => {
    return Math.max(0, items.length - getVisibleCount());
  };

  const updateSlider = () => {
    const visibleCount = getVisibleCount();
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIdx;

    const itemWidthPercent = 100 / visibleCount;
    const offset = currentIndex * itemWidthPercent;
    track.style.transform = `translateX(-${offset}%)`;

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextBlog = () => {
    const maxIdx = getMaxIndex();
    if (currentIndex >= maxIdx) {
      currentIndex = 0;
    } else {
      currentIndex++;
    }
    updateSlider();
  };

  const prevBlog = () => {
    const maxIdx = getMaxIndex();
    if (currentIndex <= 0) {
      currentIndex = maxIdx;
    } else {
      currentIndex--;
    }
    updateSlider();
  };

  const startAuto = () => {
    stopAuto();
    autoTimer = setInterval(nextBlog, interval);
  };

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextBlog();
      startAuto();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevBlog();
      startAuto();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentIndex = Math.min(i, getMaxIndex());
      updateSlider();
      startAuto();
    });
  });

  container.addEventListener('mouseenter', stopAuto);
  container.addEventListener('mouseleave', startAuto);

  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAuto();
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextBlog();
      } else {
        prevBlog();
      }
    }
    startAuto();
  }, { passive: true });

  window.addEventListener('resize', () => {
    updateSlider();
  }, { passive: true });

  updateSlider();
  startAuto();
}


// ==========================================================================
// FAQ ACCORDION CONTROLLER (HiDPL Style)
// ==========================================================================
function initFaqAccordion() {
  const cards = document.querySelectorAll('.faq-card');
  if (!cards.length) return;

  cards.forEach(card => {
    const btn = card.querySelector('.faq-card-header');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isCurrentlyActive = card.classList.contains('active');
      cards.forEach(c => {
        c.classList.remove('active');
        const b = c.querySelector('.faq-card-header');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isCurrentlyActive) {
        card.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* -------------------------------------------------------------
 * 19. Mobile Portfolio Access Lead Gate Modal
 * ------------------------------------------------------------- */
function initPortfolioLeadGate() {
  const portfolioModal = document.getElementById('portfolioLeadModal');
  if (!portfolioModal) return;

  const closeBtns = portfolioModal.querySelectorAll('.close-modal-btn');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(portfolioModal);
    });
  });

  portfolioModal.addEventListener('click', (e) => {
    if (e.target === portfolioModal) {
      closeModal(portfolioModal);
    }
  });

  // Global Click Event Delegation for [data-open-portfolio-gate]
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-portfolio-gate]');
    if (trigger) {
      e.preventDefault();

      // If mobile navigation drawer is active, close it first
      const mainNav = document.querySelector('.main-nav.mobile-active');
      if (mainNav) {
        mainNav.classList.remove('mobile-active');
        const toggleBtn = document.querySelector('.mobile-nav-toggle');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      }

      // If AI Assistant is currently open, close it
      const aiWidget = document.getElementById('aiAssistantWidget');
      if (aiWidget && aiWidget.classList.contains('active')) {
        aiWidget.classList.remove('active');
      }

      openModal(portfolioModal);
    }
  });

  // Handle Form Submission
  const form = document.getElementById('portfolioLeadForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = form.querySelector('[name="fullName"]');
    const countryCode = form.querySelector('[name="countryCode"]') ? form.querySelector('[name="countryCode"]').value : '+91';
    const phoneInput = form.querySelector('[name="phone"]');
    const emailInput = form.querySelector('[name="email"]');

    if (!nameInput || !nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showToast('Please enter your full name (minimum 2 characters).');
      if (nameInput) nameInput.focus();
      return;
    }

    const phoneRegex = /^[0-9]{8,14}$/;
    const cleanPhone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      showToast('Please enter a valid mobile number (10 digits).');
      if (phoneInput) phoneInput.focus();
      return;
    }

    const emailVal = emailInput && emailInput.value.trim() ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      showToast('Please enter a valid email address.');
      if (emailInput) emailInput.focus();
      return;
    }

    const fullName = nameInput.value.trim();
    const fullPhoneNumber = `${countryCode} ${cleanPhone}`;

    const submitBtn = form.querySelector('button[type="submit"]');
    const origText = submitBtn ? submitBtn.innerHTML : 'Submit & Open Portfolio';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Verifying & Opening Portfolio...';
    }

    // 1. Push lead notification
    sendMobileLeadNotification({
      fullName,
      cleanPhone,
      fullPhoneNumber,
      emailVal,
      serviceName: 'Portfolio PDF Access',
      details: 'User requested The Skytech Engineering Portfolio via Mobile Header'
    });

    // 2. Automated email dispatch
    try {
      fetch('https://formsubmit.co/ajax/skytechjpr@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `📁 New Portfolio Download: ${fullName} - Phone: ${fullPhoneNumber}`,
          _template: 'table',
          _captcha: 'false',
          'Client Name': fullName,
          'Phone Number': fullPhoneNumber,
          'Email Address': emailVal,
          'Source': 'Mobile Portfolio Header Lead Gate',
          'Website Page': window.location.href,
          'Timestamp': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(err => {
        console.warn('Portfolio lead email notice:', err);
      });
    } catch (err) {
      console.warn('Portfolio dispatch notice:', err);
    }

    // 3. Automated PDF trigger for mobile
    const siteBase = window.location.pathname.includes('/blog/') ? '../' : '';
    const portfolioPdf = siteBase + 'SkyTech-Structural-Consultancy-Portfolio.pdf';
    setTimeout(() => {
      const downloadAnchor = document.createElement('a');
      downloadAnchor.href = portfolioPdf;
      downloadAnchor.download = 'SkyTech-Structural-Consultancy-Portfolio.pdf';
      downloadAnchor.target = '_blank';
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      document.body.removeChild(downloadAnchor);
    }, 400);

    // 4. Update modal UI to show success & direct download action
    const wrap = form.parentElement;
    wrap.innerHTML = `
      <div style="text-align: center; padding: 1.5rem 0.5rem;">
        <div style="width: 58px; height: 58px; border-radius: 50%; background: #dcfce7; color: #16a34a; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 style="font-size: 1.25rem; color: #0b1523; font-weight: 800; margin-bottom: 0.5rem;">Portfolio Access Granted!</h3>
        <p style="font-size: 0.88rem; color: #475569; margin-bottom: 1.25rem; line-height: 1.5;">
          Thank you <strong>${fullName}</strong>. The Skytech Engineering Portfolio is downloading to your device now. If it didn't open automatically, tap below:
        </p>

        <a href="${portfolioPdf}" download="SkyTech-Structural-Consultancy-Portfolio.pdf" target="_blank" class="btn-consultation-primary" style="display: flex; width: 100%; justify-content: center; padding: 0.85rem 1.25rem; margin-bottom: 0.75rem; font-weight: 700; text-decoration: none;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 6px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Open / Download Portfolio (PDF)</span>
        </a>

        <button type="button" class="btn-portfolio-outline close-parent-modal-btn" style="width: 100%; justify-content: center; padding: 0.65rem 1rem; font-size: 0.85rem;">
          <span>Close Window</span>
        </button>
      </div>
    `;

    const closeBtn = wrap.querySelector('.close-parent-modal-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        closeModal(portfolioModal);
      });
    }

    showToast('Portfolio opening now!');
  });
}

/* -------------------------------------------------------------
 * 20. About Section Video Player (Inline Interactive Playback)
 * ------------------------------------------------------------- */
function initAboutVideoPlayer() {
  const container = document.getElementById('aboutVideoContainer');
  const video = document.getElementById('aboutInlineVideo');
  const playBtn = document.getElementById('aboutVideoPlayBtn');

  if (!container || !video || !playBtn) return;

  function playVideo() {
    video.controls = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        container.classList.add('is-playing');
      }).catch(err => {
        console.warn('Playback error or policy blocked:', err);
        container.classList.remove('is-playing');
      });
    }
  }

  playBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    playVideo();
  });

  container.addEventListener('click', (e) => {
    // If not playing, click on container initiates playback
    if (!container.classList.contains('is-playing') && e.target !== video) {
      playVideo();
    }
  });

  video.addEventListener('play', () => {
    container.classList.add('is-playing');
    video.controls = true;
  });

  video.addEventListener('pause', () => {
    if (!video.seeking) {
      container.classList.remove('is-playing');
    }
  });

  video.addEventListener('ended', () => {
    container.classList.remove('is-playing');
    video.controls = false;
    video.load(); // Reset poster
  });
}

/* -------------------------------------------------------------
 * 21. Service Locations Interactive City -> Area-Wise Selector
 * ------------------------------------------------------------- */
function initServiceLocationsTabs() {
  const section = document.getElementById('service-locations');
  if (!section) return;

  const tabs = section.querySelectorAll('.loc-city-btn[data-city-tab]');
  const panels = section.querySelectorAll('.loc-area-panel[data-city-panel]');
  if (!tabs.length || !panels.length) return;

  const activateCity = (cityKey, shouldScroll) => {
    tabs.forEach(btn => {
      const match = btn.getAttribute('data-city-tab') === cityKey;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    let activePanel = null;
    panels.forEach(panel => {
      const match = panel.getAttribute('data-city-panel') === cityKey;
      if (match) {
        panel.removeAttribute('hidden');
        activePanel = panel;
      } else {
        panel.setAttribute('hidden', '');
      }
    });

    if (shouldScroll && activePanel && window.innerWidth <= 991) {
      const wrap = section.querySelector('.loc-area-detail-wrap');
      if (wrap) {
        const rect = wrap.getBoundingClientRect();
        if (rect.top > window.innerHeight - 90 || rect.top < 70) {
          wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }
  };

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const cityKey = btn.getAttribute('data-city-tab');
      if (cityKey) activateCity(cityKey, true);
    });
  });
}
