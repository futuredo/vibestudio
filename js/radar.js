// VibeStudio - Vibe Radar Feed Module with Canvas Sonar Sweep
import { getTranslation } from './i18n.js';
import { safeStorage } from './storage.js';

export class RadarView {
  constructor(showToast, synth) {
    this.showToast = showToast;
    this.synth = synth;
    this.newsData = [];
    this.activeFilter = 'all';
    this.searchQuery = '';
    
    // Canvas & Blips state
    this.blips = [];
    this.sweepAngle = 0;
    this.animating = false;
    this.hoveredBlip = null;
    
    this.init();
  }

  init() {
    this.cacheDOM();
    this.initCanvas();
    this.bindEvents();
    this.loadNewsData();
  }

  cacheDOM() {
    this.feedContainer = document.getElementById('radar-feed-list');
    this.syncBtn = document.getElementById('radar-sync-btn');
    this.searchBar = document.getElementById('radar-search-input');
    this.canvas = document.getElementById('radar-sonar-canvas');
    
    // Filter tabs
    this.filterTabs = document.querySelectorAll('.radar-filter-tab');
  }

  initCanvas() {
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.dpr = window.devicePixelRatio || 1;
    
    this.resizeCanvas = () => {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      this.canvas.width = rect.width * this.dpr;
      this.canvas.height = rect.height * this.dpr;
      this.ctx.scale(this.dpr, this.dpr);
    };
    
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
  }

