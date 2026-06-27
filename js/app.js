// VibeStudio - Main Orchestrator & Router
import { PromptBuilder } from './promptBuilder.js';
import { ComponentSandbox } from './sandbox.js';
import { ArchitecturePlanner } from './architect.js';
import { VibeCoach } from './coach.js';
import { RadarView } from './radar.js';
import { translatePage, getTranslation } from './i18n.js';
import { safeStorage } from './storage.js';
import { VibeSynth } from './synth.js';

class App {
  constructor() {
    this.toastContainer = document.getElementById('toast-container');
    this.activeView = 'wizard';
    this.lang = safeStorage.getItem('vibe_lang') || 'en';
    
    // Track cursor click coordinates for interactive particle bursts
    this.lastClickX = window.innerWidth / 2;
    this.lastClickY = window.innerHeight / 2;
    document.addEventListener('click', (e) => {
      this.lastClickX = e.clientX;
      this.lastClickY = e.clientY;
    });
    
    this.init();
  }

  init() {
    this.applyLanguage(this.lang);
    this.bindNavigation();
    this.bindSettings();
    this.initModules();
    this.handleRouting();
    
    // Initialize Ultimate Cyberpunk Visual FX
    this.initPlexusBackground();
    this.initCursorGlow();
    this.initCardTilt();
    this.runBootSequence();
    
    // Slide indicators update on window resize to ensure fluid responsive layout alignment
    window.addEventListener('resize', () => this.updateNavIndicator());
    
    // Welcome message
    setTimeout(() => {
      this.showToast(getTranslation('toast_welcome', this.lang), 'info');
    }, 800);
  }

  applyLanguage(lang) {
    this.lang = lang;
    safeStorage.setItem('vibe_lang', lang);
    translatePage(lang);
    
    const langSelect = document.getElementById('sett-theme-lang');
    if (langSelect) {
      langSelect.value = lang;
    }
    
    const langBtnText = document.getElementById('lang-btn-text');
    if (langBtnText) {
      langBtnText.textContent = lang === 'en' ? '中文' : 'English';
    }
    
    this.updateUserBadge(safeStorage.getItem('vibe_profile') || 'master');
    
    // Refresh Sound and CRT buttons translated texts
    const soundBtnText = document.getElementById('sound-btn-text');
    if (soundBtnText) {
      soundBtnText.textContent = lang === 'zh'
        ? `音效: ${VibeSynth.isEnabled() ? '开启' : '关闭'}`
        : `SOUND: ${VibeSynth.isEnabled() ? 'ON' : 'OFF'}`;
    }
    const crtToggleText = document.getElementById('crt-toggle-text');
    if (crtToggleText) {
      const crtEnabled = safeStorage.getItem('vibe_crt') !== 'false';
      crtToggleText.textContent = lang === 'zh'
        ? `CRT 滤镜: ${crtEnabled ? '已启用' : '已禁用'}`
        : `CRT FILTER: ${crtEnabled ? 'ENABLED' : 'DISABLED'}`;
    }
    
    if (this.vibeCoach && typeof this.vibeCoach.updateLanguage === 'function') {
      this.vibeCoach.updateLanguage(lang);
    }
    if (this.radarView && typeof this.radarView.updateLanguage === 'function') {
      this.radarView.updateLanguage(lang);
    }
    if (this.promptBuilder && typeof this.promptBuilder.updateUI === 'function') {
      this.promptBuilder.updateUI();
    }
    if (this.architecturePlanner && typeof this.architecturePlanner.updateLanguage === 'function') {
      this.architecturePlanner.updateLanguage(lang);
    }
  }

