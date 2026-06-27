// VibeStudio - Component Sandbox Module
import { COMPONENT_TEMPLATES } from './templates.js';
import { safeStorage } from './storage.js';

export class ComponentSandbox {
  constructor(showToast, synth) {
    this.showToast = showToast;
    this.synth = synth;
    this.components = COMPONENT_TEMPLATES;
    this.selectedComponent = COMPONENT_TEMPLATES[0];
    this.activeTab = 'html'; // or 'css'
    
    // Sliders state
    this.sliders = {
      hue: 240,
      radius: 16,
      padding: 24,
      blur: 12,
      glow: 0.3
    };

    this.init();
  }

  init() {
    this.cacheDOM();
    this.renderSelectors();
    this.bindEvents();
    this.loadComponent(this.components[0].id);
  }

  cacheDOM() {
    this.selectorList = document.getElementById('sandbox-selectors');
    this.iframe = document.getElementById('sandbox-preview-frame');
    this.codeTabHtml = document.getElementById('tab-html');
    this.codeTabCss = document.getElementById('tab-css');
    this.codeSnippet = document.getElementById('sandbox-code-content');
    this.copyBtn = document.getElementById('sandbox-copy-code');
    
    // Sliders
    this.sliderHue = document.getElementById('slider-hue');
    this.sliderRadius = document.getElementById('slider-radius');
    this.sliderPadding = document.getElementById('slider-padding');
    this.sliderBlur = document.getElementById('slider-blur');
    this.sliderGlow = document.getElementById('slider-glow');
    
    // Slider values
    this.valHue = document.getElementById('val-hue');
    this.valRadius = document.getElementById('val-radius');
    this.valPadding = document.getElementById('val-padding');
    this.valBlur = document.getElementById('val-blur');
    this.valGlow = document.getElementById('val-glow');
  }

  renderSelectors() {
    this.selectorList.innerHTML = '';
    this.components.forEach(comp => {
      const item = document.createElement('div');
      item.className = `component-selector-item ${comp.id === this.selectedComponent.id ? 'active' : ''}`;
      item.setAttribute('data-id', comp.id);
      
      item.innerHTML = `
        <div>
          <h4>${comp.name}</h4>
          <span class="badge badge-cyan btn-sm" style="margin-top: 4px; padding: 2px 6px; font-size: 9px;">${comp.category}</span>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
      `;
      
      this.selectorList.appendChild(item);
    });
  }

  bindEvents() {
    // Component selection
    this.selectorList.addEventListener('click', (e) => {
      const target = e.target.closest('.component-selector-item');
      if (!target) return;
      
      const compId = target.getAttribute('data-id');
      
      // Update active class
      this.selectorList.querySelectorAll('.component-selector-item').forEach(item => {
        item.classList.remove('active');
      });
      target.classList.add('active');
      
      if (this.synth) this.synth.playClick();
      this.loadComponent(compId);
    });

    // Tab switching
    this.codeTabHtml.addEventListener('click', () => {
      if (this.synth && this.activeTab !== 'html') this.synth.playClick();
      this.switchTab('html');
    });
    this.codeTabCss.addEventListener('click', () => {
      if (this.synth && this.activeTab !== 'css') this.synth.playClick();
      this.switchTab('css');
    });
    
    // Copy action
    this.copyBtn.addEventListener('click', () => this.copySnippet());

    // Sliders input
    const sliderInputs = [
      { el: this.sliderHue, key: 'hue', valEl: this.valHue },
      { el: this.sliderRadius, key: 'radius', valEl: this.valRadius, suffix: 'px' },
      { el: this.sliderPadding, key: 'padding', valEl: this.valPadding, suffix: 'px' },
      { el: this.sliderBlur, key: 'blur', valEl: this.valBlur, suffix: 'px' },
      { el: this.sliderGlow, key: 'glow', valEl: this.valGlow }
    ];

    sliderInputs.forEach(item => {
      if (item.el) {
        item.el.addEventListener('input', (e) => {
          const val = parseFloat(e.target.value);
          this.sliders[item.key] = val;
          if (item.valEl) {
            item.valEl.textContent = val + (item.suffix || '');
          }
          if (this.synth) this.synth.playTerminalTick();
          this.renderPreview();
        });
      }
    });
  }