  bindEvents() {
    // Search
    if (this.searchBar) {
      this.searchBar.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderFeed();
        this.generateBlips();
      });
    }

    // Filter switches
    this.filterTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.filterTabs.forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        this.activeFilter = e.currentTarget.getAttribute('data-filter');
        if (this.synth) this.synth.playClick();
        this.renderFeed();
        this.generateBlips();
      });
    });

    // Sync button
    if (this.syncBtn) {
      this.syncBtn.addEventListener('click', () => this.handleSyncRadar());
    }

    // Mouse hovering on Sonar Canvas
    if (this.canvas) {
      const getMousePos = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      };

      this.canvas.addEventListener('mousemove', (e) => {
        const pos = getMousePos(e);
        const hitBlip = this.findBlipAt(pos.x, pos.y);

        if (hitBlip) {
          if (this.hoveredBlip !== hitBlip) {
            this.hoveredBlip = hitBlip;
            this.canvas.style.cursor = 'pointer';
            if (this.synth) this.synth.playTerminalTick();
            
            // Highlight blip and scroll corresponding card into view
            this.blips.forEach(b => b.hovered = (b === hitBlip));
            this.highlightFeedCard(hitBlip.index);
          }
        } else {
          if (this.hoveredBlip) {
            this.hoveredBlip = null;
            this.canvas.style.cursor = 'default';
            this.blips.forEach(b => b.hovered = false);
            this.clearFeedCardHighlights();
          }
        }
      });

      this.canvas.addEventListener('mouseleave', () => {
        if (this.hoveredBlip) {
          this.hoveredBlip = null;
          this.canvas.style.cursor = 'default';
          this.blips.forEach(b => b.hovered = false);
          this.clearFeedCardHighlights();
        }
      });
    }
  }

  findBlipAt(x, y) {
    if (!this.canvas) return null;
    const width = this.canvas.width / this.dpr;
    const height = this.canvas.height / this.dpr;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 5;

    const hitThreshold = 10;

    return this.blips.find(blip => {
      const bx = centerX + Math.cos(blip.angle) * (blip.distance * radius);
      const by = centerY + Math.sin(blip.angle) * (blip.distance * radius);
      const dx = bx - x;
      const dy = by - y;
      return Math.hypot(dx, dy) < hitThreshold;
    });
  }

  highlightFeedCard(cardIdx) {
    const cards = this.feedContainer.querySelectorAll('.radar-card');
    cards.forEach((card) => {
      const idx = parseInt(card.getAttribute('data-index'));
      if (idx === cardIdx) {
        card.classList.add('radar-card-highlight');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        card.classList.remove('radar-card-highlight');
      }
    });
  }

  clearFeedCardHighlights() {
    const cards = this.feedContainer.querySelectorAll('.radar-card');
    cards.forEach(card => card.classList.remove('radar-card-highlight'));
  }

  async loadNewsData() {
    try {
      const response = await fetch('js/news.json');
      if (!response.ok) {
        throw new Error('News JSON file not compiled yet.');
      }
      this.newsData = await response.json();
      this.renderFeed();
      this.generateBlips();
    } catch (error) {
      console.error("Radar load error:", error);
      const lang = safeStorage.getItem('vibe_lang') || 'en';
      this.feedContainer.innerHTML = `
        <div class="card" style="text-align: center; padding: 40px; border-color: var(--status-error); grid-column: span 2;">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--status-error); margin-bottom: 16px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <h3>${getTranslation('radar_offline_title', lang)}</h3>
          <p style="color: var(--text-secondary); margin-top: 8px; font-size: 14px;">
            ${getTranslation('radar_offline_desc', lang)}
          </p>
          <code style="display: inline-block; background: #030303; border: 1px solid var(--border-color); padding: 8px 16px; border-radius: 6px; font-family: monospace; color: #fff; margin-top: 14px; font-size: 13px;">
            python3 get_news.py
          </code>
        </div>
      `;
    }
  }

  getFilteredNews() {
    let filtered = this.newsData;
    
    if (this.activeFilter !== 'all') {
      filtered = filtered.filter(item => item.source === this.activeFilter);
    }
    
    if (this.searchQuery) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(this.searchQuery) || 
        item.text.toLowerCase().includes(this.searchQuery) ||
        item.author.toLowerCase().includes(this.searchQuery)
      );
    }
    return filtered;
  }

  generateBlips() {
    this.blips = [];
    const filtered = this.getFilteredNews();
    const count = Math.min(filtered.length, 12);
    
    for (let i = 0; i < count; i++) {
      // Deterministic angle & distance based on item title length/points so they don't jump on every redraw
      const item = filtered[i];
      const seed1 = item.title.length + item.points;
      const seed2 = item.author.length;
      
      const angle = (seed1 * 0.05) % (Math.PI * 2);
      const distance = 0.25 + ((seed2 * 7) % 65) / 100; // 0.25 to 0.9 of radar grid radius
      
      this.blips.push({
        index: i, // maps to index in DOM rendering
        angle,
        distance,
        source: item.source,
        item: item,
        pingIntensity: 0,
        pinged: false,
        hovered: false
      });
    }
  }

  renderFeed() {
    if (!this.feedContainer) return;
    
    // Clear feed
    this.feedContainer.innerHTML = '';
    
    const filtered = this.getFilteredNews();
    
    if (filtered.length === 0) {
      const lang = safeStorage.getItem('vibe_lang') || 'en';
      this.feedContainer.innerHTML = `
        <div style="grid-column: span 2; text-align: center; padding: 40px; color: var(--text-muted);">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 12px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <p>${getTranslation('radar_empty', lang)}</p>
        </div>
      `;
      return;
    }

    filtered.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = `card radar-card ${item.source}-border`;
      card.setAttribute('data-index', index);
      
      // Source logo path/color config
      let sourceIcon = '';
      let sourceTagClass = '';
      let sourceNameText = '';
      
      if (item.source === 'twitter') {
        sourceNameText = 'Twitter / X';
        sourceTagClass = 'badge-cyan';
        sourceIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" class="bi bi-twitter-x" viewBox="0 0 16 16"><path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.6.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/></svg>`;
      } else if (item.source === 'hackernews') {
        sourceNameText = 'Hacker News';
        sourceTagClass = 'badge-purple';
        sourceIcon = `<span style="font-family: Outfit, sans-serif; font-weight: 800; font-size: 11px;">Y</span>`;
      } else {
        sourceNameText = 'Reddit';
        sourceTagClass = 'badge-indigo';
        sourceIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
      }

      // Format date beautifully
      const lang = safeStorage.getItem('vibe_lang') || 'en';
      let dateText = getTranslation('radar_time_recent', lang);
      if (item.time) {
        try {
          const d = new Date(item.time);
          const localeStr = lang === 'zh' ? 'zh-CN' : 'en-US';
          dateText = d.toLocaleDateString(localeStr, { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString(localeStr, { hour: '2-digit', minute: '2-digit' });
        } catch (e) {}
      }

      card.innerHTML = `
        <div class="radar-card-header">
          <div class="radar-card-meta">
            <div class="radar-source-icon ${item.source}-bg">
              ${sourceIcon}
            </div>
            <div>
              <h4 class="radar-author">${item.author}</h4>
              <span class="radar-source-name">${sourceNameText}</span>
            </div>
          </div>
          <span class="badge ${sourceTagClass}" style="font-size: 9px; padding: 2px 6px;">${dateText}</span>
        </div>
        
        <h3 class="radar-card-title">${item.title}</h3>
        <p class="radar-card-text">${item.text}</p>
        
        <div class="radar-card-footer">
          <a href="${item.link}" target="_blank" class="radar-link">
            ${getTranslation('radar_card_link', lang)}
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
          </a>
          
          <div class="radar-score">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            <span>${item.points}</span>
          </div>
        </div>
      `;
      
      this.feedContainer.appendChild(card);
    });

    // Update target count telemetry HUD
    const countEl = document.getElementById('hud-targets-count');
    if (countEl) {
      const lang = safeStorage.getItem('vibe_lang') || 'en';
      countEl.textContent = lang === 'zh' ? `${this.newsData.length} 个数据源` : `${this.newsData.length} SOURCES`;
    }

    // Start Radar simulation loop
    if (!this.animating) {
      this.animating = true;
      this.animate();
    }
  }

  animate() {
    const viewEl = document.getElementById('radar-view');
    if (!viewEl || !viewEl.classList.contains('active')) {
      this.animating = false;
      return;
    }

    this.drawRadar();
    requestAnimationFrame(() => this.animate());
  }

  drawRadar() {
    if (!this.canvas) return;
    const width = this.canvas.width / this.dpr;
    const height = this.canvas.height / this.dpr;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 5;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, width, height);

    const isScanning = this.syncBtn && this.syncBtn.classList.contains('syncing');
    const accentColor = isScanning ? 'rgba(244, 63, 94, ' : 'rgba(6, 182, 212, ';

    // 1. Draw grid circles
    ctx.strokeStyle = accentColor + '0.15)';
    ctx.lineWidth = 1;
    for (let r = 0.25; r <= 1.0; r += 0.25) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. Crosshairs
    ctx.beginPath();
    ctx.moveTo(centerX - radius, centerY);
    ctx.lineTo(centerX + radius, centerY);
    ctx.moveTo(centerX, centerY - radius);
    ctx.lineTo(centerX, centerY + radius);
    ctx.stroke();

    // 3. Diagonal lines
    ctx.beginPath();
    const diag = radius * Math.cos(Math.PI / 4);
    ctx.moveTo(centerX - diag, centerY - diag);
    ctx.lineTo(centerX + diag, centerY + diag);
    ctx.moveTo(centerX - diag, centerY + diag);
    ctx.lineTo(centerX + diag, centerY - diag);
    ctx.stroke();

    // Draw sweep trail
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(this.sweepAngle);

    const trailSegments = 50;
    for (let i = 0; i < trailSegments; i++) {
      const alpha = (i / trailSegments) * 0.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const a1 = -i * (Math.PI / 180);
      const a2 = -(i + 1) * (Math.PI / 180);
      ctx.lineTo(radius * Math.cos(a1), radius * Math.sin(a1));
      ctx.lineTo(radius * Math.cos(a2), radius * Math.sin(a2));
      ctx.fillStyle = accentColor + alpha + ')';
      ctx.fill();
    }

    // Main sweep beam
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius, 0);
    ctx.strokeStyle = accentColor + '0.8)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.restore();

    // Update sweep rotation speed
    const sweepSpeed = isScanning ? 0.055 : 0.012;
    const prevAngle = this.sweepAngle;
    this.sweepAngle = (this.sweepAngle + sweepSpeed) % (Math.PI * 2);

    // Draw blips
    this.blips.forEach(blip => {
      const bx = centerX + Math.cos(blip.angle) * (blip.distance * radius);
      const by = centerY + Math.sin(blip.angle) * (blip.distance * radius);

      // Detect intersection with sweep line
      let intersect = false;
      if (prevAngle < this.sweepAngle) {
        if (blip.angle >= prevAngle && blip.angle < this.sweepAngle) intersect = true;
      } else {
        if (blip.angle >= prevAngle || blip.angle < this.sweepAngle) intersect = true;
      }

      if (intersect) {
        blip.pinged = true;
        blip.pingIntensity = 1.0;
        
        // Periodic beep on sweeping blips
        const isRadarTabActive = document.getElementById('radar-view').classList.contains('active');
        if (isRadarTabActive && this.synth && Math.random() < 0.25) {
          this.synth.playTerminalTick();
        }
      }

      if (blip.pinged) {
        blip.pingIntensity -= 0.016; // decay
        if (blip.pingIntensity <= 0) {
          blip.pingIntensity = 0;
          blip.pinged = false;
        }
      }

      ctx.save();
      const intensity = blip.pingIntensity || 0.15;
      
      let blipColor = '#6366f1';
      if (blip.source === 'twitter') blipColor = '#06b6d4';
      else if (blip.source === 'hackernews') blipColor = '#a855f7';

      ctx.beginPath();
      ctx.arc(bx, by, blip.hovered ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = blipColor;
      ctx.globalAlpha = blip.hovered ? 1.0 : (0.25 + intensity * 0.75);

      if (blip.hovered || blip.pingIntensity > 0.4) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = blipColor;
      }
      ctx.fill();

      // Show blip text coordinates or tags on hover
      if (blip.hovered || intensity > 0.5) {
        ctx.font = 'bold 9px "Fira Code", monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.globalAlpha = blip.hovered ? 1.0 : intensity;
        
        const labelText = blip.source === 'twitter' ? 'X' : (blip.source === 'hackernews' ? 'HN' : 'RD');
        ctx.fillText(labelText, bx, by - 8);
      }
      ctx.restore();
    });
  }

  async handleSyncRadar() {
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    
    // Trigger scanner HUD visual acceleration & telemetry state shifts
    const hud = document.querySelector('.radar-scanner-hud');
    const statusEl = document.getElementById('hud-sync-status');
    const lastSyncEl = document.getElementById('hud-last-sync-time');
    
    if (hud) hud.classList.add('active-scan');
    if (statusEl) {
      statusEl.textContent = lang === 'zh' ? '正在扫描解码...' : 'SCANNING / DECODING...';
    }

    this.syncBtn.classList.add('syncing');
    this.syncBtn.innerHTML = `
      <svg class="spinner-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
      ${getTranslation('radar_btn_syncing', lang)}
    `;
    this.showToast(getTranslation('radar_toast_syncing', lang), 'info');

    // Play a cyber sonar sweep sound!
    if (this.synth) this.synth.playRadarSweep();
    
    // Chromatic aberration screen shake
    if (window.VibeStudioApp && typeof window.VibeStudioApp.triggerScreenGlitch === 'function') {
      window.VibeStudioApp.triggerScreenGlitch(600);
    }

    try {
      const targetKeywordInput = document.getElementById('radar-target-keyword');
      const keyword = targetKeywordInput ? targetKeywordInput.value.trim() : 'vibe coding';

      if (window.location.hostname.endsWith('github.io')) {
        throw new Error('GitHub Pages static demo uses the bundled news snapshot.');
      }

      const syncResponse = await fetch('/api/sync', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword })
      });
      if (!syncResponse.ok) {
        throw new Error('Server sync API returned status ' + syncResponse.status);
      }
      this.showToast(getTranslation('radar_toast_success', lang), 'success');
    } catch (e) {
      console.warn("Real-time sync via API failed, reading from local news.json cache instead:", e);
      this.showToast(getTranslation('radar_toast_fallback', lang), 'info');
    }

    await this.loadNewsData();
    
    // Reset scanner HUD visual state
    if (hud) hud.classList.remove('active-scan');
    if (statusEl) {
      statusEl.textContent = lang === 'zh' ? '准备就绪 / 活跃' : 'STANDBY / ACTIVE';
    }
    if (lastSyncEl) {
      const d = new Date();
      lastSyncEl.textContent = d.toLocaleTimeString(lang === 'zh' ? 'zh-CN' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    
    this.syncBtn.classList.remove('syncing');
    this.syncBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
      ${getTranslation('radar_btn_sync', lang)}
    `;
  }

  updateLanguage(lang) {
    this.renderFeed();
    this.generateBlips();
  }
}
