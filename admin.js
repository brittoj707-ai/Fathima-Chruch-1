/* ============================================================
   OUR LADY OF FATIMA SHRINE — ADMIN DASHBOARD JAVASCRIPT
   ============================================================ */

'use strict';

// ============================================================
// CONFIG
// ============================================================

const ADMIN_CONFIG = {
  defaultUsername: 'admin',
  defaultPassword: 'fatima2025',   // ✅ Fixed password
  sessionKey: 'shrine_admin_session',
  passwordKey: 'shrine_admin_password',
  usernameKey: 'shrine_admin_username'
};

// ============================================================
// STORAGE HELPER
// Admin stores with full key including shrine_ prefix
// ============================================================

const Store = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch {}
  }
};

// ============================================================
// TOAST
// ============================================================

const AdminToast = {
  show(msg, type = 'success', duration = 3500) {
    const toast = document.getElementById('admin-toast');
    const msgEl = document.getElementById('admin-toast-msg');
    if (!toast || !msgEl) return;
    msgEl.textContent = msg;
    toast.className = type === 'error' ? 'error' : '';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  }
};

// ============================================================
// CONFIRM DIALOG
// ============================================================

const Confirm = {
  resolve: null,
  open(title, text) {
    return new Promise((res) => {
      this.resolve = res;
      document.getElementById('confirm-title').textContent = title;
      document.getElementById('confirm-text').textContent = text;
      document.getElementById('confirm-dialog').classList.add('open');
    });
  }
};

// ============================================================
// AUTH MANAGER
// ============================================================

const Auth = {
  init() {
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('login-username').value.trim();
      const password = document.getElementById('login-password').value;
      const storedPw = Store.get(ADMIN_CONFIG.passwordKey, ADMIN_CONFIG.defaultPassword);
      const storedUser = Store.get(ADMIN_CONFIG.usernameKey, ADMIN_CONFIG.defaultUsername);

      if (username === storedUser && password === storedPw) {
        Store.set(ADMIN_CONFIG.sessionKey, { loggedIn: true, time: Date.now() });
        this.showApp();
      } else {
        document.getElementById('login-error').classList.add('show');
        document.getElementById('login-password').value = '';
      }
    });

    document.getElementById('login-password')?.addEventListener('input', () => {
      document.getElementById('login-error').classList.remove('show');
    });

    // Auto-login if session exists
    const session = Store.get(ADMIN_CONFIG.sessionKey);
    if (session?.loggedIn) this.showApp();
  },

  showApp() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-app').classList.add('visible');
    AdminApp.init();
  },

  logout() {
    Store.remove(ADMIN_CONFIG.sessionKey);
    location.reload();
  }
};

// ============================================================
// MAIN ADMIN APP
// ============================================================