  triggerScreenGlitch(duration = 350) {
    document.body.classList.add('screen-glitch');
    setTimeout(() => {
      document.body.classList.remove('screen-glitch');
    }, duration);
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '';
    if (type === 'success') {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
      // Spawn tactile neon particle burst on success events
      this.createParticleBurst(this.lastClickX, this.lastClickY);
      VibeSynth.playSuccess();
    } else if (type === 'error') {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;
      VibeSynth.playWarning();
    } else {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`;
      VibeSynth.playClick();
    }

    toast.innerHTML = `${icon}<span>${message}</span>`;
    this.toastContainer.appendChild(toast);
    
    // Trigger animation frame
    setTimeout(() => toast.classList.add('show'), 50);
    
    // Remove after 3s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  createParticleBurst(x, y) {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const particles = [];
    const style = getComputedStyle(document.documentElement);
    const colorPrimary = style.getPropertyValue('--primary').trim() || '#6366f1';
    const colorSecondary = style.getPropertyValue('--secondary').trim() || '#06b6d4';
    
    // Spawn 28 elegant particles
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4.5;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        radius: 1.5 + Math.random() * 3,
        color: Math.random() > 0.55 ? colorPrimary : colorSecondary,
        alpha: 1,
        decay: 0.015 + Math.random() * 0.02
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      let active = false;
      particles.forEach(p => {
        if (p.alpha <= 0) return;
        
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // subtle gravity drift
        p.alpha -= p.decay;
        
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Premium tactile glowing effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
        
        active = true;
      });

      if (active) {
        requestAnimationFrame(animate);
      } else {
        canvas.remove();
      }
    };

    requestAnimationFrame(animate);
  }

  initModules() {
    const toastFn = (msg, type) => this.showToast(msg, type);
    
    // Instantiate sub-modules and pass synthesizer context
    this.promptBuilder = new PromptBuilder(toastFn, VibeSynth);
    this.componentSandbox = new ComponentSandbox(toastFn, VibeSynth);
    this.architecturePlanner = new ArchitecturePlanner(toastFn, VibeSynth);
    this.vibeCoach = new VibeCoach(toastFn, VibeSynth);
    this.radarView = new RadarView(toastFn, VibeSynth);
  }

  bindNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetView = e.currentTarget.getAttribute('data-view');
        if (targetView) {
          VibeSynth.playClick();
          window.location.hash = targetView;
        }
      });
    });

    window.addEventListener('hashchange', () => this.handleRouting());
  }

  handleRouting() {
    const hash = window.location.hash.substring(1) || 'wizard';
    const targetLink = document.querySelector(`.nav-link[data-view="${hash}"]`);
    
    if (!targetLink) {
      window.location.hash = 'wizard';
      return;
    }

    // Update active navigation styling
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    targetLink.classList.add('active');

    // Update active view visibility
    document.querySelectorAll('.view-section').forEach(view => view.classList.remove('active'));
    const activeViewEl = document.getElementById(`${hash}-view`);
    
    if (activeViewEl) {
      activeViewEl.classList.add('active');
    }

    this.activeView = hash;
    
    // Slide the navigation active indicators capsule smoothly
    this.updateNavIndicator();
    setTimeout(() => this.updateNavIndicator(), 50);

    // Special trigger: refresh component sandbox viewport render on navigate
    if (hash === 'sandbox' && this.componentSandbox) {
      this.componentSandbox.renderPreview();
    }
    // Refresh architect layout on navigate
    if (hash === 'architect' && this.architecturePlanner) {
      this.architecturePlanner.renderPlanner();
    }
    // Refresh radar feed on navigate
    if (hash === 'radar' && this.radarView) {
      this.radarView.loadNewsData();
    }

    // Dynamic header text scrambling animation
    if (activeViewEl) {
      const header = activeViewEl.querySelector('.view-header h2');
      if (header) {
        header.removeAttribute('data-original-text');
        this.scrambleText(header, 800);
      }
    }
  }

  updateNavIndicator() {
    const activeLink = document.querySelector('.nav-link.active');
    const indicator = document.getElementById('nav-indicator');
    if (activeLink && indicator) {
      indicator.style.transform = `translateY(${activeLink.offsetTop}px)`;
      indicator.style.height = `${activeLink.offsetHeight}px`;
    }
  }

  bindSettings() {
    const apiKeyInput = document.getElementById('sett-api-key');
    const saveKeyBtn = document.getElementById('sett-save-key');
    const clearKeyBtn = document.getElementById('sett-clear-key');
    
    const profileSelect = document.getElementById('sett-profile-level');
    const accentSelect = document.getElementById('sett-theme-accent');
    const langSelect = document.getElementById('sett-theme-lang');
    const langSwitchBtn = document.getElementById('lang-switch-btn');
    
    // Load saved settings
    const savedKey = safeStorage.getItem('gemini_api_key');
    if (savedKey && apiKeyInput) {
      apiKeyInput.value = '••••••••••••••••••••••••';
    }

    const savedProfile = safeStorage.getItem('vibe_profile') || 'master';
    if (profileSelect) {
      profileSelect.value = savedProfile;
      this.updateUserBadge(savedProfile);
    }

    const savedAccent = safeStorage.getItem('vibe_accent') || 'indigo';
    if (accentSelect) {
      accentSelect.value = savedAccent;
      this.applyThemeAccent(savedAccent);
    }

    if (langSelect) {
      langSelect.value = this.lang;
      langSelect.addEventListener('change', (e) => {
        const nextLang = e.target.value;
        this.applyLanguage(nextLang);
        this.showToast(getTranslation('toast_lang_shifted', this.lang) + (nextLang === 'en' ? 'English' : '中文'), 'success');
      });
    }

    if (langSwitchBtn) {
      langSwitchBtn.addEventListener('click', () => {
        const nextLang = this.lang === 'en' ? 'zh' : 'en';
        this.applyLanguage(nextLang);
        this.showToast(getTranslation('toast_lang_shifted', this.lang) + (nextLang === 'en' ? 'English' : '中文'), 'success');
      });
    }

    // Save key action
    if (saveKeyBtn) {
      saveKeyBtn.addEventListener('click', () => {
        const rawKey = apiKeyInput.value.trim();
        if (!rawKey) {
          this.showToast(getTranslation('toast_enter_key', this.lang), 'error');
          return;
        }

        if (rawKey.startsWith('AIza')) {
          safeStorage.setItem('gemini_api_key', rawKey);
          apiKeyInput.value = '••••••••••••••••••••••••';
          this.triggerScreenGlitch(200);
          this.showToast(getTranslation('toast_key_saved', this.lang), 'success');
        } else if (rawKey === '••••••••••••••••••••••••') {
          this.showToast(getTranslation('toast_key_unchanged', this.lang), 'info');
        } else {
          this.showToast(getTranslation('toast_key_invalid', this.lang), 'error');
        }
      });
    }

    // Clear key action
    if (clearKeyBtn) {
      clearKeyBtn.addEventListener('click', () => {
        safeStorage.removeItem('gemini_api_key');
        if (apiKeyInput) apiKeyInput.value = '';
        this.showToast(getTranslation('toast_key_removed', this.lang), 'info');
      });
    }

    // Profile level update
    if (profileSelect) {
      profileSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        safeStorage.setItem('vibe_profile', val);
        this.updateUserBadge(val);
        this.showToast(getTranslation('toast_profile_updated', this.lang) + getTranslation('role_' + val, this.lang), 'success');
      });
    }

    // Accent selector update
    if (accentSelect) {
      accentSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        safeStorage.setItem('vibe_accent', val);
        this.applyThemeAccent(val);
        this.triggerScreenGlitch(200);
        this.showToast(getTranslation('toast_accent_shifted', this.lang) + val.toUpperCase(), 'success');
      });
    }

    // Audio sound toggle
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    const soundEq = document.getElementById('sound-equalizer');
    const soundBtnText = document.getElementById('sound-btn-text');

    const updateSoundUI = () => {
      const isEnabled = VibeSynth.isEnabled();
      if (soundBtnText) {
        soundBtnText.textContent = this.lang === 'zh'
          ? `音效: ${isEnabled ? '开启' : '关闭'}`
          : `SOUND: ${isEnabled ? 'ON' : 'OFF'}`;
      }
      if (soundEq) {
        soundEq.classList.toggle('muted', !isEnabled);
      }
    };
    updateSoundUI();

    if (soundToggleBtn) {
      soundToggleBtn.addEventListener('click', () => {
        VibeSynth.toggle();
        updateSoundUI();
      });
    }

    // CRT Toggle
    const crtToggle = document.getElementById('sett-crt-toggle');
    const crtOverlay = document.getElementById('crt-overlay');
    const crtToggleText = document.getElementById('crt-toggle-text');

    const updateCrtUI = () => {
      const isEnabled = safeStorage.getItem('vibe_crt') !== 'false';
      if (crtToggle) crtToggle.checked = isEnabled;
      if (crtOverlay) crtOverlay.classList.toggle('enabled', isEnabled);
      if (crtToggleText) {
        crtToggleText.textContent = this.lang === 'zh'
          ? `CRT 滤镜: ${isEnabled ? '已启用' : '已禁用'}`
          : `CRT FILTER: ${isEnabled ? 'ENABLED' : 'DISABLED'}`;
      }
    };
    updateCrtUI();

    if (crtToggle) {
      crtToggle.addEventListener('change', (e) => {
        const checked = e.target.checked;
        safeStorage.setItem('vibe_crt', checked ? 'true' : 'false');
        VibeSynth.playClick();
        if (checked) {
          this.triggerScreenGlitch(250);
        }
        updateCrtUI();
      });
    }
  }

  updateUserBadge(profile) {
    const userRoleText = document.getElementById('user-role-text');
    if (!userRoleText) return;
    
    if (profile === 'viber') {
      userRoleText.textContent = getTranslation('role_viber', this.lang);
    } else if (profile === 'master') {
      userRoleText.textContent = getTranslation('role_master', this.lang);
    } else {
      userRoleText.textContent = getTranslation('role_architect', this.lang);
    }
  }

  applyThemeAccent(accent) {
    const root = document.documentElement;
    if (accent === 'indigo') {
      root.style.setProperty('--primary', '#6366f1');
      root.style.setProperty('--primary-glow', 'rgba(99, 102, 241, 0.25)');
      root.style.setProperty('--secondary', '#06b6d4');
      root.style.setProperty('--secondary-glow', 'rgba(6, 182, 212, 0.25)');
      root.style.setProperty('--blob-1', 'rgba(99, 102, 241, 0.18)');
      root.style.setProperty('--blob-2', 'rgba(6, 182, 212, 0.15)');
      root.style.setProperty('--blob-3', 'rgba(168, 85, 247, 0.12)');
    } else if (accent === 'cyan') {
      root.style.setProperty('--primary', '#06b6d4');
      root.style.setProperty('--primary-glow', 'rgba(6, 182, 212, 0.25)');
      root.style.setProperty('--secondary', '#10b981');
      root.style.setProperty('--secondary-glow', 'rgba(16, 185, 129, 0.25)');
      root.style.setProperty('--blob-1', 'rgba(6, 182, 212, 0.18)');
      root.style.setProperty('--blob-2', 'rgba(16, 185, 129, 0.15)');
      root.style.setProperty('--blob-3', 'rgba(99, 102, 241, 0.12)');
    } else if (accent === 'purple') {
      root.style.setProperty('--primary', '#a855f7');
      root.style.setProperty('--primary-glow', 'rgba(168, 85, 247, 0.25)');
      root.style.setProperty('--secondary', '#6366f1');
      root.style.setProperty('--secondary-glow', 'rgba(99, 102, 241, 0.25)');
      root.style.setProperty('--blob-1', 'rgba(168, 85, 247, 0.18)');
      root.style.setProperty('--blob-2', 'rgba(99, 102, 241, 0.15)');
      root.style.setProperty('--blob-3', 'rgba(6, 182, 212, 0.12)');
    } else if (accent === 'rose') {
      root.style.setProperty('--primary', '#f43f5e');
      root.style.setProperty('--primary-glow', 'rgba(244, 63, 94, 0.25)');
      root.style.setProperty('--secondary', '#a855f7');
      root.style.setProperty('--secondary-glow', 'rgba(168, 85, 247, 0.25)');
      root.style.setProperty('--blob-1', 'rgba(244, 63, 94, 0.18)');
      root.style.setProperty('--blob-2', 'rgba(16, 185, 129, 0.15)');
      root.style.setProperty('--blob-3', 'rgba(99, 102, 241, 0.12)');
    }
  }

  // --- AMBIENT NEON PLEXUS CANVAS SYSTEM ---
  initPlexusBackground() {
    const canvas = document.getElementById('ambient-plexus-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    const numParticles = 120;
    const maxDistance = 140;
    let canvasMouseX = null;
    let canvasMouseY = null;
    
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    document.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      canvasMouseX = e.clientX - rect.left;
      canvasMouseY = e.clientY - rect.top;
    });
    
    document.addEventListener('mouseleave', () => {
      canvasMouseX = null;
      canvasMouseY = null;
    });
    
    // Spawn initial particle states
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);
    
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * (width || window.innerWidth),
        y: Math.random() * (height || window.innerHeight),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.25
      });
    }
    
    const animate = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      
      ctx.clearRect(0, 0, w, h);
      
      const style = getComputedStyle(document.documentElement);
      const colorPrimary = style.getPropertyValue('--primary').trim() || '#6366f1';
      const colorSecondary = style.getPropertyValue('--secondary').trim() || '#06b6d4';
      
      // Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        
        // Gentle attraction to cursor
        if (canvasMouseX !== null && canvasMouseY !== null) {
          const dx = canvasMouseX - p.x;
          const dy = canvasMouseY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            p.x += dx * 0.01;
            p.y += dy * 0.01;
          }
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? colorPrimary : colorSecondary;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      
      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);
          
          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = colorPrimary;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }
        
        // Draw mouse connections
        if (canvasMouseX !== null && canvasMouseY !== null) {
          const dx = p1.x - canvasMouseX;
          const dy = p1.y - canvasMouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const alpha = (1 - dist / 220) * 0.55;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(canvasMouseX, canvasMouseY);
            ctx.strokeStyle = colorSecondary;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      }
      
      ctx.globalAlpha = 1.0;
      requestAnimationFrame(animate);
    };
    
    requestAnimationFrame(animate);
  }

  // --- SMOOTH MAGNETIC CURSOR HALO (LERPING) ---
  initCursorGlow() {
    const glow = document.getElementById('cyber-cursor-glow');
    if (!glow) return;
    
    this.mouseX = window.innerWidth / 2;
    this.mouseY = window.innerHeight / 2;
    this.glowX = this.mouseX;
    this.glowY = this.mouseY;
    
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    const updateGlow = () => {
      this.glowX += (this.mouseX - this.glowX) * 0.12;
      this.glowY += (this.mouseY - this.glowY) * 0.12;
      
      glow.style.left = `${this.glowX}px`;
      glow.style.top = `${this.glowY}px`;
      
      requestAnimationFrame(updateGlow);
    };
    requestAnimationFrame(updateGlow);
  }

  // --- CARD 3D HOVER TILT & SHAPE SHIFT ---
  initCardTilt() {
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.card, .template-card, .settings-card, .radar-card');
      if (!card) return;
      
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const normX = (x / rect.width) - 0.5;
      const normY = (y / rect.height) - 0.5;
      
      const maxTilt = 8;
      const rx = -(normY * maxTilt).toFixed(2);
      const ry = (normX * maxTilt).toFixed(2);
      
      card.style.setProperty('--rx', `${rx}deg`);
      card.style.setProperty('--ry', `${ry}deg`);
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
    
    document.addEventListener('mouseout', (e) => {
      const card = e.target.closest('.card, .template-card, .settings-card, .radar-card');
      if (!card) return;
      
      if (!e.relatedTarget || !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  }

  // --- TYPEWRITER SCI-FI SCRAMBLE-DECODER UTILITY ---
  scrambleText(element, duration = 800) {
    if (!element) return;
    const originalText = element.getAttribute('data-original-text') || element.textContent;
    if (!element.getAttribute('data-original-text')) {
      element.setAttribute('data-original-text', originalText);
    }
    
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    const textLength = originalText.length;
    let frame = 0;
    const totalFrames = Math.floor(duration / 16);
    
    const queue = [];
    for (let i = 0; i < textLength; i++) {
      const to = originalText[i];
      const start = Math.floor(Math.random() * (totalFrames / 2));
      const end = start + Math.floor(Math.random() * (totalFrames / 2));
      queue.push({ to, start, end, char: '' });
    }
    
    let animationFrameId;
    const update = () => {
      let output = '';
      let complete = 0;
      
      for (let i = 0; i < textLength; i++) {
        const item = queue[i];
        if (frame >= item.end) {
          complete++;
          output += item.to;
        } else if (frame >= item.start) {
          if (!item.char || Math.random() < 0.28) {
            item.char = chars[Math.floor(Math.random() * chars.length)];
          }
          output += `<span style="color: var(--secondary); text-shadow: 0 0 8px var(--secondary-glow);">${item.char}</span>`;
        } else {
          output += '';
        }
      }
      
      element.innerHTML = output;
      
      if (complete === textLength) {
        element.textContent = originalText;
        cancelAnimationFrame(animationFrameId);
      } else {
        frame++;
        animationFrameId = requestAnimationFrame(update);
      }
    };
    
    update();
  }

  // --- CYBERBOOT SYSTEM INITIALIZATION SEQUENCE ---
  runBootSequence() {
    const terminal = document.getElementById('boot-terminal-text');
    const progressFill = document.getElementById('boot-progress-fill');
    const bootScreen = document.getElementById('cyber-boot-screen');
    const skipBtn = document.getElementById('boot-skip-btn');
    
    if (!terminal || !progressFill || !bootScreen) return;
    
    const isChinese = this.lang === 'zh';
    
    const lines = isChinese ? [
      { text: ">> 正在初始化 VIBESTUDIO 协同操作系统 V2.0...", type: "info" },
      { text: ">> 正在执行核心硬件检测诊断...", type: "info" },
      { text: ">> 检测到 8 个 AI 神经认知核心: 准备就绪", type: "success" },
      { text: ">> 认知高速 VRAM 缓冲区分配: 100% 正常", type: "success" },
      { text: ">> 正在注入全局多语言切换翻译字典...", type: "info" },
      { text: ">> 语言引擎已加载: 简体中文 (ZH)", type: "success" },
      { text: ">> CORS 网络请求沙箱防火墙检测: 通过", type: "success" },
      { text: ">> 正在建立全息雷达交互侦听总线...", type: "info" },
      { text: ">> 已对接 Gemini 认知大模型分析系统", type: "success" },
      { text: ">> 系统诊断自检完成。访问授权成功。", type: "success" }
    ] : [
      { text: ">> INITIALIZING VIBESTUDIO COMPANION OS V2.0...", type: "info" },
      { text: ">> RUNNING GENERAL SYSTEM DIAGNOSTICS...", type: "info" },
      { text: ">> DETECTING NEURAL CORES... 8 CORES ACTIVE", type: "success" },
      { text: ">> VRAM BUFFER ALLOCATION... 100% HEAP SAFE", type: "success" },
      { text: ">> LOADING LOCALIZATION DICTIONARIES...", type: "info" },
      { text: ">> TRANSLATION MODULE INITIALIZED... ENGLISH (EN)", type: "success" },
      { text: ">> SECURITY SHIELD: CORS SANITARY CHECK PASSED", type: "success" },
      { text: ">> SYNCING SOCIAL TELEMETRY RADAR BUS...", type: "info" },
      { text: ">> LINKING GEMINI EXPERT COGNITIVE AGENT...", type: "success" },
      { text: ">> DIAGNOSTICS COMPLETED. ACCESS GRANTED.", type: "success" }
    ];
    
    let lineIndex = 0;
    
    const printLine = () => {
      if (lineIndex >= lines.length) {
        progressFill.style.width = '100%';
        setTimeout(() => this.skipBoot(), 200);
        return;
      }
      
      const line = lines[lineIndex];
      const el = document.createElement('div');
      el.className = `boot-line ${line.type}`;
      el.textContent = line.text;
      terminal.appendChild(el);
      terminal.scrollTop = terminal.scrollHeight;
      
      VibeSynth.playTerminalTick();
      
      lineIndex++;
      const progressPercent = (lineIndex / lines.length) * 100;
      progressFill.style.width = `${progressPercent}%`;
      
      const delay = 45 + Math.random() * 55;
      this.bootTimeout = setTimeout(printLine, delay);
    };
    
    if (skipBtn) {
      skipBtn.addEventListener('click', () => this.skipBoot());
    }
    
    printLine();
  }

  skipBoot() {
    if (this.bootTimeout) {
      clearTimeout(this.bootTimeout);
    }
    const bootScreen = document.getElementById('cyber-boot-screen');
    if (bootScreen) {
      VibeSynth.playBootBeep();
      this.triggerScreenGlitch(450);
      bootScreen.classList.add('fade-out');
      setTimeout(() => bootScreen.remove(), 500);
    }
  }
}

// Bootstrap
const startApp = () => {
  if (!window.VibeStudioApp) {
    window.VibeStudioApp = new App();
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
