/* ============================================================
   OUR LADY OF FATIMA SHRINE — MAIN APPLICATION JAVASCRIPT
   ============================================================ */

'use strict';

// ============================================================
// DEFAULT DATA (editable via Admin Dashboard)
// ============================================================

const DEFAULT_DATA = {

  historyIgnatius: [
    { year: '1786', title: 'British Conquest & First Chapel', text: 'British conquest of Baramahal region. Early Catholic settlers from Elathagiri and Veppanahalli established a small chapel dedicated to St. Ignatius of Loyola.' },
    { year: '1832', title: 'Larger Church Structure', text: 'A larger church structure was built to accommodate the growing Catholic population in Krishnagiri.' },
    { year: '1925', title: 'Present St. Ignatius Church Built', text: 'Construction of the present St. Ignatius Church was completed, marking a new era for the Catholic community.' },
    { year: '17 July 1925', title: 'First Holy Mass Celebrated', text: 'First Holy Mass was celebrated in the newly constructed St. Ignatius Church, a historic milestone for the parish.' },
    { year: '1930', title: 'Parish Under Diocese of Salem', text: 'Krishnagiri became a parish under the newly formed Diocese of Salem, establishing formal ecclesiastical governance.' },
    { year: '1972', title: 'Shift to Fatima Church', text: 'Parish activities shifted to the newly constructed Fatima Church, marking the beginning of a new chapter for the community.' },
    { year: '2017', title: 'Historic Church Renovated', text: 'The historic St. Ignatius Church was renovated and reopened for public worship, preserving its rich heritage for future generations.' }
  ],

  historyFatima: [
    { year: '1930', title: 'Land Purchased', text: 'Land was purchased for future parish development, laying the foundation for the Our Lady of Fatima Shrine.' },
    { year: '1940', title: 'Parish Priest Residence', text: 'Parish Priest Residence was constructed, establishing a permanent pastoral presence in Krishnagiri.' },
    { year: '1950s', title: 'Plans for Larger Church', text: 'Plans were initiated for a larger church due to the rapidly increasing Catholic population in Krishnagiri and surrounding areas.' },
    { year: '1963', title: 'Construction Continued', text: 'Construction continued after the passing of Rev. Fr. Kulandhai Nadhar, with the community persevering in faith to complete the shrine.' },
    { year: '11 Sep 1972', title: 'First Holy Mass in New Church', text: 'First Holy Mass was celebrated in the new Fatima Church — a momentous occasion marking the birth of the shrine as it stands today.' },
    { year: '1997', title: 'Diocese of Dharmapuri', text: 'The church became part of the newly established Diocese of Dharmapuri, deepening its ecclesiastical identity and pastoral mission.' },
    { year: '2020–2023', title: 'Major Renovation Project', text: 'Major renovation project completed despite challenges caused by the COVID-19 pandemic, through the faith and generosity of the community.' },
    { year: '13 May 2023', title: 'Grand Reopening', text: 'Church reopened after complete renovation on 13 May 2023 — the Feast of Our Lady of Fatima — with great joy and celebration.' }
  ],

  priestsHistory: [
    { serial: 1, name: 'Rev. Fr. Kulandhai Nadhar', period: '1930 – 1963', duration: '~33 years' },
    { serial: 2, name: 'Rev. Fr. (Name to be updated)', period: '1963 – 1972', duration: '~9 years' },
    { serial: 3, name: 'Rev. Fr. (Name to be updated)', period: '1972 – 1980', duration: '~8 years' },
    { serial: 4, name: 'Rev. Fr. (Name to be updated)', period: '1980 – 1990', duration: '~10 years' },
    { serial: 5, name: 'Rev. Fr. (Name to be updated)', period: '1990 – 1997', duration: '~7 years' },
    { serial: 6, name: 'Rev. Fr. (Name to be updated)', period: '1997 – 2005', duration: '~8 years' },
    { serial: 7, name: 'Rev. Fr. (Name to be updated)', period: '2005 – 2012', duration: '~7 years' },
    { serial: 8, name: 'Rev. Fr. (Name to be updated)', period: '2012 – 2018', duration: '~6 years' },
    { serial: 9, name: 'Rev. Fr. (Name to be updated)', period: '2018 – 2025', duration: '~7 years' },
    { serial: 10, name: 'Rev. Fr. R. Arulraj', period: '2025 – Present', duration: 'Current', isCurrent: true }
  ],

  parishPriests: [
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated' },
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated' },
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated' }
  ],

  parishSisters: [
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' },
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' },
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' }
  ],

  massTimings: [
    { icon: '🌅', title: 'Sunday Mass', schedule: [{ time: '6:00 AM', lang: 'Tamil' }, { time: '8:30 AM', lang: 'Tamil' }, { time: '11:00 AM', lang: 'English / Tamil' }] },
    { icon: '📿', title: 'Weekday Mass', schedule: [{ time: '6:30 AM', lang: 'Tamil' }, { time: '7:00 PM', lang: 'Tamil' }] },
    { icon: '✨', title: 'Saturday Mass', schedule: [{ time: '6:30 AM', lang: 'Tamil' }, { time: '5:30 PM', lang: 'Tamil' }] },
    { icon: '⭐', title: 'Special Feast Mass', schedule: [{ time: 'As announced', lang: 'Special Schedule' }] },
    { icon: '🕯️', title: 'Adoration', schedule: [{ time: 'Friday 6:00 PM', lang: 'Weekly Adoration' }, { time: 'First Friday', lang: 'Special Adoration' }] },
    { icon: '🙏', title: 'Confession', schedule: [{ time: 'Before Morning Mass', lang: 'Daily' }, { time: 'Saturday 4:30 PM', lang: 'Saturday Evening' }, { time: 'By Appointment', lang: 'Contact Parish Office' }] }
  ],

  ministries: [
    { icon: '⚡', title: 'Youth Ministry', desc: 'Empowering young Catholics through faith formation, retreats, community service, and dynamic spiritual programs that ignite a passion for God.', color: '#4F46E5' },
    { icon: '🌟', title: "Children's Ministry", desc: 'Nurturing the faith of our youngest parishioners through Bible stories, crafts, worship, and joyful learning experiences rooted in Catholic tradition.', color: '#F59E0B' },
    { icon: '🌸', title: "Women's Fellowship", desc: 'A community of faith-filled women who gather for prayer, Scripture study, fellowship, and charitable works to grow together in Christ.', color: '#EC4899' },
    { icon: '🛡️', title: "Men's Fellowship", desc: 'Building strong Catholic men through brotherhood, accountability, prayer, and service — called to be spiritual leaders in home and parish.', color: '#0891B2' },
    { icon: '🎵', title: 'Choir Ministry', desc: 'Lifting hearts to God through sacred music, the choir enriches every liturgy with beautiful hymns, chants, and praise that inspire the faithful.', color: '#7C3AED' },
    { icon: '📖', title: 'Catechism Ministry', desc: 'Providing comprehensive faith education for children, youth, and adults — teaching the fullness of the Catholic faith with clarity and devotion.', color: '#059669' }
  ],

  gallery: [
    { cat: 'church', label: 'Church Exterior', emoji: '⛪' },
    { cat: 'church', label: 'Church Interior', emoji: '🕯️' },
    { cat: 'liturgy', label: 'Holy Mass', emoji: '✝️' },
    { cat: 'liturgy', label: 'Adoration', emoji: '☀️' },
    { cat: 'feast', label: 'Fatima Feast', emoji: '🌹' },
    { cat: 'feast', label: 'Procession', emoji: '🕊️' },
    { cat: 'youth', label: 'Youth Retreat', emoji: '⚡' },
    { cat: 'youth', label: 'Youth Day', emoji: '🌟' },
    { cat: 'community', label: 'Community Service', emoji: '❤️' },
    { cat: 'community', label: 'Charity Work', emoji: '🤲' },
    { cat: 'events', label: 'Christmas', emoji: '⭐' },
    { cat: 'events', label: 'Easter', emoji: '✨' }
  ],

  events: {
    upcoming: [
      { day: '13', month: 'May', year: '2026', type: 'Annual Feast', title: 'Feast of Our Lady of Fatima', time: '6:00 AM – 9:00 PM', venue: 'Our Lady of Fatima Shrine, Krishnagiri', desc: 'Join us for the grand annual feast celebration of Our Lady of Fatima. A day of prayer, procession, and community gathering.' },
      { day: '25', month: 'Dec', year: '2025', type: 'Liturgy', title: 'Christmas Midnight Mass', time: '12:00 Midnight', venue: 'Main Church', desc: 'Celebrate the birth of our Lord Jesus Christ with the solemn and joyful Midnight Mass. All are welcome.' },
      { day: '15', month: 'Aug', year: '2025', type: 'Feast Day', title: 'Feast of the Assumption', time: '8:00 AM', venue: 'Our Lady of Fatima Shrine', desc: "Celebrating the Solemnity of the Assumption of the Blessed Virgin Mary — a Holy Day of Obligation for all Catholics." }
    ],
    past: [
      { day: '13', month: 'May', year: '2025', type: 'Annual Feast', title: 'Feast of Our Lady of Fatima 2025', time: '6:00 AM – 9:00 PM', venue: 'Our Lady of Fatima Shrine, Krishnagiri', desc: 'A glorious celebration of the annual feast with thousands of devotees from across Tamil Nadu.' },
      { day: '31', month: 'Dec', year: '2024', type: 'Liturgy', title: 'New Year Thanksgiving Mass', time: '11:00 PM', venue: 'Main Church', desc: 'Welcoming the New Year 2025 with a thanksgiving Mass and Adoration through the night.' }
    ],
    feast: [
      { day: '13', month: 'May', year: '2026', type: 'Main Feast', title: 'Our Lady of Fatima — Annual Parish Feast', time: 'Full Day Celebration', venue: 'Our Lady of Fatima Shrine, Krishnagiri', desc: 'The grandest celebration of the year! Novena prayers, solemn Mass, candlelight procession, cultural programs and community feast. Join thousands of devotees in honoring Our Lady.' }
    ]
  },

  socialLinks: {
    whatsapp: '', facebook: '', instagram: '', youtube: '',
    telegram: '', twitter: '', linkedin: '', email: 'mailto:fathimashrine.kgri@gmail.com'
  },

  currentPriest: {
    name: 'Rev. Fr. R. Arulraj',
    since: '2025',
    bio: 'Rev. Fr. R. Arulraj serves as the Parish Priest of Our Lady of Fatima Shrine, Krishnagiri, guiding the faithful community with pastoral care, spiritual leadership, and devoted service to God\'s people.',
    photo: null
  }
};

// ============================================================
// DATA MANAGER — Reads from localStorage (prefix: shrine_)
// Admin stores with full key: shrine_xxx
// DataManager adds prefix automatically: get('xxx') → shrine_xxx
// ============================================================

const DataManager = {
  get(key) {
    try {
      const stored = localStorage.getItem(`shrine_${key}`);
      return stored ? JSON.parse(stored) : DEFAULT_DATA[key];
    } catch {
      return DEFAULT_DATA[key];
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`shrine_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }
};

// ============================================================
// IMAGE MANAGER — Slot-based image storage, one key per container
// Storage key format: shrine_img_<slotId>  (e.g. shrine_img_gallery-slot-3)
// ============================================================

const ImageManager = {
  _prefix: 'shrine_img_',

  get(slotId) {
    try { return localStorage.getItem(this._prefix + slotId) || null; } catch { return null; }
  },

  set(slotId, base64) {
    try { localStorage.setItem(this._prefix + slotId, base64); } catch {}
  },

  remove(slotId) {
    try { localStorage.removeItem(this._prefix + slotId); } catch {}
  },

  // Apply all stored images to their containers on page load
  applyAll() {
    // Gallery slots (1–12)
    DEFAULT_DATA.gallery.forEach((_, i) => {
      const slotId = `gallery-slot-${i + 1}`;
      // GalleryManager reads these during renderGallery() — no direct DOM write needed here
    });

    // Priest photo
    const priestSrc = this.get('priest-photo');
    if (priestSrc) {
      const frame = document.getElementById('current-priest-photo-frame');
      if (frame) frame.innerHTML = `<img src="${priestSrc}" alt="Parish Priest" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />`;
      // Keep shrine_priestPhoto in sync for PriestManager backward compat
      try { localStorage.setItem('shrine_priestPhoto', priestSrc); } catch {}
    }

    // Hero background
    const heroBg = this.get('hero-bg');
    if (heroBg) {
      const bgEl = document.querySelector('.hero-bg');
      if (bgEl) bgEl.style.backgroundImage = `url(${heroBg})`;
    }
  }
};

// ============================================================
// THEME MANAGER
// ============================================================

const ThemeManager = {
  init() {
    const saved = localStorage.getItem('shrine_theme') || 'dark';
    this.apply(saved);
    document.getElementById('theme-toggle')?.addEventListener('click', () => this.toggle());
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('shrine_theme', theme);
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

// ============================================================
// NAVIGATION MANAGER
// ============================================================

const NavManager = {
  init() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      document.getElementById('scroll-top')?.classList.toggle('visible', window.scrollY > 400);
    });

    menuToggle?.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    });

    mobileClose?.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
};

// ============================================================
// HERO PARTICLES
// ============================================================

const ParticleManager = {
  init() {
    const container = document.getElementById('hero-particles');
    if (!container) return;
    const count = window.innerWidth < 768 ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 6 + 3;
      p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;animation-duration:${Math.random() * 15 + 10}s;animation-delay:-${Math.random() * 10}s;opacity:${Math.random() * 0.6 + 0.2};`;
      container.appendChild(p);
    }
  }
};