  loadComponent(id) {
    const comp = this.components.find(c => c.id === id);
    if (!comp) return;
    
    this.selectedComponent = comp;
    this.renderPreview();
  }

  switchTab(tab) {
    this.activeTab = tab;
    this.codeTabHtml.classList.toggle('active', tab === 'html');
    this.codeTabCss.classList.toggle('active', tab === 'css');
    this.updateCodeDisplay();
  }

  renderPreview() {
    if (!this.selectedComponent) return;

    // Build the dynamic CSS incorporating the variables
    const variables = `
      :root {
        --hue: ${this.sliders.hue};
        --border-radius: ${this.sliders.radius}px;
        --padding: ${this.sliders.padding}px;
        --blur: ${this.sliders.blur}px;
        --glow: ${this.sliders.glow};
        --primary: hsl(${this.sliders.hue}, 80%, 60%);
        --primary-glow: hsla(${this.sliders.hue}, 80%, 60%, ${this.sliders.glow});
        --secondary: hsl(${(this.sliders.hue + 120) % 360}, 80%, 55%);
        --secondary-glow: hsla(${(this.sliders.hue + 120) % 360}, 80%, 55%, ${this.sliders.glow});
      }
    `;

    // Process CSS code to replace static attributes with variables
    let processedCss = this.selectedComponent.css
      .replace(/border-radius:\s*[0-9]+px/g, 'border-radius: var(--border-radius)')
      .replace(/padding:\s*[0-9]+px/g, 'padding: var(--padding)')
      .replace(/backdrop-filter:\s*blur\([0-9]+px\)/g, 'backdrop-filter: blur(var(--blur))')
      .replace(/-webkit-backdrop-filter:\s*blur\([0-9]+px\)/g, '-webkit-backdrop-filter: blur(var(--blur))')
      .replace(/#6366f1/g, 'var(--primary)')
      .replace(/rgba\(99,\s*102,\s*241,\s*0\.2\)/g, 'var(--primary-glow)')
      .replace(/rgba\(99,\s*102,\s*241,\s*0\.1\)/g, 'hsla(var(--hue), 80%, 60%, 0.1)')
      .replace(/rgba\(99,\s*102,\s*241,\s*0\.25\)/g, 'var(--primary-glow)')
      .replace(/rgba\(99,\s*102,\s*241,\s*0\.6\)/g, 'hsla(var(--hue), 80%, 60%, 0.6)')
      .replace(/rgba\(99,\s*102,\s*241,\s*0\.3\)/g, 'hsla(var(--hue), 80%, 60%, 0.3)')
      .replace(/#06b6d4/g, 'var(--secondary)')
      .replace(/rgba\(6,\s*182,\s*212,\s*0\.3\)/g, 'var(--secondary-glow)')
      .replace(/rgba\(6,\s*182,\s*212,\s*0\.1\)/g, 'hsla(calc((var(--hue) + 120) % 360), 80%, 55%, 0.1)');

    // Iframe document content
    const iframeHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          ${variables}
          
          body {
            background-color: #08090c;
            color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
            overflow: hidden;
          }
          
          ${processedCss}
        </style>
      </head>
      <body>
        ${this.selectedComponent.html}
      </body>
      </html>
    `;

    // Write to iframe
    const doc = this.iframe.contentDocument || this.iframe.contentWindow.document;
    doc.open();
    doc.write(iframeHtml);
    doc.close();

    // Store custom compiled styles for the code tabs
    this.compiledCss = `${variables.trim()}\n\n${processedCss}`;
    
    this.updateCodeDisplay();
  }

  updateCodeDisplay() {
    if (this.activeTab === 'html') {
      this.codeSnippet.textContent = this.selectedComponent.html;
    } else {
      this.codeSnippet.textContent = this.compiledCss;
    }
  }

  copySnippet() {
    const textToCopy = this.codeSnippet.textContent;
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        const msg = lang === 'zh' 
          ? `已复制 ${this.activeTab.toUpperCase()} 模板代码！` 
          : `Copied ${this.activeTab.toUpperCase()} template code!`;
        this.showToast(msg, 'success');
      })
      .catch(() => {
        const msg = lang === 'zh' 
          ? '复制代码失败，请手动复制代码。' 
          : 'Copying code failed. Please copy manually.';
        this.showToast(msg, 'error');
      });
  }
}