const AdminApp = {
  currentPanel: 'dashboard',
  pendingPhotos: [],
  editingEvent: null,       // { tab, idx } when editing an event
  editingPriestIdx: null,   // index when editing a priest history entry

  init() {
    this.initSidebar();
    this.initDashboard();
    this.initGallery();
    this.initEvents();
    this.initTimings();
    this.initPriest();
    this.initPriestsHistory();
    this.initPrayerRequests();
    this.initSocialLinks();
    this.initContact();
    this.initPasswordChange();
    this.initConfirmDialog();
    this.initMobileMenu();

    document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());
  },

  // ----------------------------------------------------------------
  // PANEL SWITCHER
  // ----------------------------------------------------------------
  switchPanel(panelId) {
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.toggle('active', l.dataset.panel === panelId));
    document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${panelId}`));

    const titles = {
      dashboard: 'Dashboard', gallery: 'Gallery Manager', events: 'Events Manager',
      timings: 'Mass Timings', priest: 'Parish Priest', 'priests-list': 'Priests & Sisters',
      prayer: 'Prayer Requests', social: 'Social Media Links', contact: 'Contact Details', password: 'Change Password'
    };
    document.getElementById('admin-page-title').textContent = titles[panelId] || panelId;
    this.currentPanel = panelId;

    if (panelId === 'prayer')       this.renderPrayerRequests();
    if (panelId === 'gallery')      this.renderGalleryManager();
    if (panelId === 'events')       this.renderEventsTable();
    if (panelId === 'priests-list') { this.renderPriestsTable(); this.renderParishPriestsList(); this.renderSistersList(); }
    if (panelId === 'timings')      this.renderTimingEditor();
    if (panelId === 'social')       this.loadSocialLinks();
    if (panelId === 'priest')       this.loadPriestInfo();

    document.getElementById('admin-sidebar')?.classList.remove('open');
  },

  // ----------------------------------------------------------------
  // SIDEBAR
  // ----------------------------------------------------------------
  initSidebar() {
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => this.switchPanel(link.dataset.panel));
    });
  },

  initMobileMenu() {
    document.getElementById('admin-menu-toggle')?.addEventListener('click', () => {
      document.getElementById('admin-sidebar')?.classList.toggle('open');
    });
  },

  // ----------------------------------------------------------------
  // DASHBOARD
  // ----------------------------------------------------------------
  initDashboard() {
    const photos   = Store.get('shrine_adminPhotos', []);
    const evStore  = Store.get('shrine_adminEvents', {});
    const prayers  = Store.get('shrine_prayerRequests', []);
    const priests  = Store.get('shrine_priestsHistory', null);

    document.getElementById('stat-photos').textContent  = photos.length;
    const evCount = (evStore.upcoming?.length || 0) + (evStore.past?.length || 0) + (evStore.feast?.length || 0);
    document.getElementById('stat-events').textContent  = evCount;
    document.getElementById('stat-prayers').textContent = prayers.length;
    document.getElementById('stat-priests').textContent = priests ? priests.length : 10;

    const badge = document.getElementById('prayer-count-badge');
    if (badge) badge.textContent = prayers.length;
  },

  // ----------------------------------------------------------------
  // GALLERY MANAGER  ✅ Fixed: photos saved as {cat, label, src}
  // ----------------------------------------------------------------
  initGallery() {
    this.pendingPhotos = [];

    const fileInput = document.getElementById('gallery-file-input');
    const zone = document.getElementById('gallery-upload-zone');

    fileInput?.addEventListener('change', (e) => this.handleFileUpload(e.target.files));

    zone?.addEventListener('dragover',  (e) => { e.preventDefault(); zone.classList.add('dragover'); });
    zone?.addEventListener('dragleave', ()  => zone.classList.remove('dragover'));
    zone?.addEventListener('drop', (e) => {
      e.preventDefault(); zone.classList.remove('dragover');
      this.handleFileUpload(e.dataTransfer.files);
    });

    document.getElementById('save-gallery-btn')?.addEventListener('click', () => {
      if (this.pendingPhotos.length === 0) { AdminToast.show('No photos selected.', 'error'); return; }
      const cat   = document.getElementById('gallery-cat').value;
      const label = document.getElementById('gallery-label').value.trim() || 'Parish Photo';
      const existing = Store.get('shrine_adminPhotos', []);
      const newItems  = this.pendingPhotos.map(src => ({ cat, label, src }));
      Store.set('shrine_adminPhotos', [...existing, ...newItems]);
      this.pendingPhotos = [];
      document.getElementById('uploaded-preview').innerHTML = '';
      document.getElementById('gallery-label').value = '';
      if (fileInput) fileInput.value = '';
      this.renderGalleryManager();
      this.initDashboard();
      AdminToast.show(`✓ ${newItems.length} photo(s) saved to gallery! Refresh the website to see them.`);
    });

    document.getElementById('clear-gallery-btn')?.addEventListener('click', async () => {
      const ok = await Confirm.open('Clear Gallery?', 'All uploaded photos will be removed from the gallery.');
      if (ok) { Store.remove('shrine_adminPhotos'); this.renderGalleryManager(); this.initDashboard(); AdminToast.show('Gallery cleared.'); }
    });

    this.renderGalleryManager();
  },

  handleFileUpload(files) {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      if (file.size > 5 * 1024 * 1024) { AdminToast.show(`${file.name} is too large (max 5MB).`, 'error'); return; }
      const reader = new FileReader();
      reader.onload = (e) => {
        this.pendingPhotos.push(e.target.result);
        this.addPreviewItem(e.target.result, this.pendingPhotos.length - 1);
      };
      reader.readAsDataURL(file);
    });
  },

  addPreviewItem(src, pendingIdx) {
    const grid = document.getElementById('uploaded-preview');
    const div  = document.createElement('div');
    div.className = 'uploaded-item';
    div.innerHTML = `<img src="${src}" alt="Preview" /><button class="uploaded-item-remove" title="Remove">✕</button>`;
    div.querySelector('.uploaded-item-remove').addEventListener('click', () => {
      this.pendingPhotos.splice(pendingIdx, 1);
      div.remove();
    });
    grid?.appendChild(div);
  },

  renderGalleryManager() {
    const grid = document.getElementById('gallery-manager-grid');
    if (!grid) return;
    const photos = Store.get('shrine_adminPhotos', []);
    if (photos.length === 0) {
      grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 0;">No photos uploaded yet. Use the upload section above.</p>';
      return;
    }
    grid.innerHTML = photos.map((p, i) => `
      <div class="uploaded-item" style="position:relative;">
        <img src="${p.src}" alt="${p.label || ''}" style="width:100%;height:100%;object-fit:cover;" />
        <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.7);padding:4px 6px;font-size:0.65rem;color:#fff;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">${p.label || ''}</div>
        <button class="uploaded-item-remove" onclick="AdminApp.deleteGalleryPhoto(${i})" title="Delete">✕</button>
      </div>
    `).join('');
  },

  deleteGalleryPhoto(idx) {
    const photos = Store.get('shrine_adminPhotos', []);
    photos.splice(idx, 1);
    Store.set('shrine_adminPhotos', photos);
    this.renderGalleryManager();
    this.initDashboard();
    AdminToast.show('Photo removed.');
  },

  // ----------------------------------------------------------------
  // EVENTS MANAGER  ✅ Added EDIT functionality
  // ----------------------------------------------------------------
  initEvents() {
    const form    = document.getElementById('event-add-form');
    const submitBtn = document.getElementById('ev-submit-btn');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('ev-title').value.trim();
      if (!title) { AdminToast.show('Event title is required.', 'error'); return; }

      const eventObj = {
        day:   document.getElementById('ev-day').value.trim()   || '01',
        month: document.getElementById('ev-month').value.trim() || 'TBD',
        year:  document.getElementById('ev-year').value.trim()  || String(new Date().getFullYear()),
        type:  document.getElementById('ev-type').value,
        title,
        time:  document.getElementById('ev-time').value.trim()  || 'TBA',
        venue: document.getElementById('ev-venue').value.trim() || 'Our Lady of Fatima Shrine',
        desc:  document.getElementById('ev-desc').value.trim()  || ''
      };
      const tab = document.getElementById('ev-tab').value;
      const stored = Store.get('shrine_adminEvents', { upcoming: [], past: [], feast: [] });
      stored[tab] = stored[tab] || [];

      if (this.editingEvent) {
        // UPDATE existing event
        stored[this.editingEvent.tab].splice(this.editingEvent.idx, 1, eventObj);
        this.editingEvent = null;
        if (submitBtn) { submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Event'; submitBtn.style.background = ''; }
        AdminToast.show('✓ Event updated!');
      } else {
        // ADD new event
        stored[tab].push(eventObj);
        AdminToast.show('✓ Event added!');
      }

      Store.set('shrine_adminEvents', stored);
      form.reset();
      this.renderEventsTable();
      this.initDashboard();
    });

    document.getElementById('ev-cancel-edit')?.addEventListener('click', () => {
      this.editingEvent = null;
      form?.reset();
      if (submitBtn) { submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Event'; submitBtn.style.background = ''; }
      document.getElementById('ev-cancel-edit').style.display = 'none';
    });

    document.getElementById('clear-events-btn')?.addEventListener('click', async () => {
      const ok = await Confirm.open('Clear Events?', 'All custom-added events will be removed.');
      if (ok) { Store.remove('shrine_adminEvents'); this.renderEventsTable(); this.initDashboard(); AdminToast.show('Custom events cleared.'); }
    });

    this.renderEventsTable();
  },

  renderEventsTable() {
    const tbody = document.getElementById('events-admin-tbody');
    if (!tbody) return;

    const stored = Store.get('shrine_adminEvents', { upcoming: [], past: [], feast: [] });
    const rows = [];
    ['upcoming', 'past', 'feast'].forEach(tab => {
      (stored[tab] || []).forEach((ev, i) => rows.push({ ...ev, tab, tabIdx: i }));
    });

    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:24px;">No custom events added yet.</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map((ev) => `
      <tr>
        <td>${ev.day} ${ev.month} ${ev.year}</td>
        <td>${ev.title}</td>
        <td><span class="admin-badge badge-gold">${ev.type}</span></td>
        <td><span class="admin-badge badge-blue">${ev.tab}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-edit" onclick="AdminApp.editEvent('${ev.tab}',${ev.tabIdx})" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="AdminApp.deleteEvent('${ev.tab}',${ev.tabIdx})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  editEvent(tab, idx) {
    const stored = Store.get('shrine_adminEvents', { upcoming: [], past: [], feast: [] });
    const ev = stored[tab]?.[idx];
    if (!ev) return;

    // Pre-fill form
    document.getElementById('ev-title').value  = ev.title  || '';
    document.getElementById('ev-type').value   = ev.type   || 'Liturgy';
    document.getElementById('ev-day').value    = ev.day    || '';
    document.getElementById('ev-month').value  = ev.month  || '';
    document.getElementById('ev-year').value   = ev.year   || '';
    document.getElementById('ev-time').value   = ev.time   || '';
    document.getElementById('ev-venue').value  = ev.venue  || '';
    document.getElementById('ev-desc').value   = ev.desc   || '';
    document.getElementById('ev-tab').value    = tab;

    this.editingEvent = { tab, idx };
    const submitBtn = document.getElementById('ev-submit-btn');
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Event';
      submitBtn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
    }
    const cancelBtn = document.getElementById('ev-cancel-edit');
    if (cancelBtn) cancelBtn.style.display = 'inline-flex';

    // Scroll to form
    document.getElementById('event-add-form')?.scrollIntoView({ behavior: 'smooth' });
    AdminToast.show('Editing event — make changes and click Update Event.');
  },

  deleteEvent(tab, idx) {
    const stored = Store.get('shrine_adminEvents', { upcoming: [], past: [], feast: [] });
    stored[tab].splice(idx, 1);
    Store.set('shrine_adminEvents', stored);
    this.renderEventsTable();
    this.initDashboard();
    AdminToast.show('Event deleted.');
  },

  // ----------------------------------------------------------------
  // MASS TIMINGS
  // ----------------------------------------------------------------
  initTimings() {
    document.getElementById('save-timings-btn')?.addEventListener('click', () => this.saveTimings());
    this.renderTimingEditor();
  },

  renderTimingEditor() {
    const grid = document.getElementById('timing-editor-grid');
    if (!grid) return;

    const DEFAULTS = [
      { icon: '🌅', title: 'Sunday Mass',       schedule: [{ time: '6:00 AM', lang: 'Tamil' }, { time: '8:30 AM', lang: 'Tamil' }, { time: '11:00 AM', lang: 'English / Tamil' }] },
      { icon: '📿', title: 'Weekday Mass',       schedule: [{ time: '6:30 AM', lang: 'Tamil' }, { time: '7:00 PM', lang: 'Tamil' }] },
      { icon: '✨', title: 'Saturday Mass',      schedule: [{ time: '6:30 AM', lang: 'Tamil' }, { time: '5:30 PM', lang: 'Tamil' }] },
      { icon: '⭐', title: 'Special Feast Mass', schedule: [{ time: 'As announced', lang: 'Special Schedule' }] },
      { icon: '🕯️', title: 'Adoration',         schedule: [{ time: 'Friday 6:00 PM', lang: 'Weekly' }] },
      { icon: '🙏', title: 'Confession',         schedule: [{ time: 'Before Morning Mass', lang: 'Daily' }, { time: 'Saturday 4:30 PM', lang: 'Saturday' }] }
    ];
    const data = Store.get('shrine_massTimings', DEFAULTS);

    grid.innerHTML = data.map((item, i) => `
      <div class="timing-editor-card" data-idx="${i}">
        <div class="timing-editor-title">${item.icon} ${item.title}</div>
        <div class="timing-entries" id="timing-entries-${i}">
          ${(item.schedule || []).map((s, j) => this.timingEntryHTML(i, j, s.time, s.lang)).join('')}
        </div>
        <button class="timing-add-btn" type="button" onclick="AdminApp.addTimingEntry(${i})">
          <i class="fas fa-plus"></i> Add time slot
        </button>
      </div>
    `).join('');
  },

  timingEntryHTML(cardIdx, entryIdx, time = '', lang = '') {
    return `
      <div class="timing-entry-row" data-entry="${entryIdx}">
        <input type="text" value="${time}" placeholder="e.g. 6:00 AM" data-type="time" />
        <input type="text" value="${lang}" placeholder="Language / Note" data-type="lang" />
        <button class="timing-remove-btn" type="button" onclick="this.parentElement.remove()" title="Remove">
          <i class="fas fa-minus"></i>
        </button>
      </div>
    `;
  },

  addTimingEntry(cardIdx) {
    const container = document.getElementById(`timing-entries-${cardIdx}`);
    container?.insertAdjacentHTML('beforeend', this.timingEntryHTML(cardIdx, container.children.length));
  },

  saveTimings() {
    const ICON_TITLE = [
      { icon: '🌅', title: 'Sunday Mass' }, { icon: '📿', title: 'Weekday Mass' },
      { icon: '✨', title: 'Saturday Mass' }, { icon: '⭐', title: 'Special Feast Mass' },
      { icon: '🕯️', title: 'Adoration' }, { icon: '🙏', title: 'Confession' }
    ];
    const cards = document.querySelectorAll('.timing-editor-card');
    const newTimings = Array.from(cards).map((card, i) => {
      const entries  = card.querySelectorAll('.timing-entry-row');
      const schedule = Array.from(entries).map(row => ({
        time: row.querySelector('[data-type="time"]').value.trim(),
        lang: row.querySelector('[data-type="lang"]').value.trim()
      })).filter(s => s.time);
      return { icon: ICON_TITLE[i]?.icon || '⛪', title: ICON_TITLE[i]?.title || `Service ${i+1}`, schedule: schedule.length ? schedule : [{ time: 'TBA', lang: '' }] };
    });
    Store.set('shrine_massTimings', newTimings);
    AdminToast.show('✓ Mass timings saved! Refresh the website to see changes.');
  },

  // ----------------------------------------------------------------
  // PARISH PRIEST
  // ----------------------------------------------------------------
  initPriest() {
    document.getElementById('priest-photo-input')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) { AdminToast.show('Photo too large (max 2MB).', 'error'); return; }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const preview = document.getElementById('priest-photo-preview');
        if (preview) preview.innerHTML = `<img src="${ev.target.result}" style="width:120px;height:150px;object-fit:cover;border-radius:12px;border:2px solid var(--gold);" alt="Preview" />`;
        // Save photo immediately so it can be removed/kept on form submit
        Store.set('shrine_priestPhoto', ev.target.result);
        AdminToast.show('Photo ready — click Save to apply.');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('priest-update-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const info = {
        name:  document.getElementById('pr-name').value.trim(),
        since: document.getElementById('pr-since').value.trim(),
        bio:   document.getElementById('pr-bio').value.trim()
      };
      Store.set('shrine_priestInfo', info);
      AdminToast.show('✓ Parish priest information saved! Refresh the website.');
    });

    // Remove photo button
    document.getElementById('remove-priest-photo')?.addEventListener('click', () => {
      Store.remove('shrine_priestPhoto');
      const preview = document.getElementById('priest-photo-preview');
      if (preview) preview.innerHTML = '<p style="font-size:0.8rem;color:var(--text-muted);margin-top:8px;">Photo removed.</p>';
      AdminToast.show('Priest photo removed.');
    });
  },

  loadPriestInfo() {
    const info  = Store.get('shrine_priestInfo', { name: 'Rev. Fr. R. Arulraj', since: '2025', bio: '' });
    const photo = Store.get('shrine_priestPhoto', null);

    document.getElementById('pr-name').value  = info.name  || '';
    document.getElementById('pr-since').value = info.since || '';
    document.getElementById('pr-bio').value   = info.bio   || '';

    const preview = document.getElementById('priest-photo-preview');
    if (preview) {
      if (photo) {
        preview.innerHTML = `<img src="${photo}" style="width:120px;height:150px;object-fit:cover;border-radius:12px;border:2px solid var(--gold);" alt="Current priest photo" />`;
      } else {
        preview.innerHTML = '<p style="font-size:0.8rem;color:var(--text-muted);">No photo uploaded yet.</p>';
      }
    }
  },

  // ----------------------------------------------------------------
  // PRIESTS HISTORY  ✅ Added EDIT functionality
  // ----------------------------------------------------------------
  initPriestsHistory() {
    const form      = document.getElementById('priest-history-form');
    const submitBtn = document.getElementById('ph-submit-btn');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ph-name').value.trim();
      if (!name) return;

      const entry = {
        name,
        period:    document.getElementById('ph-period').value.trim(),
        duration:  document.getElementById('ph-duration').value.trim(),
        isCurrent: document.getElementById('ph-current').checked
      };

      const existing = Store.get('shrine_priestsHistory', this.getDefaultPriestsHistory());

      if (this.editingPriestIdx !== null) {
        // Keep same serial
        entry.serial = existing[this.editingPriestIdx].serial;
        if (entry.isCurrent) existing.forEach(p => p.isCurrent = false);
        existing[this.editingPriestIdx] = entry;
        this.editingPriestIdx = null;
        if (submitBtn) { submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Priest'; submitBtn.style.background = ''; }
        document.getElementById('ph-cancel-edit').style.display = 'none';
        AdminToast.show('✓ Priest record updated!');
      } else {
        entry.serial = existing.length + 1;
        if (entry.isCurrent) existing.forEach(p => p.isCurrent = false);
        existing.push(entry);
        AdminToast.show('✓ Priest added!');
      }

      Store.set('shrine_priestsHistory', existing);
      form.reset();
      this.renderPriestsTable();
    });

    document.getElementById('ph-cancel-edit')?.addEventListener('click', () => {
      this.editingPriestIdx = null;
      form?.reset();
      if (submitBtn) { submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Priest'; submitBtn.style.background = ''; }
      document.getElementById('ph-cancel-edit').style.display = 'none';
    });

    // Parish Priests form
    document.getElementById('parish-priest-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pp-name').value.trim();
      if (!name) return;
      const existing = Store.get('shrine_parishPriests', []);
      existing.push({
        name,
        ordination:  document.getElementById('pp-ordination').value.trim(),
        diocese:     document.getElementById('pp-diocese').value.trim(),
        parents:     document.getElementById('pp-parents').value.trim()
      });
      Store.set('shrine_parishPriests', existing);
      e.target.reset();
      this.renderParishPriestsList();
      AdminToast.show('✓ Parish priest record saved!');
    });

    // Sisters form
    document.getElementById('parish-sister-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ps-name').value.trim();
      if (!name) return;
      const existing = Store.get('shrine_parishSisters', []);
      existing.push({
        name,
        congregation: document.getElementById('ps-congregation').value.trim(),
        firstVow:     document.getElementById('ps-firstvow').value.trim(),
        finalVow:     document.getElementById('ps-finalvow').value.trim()
      });
      Store.set('shrine_parishSisters', existing);
      e.target.reset();
      this.renderSistersList();
      AdminToast.show('✓ Sister record saved!');
    });

    this.renderPriestsTable();
    this.renderParishPriestsList();
    this.renderSistersList();
  },

  getDefaultPriestsHistory() {
    return [
      { serial: 1, name: 'Rev. Fr. Kulandhai Nadhar', period: '1930 – 1963', duration: '~33 years' },
      { serial: 2, name: 'Rev. Fr. (Update name)', period: '1963 – 1972', duration: '~9 years' },
      { serial: 3, name: 'Rev. Fr. (Update name)', period: '1972 – 1980', duration: '~8 years' },
      { serial: 4, name: 'Rev. Fr. (Update name)', period: '1980 – 1990', duration: '~10 years' },
      { serial: 5, name: 'Rev. Fr. (Update name)', period: '1990 – 1997', duration: '~7 years' },
      { serial: 6, name: 'Rev. Fr. (Update name)', period: '1997 – 2005', duration: '~8 years' },
      { serial: 7, name: 'Rev. Fr. (Update name)', period: '2005 – 2012', duration: '~7 years' },
      { serial: 8, name: 'Rev. Fr. (Update name)', period: '2012 – 2018', duration: '~6 years' },
      { serial: 9, name: 'Rev. Fr. (Update name)', period: '2018 – 2025', duration: '~7 years' },
      { serial: 10, name: 'Rev. Fr. R. Arulraj', period: '2025 – Present', duration: 'Current', isCurrent: true }
    ];
  },

  renderPriestsTable() {
    const tbody = document.getElementById('priests-admin-tbody');
    if (!tbody) return;
    const data = Store.get('shrine_priestsHistory', this.getDefaultPriestsHistory());
    tbody.innerHTML = data.map((p, i) => `
      <tr>
        <td>${p.serial}</td>
        <td>${p.name}</td>
        <td>${p.period}</td>
        <td>${p.duration}</td>
        <td>${p.isCurrent ? '<span class="admin-badge badge-green">Current</span>' : '<span class="admin-badge badge-blue">Past</span>'}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-edit"   onclick="AdminApp.editPriestHistory(${i})" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="AdminApp.deletePriestHistory(${i})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  editPriestHistory(idx) {
    const data = Store.get('shrine_priestsHistory', this.getDefaultPriestsHistory());
    const p = data[idx];
    if (!p) return;
    document.getElementById('ph-name').value     = p.name     || '';
    document.getElementById('ph-period').value   = p.period   || '';
    document.getElementById('ph-duration').value = p.duration || '';
    document.getElementById('ph-current').checked = !!p.isCurrent;
    this.editingPriestIdx = idx;
    const submitBtn = document.getElementById('ph-submit-btn');
    if (submitBtn) { submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Priest'; submitBtn.style.background = 'linear-gradient(135deg,#10B981,#059669)'; }
    const cancelBtn = document.getElementById('ph-cancel-edit');
    if (cancelBtn) cancelBtn.style.display = 'inline-flex';
    document.getElementById('priest-history-form')?.scrollIntoView({ behavior: 'smooth' });
    AdminToast.show('Editing priest — make changes and click Update Priest.');
  },

  deletePriestHistory(idx) {
    const data = Store.get('shrine_priestsHistory', this.getDefaultPriestsHistory());
    data.splice(idx, 1);
    data.forEach((p, i) => p.serial = i + 1);
    Store.set('shrine_priestsHistory', data);
    this.renderPriestsTable();
    AdminToast.show('Record removed.');
  },

  // ✅ NEW: Render list of parish priests with delete
  renderParishPriestsList() {
    const list = document.getElementById('parish-priests-list');
    if (!list) return;
    const data = Store.get('shrine_parishPriests', []);
    if (data.length === 0) {
      list.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 0;">No priests added yet.</p>';
      return;
    }
    list.innerHTML = data.map((p, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;gap:12px;">
        <div>
          <div style="font-size:0.9rem;font-weight:600;color:var(--white);">${p.name}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);">${p.ordination} · ${p.diocese}</div>
        </div>
        <div class="action-btns">
          <button class="btn-icon btn-delete" onclick="AdminApp.deleteParishPriest(${i})" title="Delete"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `).join('');
  },

  deleteParishPriest(idx) {
    const data = Store.get('shrine_parishPriests', []);
    data.splice(idx, 1);
    Store.set('shrine_parishPriests', data);
    this.renderParishPriestsList();
    AdminToast.show('Record deleted.');
  },

  // ✅ NEW: Render list of sisters with delete
  renderSistersList() {
    const list = document.getElementById('parish-sisters-list');
    if (!list) return;
    const data = Store.get('shrine_parishSisters', []);
    if (data.length === 0) {
      list.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 0;">No sisters added yet.</p>';
      return;
    }
    list.innerHTML = data.map((s, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;gap:12px;">
        <div>
          <div style="font-size:0.9rem;font-weight:600;color:var(--white);">${s.name}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);">${s.congregation} · First Vow: ${s.firstVow}</div>
        </div>
        <div class="action-btns">
          <button class="btn-icon btn-delete" onclick="AdminApp.deleteSister(${i})" title="Delete"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `).join('');
  },

  deleteSister(idx) {
    const data = Store.get('shrine_parishSisters', []);
    data.splice(idx, 1);
    Store.set('shrine_parishSisters', data);
    this.renderSistersList();
    AdminToast.show('Record deleted.');
  },

  // ----------------------------------------------------------------
  // PRAYER REQUESTS
  // ----------------------------------------------------------------
  initPrayerRequests() {
    document.getElementById('clear-prayers-btn')?.addEventListener('click', async () => {
      const ok = await Confirm.open('Clear Prayer Requests?', 'All prayer requests will be permanently deleted.');
      if (ok) { Store.remove('shrine_prayerRequests'); this.renderPrayerRequests(); this.initDashboard(); AdminToast.show('Prayer requests cleared.'); }
    });
    this.renderPrayerRequests();
  },

  renderPrayerRequests() {
    const list = document.getElementById('prayer-requests-list');
    if (!list) return;
    const requests = Store.get('shrine_prayerRequests', []);
    const badge = document.getElementById('prayer-count-badge');
    if (badge) badge.textContent = requests.length;

    if (requests.length === 0) {
      list.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-muted);"><div style="font-size:3rem;margin-bottom:12px;">🙏</div><p>No prayer requests yet.</p></div>';
      return;
    }

    list.innerHTML = [...requests].reverse().map((req, i) => `
      <div class="prayer-card">
        <div class="prayer-card-header">
          <div class="prayer-card-meta">
            <div class="prayer-requester">
              ${req.anonymous ? '🔒 Anonymous' : (req.name || 'Anonymous')}
              ${req.massIntention ? '<span class="admin-badge badge-gold" style="margin-left:8px;">Mass Intention</span>' : ''}
            </div>
            <div class="prayer-date">${req.date} · ${this.getPrayerTypeLabel(req.type)}</div>
          </div>
          <div class="action-btns">
            <button class="btn-icon btn-delete" onclick="AdminApp.deletePrayer(${requests.length - 1 - i})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </div>
        <p class="prayer-intention">${req.intention}</p>
        ${req.contact ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;"><i class="fas fa-phone-alt"></i> ${req.contact}</div>` : ''}
      </div>
    `).join('');
  },

  getPrayerTypeLabel(type) {
    return { personal: 'Personal Intention', anonymous: 'Anonymous Request', mass: 'Mass Intention', healing: 'Healing Prayer', thanksgiving: 'Thanksgiving' }[type] || 'Prayer Request';
  },

  deletePrayer(idx) {
    const requests = Store.get('shrine_prayerRequests', []);
    requests.splice(idx, 1);
    Store.set('shrine_prayerRequests', requests);
    this.renderPrayerRequests();
    this.initDashboard();
    AdminToast.show('Request deleted.');
  },

  // ----------------------------------------------------------------
  // SOCIAL LINKS
  // ----------------------------------------------------------------
  initSocialLinks() {
    document.getElementById('save-social-btn')?.addEventListener('click', () => {
      const links = {
        whatsapp: document.getElementById('sl-whatsapp').value.trim(),
        facebook: document.getElementById('sl-facebook').value.trim(),
        instagram: document.getElementById('sl-instagram').value.trim(),
        youtube:  document.getElementById('sl-youtube').value.trim(),
        telegram: document.getElementById('sl-telegram').value.trim(),
        twitter:  document.getElementById('sl-twitter').value.trim(),
        linkedin: document.getElementById('sl-linkedin').value.trim(),
        email:    document.getElementById('sl-email').value.trim()
      };
      Store.set('shrine_socialLinks', links);
      AdminToast.show('✓ Social media links saved! Refresh the website.');
    });
    this.loadSocialLinks();
  },

  loadSocialLinks() {
    const defaults = { whatsapp:'',facebook:'',instagram:'',youtube:'',telegram:'',twitter:'',linkedin:'',email:'fathimashrine.kgri@gmail.com' };
    const links = Store.get('shrine_socialLinks', defaults);
    Object.keys(links).forEach(k => { const el = document.getElementById(`sl-${k}`); if (el) el.value = links[k] || ''; });
  },

  // ----------------------------------------------------------------
  // CONTACT
  // ----------------------------------------------------------------
  initContact() {
    document.getElementById('save-contact-btn')?.addEventListener('click', () => {
      const contact = {
        name:      document.getElementById('ct-name').value.trim(),
        addr1:     document.getElementById('ct-addr1').value.trim(),
        city:      document.getElementById('ct-city').value.trim(),
        state:     document.getElementById('ct-state').value.trim(),
        phone:     document.getElementById('ct-phone').value.trim(),
        email:     document.getElementById('ct-email').value.trim(),
        maps:      document.getElementById('ct-maps').value.trim(),
        hoursWday: document.getElementById('ct-hours-wday').value.trim(),
        hoursSun:  document.getElementById('ct-hours-sun').value.trim()
      };
      Store.set('shrine_contactDetails', contact);
      AdminToast.show('✓ Contact details saved! Refresh the website.');
    });
  },

  // ----------------------------------------------------------------
  // PASSWORD CHANGE
  // ----------------------------------------------------------------
  initPasswordChange() {
    document.getElementById('password-change-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const errorEl = document.getElementById('pw-error');
      const current = document.getElementById('pw-current').value;
      const newPw   = document.getElementById('pw-new').value;
      const confirm = document.getElementById('pw-confirm').value;
      const stored  = Store.get(ADMIN_CONFIG.passwordKey, ADMIN_CONFIG.defaultPassword);

      if (current !== stored)       { errorEl.textContent = '⚠️ Current password is incorrect.'; errorEl.classList.add('show'); return; }
      if (newPw.length < 6)         { errorEl.textContent = '⚠️ New password must be at least 6 characters.'; errorEl.classList.add('show'); return; }
      if (newPw !== confirm)        { errorEl.textContent = '⚠️ Passwords do not match.'; errorEl.classList.add('show'); return; }

      Store.set(ADMIN_CONFIG.passwordKey, newPw);
      errorEl.classList.remove('show');
      e.target.reset();
      AdminToast.show('✓ Password changed successfully!');
    });
  },

  // ----------------------------------------------------------------
  // CONFIRM DIALOG
  // ----------------------------------------------------------------
  initConfirmDialog() {
    document.getElementById('confirm-yes')?.addEventListener('click', () => {
      document.getElementById('confirm-dialog').classList.remove('open');
      if (Confirm.resolve) { Confirm.resolve(true); Confirm.resolve = null; }
    });
    document.getElementById('confirm-no')?.addEventListener('click', () => {
      document.getElementById('confirm-dialog').classList.remove('open');
      if (Confirm.resolve) { Confirm.resolve(false); Confirm.resolve = null; }
    });
  }
};

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
  window.AdminApp = AdminApp;
});