// ============================================================
// SCROLL REVEAL
// ============================================================

const ScrollReveal = {
  observer: null,
  init() {
    if (!this.observer) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            this.observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
    }
    document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)').forEach(el => {
      this.observer.observe(el);
    });
  }
};

// ============================================================
// SCROLL TO TOP
// ============================================================

const ScrollTop = {
  init() {
    document.getElementById('scroll-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};

// ============================================================
// TOAST NOTIFICATION
// ============================================================

const Toast = {
  show(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  }
};

// ============================================================
// HISTORY TIMELINES
// ============================================================

const HistoryRenderer = {
  render(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = data.map((item) => `
      <div class="timeline-item reveal">
        <div class="timeline-date-col">
          <div class="timeline-date-badge">${item.year}</div>
        </div>
        <div class="timeline-center"><div class="timeline-dot"></div></div>
        <div class="timeline-content-col">
          <div class="timeline-card">
            <div class="timeline-card-title">${item.title}</div>
            <p class="timeline-card-text">${item.text}</p>
          </div>
        </div>
      </div>
    `).join('');
    ScrollReveal.init();
  },
  init() {
    this.render(DataManager.get('historyIgnatius'), 'timeline-ignatius');
    this.render(DataManager.get('historyFatima'), 'timeline-fatima');
  }
};

// ============================================================
// PRIESTS HISTORY TABLE
// ============================================================

const PriestsHistoryRenderer = {
  init() {
    const tbody = document.getElementById('priests-history-tbody');
    if (!tbody) return;
    const data = DataManager.get('priestsHistory');
    tbody.innerHTML = data.map(p => `
      <tr class="${p.isCurrent ? 'current-row' : ''}">
        <td class="serial">${p.serial}</td>
        <td>${p.name}${p.isCurrent ? '<span class="current-badge">Current</span>' : ''}</td>
        <td>${p.period}</td>
        <td>${p.duration}</td>
      </tr>
    `).join('');
  }
};

// ============================================================
// PARISH PRIESTS CARDS
// ============================================================

const ParishPriestsRenderer = {
  init() {
    const grid = document.getElementById('parish-priests-grid');
    if (!grid) return;
    // Merge default + admin-added priests
    const adminData = (() => { try { const v = localStorage.getItem('shrine_parishPriests'); return v ? JSON.parse(v) : null; } catch { return null; } })();
    const data = adminData || DEFAULT_DATA.parishPriests;

    grid.innerHTML = data.map((p, i) => `
      <div class="person-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="person-card-icon">⛪</div>
        <h3 class="person-card-name">${p.name}</h3>
        <p class="person-card-subtitle">Ordained Priest</p>
        <div class="person-card-details">
          <div class="person-detail"><span class="icon"><i class="fas fa-calendar-alt"></i></span><span class="label">Ordination:</span><span>${p.ordination}</span></div>
          <div class="person-detail"><span class="icon"><i class="fas fa-church"></i></span><span class="label">Diocese:</span><span>${p.diocese}</span></div>
          <div class="person-detail"><span class="icon"><i class="fas fa-users"></i></span><span class="label">Parents:</span><span>${p.parents}</span></div>
        </div>
      </div>
    `).join('');
    ScrollReveal.init();
  }
};

// ============================================================
// SISTERS CARDS
// ============================================================

const SistersRenderer = {
  init() {
    const grid = document.getElementById('parish-sisters-grid');
    if (!grid) return;
    const adminData = (() => { try { const v = localStorage.getItem('shrine_parishSisters'); return v ? JSON.parse(v) : null; } catch { return null; } })();
    const data = adminData || DEFAULT_DATA.parishSisters;

    grid.innerHTML = data.map((s, i) => `
      <div class="person-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="person-card-icon">🕊️</div>
        <h3 class="person-card-name">${s.name}</h3>
        <p class="person-card-subtitle">${s.congregation}</p>
        <div class="person-card-details">
          <div class="person-detail"><span class="icon"><i class="fas fa-dove"></i></span><span class="label">First Vow:</span><span>${s.firstVow}</span></div>
          <div class="person-detail"><span class="icon"><i class="fas fa-ring"></i></span><span class="label">Final Vow:</span><span>${s.finalVow}</span></div>
        </div>
      </div>
    `).join('');
    ScrollReveal.init();
  }
};

// ============================================================
// MASS TIMINGS
// ============================================================

const MassTimingsRenderer = {
  init() {
    const grid = document.getElementById('mass-timings-grid');
    if (!grid) return;
    const data = DataManager.get('massTimings');
    grid.innerHTML = data.map((m, i) => `
      <div class="timing-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="timing-icon">${m.icon}</div>
        <h3 class="timing-title">${m.title}</h3>
        <div class="timing-schedule">
          ${m.schedule.map(s => `
            <div class="timing-entry">
              <span class="time">${s.time}</span>
              <span class="lang"> — ${s.lang}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
    ScrollReveal.init();
  }
};

// ============================================================
// MINISTRIES
// ============================================================

const MinistriesRenderer = {
  init() {
    const grid = document.getElementById('ministries-grid');
    if (!grid) return;
    const data = DataManager.get('ministries');
    grid.innerHTML = data.map((m, i) => `
      <article class="ministry-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="ministry-img" style="background: linear-gradient(135deg, ${m.color}33, ${m.color}11);">
          <span style="font-size:3.5rem; position:relative; z-index:1;">${m.icon}</span>
        </div>
        <div class="ministry-body">
          <h3 class="ministry-title">${m.title}</h3>
          <p class="ministry-desc">${m.desc}</p>
          <a href="#contact" class="ministry-contact">Join this ministry <i class="fas fa-arrow-right"></i></a>
        </div>
      </article>
    `).join('');
    ScrollReveal.init();
  }
};

// ============================================================
// GALLERY — FIXED: uses event delegation, no base64 in onclick
// ============================================================

const GalleryManager = {
  currentFilter: 'all',
  lightboxOpen: false,
  filteredItems: [],   // ← stored for lightbox access by index

  init() {
    this.renderGallery();
    this.initFilters();
    this.initLightbox();
  },

  renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    // Base slots from DEFAULT_DATA — each slot has a unique slotId (gallery-slot-1 … gallery-slot-12)
    const allSlots = DEFAULT_DATA.gallery;

    this.filteredItems = (this.currentFilter === 'all'
      ? allSlots
      : allSlots.filter(item => item.cat === this.currentFilter)
    ).map((item, _, arr) => ({
      ...item,
      slotIdx: allSlots.indexOf(item)   // original index → stable slotId
    }));

    grid.innerHTML = this.filteredItems.map((item, i) => {
      const slotId = `gallery-slot-${item.slotIdx + 1}`;
      const src = ImageManager.get(slotId);
      return `
        <div class="gallery-item reveal"
             data-cat="${item.cat}"
             data-gidx="${i}"
             data-slot-id="${slotId}"
             style="transition-delay:${(i % 6) * 0.06}s"
             role="button" tabindex="0"
             aria-label="View ${this._esc(item.label)}">
          ${src
            ? `<img src="${src}" alt="${this._esc(item.label)}" loading="lazy" />`
            : `<div class="gallery-placeholder">
                 <span>${item.emoji || '🖼️'}</span>
                 <span>${item.label}</span>
               </div>`
          }
          <div class="gallery-item-overlay">
            <div class="gallery-item-cat">${this.getCatLabel(item.cat)}</div>
            <div class="gallery-item-label">${item.label}</div>
          </div>
        </div>`;
    }).join('');

    // Event delegation for lightbox
    grid.onclick = (e) => {
      const el = e.target.closest('[data-gidx]');
      if (!el) return;
      const idx = parseInt(el.dataset.gidx, 10);
      const item = this.filteredItems[idx];
      if (!item) return;
      const src = ImageManager.get(`gallery-slot-${item.slotIdx + 1}`);
      if (src) this.openLightbox(src, item.label);
    };
    grid.onkeydown = (e) => {
      if (e.key === 'Enter') {
        const el = e.target.closest('[data-gidx]');
        if (!el) return;
        const idx = parseInt(el.dataset.gidx, 10);
        const item = this.filteredItems[idx];
        if (!item) return;
        const src = ImageManager.get(`gallery-slot-${item.slotIdx + 1}`);
        if (src) this.openLightbox(src, item.label);
      }
    };

    ScrollReveal.init();
  },

  // Escape HTML-special chars for safe use in attributes
  _esc(str) {
    return String(str || '').replace(/[&'"<>]/g, c => ({'&':'&amp;',"'":'&#39;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
  },

  getCatLabel(cat) {
    return { church: 'Church Building', liturgy: 'Liturgical Celebrations', feast: 'Feast Celebrations', youth: 'Youth Activities', community: 'Community Service', events: 'Special Events' }[cat] || cat;
  },

  initFilters() {
    document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderGallery();
      });
    });
  },

  initLightbox() {
    const lightbox = document.getElementById('lightbox');
    document.getElementById('lightbox-close')?.addEventListener('click', () => this.closeLightbox());
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) this.closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.lightboxOpen) this.closeLightbox(); });
  },

  openLightbox(src, label) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lightbox) return;
    if (src && img) {
      img.src = src;
      img.alt = label || 'Gallery image';
      img.style.display = 'block';
    } else if (img) {
      img.style.display = 'none';
    }
    lightbox.classList.add('open');
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden';
  },

  closeLightbox() {
    document.getElementById('lightbox')?.classList.remove('open');
    this.lightboxOpen = false;
    document.body.style.overflow = '';
  }
};

// ============================================================
// EVENTS
// ============================================================

const EventsManager = {
  currentTab: 'upcoming',

  init() {
    this.renderEvents();
    this.initTabs();
    this.initModal();
  },

  renderEvents() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;

    const defaults = DataManager.get('events') || {};
    let adminEvents = {};
    try {
      const raw = localStorage.getItem('shrine_adminEvents');
      adminEvents = raw ? JSON.parse(raw) : {};
    } catch { adminEvents = {}; }

    const merged = {
      upcoming: [...(defaults.upcoming || []), ...(adminEvents.upcoming || [])],
      past: [...(defaults.past || []), ...(adminEvents.past || [])],
      feast: [...(defaults.feast || []), ...(adminEvents.feast || [])]
    };

    const data = merged[this.currentTab] || [];

    if (data.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px; color:var(--text-secondary);"><div style="font-size:3rem; margin-bottom:16px;">📅</div><p>No events to display at this time. Check back soon!</p></div>`;
      return;
    }

    grid.innerHTML = data.map((ev, i) => `
      <article class="event-card reveal" style="transition-delay:${i * 0.1}s">
        <div class="event-card-header">
          <div class="event-date-block">
            <div class="event-date-day">${ev.day}</div>
            <div class="event-date-month">${ev.month}</div>
            <div class="event-date-year">${ev.year}</div>
          </div>
          <span class="event-type-badge">${ev.type}</span>
        </div>
        <div class="event-card-body">
          <h3 class="event-title">${ev.title}</h3>
          <div class="event-meta">
            <div class="event-meta-item"><i class="fas fa-clock icon"></i><span>${ev.time}</span></div>
            <div class="event-meta-item"><i class="fas fa-map-marker-alt icon"></i><span>${ev.venue}</span></div>
          </div>
          <p class="event-desc">${ev.desc}</p>
          ${this.currentTab !== 'past' ? `
            <button class="btn btn-primary" data-event-title="${ev.title.replace(/"/g,'&quot;')}" onclick="EventsManager.openRegistration(this.dataset.eventTitle)">
              <i class="fas fa-user-plus"></i> Register
            </button>` : ''}
        </div>
      </article>
    `).join('');
    ScrollReveal.init();
  },

  initTabs() {
    document.querySelectorAll('.events-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.events-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        this.currentTab = tab.dataset.tab;
        this.renderEvents();
      });
    });
  },

  initModal() {
    const modal = document.getElementById('event-modal');
    const closeModal = () => { modal?.classList.remove('open'); document.body.style.overflow = ''; };
    document.getElementById('event-modal-close')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.getElementById('event-register-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name     = document.getElementById('reg-name')?.value.trim()  || '';
      const phone    = document.getElementById('reg-phone')?.value.trim() || '';
      const email    = document.getElementById('reg-email')?.value.trim() || '';
      const count    = document.getElementById('reg-count')?.value        || '1';
      const subtitle = document.getElementById('event-modal-subtitle')?.textContent || '';
      const eventTitle = subtitle.replace('Registering for: ', '').trim();

      if (!name || !phone) { Toast.show('⚠️ Please fill in Name and Phone.'); return; }

      // ✅ Save registration to localStorage
      const regs = (() => { try { return JSON.parse(localStorage.getItem('shrine_eventRegistrations') || '[]'); } catch { return []; } })();
      regs.push({
        id:         Date.now(),
        name,
        phone,
        email,
        attendees:  count,
        eventTitle,
        date:       new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }),
        status:     'pending'
      });
      localStorage.setItem('shrine_eventRegistrations', JSON.stringify(regs));

      document.getElementById('event-register-form').reset();
      document.getElementById('reg-count').value = '1';
      closeModal();
      Toast.show('🎉 Registration submitted! We\'ll confirm soon.');
    });
  },

  openRegistration(title) {
    const modal    = document.getElementById('event-modal');
    const subtitle = document.getElementById('event-modal-subtitle');
    if (subtitle) subtitle.textContent = `Registering for: ${title}`;
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
};

// ============================================================
// PRAYER FORM
// ============================================================

const PrayerManager = {
  init() {
    document.getElementById('prayer-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('prayer-type-select')?.value;
      const intention = document.getElementById('prayer-intention')?.value?.trim();
      if (!type || !intention) { Toast.show('⚠️ Please fill in all required fields.'); return; }

      const requests = (() => { try { return JSON.parse(localStorage.getItem('shrine_prayerRequests') || '[]'); } catch { return []; } })();
      requests.push({
        id: Date.now(),
        name: document.getElementById('prayer-name')?.value || 'Anonymous',
        type,
        intention,
        contact: document.getElementById('prayer-contact')?.value || '',
        anonymous: document.getElementById('prayer-anonymous')?.checked,
        massIntention: document.getElementById('prayer-mass-intention')?.checked,
        date: new Date().toLocaleDateString('en-IN'),
        status: 'pending'
      });
      localStorage.setItem('shrine_prayerRequests', JSON.stringify(requests));

      document.getElementById('prayer-form').reset();
      Toast.show('🙏 Your prayer request has been submitted. We pray for you!');
    });
  }
};

// ============================================================
// SOCIAL LINKS MANAGER
// ============================================================

const SocialManager = {
  init() {
    const links = DataManager.get('socialLinks') || {};
    ['whatsapp', 'facebook', 'instagram', 'youtube', 'telegram', 'twitter', 'linkedin'].forEach(id => {
      const href = links[id];
      if (href) {
        const el = document.getElementById(`social-${id}`); if (el) el.href = href;
        const fe = document.getElementById(`footer-${id}`); if (fe) fe.href = href;
      }
    });
    const emailHref = links.email || 'mailto:fathimashrine.kgri@gmail.com';
    const se = document.getElementById('social-email'); if (se) se.href = emailHref;
  }
};

// ============================================================
// PARISH PRIEST MANAGER — ✅ NEW: loads priest info/photo from admin
// ============================================================

const PriestManager = {
  init() {
    // Load priest info saved by admin
    let info = null;
    try { const raw = localStorage.getItem('shrine_priestInfo'); info = raw ? JSON.parse(raw) : null; } catch {}

    if (info) {
      const nameEl = document.getElementById('priest-name-display');
      if (nameEl && info.name) nameEl.textContent = info.name;

      if (info.since) {
        const metaItems = document.querySelectorAll('.priest-meta-item');
        if (metaItems.length > 0) {
          const iconEl = metaItems[0].querySelector('.icon');
          const iconHTML = iconEl ? iconEl.outerHTML : '';
          metaItems[0].innerHTML = `${iconHTML} Serving since ${info.since}`;
        }
      }

      if (info.bio) {
        const bioEl = document.querySelector('blockquote.priest-bio, .priest-bio');
        if (bioEl) bioEl.innerHTML = info.bio.replace(/\n/g, '<br>');
      }
    }

    // Load priest photo — check ImageManager first (slot-based), then legacy shrine_priestPhoto
    const frame = document.getElementById('current-priest-photo-frame');
    if (!frame) return;
    const slotSrc = ImageManager.get('priest-photo');
    const legacySrc = (() => { try { return localStorage.getItem('shrine_priestPhoto'); } catch { return null; } })();
    const photo = slotSrc || legacySrc;
    if (photo) {
      frame.innerHTML = `<img src="${photo}" alt="Parish Priest" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />`;
    }
  }
};

// ============================================================
// FOOTER
// ============================================================
// LIVE STREAM MANAGER
// Storage key: shrine_liveSettings
// ============================================================

const LiveManager = {
  DEFAULTS: {
    status:       'offline',   // 'live' | 'offline' | 'scheduled'
    url:          '',
    scheduledMsg: '',
    title:        'Live Mass — Our Lady of Fatima Shrine',
    subtitle:     'Our Lady of Fatima Shrine, Krishnagiri'
  },

  _settings: null,

  getSettings() {
    try {
      const raw = localStorage.getItem('shrine_liveSettings');
      this._settings = raw ? JSON.parse(raw) : { ...this.DEFAULTS };
    } catch { this._settings = { ...this.DEFAULTS }; }
    return this._settings;
  },

  // Convert YouTube/Facebook watch URL → embed URL
  toEmbedUrl(url) {
    if (!url) return '';
    // YouTube: youtu.be/ID or youtube.com/watch?v=ID or youtube.com/live/ID
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|live\/|embed\/))([A-Za-z0-9_-]{11})/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
    // Facebook live
    if (url.includes('facebook.com') || url.includes('fb.watch')) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`;
    }
    // Already an embed URL or generic iframe src
    return url;
  },

  getPlatformLabel(url) {
    if (!url) return 'Watch Live';
    if (url.includes('youtube') || url.includes('youtu.be')) return 'Open on YouTube';
    if (url.includes('facebook') || url.includes('fb.watch')) return 'Open on Facebook';
    return 'Open Live Stream';
  },

  getPlatformIcon(url) {
    if (!url) return 'fas fa-play-circle';
    if (url.includes('youtube') || url.includes('youtu.be')) return 'fab fa-youtube';
    if (url.includes('facebook') || url.includes('fb.watch')) return 'fab fa-facebook-f';
    return 'fas fa-broadcast-tower';
  },

  init() {
    const s = this.getSettings();
    // Update pulsing dot on hero button
    const dot = document.getElementById('live-pulse-dot');
    if (dot) dot.style.display = s.status === 'live' ? 'inline-block' : 'none';
    // Update modal content if already open
    this.updateModal(s);
  },

  openModal() {
    const s = this.getSettings();
    this.updateModal(s);
    const modal = document.getElementById('live-modal');
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  updateModal(s) {
    if (!s) s = this.getSettings();

    // Title / subtitle
    const titleEl = document.getElementById('live-modal-title');
    const subEl   = document.getElementById('live-modal-subtitle');
    if (titleEl) titleEl.textContent = s.title || 'Watch Live Mass';
    if (subEl)   subEl.textContent   = s.subtitle || '';

    // Status badge
    const badge = document.getElementById('live-status-badge');
    if (badge) {
      const labels = { live: '🔴 LIVE NOW', offline: '⚫ Offline', scheduled: '🟡 Upcoming' };
      const colors = { live: '#EF4444', offline: '#6B7280', scheduled: '#F59E0B' };
      badge.textContent = labels[s.status] || '⚫ Offline';
      badge.style.background = (colors[s.status] || '#6B7280') + '22';
      badge.style.color       = colors[s.status] || '#6B7280';
      badge.style.borderColor = (colors[s.status] || '#6B7280') + '55';
    }

    // Schedule note
    const note = document.getElementById('live-schedule-note');
    if (note) note.textContent = s.scheduledMsg || '';

    // Embed
    const embedWrap = document.getElementById('live-embed-wrap');
    const ph        = document.getElementById('live-embed-placeholder');
    const linkWrap  = document.getElementById('live-link-wrap');
    const linkEl    = document.getElementById('live-external-link');
    const linkLabel = document.getElementById('live-link-label');
    const linkIcon  = linkEl?.querySelector('i');

    const embedUrl = this.toEmbedUrl(s.url);

    if (embedWrap) {
      // Remove old iframe if any
      embedWrap.querySelectorAll('iframe').forEach(f => f.remove());
    }

    if (embedUrl && (s.status === 'live' || s.status === 'scheduled')) {
      // Show embed
      if (ph) ph.style.display = 'none';
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.cssText = 'width:100%;height:100%;border:none;border-radius:10px;';
      embedWrap?.appendChild(iframe);
      // Show external link too
      if (linkWrap) linkWrap.style.display = 'block';
      if (linkEl)   linkEl.href = s.url;
      if (linkLabel) linkLabel.textContent = this.getPlatformLabel(s.url);
      if (linkIcon) { linkIcon.className = ''; linkIcon.classList.add(...this.getPlatformIcon(s.url).split(' ')); }
    } else if (s.url && s.status === 'offline') {
      // Offline — show placeholder + direct link only
      if (ph) { ph.style.display = 'flex'; document.getElementById('live-ph-msg').innerHTML = 'Stream is currently <strong>offline</strong>.<br>Check back during scheduled Mass times.'; }
      if (linkWrap) linkWrap.style.display = 'block';
      if (linkEl)   linkEl.href = s.url;
      if (linkLabel) linkLabel.textContent = this.getPlatformLabel(s.url);
      if (linkIcon) { linkIcon.className = ''; linkIcon.classList.add(...this.getPlatformIcon(s.url).split(' ')); }
    } else {
      // No URL configured
      if (ph) { ph.style.display = 'flex'; const msg = document.getElementById('live-ph-msg'); if (msg) msg.innerHTML = 'No live stream configured.<br>Admin can add a YouTube or Facebook link.'; }
      if (linkWrap) linkWrap.style.display = 'none';
    }
  },

  closeModal() {
    const modal = document.getElementById('live-modal');
    modal?.classList.remove('open');
    document.body.style.overflow = '';
    // Remove iframe to stop playback
    document.getElementById('live-embed-wrap')?.querySelectorAll('iframe').forEach(f => f.remove());
  },

  initModalClose() {
    document.getElementById('live-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('live-modal')?.addEventListener('click', e => { if (e.target === document.getElementById('live-modal')) this.closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.closeModal(); });
  }
};

// ============================================================
// BANK MANAGER — Loads & displays bank details + QR from admin
// ============================================================

const BankManager = {
  DEFAULTS: {
    accountName: 'Our Lady of Fatima Shrine',
    bankName:    'To Be Updated',
    accountNo:   'XXXX XXXX XXXX',
    ifsc:        'XXXXX0000000',
    branch:      'Krishnagiri Branch',
    upiId:       'fathimashrine.kgri@upi',
    notes:       'All donations are gratefully received. God bless you.'
  },

  init() {
    let d;
    try {
      const raw = localStorage.getItem('shrine_bankDetails');
      d = raw ? JSON.parse(raw) : this.DEFAULTS;
    } catch { d = this.DEFAULTS; }

    // Update bank text fields
    const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
    set('bk-account-name', d.accountName);
    set('bk-bank-name',    d.bankName);
    set('bk-account-no',  d.accountNo);
    set('bk-ifsc',         d.ifsc);
    set('bk-branch',       d.branch);
    set('bk-notes',        d.notes);

    // UPI field
    const upiEl = document.getElementById('donation-upi-id');
    if (upiEl && d.upiId) upiEl.textContent = `UPI ID: ${d.upiId}`;

    // QR scanner image
    const qrSrc = ImageManager.get('bank-qr');
    const wrap  = document.getElementById('donation-qr-wrap');
    if (wrap && qrSrc) {
      // Remove placeholder, insert img
      const ph = document.getElementById('donation-qr-placeholder');
      if (ph) ph.style.display = 'none';
      let img = wrap.querySelector('img.bank-qr-img');
      if (!img) {
        img = document.createElement('img');
        img.className = 'bank-qr-img';
        img.alt = 'QR Code';
        wrap.appendChild(img);
      }
      img.src = qrSrc;
    } else {
      // Restore placeholder if no QR
      const ph = document.getElementById('donation-qr-placeholder');
      if (ph) ph.style.display = '';
      const img = wrap?.querySelector('img.bank-qr-img');
      if (img) img.remove();
    }

    // Store current data for copy buttons
    this._current = d;
  },

  copy(type) {
    const d = this._current || this.DEFAULTS;
    const text = type === 'upi' ? d.upiId : d.accountNo;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      if (window.InlineAdmin) InlineAdmin.toast(`✓ Copied: ${text}`);
      else alert(`Copied: ${text}`);
    }).catch(() => {
      // Fallback for non-HTTPS
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
      if (window.InlineAdmin) InlineAdmin.toast(`✓ Copied: ${text}`);
    });
  }
};

// ============================================================
// FOOTER
// ============================================================

const FooterManager = {
  init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }
};

// ============================================================
// INLINE ADMIN MANAGER — Integrated admin system (no separate page)
// ============================================================

const InlineAdmin = {
  // ── State ──────────────────────────────────────────────────
  isLoggedIn: false,
  currentPanel: null,
  pendingPhotos: [],
  editingEvent: null,
  editingPriestIdx: null,
  confirmResolve: null,

  CFG: {
    sessionKey: 'shrine_admin_session',
    pwKey:      'shrine_admin_password',
    userKey:    'shrine_admin_username',
    defUser:    'admin',
    defPw:      'fatima2025'
  },

  // ── Storage ────────────────────────────────────────────────
  store: {
    get(k, fb = null) { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : fb; } catch { return fb; } },
    set(k, v)         { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k)            { try { localStorage.removeItem(k); } catch {} }
  },

  // ── Init ───────────────────────────────────────────────────
  init() {
    // Login modal
    document.getElementById('admin-nav-login-btn')?.addEventListener('click', () => this.showLoginModal());
    document.getElementById('admin-nav-logout-btn')?.addEventListener('click', () => this.logout());
    document.getElementById('ail-close-btn')?.addEventListener('click',       () => this.hideLoginModal());
    document.getElementById('ail-modal')?.addEventListener('click', e => { if (e.target === document.getElementById('ail-modal')) this.hideLoginModal(); });
    document.getElementById('ail-form')?.addEventListener('submit', e => { e.preventDefault(); this.login(); });
    document.getElementById('ail-password')?.addEventListener('input', () => { document.getElementById('ail-error').style.display = 'none'; });

    // Confirm dialog
    document.getElementById('iadmin-confirm-yes')?.addEventListener('click', () => {
      document.getElementById('iadmin-confirm').style.display = 'none';
      if (this.confirmResolve) { this.confirmResolve(true); this.confirmResolve = null; }
    });
    document.getElementById('iadmin-confirm-no')?.addEventListener('click', () => {
      document.getElementById('iadmin-confirm').style.display = 'none';
      if (this.confirmResolve) { this.confirmResolve(false); this.confirmResolve = null; }
    });

    // Esc closes drawer
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.closePanel(); });

    // Check existing session
    const session = this.store.get(this.CFG.sessionKey);
    if (session?.loggedIn) this.enterAdminMode();
  },

  // ── Auth ───────────────────────────────────────────────────
  showLoginModal() {
    const m = document.getElementById('ail-modal');
    if (m) m.style.display = 'flex';
    document.getElementById('ail-error').style.display = 'none';
    document.getElementById('ail-username').value = '';
    document.getElementById('ail-password').value = '';
    setTimeout(() => document.getElementById('ail-username')?.focus(), 100);
  },

  hideLoginModal() {
    const m = document.getElementById('ail-modal');
    if (m) m.style.display = 'none';
  },

  login() {
    const user   = document.getElementById('ail-username').value.trim();
    const pw     = document.getElementById('ail-password').value;
    const okUser = this.store.get(this.CFG.userKey, this.CFG.defUser);
    const okPw   = this.store.get(this.CFG.pwKey,   this.CFG.defPw);

    if (user === okUser && pw === okPw) {
      this.store.set(this.CFG.sessionKey, { loggedIn: true, time: Date.now() });
      this.hideLoginModal();
      this.enterAdminMode();
      this.toast('✓ Welcome, Admin! Use the toolbar below to manage content.', 'success', 5000);
    } else {
      document.getElementById('ail-error').style.display = 'flex';
      document.getElementById('ail-password').value = '';
    }
  },

  logout() {
    this.store.del(this.CFG.sessionKey);
    this.closePanel();
    this.exitAdminMode();
    this.toast('Logged out from admin mode.');
  },

  enterAdminMode() {
    this.isLoggedIn = true;
    document.getElementById('iadmin-toolbar').style.display   = 'flex';
    document.getElementById('admin-nav-login-btn').style.display  = 'none';
    document.getElementById('admin-nav-logout-btn').style.display = 'flex';
    document.body.classList.add('admin-active');
    // Update prayer badge
    const prayers = this.store.get('shrine_prayerRequests', []);
    const badge = document.getElementById('iadmin-prayer-badge');
    if (badge) badge.textContent = prayers.length;
  },

  exitAdminMode() {
    this.isLoggedIn = false;
    document.getElementById('iadmin-toolbar').style.display   = 'none';
    document.getElementById('admin-nav-login-btn').style.display  = 'flex';
    document.getElementById('admin-nav-logout-btn').style.display = 'none';
    document.body.classList.remove('admin-active');
  },

  // ── Panel ──────────────────────────────────────────────────
  openPanel(section) {
    if (!this.isLoggedIn) { this.showLoginModal(); return; }
    this.currentPanel = section;
    const titles = {
      gallery: ['📸', 'Gallery Manager'],
      events:  ['📅', 'Events Manager'],
      timings: ['⏰', 'Mass Timings'],
      priest:  ['👤', 'Parish Priest'],
      'priests-list': ['📋', 'Priests & Sisters'],
      prayers: ['🙏', 'Prayer Requests'],
      social:  ['🔗', 'Social Media Links'],
      contact: ['📞', 'Contact Details'],
      bank:    ['🏦', 'Bank Details & QR Code'],
      live:    ['📡', 'Watch Live Settings'],
      password:['🔑', 'Change Password']
    };
    const [icon, title] = titles[section] || ['⚙️', 'Admin'];
    document.getElementById('iadmin-drawer-icon').textContent  = icon;
    document.getElementById('iadmin-drawer-title').textContent = title;

    const content = document.getElementById('iadmin-drawer-content');
    content.innerHTML = this.getPanelHTML(section);

    const overlay = document.getElementById('iadmin-overlay');
    const drawer  = document.getElementById('iadmin-drawer');
    overlay.style.display = 'block';
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';

    this.bindPanelEvents(section);
  },

  closePanel() {
    const drawer  = document.getElementById('iadmin-drawer');
    const overlay = document.getElementById('iadmin-overlay');
    drawer?.classList.remove('open');
    if (overlay) overlay.style.display = 'none';
    document.body.style.overflow = '';
    this.currentPanel = null;
    this.editingEvent = null;
    this.editingPriestIdx = null;
    this.pendingPhotos = [];
  },

  // ── Panel HTML Generators ─────────────────────────────────
  getPanelHTML(section) {
    switch (section) {
      case 'gallery':      return this.galleryHTML();
      case 'events':       return this.eventsHTML();
      case 'timings':      return this.timingsHTML();
      case 'priest':       return this.priestHTML();
      case 'priests-list': return this.priestsListHTML();
      case 'prayers':      return this.prayersHTML();
      case 'social':       return this.socialHTML();
      case 'contact':      return this.contactHTML();
      case 'bank':         return this.bankHTML();
      case 'live':         return this.liveHTML();
      case 'password':     return this.passwordHTML();
      default: return '<p>Unknown section.</p>';
    }
  },

  /* ───── GALLERY (slot-based — each slot has its own ID) ───── */
  galleryHTML() {
    const slots = DEFAULT_DATA.gallery;
    const catLabel = {church:'Church',liturgy:'Liturgy',feast:'Feast',youth:'Youth',community:'Community',events:'Events'};

    const slotCards = slots.map((slot, i) => {
      const slotId = `gallery-slot-${i + 1}`;
      const src = ImageManager.get(slotId);
      return `
        <div class="ia-slot-card">
          <div class="ia-slot-preview">
            ${src ? `<img src="${src}" alt="${slot.label}" />` : `<div class="ia-slot-ph">${slot.emoji}</div>`}
            <span class="ia-slot-num">${i + 1}</span>
          </div>
          <div class="ia-slot-info">
            <div class="ia-slot-name">${slot.label}</div>
            <span class="ia-tag">${catLabel[slot.cat] || slot.cat}</span>
          </div>
          <div class="ia-slot-actions">
            <label class="ia-slot-upload-btn" title="Upload image for this slot">
              <input type="file" accept="image/*" style="display:none;"
                     onchange="InlineAdmin.uploadToSlot('${slotId}', this)" />
              📷 Upload
            </label>
            ${src ? `<button class="ia-slot-remove-btn" onclick="InlineAdmin.removeSlotImage('${slotId}')" title="Remove">🗑️</button>` : ''}
          </div>
        </div>`;
    }).join('');

    // Other images section
    const priestSrc = ImageManager.get('priest-photo');
    const heroBgSrc = ImageManager.get('hero-bg');
    const otherImages = [
      { id:'priest-photo',  label:'Parish Priest Photo', emoji:'👤', src: priestSrc },
      { id:'hero-bg',       label:'Hero Background',      emoji:'🏛️', src: heroBgSrc }
    ].map(img => `
      <div class="ia-slot-card">
        <div class="ia-slot-preview">
          ${img.src ? `<img src="${img.src}" alt="${img.label}" />` : `<div class="ia-slot-ph">${img.emoji}</div>`}
        </div>
        <div class="ia-slot-info"><div class="ia-slot-name">${img.label}</div></div>
        <div class="ia-slot-actions">
          <label class="ia-slot-upload-btn">
            <input type="file" accept="image/*" style="display:none;"
                   onchange="InlineAdmin.uploadToSlot('${img.id}', this)" />
            📷 Upload
          </label>
          ${img.src ? `<button class="ia-slot-remove-btn" onclick="InlineAdmin.removeSlotImage('${img.id}')">🗑️</button>` : ''}
        </div>
      </div>`).join('');

    return `
      <div class="ia-section">
        <div class="ia-section-title">📸 Gallery Slots (1–${slots.length})</div>
        <p class="ia-help">Each slot maps to a specific position in the gallery. Upload replaces only that slot — no new cards are created.</p>
        <div class="ia-slot-grid">${slotCards}</div>
      </div>
      <div class="ia-section">
        <div class="ia-section-title">🖼️ Other Image Containers</div>
        <div class="ia-slot-grid">${otherImages}</div>
      </div>
    `;
  },

  /* ───── EVENTS ───── */
  eventsHTML() {
    const stored  = this.store.get('shrine_adminEvents', { upcoming:[], past:[], feast:[] });
    const allEvs  = [];
    ['upcoming','past','feast'].forEach(tab => (stored[tab]||[]).forEach((ev,i) => allEvs.push({...ev,tab,idx:i})));

    const rows = allEvs.length === 0
      ? '<tr><td colspan="4" class="ia-empty-cell">No custom events yet.</td></tr>'
      : allEvs.map(ev => `
        <tr>
          <td>${ev.day} ${ev.month} ${ev.year}</td>
          <td>${ev.title}</td>
          <td><span class="ia-tag">${ev.tab}</span></td>
          <td>
            <button class="ia-icon-btn ia-edit" onclick="InlineAdmin.editEvent('${ev.tab}',${ev.idx})" title="Edit">✏️</button>
            <button class="ia-icon-btn ia-del"  onclick="InlineAdmin.deleteEvent('${ev.tab}',${ev.idx})" title="Delete">🗑️</button>
          </td>
        </tr>`).join('');

    // Registrations
    const regs = (() => { try { return JSON.parse(localStorage.getItem('shrine_eventRegistrations') || '[]'); } catch { return []; } })();
    const regBadge = regs.filter(r => r.status === 'pending').length;

    return `
      <!-- Sub-nav tabs -->
      <div class="ia-events-subnav">
        <button class="ia-subnav-btn active" onclick="InlineAdmin.switchEventsTab('manage', this)">📅 Manage Events</button>
        <button class="ia-subnav-btn" onclick="InlineAdmin.switchEventsTab('registrations', this)">📋 Registrations ${regBadge > 0 ? `<span class="ia-badge">${regBadge}</span>` : ''}</button>
      </div>

      <!-- Manage Events pane -->
      <div id="ia-events-pane-manage">
        <div class="ia-section">
          <div class="ia-section-title" id="ia-event-form-title">➕ Add New Event</div>
          <div class="ia-form-row">
            <div class="ia-form-group"><label class="ia-label">Title *</label><input class="ia-input" id="ia-ev-title" placeholder="Event title" /></div>
            <div class="ia-form-group"><label class="ia-label">Type</label>
              <select class="ia-select" id="ia-ev-type">
                <option>Liturgy</option><option>Feast Day</option><option>Annual Feast</option>
                <option>Community</option><option>Youth Event</option><option>Special Event</option>
              </select>
            </div>
          </div>
          <div class="ia-form-row">
            <div class="ia-form-group"><label class="ia-label">Day</label><input class="ia-input" id="ia-ev-day" placeholder="e.g. 13" /></div>
            <div class="ia-form-group"><label class="ia-label">Month</label><input class="ia-input" id="ia-ev-month" placeholder="e.g. May" /></div>
            <div class="ia-form-group"><label class="ia-label">Year</label><input class="ia-input" id="ia-ev-year" placeholder="e.g. 2026" /></div>
          </div>
          <div class="ia-form-row">
            <div class="ia-form-group"><label class="ia-label">Time</label><input class="ia-input" id="ia-ev-time" placeholder="6:00 AM – 9:00 PM" /></div>
            <div class="ia-form-group"><label class="ia-label">Venue</label><input class="ia-input" id="ia-ev-venue" placeholder="Venue" /></div>
          </div>
          <div class="ia-form-group"><label class="ia-label">Description</label><textarea class="ia-textarea" id="ia-ev-desc" rows="3" placeholder="Event description..."></textarea></div>
          <div class="ia-form-group"><label class="ia-label">Category</label>
            <select class="ia-select" id="ia-ev-tab">
              <option value="upcoming">Upcoming Events</option>
              <option value="past">Past Events</option>
              <option value="feast">Annual Feast</option>
            </select>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="ia-btn-gold" id="ia-ev-submit-btn">➕ Add Event</button>
            <button class="ia-btn-outline" id="ia-ev-cancel-btn" style="display:none;">✕ Cancel Edit</button>
          </div>
        </div>
        <div class="ia-section">
          <div class="ia-section-title">All Custom Events</div>
          <div class="ia-table-wrap">
            <table class="ia-table"><thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Actions</th></tr></thead>
            <tbody id="ia-events-tbody">${rows}</tbody></table>
          </div>
        </div>
      </div>

      <!-- Registrations pane (hidden by default) -->
      <div id="ia-events-pane-registrations" style="display:none;">
        ${this.registrationsHTML(regs)}
      </div>
    `;
  },

  switchEventsTab(pane, btn) {
    // Toggle sub-nav buttons
    document.querySelectorAll('.ia-subnav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // Toggle panes
    document.getElementById('ia-events-pane-manage').style.display        = pane === 'manage'        ? '' : 'none';
    document.getElementById('ia-events-pane-registrations').style.display = pane === 'registrations' ? '' : 'none';
  },

  registrationsHTML(regs) {
    if (!regs) {
      try { regs = JSON.parse(localStorage.getItem('shrine_eventRegistrations') || '[]'); } catch { regs = []; }
    }
    const reversed = [...regs].reverse();
    if (reversed.length === 0) {
      return `<div class="ia-section"><p class="ia-empty" style="padding:32px 0;">No registrations yet. Visitors who click "Register" on events will appear here.</p></div>`;
    }

    const statusColors = { pending: '#F59E0B', confirmed: '#10B981', replied: '#6366F1' };
    const cards = reversed.map((r, displayIdx) => {
      const origIdx = regs.length - 1 - displayIdx;
      const sc = statusColors[r.status] || '#888';
      const waLink = r.phone ? `https://wa.me/91${r.phone.replace(/\D/g,'')}?text=${encodeURIComponent(`Dear ${r.name}, your registration for "${r.eventTitle}" has been confirmed. God bless you! - Our Lady of Fatima Shrine`)}` : '';
      const mailLink = r.email ? `mailto:${r.email}?subject=Registration Confirmed&body=${encodeURIComponent(`Dear ${r.name},\n\nYour registration for "${r.eventTitle}" has been confirmed.\n\nGod bless you!\nOur Lady of Fatima Shrine`)}` : '';
      return `
        <div class="ia-reg-card">
          <div class="ia-reg-header">
            <div class="ia-reg-name">👤 ${r.name}</div>
            <span class="ia-reg-status" style="background:${sc}22;color:${sc};border:1px solid ${sc}44;">${r.status}</span>
          </div>
          <div class="ia-reg-meta">
            <span>📱 ${r.phone}</span>
            ${r.email ? `<span>📧 ${r.email}</span>` : ''}
            <span>👥 ${r.attendees} attendee(s)</span>
          </div>
          <div class="ia-reg-event">📅 <strong>${r.eventTitle || 'Event'}</strong> &nbsp;·&nbsp; <small>${r.date}</small></div>
          <div class="ia-reg-actions">
            ${waLink  ? `<a href="${waLink}"  target="_blank" class="ia-reg-btn ia-reg-wa">  💬 WhatsApp Reply</a>` : ''}
            ${mailLink? `<a href="${mailLink}" target="_blank" class="ia-reg-btn ia-reg-mail">📧 Email Reply</a>` : ''}
            <button class="ia-reg-btn ia-reg-confirm" onclick="InlineAdmin.confirmReg(${origIdx})">✅ Confirm</button>
            <button class="ia-reg-btn ia-reg-del"     onclick="InlineAdmin.deleteReg(${origIdx})">🗑️ Delete</button>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="ia-section">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div class="ia-section-title" style="margin:0;">Event Registrations (${regs.length})</div>
          ${regs.length ? `<button class="ia-btn-outline" onclick="InlineAdmin.clearRegs()">🗑️ Clear All</button>` : ''}
        </div>
        <div class="ia-reg-list">${cards}</div>
      </div>`;
  },

  /* ───── TIMINGS ───── */
  timingsHTML() {
    const DEFS = [
      {icon:'🌅',title:'Sunday Mass',    schedule:[{time:'6:00 AM',lang:'Tamil'},{time:'8:30 AM',lang:'Tamil'},{time:'11:00 AM',lang:'English / Tamil'}]},
      {icon:'📿',title:'Weekday Mass',   schedule:[{time:'6:30 AM',lang:'Tamil'},{time:'7:00 PM',lang:'Tamil'}]},
      {icon:'✨',title:'Saturday Mass',  schedule:[{time:'6:30 AM',lang:'Tamil'},{time:'5:30 PM',lang:'Tamil'}]},
      {icon:'⭐',title:'Special Feast',  schedule:[{time:'As announced',lang:'Special Schedule'}]},
      {icon:'🕯️',title:'Adoration',     schedule:[{time:'Friday 6:00 PM',lang:'Weekly'}]},
      {icon:'🙏',title:'Confession',     schedule:[{time:'Before Morning Mass',lang:'Daily'},{time:'Saturday 4:30 PM',lang:'Saturday'}]}
    ];
    const data = this.store.get('shrine_massTimings', DEFS);
    const cards = data.map((item,i) => `
      <div class="ia-timing-card" data-idx="${i}">
        <div class="ia-timing-head">${item.icon} ${item.title}</div>
        <div class="ia-timing-entries" id="ia-te-${i}">
          ${(item.schedule||[]).map(s => `
            <div class="ia-te-row">
              <input type="text" value="${s.time}" placeholder="Time" data-type="time" class="ia-input ia-te-input" />
              <input type="text" value="${s.lang}" placeholder="Language/Note" data-type="lang" class="ia-input ia-te-input" />
              <button onclick="this.parentElement.remove()" class="ia-del-sm" title="Remove">✕</button>
            </div>`).join('')}
        </div>
        <button class="ia-add-slot" onclick="InlineAdmin.addTimingSlot(${i})">+ Add slot</button>
      </div>
    `).join('');
    return `
      <div class="ia-section">
        <div class="ia-section-title">Edit Mass Timings</div>
        <div id="ia-timing-grid" class="ia-timing-grid">${cards}</div>
        <button class="ia-btn-gold" style="margin-top:20px;" onclick="InlineAdmin.saveTimings()">💾 Save All Timings</button>
      </div>
    `;
  },

  /* ───── PRIEST ───── */
  priestHTML() {
    const info  = this.store.get('shrine_priestInfo', {name:'Rev. Fr. R. Arulraj',since:'2025',bio:''});
    const photo = this.store.get('shrine_priestPhoto', null);
    return `
      <div class="ia-section">
        <div class="ia-section-title">Update Parish Priest Information</div>
        <div class="ia-form-group"><label class="ia-label">Priest Name</label><input class="ia-input" id="ia-pr-name" value="${info.name||''}" placeholder="Rev. Fr. Name" /></div>
        <div class="ia-form-group"><label class="ia-label">Serving Since</label><input class="ia-input" id="ia-pr-since" value="${info.since||''}" placeholder="Year" /></div>
        <div class="ia-form-group"><label class="ia-label">Biography</label><textarea class="ia-textarea" id="ia-pr-bio" rows="4" placeholder="Biography...">${info.bio||''}</textarea></div>
        <div class="ia-form-group">
          <label class="ia-label">Priest Photo</label>
          <label class="ia-upload-zone" style="padding:16px;">
            <input type="file" id="ia-priest-photo-file" accept="image/*" style="display:none;" />
            <div>📷 Click to upload photo (max 2MB)</div>
          </label>
          <div id="ia-priest-photo-preview" style="margin-top:10px;">
            ${photo ? `<img src="${photo}" style="width:100px;height:130px;object-fit:cover;border-radius:8px;border:2px solid #C9A84C;" alt="Current photo" />` : '<p class="ia-empty">No photo uploaded.</p>'}
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="ia-btn-gold" onclick="InlineAdmin.savePriestInfo()">💾 Save Priest Info</button>
          ${photo ? `<button class="ia-btn-outline" onclick="InlineAdmin.removePriestPhoto()">🗑️ Remove Photo</button>` : ''}
        </div>
      </div>
    `;
  },

  /* ───── PRIESTS LIST ───── */
  priestsListHTML() {
    const priests = this.store.get('shrine_priestsHistory', this.defaultPriestsHistory());
    const pRows = priests.map((p,i) => `
      <tr>
        <td>${p.serial}</td>
        <td>${p.name}${p.isCurrent ? ' <span class="ia-current-tag">Current</span>' : ''}</td>
        <td>${p.period}</td>
        <td>${p.duration}</td>
        <td>
          <button class="ia-icon-btn ia-edit" onclick="InlineAdmin.editPriestHistory(${i})" title="Edit">✏️</button>
          <button class="ia-icon-btn ia-del" onclick="InlineAdmin.deletePriestHistory(${i})" title="Delete">🗑️</button>
        </td>
      </tr>`).join('');

    const parishPriests = this.store.get('shrine_parishPriests', []);
    const ppRows = parishPriests.length === 0
      ? '<p class="ia-empty">No priests added yet.</p>'
      : parishPriests.map((p,i) => `
        <div class="ia-list-item">
          <div><strong>${p.name}</strong><br><small>${p.ordination} · ${p.diocese}</small></div>
          <button class="ia-icon-btn ia-del" onclick="InlineAdmin.deleteParishPriest(${i})" title="Delete">🗑️</button>
        </div>`).join('');

    const sisters = this.store.get('shrine_parishSisters', []);
    const srRows = sisters.length === 0
      ? '<p class="ia-empty">No sisters added yet.</p>'
      : sisters.map((s,i) => `
        <div class="ia-list-item">
          <div><strong>${s.name}</strong><br><small>${s.congregation} · First Vow: ${s.firstVow}</small></div>
          <button class="ia-icon-btn ia-del" onclick="InlineAdmin.deleteSister(${i})" title="Delete">🗑️</button>
        </div>`).join('');

    return `
      <!-- PRIESTS HISTORY -->
      <div class="ia-section">
        <div class="ia-section-title" id="ia-ph-form-title">➕ Add Priest to History</div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Name *</label><input class="ia-input" id="ia-ph-name" placeholder="Rev. Fr. Name" /></div>
          <div class="ia-form-group"><label class="ia-label">Period *</label><input class="ia-input" id="ia-ph-period" placeholder="1930 – 1963" /></div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Duration</label><input class="ia-input" id="ia-ph-duration" placeholder="~33 years" /></div>
          <div class="ia-form-group" style="align-self:flex-end;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.85rem;color:var(--text-secondary,#aaa);">
              <input type="checkbox" id="ia-ph-current" style="accent-color:#C9A84C;" /> Mark as Current Priest
            </label>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="ia-btn-gold" id="ia-ph-submit-btn">➕ Add Priest</button>
          <button class="ia-btn-outline" id="ia-ph-cancel-btn" style="display:none;">✕ Cancel</button>
        </div>
        <div class="ia-table-wrap" style="margin-top:16px;">
          <table class="ia-table"><thead><tr><th>#</th><th>Name</th><th>Period</th><th>Duration</th><th>Actions</th></tr></thead>
          <tbody id="ia-ph-tbody">${pRows}</tbody></table>
        </div>
      </div>

      <!-- PARISH PRIESTS -->
      <div class="ia-section">
        <div class="ia-section-title">➕ Priests from This Parish</div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Name *</label><input class="ia-input" id="ia-pp-name" placeholder="Rev. Fr. Name" /></div>
          <div class="ia-form-group"><label class="ia-label">Ordination Date</label><input class="ia-input" id="ia-pp-ordination" placeholder="15 June 2000" /></div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Diocese</label><input class="ia-input" id="ia-pp-diocese" placeholder="Diocese name" /></div>
          <div class="ia-form-group"><label class="ia-label">Parents</label><input class="ia-input" id="ia-pp-parents" placeholder="Parents names" /></div>
        </div>
        <button class="ia-btn-gold" id="ia-pp-add-btn">➕ Add Parish Priest</button>
        <div id="ia-pp-list" style="margin-top:12px;">${ppRows}</div>
      </div>

      <!-- SISTERS -->
      <div class="ia-section">
        <div class="ia-section-title">➕ Sisters from This Parish</div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Name *</label><input class="ia-input" id="ia-ps-name" placeholder="Sr. Name" /></div>
          <div class="ia-form-group"><label class="ia-label">Congregation</label><input class="ia-input" id="ia-ps-congregation" placeholder="Congregation" /></div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">First Vow</label><input class="ia-input" id="ia-ps-firstvow" placeholder="Date" /></div>
          <div class="ia-form-group"><label class="ia-label">Final Vow</label><input class="ia-input" id="ia-ps-finalvow" placeholder="Date" /></div>
        </div>
        <button class="ia-btn-gold" id="ia-ps-add-btn">➕ Add Sister</button>
        <div id="ia-ps-list" style="margin-top:12px;">${srRows}</div>
      </div>
    `;
  },

  /* ───── PRAYERS ───── */
  prayersHTML() {
    const reqs = this.store.get('shrine_prayerRequests', []);
    const typeLabel = t => ({personal:'Personal',anonymous:'Anonymous',mass:'Mass Intention',healing:'Healing',thanksgiving:'Thanksgiving'}[t] || 'Prayer');
    const cards = reqs.length === 0
      ? '<p class="ia-empty" style="text-align:center;padding:32px;">🙏 No prayer requests yet.</p>'
      : [...reqs].reverse().map((r,i) => `
        <div class="ia-prayer-card">
          <div class="ia-prayer-head">
            <div>
              <strong>${r.anonymous ? '🔒 Anonymous' : (r.name||'Anonymous')}</strong>
              <span class="ia-tag" style="margin-left:8px;">${typeLabel(r.type)}</span><br>
              <small style="color:#888;">${r.date}</small>
            </div>
            <button class="ia-icon-btn ia-del" onclick="InlineAdmin.deletePrayer(${reqs.length-1-i})" title="Delete">🗑️</button>
          </div>
          <p style="margin:8px 0 0;font-size:0.85rem;line-height:1.6;">${r.intention}</p>
          ${r.contact ? `<small style="color:#888;">📞 ${r.contact}</small>` : ''}
        </div>`).join('');

    return `
      <div class="ia-section">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <div class="ia-section-title" style="margin:0;">Prayer Requests (${reqs.length})</div>
          ${reqs.length ? `<button class="ia-btn-outline" onclick="InlineAdmin.clearPrayers()">🗑️ Clear All</button>` : ''}
        </div>
        ${cards}
      </div>
    `;
  },

  /* ───── SOCIAL ───── */
  socialHTML() {
    const defs = {whatsapp:'',facebook:'',instagram:'',youtube:'',telegram:'',twitter:'',linkedin:'',email:'fathimashrine.kgri@gmail.com'};
    const links = this.store.get('shrine_socialLinks', defs);
    const fields = [
      {key:'whatsapp',icon:'fab fa-whatsapp',color:'#25D366',label:'WhatsApp'},
      {key:'facebook',icon:'fab fa-facebook-f',color:'#1877F2',label:'Facebook'},
      {key:'instagram',icon:'fab fa-instagram',color:'#E1306C',label:'Instagram'},
      {key:'youtube',icon:'fab fa-youtube',color:'#FF0000',label:'YouTube'},
      {key:'telegram',icon:'fab fa-telegram-plane',color:'#2CA5E0',label:'Telegram'},
      {key:'twitter',icon:'fab fa-x-twitter',color:'#000',label:'X (Twitter)'},
      {key:'linkedin',icon:'fab fa-linkedin-in',color:'#0A66C2',label:'LinkedIn'},
      {key:'email',icon:'fas fa-envelope',color:'#C9A84C',label:'Email Address'}
    ];
    return `
      <div class="ia-section">
        <div class="ia-section-title">Social Media Links</div>
        <p class="ia-help">Leave blank to hide a platform's icon on the website.</p>
        ${fields.map(f => `
          <div class="ia-social-row">
            <div class="ia-social-icon" style="background:${f.color};"><i class="${f.icon}"></i></div>
            <div class="ia-form-group" style="flex:1;margin:0;">
              <label class="ia-label">${f.label}</label>
              <input type="${f.key==='email'?'email':'url'}" class="ia-input" id="ia-sl-${f.key}" value="${links[f.key]||''}" placeholder="${f.label} URL" />
            </div>
          </div>
        `).join('')}
        <button class="ia-btn-gold" style="margin-top:16px;" onclick="InlineAdmin.saveSocialLinks()">💾 Save Links</button>
      </div>
    `;
  },

  /* ───── CONTACT ───── */
  contactHTML() {
    const ct = this.store.get('shrine_contactDetails', {
      name:'Our Lady of Fatima Shrine', addr1:'Bangalore Road',
      city:'Krishnagiri – 635001', state:'Tamil Nadu, India',
      phone:'04343-236836', email:'fathimashrine.kgri@gmail.com',
      maps:'', hoursWday:'8:00 AM – 12:00 PM, 3:00 PM – 6:00 PM',
      hoursSun:'After Morning Mass – 12:00 PM'
    });
    return `
      <div class="ia-section">
        <div class="ia-section-title">Contact Details</div>
        <div class="ia-form-group"><label class="ia-label">Shrine Name</label><input class="ia-input" id="ia-ct-name" value="${ct.name||''}" /></div>
        <div class="ia-form-group"><label class="ia-label">Address</label><input class="ia-input" id="ia-ct-addr1" value="${ct.addr1||''}" /></div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">City</label><input class="ia-input" id="ia-ct-city" value="${ct.city||''}" /></div>
          <div class="ia-form-group"><label class="ia-label">State</label><input class="ia-input" id="ia-ct-state" value="${ct.state||''}" /></div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Phone</label><input class="ia-input" id="ia-ct-phone" value="${ct.phone||''}" /></div>
          <div class="ia-form-group"><label class="ia-label">Email</label><input class="ia-input" id="ia-ct-email" value="${ct.email||''}" /></div>
        </div>
        <div class="ia-form-group"><label class="ia-label">Google Maps Embed URL</label><textarea class="ia-textarea" id="ia-ct-maps" rows="2" placeholder="Paste Maps embed src URL...">${ct.maps||''}</textarea></div>
        <div class="ia-form-row">
          <div class="ia-form-group"><label class="ia-label">Weekday Office Hours</label><input class="ia-input" id="ia-ct-hwday" value="${ct.hoursWday||''}" /></div>
          <div class="ia-form-group"><label class="ia-label">Sunday Hours</label><input class="ia-input" id="ia-ct-hsun" value="${ct.hoursSun||''}" /></div>
        </div>
        <button class="ia-btn-gold" onclick="InlineAdmin.saveContact()">💾 Save Contact Details</button>
      </div>
    `;
  },

  /* ───── PASSWORD ───── */
  passwordHTML() {
    return `
      <div class="ia-section">
        <div class="ia-section-title">Change Admin Password</div>
        <div class="ia-form-group"><label class="ia-label">Current Password</label><input type="password" class="ia-input" id="ia-pw-current" placeholder="Current password" /></div>
        <div class="ia-form-group"><label class="ia-label">New Password</label><input type="password" class="ia-input" id="ia-pw-new" placeholder="New password (min 6 chars)" /></div>
        <div class="ia-form-group"><label class="ia-label">Confirm New Password</label><input type="password" class="ia-input" id="ia-pw-confirm" placeholder="Confirm new password" /></div>
        <div id="ia-pw-error" class="ia-error-msg" style="display:none;"></div>
        <button class="ia-btn-gold" onclick="InlineAdmin.changePassword()">💾 Update Password</button>
      </div>
    `;
  },

  /* ───── WATCH LIVE SETTINGS ───── */
  liveHTML() {
    const s = LiveManager.getSettings();
    const statusOpts = [
      { val: 'live',      label: '🔴 LIVE NOW — Stream is active',     hint: 'Video will embed and autoplay in the modal.' },
      { val: 'scheduled', label: '🟡 Upcoming — Stream is scheduled',   hint: 'Video will embed; visitors can set a reminder.' },
      { val: 'offline',   label: '⚫ Offline — No stream right now',    hint: 'Placeholder shown; URL still appears as a button.' }
    ];
    const optionsHTML = statusOpts.map(o =>
      `<option value="${o.val}" ${s.status === o.val ? 'selected' : ''}>${o.label}</option>`
    ).join('');

    return `
      <div class="ia-section">
        <div class="ia-section-title">📡 Live Stream Status</div>
        <p class="ia-help">Set the current status of your live stream. This controls the hero button pulse indicator and what visitors see in the Watch Live modal.</p>

        <div class="ia-form-group">
          <label class="ia-label">Stream Status</label>
          <select class="ia-select" id="ia-live-status">${optionsHTML}</select>
        </div>

        <div class="ia-form-group">
          <label class="ia-label">YouTube / Facebook Live URL</label>
          <input class="ia-input" id="ia-live-url" value="${s.url || ''}"
                 placeholder="https://youtube.com/watch?v=... or https://fb.watch/..." />
          <p class="ia-help" style="margin-top:6px;">
            Paste the <strong>YouTube watch link</strong> or <strong>Facebook live link</strong>.<br>
            It will be auto-converted to an embeddable player.
          </p>
        </div>

        <div class="ia-form-group">
          <label class="ia-label">Schedule / Note for Visitors <span style="opacity:.5;font-weight:400;">(optional)</span></label>
          <input class="ia-input" id="ia-live-msg" value="${s.scheduledMsg || ''}"
                 placeholder="e.g. Sunday Mass at 8:30 AM — Live every Sunday" />
        </div>
      </div>

      <div class="ia-section">
        <div class="ia-section-title">🎬 Modal Title & Subtitle</div>
        <div class="ia-form-group">
          <label class="ia-label">Modal Heading</label>
          <input class="ia-input" id="ia-live-title" value="${s.title || 'Watch Live Mass'}"
                 placeholder="Watch Live Mass" />
        </div>
        <div class="ia-form-group">
          <label class="ia-label">Modal Subtitle</label>
          <input class="ia-input" id="ia-live-subtitle" value="${s.subtitle || 'Our Lady of Fatima Shrine, Krishnagiri'}"
                 placeholder="Our Lady of Fatima Shrine, Krishnagiri" />
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button class="ia-btn-gold" onclick="InlineAdmin.saveLiveSettings()">💾 Save Live Settings</button>
          <button class="ia-btn-outline" onclick="LiveManager.openModal()" style="gap:6px;">
            <i class="fas fa-external-link-alt"></i> Preview Modal
          </button>
        </div>
      </div>

      <div class="ia-section">
        <div class="ia-section-title">📌 Quick Guide</div>
        <div style="display:flex;flex-direction:column;gap:10px;font-size:0.82rem;color:rgba(255,255,255,0.6);">
          <div>🔴 <strong style="color:rgba(255,255,255,0.85);">Going Live:</strong> Set status to "LIVE NOW" → paste YouTube link → Save → hero button will pulse red.</div>
          <div>📅 <strong style="color:rgba(255,255,255,0.85);">Scheduled Mass:</strong> Set "Upcoming" → paste link → add schedule note → Save.</div>
          <div>⚫ <strong style="color:rgba(255,255,255,0.85);">After Mass ends:</strong> Change status to "Offline" → Save. Pulse dot disappears.</div>
          <div>📱 <strong style="color:rgba(255,255,255,0.85);">YouTube tip:</strong> Use the share link from YouTube Studio or the watch page URL.</div>
        </div>
      </div>
    `;
  },

  saveLiveSettings() {
    const get = id => document.getElementById(id)?.value.trim() || '';
    const settings = {
      status:       document.getElementById('ia-live-status')?.value || 'offline',
      url:          get('ia-live-url'),
      scheduledMsg: get('ia-live-msg'),
      title:        get('ia-live-title')  || 'Watch Live Mass',
      subtitle:     get('ia-live-subtitle') || 'Our Lady of Fatima Shrine, Krishnagiri'
    };
    try { localStorage.setItem('shrine_liveSettings', JSON.stringify(settings)); } catch {}
    LiveManager.init();    // Update hero pulse dot + any open modal
    this.toast('✓ Live stream settings saved!');
    // Re-render panel to reflect saved state
    this.openPanel('live');
  },

  /* ───── BANK DETAILS & QR ───── */
  bankHTML() {
    const DEFS = BankManager.DEFAULTS;
    let d;
    try {
      const raw = localStorage.getItem('shrine_bankDetails');
      d = raw ? JSON.parse(raw) : DEFS;
    } catch { d = DEFS; }

    const qrSrc = ImageManager.get('bank-qr');

    return `
      <div class="ia-section">
        <div class="ia-section-title">🏦 Bank / Payment Details</div>
        <p class="ia-help">Fill in the details below. Changes update the Donation section on the website instantly.</p>
        <div class="ia-form-row">
          <div class="ia-form-group">
            <label class="ia-label">Account Holder Name</label>
            <input class="ia-input" id="ia-bk-accountName" value="${d.accountName||''}" placeholder="Our Lady of Fatima Shrine" />
          </div>
          <div class="ia-form-group">
            <label class="ia-label">Bank Name</label>
            <input class="ia-input" id="ia-bk-bankName" value="${d.bankName||''}" placeholder="State Bank of India" />
          </div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group">
            <label class="ia-label">Account Number</label>
            <input class="ia-input" id="ia-bk-accountNo" value="${d.accountNo||''}" placeholder="1234 5678 9012 3456" />
          </div>
          <div class="ia-form-group">
            <label class="ia-label">IFSC Code</label>
            <input class="ia-input" id="ia-bk-ifsc" value="${d.ifsc||''}" placeholder="SBIN0001234" />
          </div>
        </div>
        <div class="ia-form-row">
          <div class="ia-form-group">
            <label class="ia-label">Branch</label>
            <input class="ia-input" id="ia-bk-branch" value="${d.branch||''}" placeholder="Krishnagiri Branch" />
          </div>
          <div class="ia-form-group">
            <label class="ia-label">UPI ID</label>
            <input class="ia-input" id="ia-bk-upiId" value="${d.upiId||''}" placeholder="yourname@upi" />
          </div>
        </div>
        <div class="ia-form-group">
          <label class="ia-label">Notes / 80G Message</label>
          <input class="ia-input" id="ia-bk-notes" value="${d.notes||''}" placeholder="All donations are tax-exempt under 80G." />
        </div>
        <button class="ia-btn-gold" onclick="InlineAdmin.saveBankDetails()">💾 Save Bank Details</button>
      </div>

      <div class="ia-section">
        <div class="ia-section-title">📱 UPI / QR Scanner Code</div>
        <p class="ia-help">Upload your payment QR code image. It will appear in the donation section replacing the placeholder.</p>

        <div class="ia-bank-qr-wrap">
          <div class="ia-bank-qr-preview" id="ia-bank-qr-preview">
            ${qrSrc
              ? `<img src="${qrSrc}" alt="Current QR Code" class="ia-bank-qr-img" />`
              : `<div class="ia-bank-qr-ph">📱<br><small>No QR uploaded</small></div>`
            }
          </div>
          <div class="ia-bank-qr-actions">
            <label class="ia-slot-upload-btn" style="font-size:0.88rem;padding:10px 18px;">
              <input type="file" accept="image/*" style="display:none;"
                     onchange="InlineAdmin.uploadBankQR(this)" />
              📷 Upload QR Code Image
            </label>
            ${qrSrc ? `<button class="ia-slot-remove-btn" style="margin-top:8px;padding:8px 16px;border-radius:8px;width:100%;font-size:0.82rem;" onclick="InlineAdmin.removeBankQR()">🗑️ Remove QR Code</button>` : ''}
            <p class="ia-help" style="margin-top:8px;">Max 3MB. PNG/JPG recommended for best quality.</p>
          </div>
        </div>
      </div>
    `;
  },

  saveBankDetails() {
    const get = id => document.getElementById(id)?.value.trim() || '';
    const data = {
      accountName: get('ia-bk-accountName'),
      bankName:    get('ia-bk-bankName'),
      accountNo:   get('ia-bk-accountNo'),
      ifsc:        get('ia-bk-ifsc'),
      branch:      get('ia-bk-branch'),
      upiId:       get('ia-bk-upiId'),
      notes:       get('ia-bk-notes')
    };
    try { localStorage.setItem('shrine_bankDetails', JSON.stringify(data)); } catch {}
    BankManager.init();   // Live-update the donation section
    this.toast('✓ Bank details saved and updated on page!');
  },

  uploadBankQR(input) {
    const file = input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { this.toast('Please select an image file.', 'error'); return; }
    if (file.size > 3 * 1024 * 1024) { this.toast('Too large (max 3MB).', 'error'); return; }

    const reader = new FileReader();
    reader.onload = (e) => {
      ImageManager.set('bank-qr', e.target.result);
      BankManager.init();   // Live-update QR in donation section
      this.toast('✓ QR code saved!');
      this.openPanel('bank');  // Refresh panel to show preview
    };
    reader.readAsDataURL(file);
  },

  removeBankQR() {
    ImageManager.remove('bank-qr');
    BankManager.init();
    this.toast('QR code removed.');
    this.openPanel('bank');
  },

  // ── Panel Event Binding ────────────────────────────────────
  bindPanelEvents(section) {
    // Gallery panel uses inline onchange handlers — no extra binding needed
    if (section === 'events')        this.bindEventsPanelEvents();
    if (section === 'priests-list')  this.bindPriestsListEvents();
    if (section === 'priest')        this.bindPriestEvents();
  },

  // ── Slot-based upload (gallery + priest + hero-bg) ──────────
  uploadToSlot(slotId, input) {
    const file = input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { this.toast('Please select an image file.', 'error'); return; }
    const maxMB = slotId === 'priest-photo' ? 2 : 5;
    if (file.size > maxMB * 1024 * 1024) { this.toast(`Too large (max ${maxMB}MB).`, 'error'); return; }

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target.result;
      ImageManager.set(slotId, src);          // ← save ONLY to this slot
      this.applyImageToContainer(slotId, src);
      this.toast(`✓ Image saved to ${slotId}!`);
      this.openPanel('gallery');               // refresh panel to show new image
    };
    reader.readAsDataURL(file);
  },

  applyImageToContainer(slotId, src) {
    if (slotId.startsWith('gallery-slot-')) {
      // Re-render gallery — slots read from ImageManager
      GalleryManager.renderGallery();
    } else if (slotId === 'priest-photo') {
      // Update priest frame directly
      const frame = document.getElementById('current-priest-photo-frame');
      if (frame) frame.innerHTML = `<img src="${src}" alt="Parish Priest" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />`;
      // Keep shrine_priestPhoto in sync
      try { localStorage.setItem('shrine_priestPhoto', src); } catch {}
    } else if (slotId === 'hero-bg') {
      const bgEl = document.querySelector('.hero-bg');
      if (bgEl) bgEl.style.backgroundImage = `url(${src})`;
    }
  },

  removeSlotImage(slotId) {
    ImageManager.remove(slotId);
    if (slotId === 'priest-photo') {
      try { localStorage.removeItem('shrine_priestPhoto'); } catch {}
      PriestManager.init();
    } else if (slotId === 'hero-bg') {
      const bgEl = document.querySelector('.hero-bg');
      if (bgEl) bgEl.style.backgroundImage = '';
    } else if (slotId.startsWith('gallery-slot-')) {
      GalleryManager.renderGallery();
    }
    this.toast('Image removed.');
    this.openPanel('gallery');
  },

  bindEventsPanelEvents() {
    document.getElementById('ia-ev-submit-btn')?.addEventListener('click', () => this.saveEvent());
    document.getElementById('ia-ev-cancel-btn')?.addEventListener('click', () => {
      this.editingEvent = null;
      document.getElementById('ia-ev-form-title').textContent = '➕ Add New Event';
      document.getElementById('ia-ev-submit-btn').textContent = '➕ Add Event';
      document.getElementById('ia-ev-cancel-btn').style.display = 'none';
      ['ia-ev-title','ia-ev-day','ia-ev-month','ia-ev-year','ia-ev-time','ia-ev-venue','ia-ev-desc'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    });
  },

  bindPriestsListEvents() {
    document.getElementById('ia-ph-submit-btn')?.addEventListener('click', () => this.savePriestHistory());
    document.getElementById('ia-ph-cancel-btn')?.addEventListener('click', () => {
      this.editingPriestIdx = null;
      document.getElementById('ia-ph-form-title').textContent = '➕ Add Priest to History';
      document.getElementById('ia-ph-submit-btn').textContent = '➕ Add Priest';
      document.getElementById('ia-ph-cancel-btn').style.display = 'none';
      ['ia-ph-name','ia-ph-period','ia-ph-duration'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      const cb = document.getElementById('ia-ph-current'); if (cb) cb.checked = false;
    });
    document.getElementById('ia-pp-add-btn')?.addEventListener('click', () => this.addParishPriest());
    document.getElementById('ia-ps-add-btn')?.addEventListener('click', () => this.addSister());
  },

  bindPriestEvents() {
    document.getElementById('ia-priest-photo-file')?.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 2*1024*1024) { this.toast('Photo too large (max 2MB)', 'error'); return; }
      const reader = new FileReader();
      reader.onload = ev => {
        this.store.set('shrine_priestPhoto', ev.target.result);
        const prev = document.getElementById('ia-priest-photo-preview');
        if (prev) prev.innerHTML = `<img src="${ev.target.result}" style="width:100px;height:130px;object-fit:cover;border-radius:8px;border:2px solid #C9A84C;" alt="Preview" />`;
        this.toast('Photo ready — click Save to apply.');
      };
      reader.readAsDataURL(file);
    });
  },

  // ── GALLERY Actions (legacy methods kept for compat) ────────
  async clearGallery() {
    const ok = await this.confirm('Clear All Gallery Images?', 'All uploaded gallery images will be removed and replaced with placeholders.');
    if (!ok) return;
    DEFAULT_DATA.gallery.forEach((_, i) => ImageManager.remove(`gallery-slot-${i + 1}`));
    GalleryManager.renderGallery();
    this.openPanel('gallery');
    this.toast('Gallery cleared.');
  },

  // ── EVENTS Actions ─────────────────────────────────────────
  saveEvent() {
    const title = document.getElementById('ia-ev-title')?.value.trim();
    if (!title) { this.toast('Event title is required.', 'error'); return; }
    const ev = {
      day:   document.getElementById('ia-ev-day')?.value.trim()   || '01',
      month: document.getElementById('ia-ev-month')?.value.trim() || 'TBD',
      year:  document.getElementById('ia-ev-year')?.value.trim()  || String(new Date().getFullYear()),
      type:  document.getElementById('ia-ev-type')?.value         || 'Liturgy',
      title,
      time:  document.getElementById('ia-ev-time')?.value.trim()  || 'TBA',
      venue: document.getElementById('ia-ev-venue')?.value.trim() || 'Our Lady of Fatima Shrine',
      desc:  document.getElementById('ia-ev-desc')?.value.trim()  || ''
    };
    const tab = document.getElementById('ia-ev-tab')?.value || 'upcoming';
    const stored = this.store.get('shrine_adminEvents', {upcoming:[],past:[],feast:[]});
    stored[tab] = stored[tab] || [];

    if (this.editingEvent) {
      stored[this.editingEvent.tab].splice(this.editingEvent.idx, 1, ev);
      this.toast('✓ Event updated!');
      this.editingEvent = null;
    } else {
      stored[tab].push(ev);
      this.toast('✓ Event added!');
    }
    this.store.set('shrine_adminEvents', stored);
    EventsManager.renderEvents();
    this.openPanel('events');
  },

  editEvent(tab, idx) {
    const stored = this.store.get('shrine_adminEvents', {});
    const ev = stored[tab]?.[idx];
    if (!ev) return;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    set('ia-ev-title', ev.title); set('ia-ev-day', ev.day); set('ia-ev-month', ev.month);
    set('ia-ev-year', ev.year);   set('ia-ev-time', ev.time); set('ia-ev-venue', ev.venue);
    set('ia-ev-desc', ev.desc);
    const typeEl = document.getElementById('ia-ev-type'); if (typeEl) typeEl.value = ev.type;
    const tabEl  = document.getElementById('ia-ev-tab');  if (tabEl)  tabEl.value  = tab;
    this.editingEvent = { tab, idx };
    document.getElementById('ia-event-form-title').textContent = '✏️ Edit Event';
    document.getElementById('ia-ev-submit-btn').textContent    = '💾 Update Event';
    document.getElementById('ia-ev-cancel-btn').style.display  = 'inline-flex';
    // Switch to Manage tab & scroll to form
    const manageBtn = document.querySelector('.ia-subnav-btn');
    if (manageBtn) this.switchEventsTab('manage', manageBtn);
    setTimeout(() => document.getElementById('ia-event-form-title')?.scrollIntoView({ behavior:'smooth', block:'start' }), 100);
  },

  async deleteEvent(tab, idx) {
    const ok = await this.confirm('Delete Event?', 'This event will be removed.');
    if (!ok) return;
    const stored = this.store.get('shrine_adminEvents', {});
    stored[tab].splice(idx, 1);
    this.store.set('shrine_adminEvents', stored);
    EventsManager.renderEvents();
    this.openPanel('events');
    this.toast('Event deleted.');
  },

  // ── REGISTRATION Actions ──────────────────────────────────
  confirmReg(idx) {
    try {
      const regs = JSON.parse(localStorage.getItem('shrine_eventRegistrations') || '[]');
      if (regs[idx]) { regs[idx].status = 'confirmed'; localStorage.setItem('shrine_eventRegistrations', JSON.stringify(regs)); }
    } catch {}
    this.toast('✅ Registration confirmed!');
    this.openPanel('events');
    // Stay on registrations tab
    setTimeout(() => {
      const btns = document.querySelectorAll('.ia-subnav-btn');
      if (btns[1]) this.switchEventsTab('registrations', btns[1]);
    }, 80);
  },

  async deleteReg(idx) {
    const ok = await this.confirm('Delete Registration?', 'This registration record will be removed.');
    if (!ok) return;
    try {
      const regs = JSON.parse(localStorage.getItem('shrine_eventRegistrations') || '[]');
      regs.splice(idx, 1);
      localStorage.setItem('shrine_eventRegistrations', JSON.stringify(regs));
    } catch {}
    this.toast('Registration removed.');
    this.openPanel('events');
    setTimeout(() => {
      const btns = document.querySelectorAll('.ia-subnav-btn');
      if (btns[1]) this.switchEventsTab('registrations', btns[1]);
    }, 80);
  },

  async clearRegs() {
    const ok = await this.confirm('Clear All Registrations?', 'All registration records will be deleted.');
    if (!ok) return;
    localStorage.removeItem('shrine_eventRegistrations');
    this.toast('All registrations cleared.');
    this.openPanel('events');
    setTimeout(() => {
      const btns = document.querySelectorAll('.ia-subnav-btn');
      if (btns[1]) this.switchEventsTab('registrations', btns[1]);
    }, 80);
  },

  // ── TIMINGS Actions ────────────────────────────────────────
  addTimingSlot(cardIdx) {
    const container = document.getElementById(`ia-te-${cardIdx}`);
    const row = document.createElement('div');
    row.className = 'ia-te-row';
    row.innerHTML = `<input type="text" placeholder="Time" data-type="time" class="ia-input ia-te-input" /><input type="text" placeholder="Language/Note" data-type="lang" class="ia-input ia-te-input" /><button onclick="this.parentElement.remove()" class="ia-del-sm" title="Remove">✕</button>`;
    container?.appendChild(row);
  },

  saveTimings() {
    const ICONS = ['🌅','📿','✨','⭐','🕯️','🙏'];
    const TITLES = ['Sunday Mass','Weekday Mass','Saturday Mass','Special Feast Mass','Adoration','Confession'];
    const cards = document.querySelectorAll('#ia-timing-grid .ia-timing-card');
    const newData = Array.from(cards).map((card, i) => ({
      icon:  ICONS[i]  || '⛪',
      title: TITLES[i] || `Service ${i+1}`,
      schedule: Array.from(card.querySelectorAll('.ia-te-row')).map(row => ({
        time: row.querySelector('[data-type="time"]')?.value.trim() || '',
        lang: row.querySelector('[data-type="lang"]')?.value.trim() || ''
      })).filter(s => s.time)
    }));
    this.store.set('shrine_massTimings', newData);
    MassTimingsRenderer.init();
    this.toast('✓ Mass timings saved! Page updated.');
  },

  // ── PRIEST Actions ─────────────────────────────────────────
  savePriestInfo() {
    const info = {
      name:  document.getElementById('ia-pr-name')?.value.trim()  || '',
      since: document.getElementById('ia-pr-since')?.value.trim() || '',
      bio:   document.getElementById('ia-pr-bio')?.value.trim()   || ''
    };
    this.store.set('shrine_priestInfo', info);
    PriestManager.init();
    this.toast('✓ Priest information saved!');
  },

  removePriestPhoto() {
    this.store.del('shrine_priestPhoto');
    PriestManager.init();
    this.openPanel('priest');
    this.toast('Priest photo removed.');
  },

  // ── PRIESTS HISTORY Actions ────────────────────────────────
  savePriestHistory() {
    const name = document.getElementById('ia-ph-name')?.value.trim();
    if (!name) { this.toast('Name is required.', 'error'); return; }
    const existing = this.store.get('shrine_priestsHistory', this.defaultPriestsHistory());
    const entry = {
      name,
      period:   document.getElementById('ia-ph-period')?.value.trim()   || '',
      duration: document.getElementById('ia-ph-duration')?.value.trim() || '',
      isCurrent: document.getElementById('ia-ph-current')?.checked
    };
    if (this.editingPriestIdx !== null) {
      entry.serial = existing[this.editingPriestIdx].serial;
      if (entry.isCurrent) existing.forEach(p => p.isCurrent = false);
      existing[this.editingPriestIdx] = entry;
      this.toast('✓ Priest record updated!');
      this.editingPriestIdx = null;
    } else {
      entry.serial = existing.length + 1;
      if (entry.isCurrent) existing.forEach(p => p.isCurrent = false);
      existing.push(entry);
      this.toast('✓ Priest added!');
    }
    this.store.set('shrine_priestsHistory', existing);
    PriestsHistoryRenderer.init();
    this.openPanel('priests-list');
  },

  editPriestHistory(idx) {
    const data = this.store.get('shrine_priestsHistory', this.defaultPriestsHistory());
    const p = data[idx]; if (!p) return;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    set('ia-ph-name', p.name); set('ia-ph-period', p.period); set('ia-ph-duration', p.duration);
    const cb = document.getElementById('ia-ph-current'); if (cb) cb.checked = !!p.isCurrent;
    this.editingPriestIdx = idx;
    document.getElementById('ia-ph-form-title').textContent = '✏️ Edit Priest Record';
    document.getElementById('ia-ph-submit-btn').textContent = '💾 Update Priest';
    document.getElementById('ia-ph-cancel-btn').style.display = 'inline-flex';
    document.getElementById('ia-ph-name')?.focus();
  },

  async deletePriestHistory(idx) {
    const ok = await this.confirm('Delete Record?', 'This priest record will be removed.');
    if (!ok) return;
    const data = this.store.get('shrine_priestsHistory', this.defaultPriestsHistory());
    data.splice(idx, 1);
    data.forEach((p, i) => p.serial = i + 1);
    this.store.set('shrine_priestsHistory', data);
    PriestsHistoryRenderer.init();
    this.openPanel('priests-list');
    this.toast('Record removed.');
  },

  addParishPriest() {
    const name = document.getElementById('ia-pp-name')?.value.trim();
    if (!name) { this.toast('Name is required.', 'error'); return; }
    const existing = this.store.get('shrine_parishPriests', []);
    existing.push({
      name,
      ordination: document.getElementById('ia-pp-ordination')?.value.trim() || '',
      diocese:    document.getElementById('ia-pp-diocese')?.value.trim()    || '',
      parents:    document.getElementById('ia-pp-parents')?.value.trim()    || ''
    });
    this.store.set('shrine_parishPriests', existing);
    ParishPriestsRenderer.init();
    this.openPanel('priests-list');
    this.toast('✓ Parish priest added!');
  },

  async deleteParishPriest(idx) {
    const ok = await this.confirm('Delete?', 'This record will be removed.');
    if (!ok) return;
    const data = this.store.get('shrine_parishPriests', []);
    data.splice(idx, 1);
    this.store.set('shrine_parishPriests', data);
    ParishPriestsRenderer.init();
    this.openPanel('priests-list');
    this.toast('Deleted.');
  },

  addSister() {
    const name = document.getElementById('ia-ps-name')?.value.trim();
    if (!name) { this.toast('Name is required.', 'error'); return; }
    const existing = this.store.get('shrine_parishSisters', []);
    existing.push({
      name,
      congregation: document.getElementById('ia-ps-congregation')?.value.trim() || '',
      firstVow:     document.getElementById('ia-ps-firstvow')?.value.trim()     || '',
      finalVow:     document.getElementById('ia-ps-finalvow')?.value.trim()     || ''
    });
    this.store.set('shrine_parishSisters', existing);
    SistersRenderer.init();
    this.openPanel('priests-list');
    this.toast('✓ Sister record added!');
  },

  async deleteSister(idx) {
    const ok = await this.confirm('Delete?', 'This record will be removed.');
    if (!ok) return;
    const data = this.store.get('shrine_parishSisters', []);
    data.splice(idx, 1);
    this.store.set('shrine_parishSisters', data);
    SistersRenderer.init();
    this.openPanel('priests-list');
    this.toast('Deleted.');
  },

  // ── PRAYER Actions ─────────────────────────────────────────
  deletePrayer(idx) {
    const reqs = this.store.get('shrine_prayerRequests', []);
    reqs.splice(idx, 1);
    this.store.set('shrine_prayerRequests', reqs);
    const badge = document.getElementById('iadmin-prayer-badge');
    if (badge) badge.textContent = reqs.length;
    this.openPanel('prayers');
    this.toast('Request deleted.');
  },

  async clearPrayers() {
    const ok = await this.confirm('Clear All Prayers?', 'All prayer requests will be permanently deleted.');
    if (!ok) return;
    this.store.del('shrine_prayerRequests');
    const badge = document.getElementById('iadmin-prayer-badge');
    if (badge) badge.textContent = 0;
    this.openPanel('prayers');
    this.toast('Prayer requests cleared.');
  },

  // ── SOCIAL Actions ─────────────────────────────────────────
  saveSocialLinks() {
    const keys = ['whatsapp','facebook','instagram','youtube','telegram','twitter','linkedin','email'];
    const links = {};
    keys.forEach(k => { links[k] = document.getElementById(`ia-sl-${k}`)?.value.trim() || ''; });
    this.store.set('shrine_socialLinks', links);
    SocialManager.init();
    this.toast('✓ Social links saved!');
  },

  // ── CONTACT Actions ────────────────────────────────────────
  saveContact() {
    const contact = {
      name:      document.getElementById('ia-ct-name')?.value.trim()  || '',
      addr1:     document.getElementById('ia-ct-addr1')?.value.trim() || '',
      city:      document.getElementById('ia-ct-city')?.value.trim()  || '',
      state:     document.getElementById('ia-ct-state')?.value.trim() || '',
      phone:     document.getElementById('ia-ct-phone')?.value.trim() || '',
      email:     document.getElementById('ia-ct-email')?.value.trim() || '',
      maps:      document.getElementById('ia-ct-maps')?.value.trim()  || '',
      hoursWday: document.getElementById('ia-ct-hwday')?.value.trim() || '',
      hoursSun:  document.getElementById('ia-ct-hsun')?.value.trim()  || ''
    };
    this.store.set('shrine_contactDetails', contact);
    this.toast('✓ Contact details saved!');
  },

  // ── PASSWORD ───────────────────────────────────────────────
  changePassword() {
    const current = document.getElementById('ia-pw-current')?.value || '';
    const newPw   = document.getElementById('ia-pw-new')?.value     || '';
    const confirm = document.getElementById('ia-pw-confirm')?.value || '';
    const errorEl = document.getElementById('ia-pw-error');
    const stored  = this.store.get(this.CFG.pwKey, this.CFG.defPw);
    const show = (msg) => { if (errorEl) { errorEl.textContent = msg; errorEl.style.display = 'block'; } };

    if (current !== stored)   { show('⚠️ Current password is incorrect.'); return; }
    if (newPw.length < 6)     { show('⚠️ New password must be at least 6 characters.'); return; }
    if (newPw !== confirm)    { show('⚠️ Passwords do not match.'); return; }

    this.store.set(this.CFG.pwKey, newPw);
    if (errorEl) errorEl.style.display = 'none';
    ['ia-pw-current','ia-pw-new','ia-pw-confirm'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    this.toast('✓ Password changed successfully!');
  },

  // ── Utilities ──────────────────────────────────────────────
  toast(msg, type = 'success', duration = 3000) {
    const t = document.getElementById('iadmin-toast');
    const m = document.getElementById('iadmin-toast-msg');
    if (!t || !m) return;
    m.textContent = msg;
    t.className = `iadmin-toast ${type === 'error' ? 'iadmin-toast-error' : ''}`;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
  },

  confirm(title, text) {
    return new Promise(resolve => {
      this.confirmResolve = resolve;
      document.getElementById('iadmin-confirm-title').textContent = title;
      document.getElementById('iadmin-confirm-text').textContent  = text;
      document.getElementById('iadmin-confirm').style.display = 'flex';
    });
  },

  defaultPriestsHistory() {
    return [
      {serial:1,name:'Rev. Fr. Kulandhai Nadhar',period:'1930 – 1963',duration:'~33 years'},
      {serial:2,name:'Rev. Fr. (Update name)',period:'1963 – 1972',duration:'~9 years'},
      {serial:3,name:'Rev. Fr. (Update name)',period:'1972 – 1980',duration:'~8 years'},
      {serial:4,name:'Rev. Fr. (Update name)',period:'1980 – 1990',duration:'~10 years'},
      {serial:5,name:'Rev. Fr. (Update name)',period:'1990 – 1997',duration:'~7 years'},
      {serial:6,name:'Rev. Fr. (Update name)',period:'1997 – 2005',duration:'~8 years'},
      {serial:7,name:'Rev. Fr. (Update name)',period:'2005 – 2012',duration:'~7 years'},
      {serial:8,name:'Rev. Fr. (Update name)',period:'2012 – 2018',duration:'~6 years'},
      {serial:9,name:'Rev. Fr. (Update name)',period:'2018 – 2025',duration:'~7 years'},
      {serial:10,name:'Rev. Fr. R. Arulraj',period:'2025 – Present',duration:'Current',isCurrent:true}
    ];
  }
};

// ============================================================
// APP INITIALIZER
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  NavManager.init();
  ParticleManager.init();
  ScrollReveal.init();
  ScrollTop.init();
  HistoryRenderer.init();
  PriestsHistoryRenderer.init();
  ParishPriestsRenderer.init();
  SistersRenderer.init();
  MassTimingsRenderer.init();
  MinistriesRenderer.init();
  GalleryManager.init();
  EventsManager.init();
  PrayerManager.init();
  SocialManager.init();
  PriestManager.init();
  BankManager.init();        // ✅ Bank details + QR loader
  LiveManager.init();        // ✅ Live stream status on hero button
  LiveManager.initModalClose(); // ✅ Close handlers
  FooterManager.init();
  ImageManager.applyAll();   // ✅ Apply all slot images (hero-bg, etc.)
  InlineAdmin.init();        // ✅ Inline admin system

  // Expose globally for inline handlers
  window.GalleryManager  = GalleryManager;
  window.EventsManager   = EventsManager;
  window.InlineAdmin     = InlineAdmin;
  window.BankManager     = BankManager;
  window.ImageManager    = ImageManager;
  window.LiveManager     = LiveManager;
});

