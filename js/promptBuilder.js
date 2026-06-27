// VibeStudio - Prompt Wizard Module
import { PROMPT_TEMPLATES } from './templates.js';
import { safeStorage } from './storage.js';

export class PromptBuilder {
  constructor(showToast) {
    this.showToast = showToast;
    this.currentStep = 1;
    this.totalSteps = 4;
    this.formData = {
      template: 'saas',
      appName: 'VibeProject',
      description: '',
      techStack: '',
      features: '',
      styling: '',
      dataModel: '',
      constraints: 'Follow clean coding practices. Write descriptive variable names. Ensure fully responsive UI.'
    };
    
    this.init();
  }

  init() {
    this.cacheDOM();
    this.bindEvents();
    this.loadTemplate('saas');
    this.updateUI();
  }

  cacheDOM() {
    this.wizardView = document.getElementById('wizard-view');
    this.prevBtn = document.getElementById('wizard-prev');
    this.nextBtn = document.getElementById('wizard-next');
    this.copyBtn = document.getElementById('wizard-copy');
    this.promptPreviewText = document.getElementById('prompt-preview-text');
    
    this.stepIndicators = document.querySelectorAll('.wizard-steps .step-indicator');
    this.stepContents = document.querySelectorAll('.wizard-layout .step-content');
    
    // Inputs
    this.templateCards = document.querySelectorAll('.template-card');
    this.appNameInput = document.getElementById('wiz-app-name');
    this.descriptionInput = document.getElementById('wiz-desc');
    this.techStackInput = document.getElementById('wiz-stack');
    this.featuresInput = document.getElementById('wiz-features');
    this.stylingInput = document.getElementById('wiz-styling');
    this.dataModelInput = document.getElementById('wiz-data-model');
    this.constraintsInput = document.getElementById('wiz-constraints');
  }

  bindEvents() {
    // Navigation
    this.prevBtn.addEventListener('click', () => this.navigate(-1));
    this.nextBtn.addEventListener('click', () => this.navigate(1));
    this.copyBtn.addEventListener('click', () => this.copyPromptToClipboard());
    
    // Template selections
    this.templateCards.forEach(card => {
      card.addEventListener('click', (e) => {
        const target = e.currentTarget;
        this.templateCards.forEach(c => c.classList.remove('selected'));
        target.classList.add('selected');
        
        const templateType = target.getAttribute('data-template');
        this.formData.template = templateType;
        this.loadTemplate(templateType);
      });
    });

    // Inputs bindings
    const inputs = [
      { el: this.appNameInput, key: 'appName' },
      { el: this.descriptionInput, key: 'description' },
      { el: this.techStackInput, key: 'techStack' },
      { el: this.featuresInput, key: 'features' },
      { el: this.stylingInput, key: 'styling' },
      { el: this.dataModelInput, key: 'dataModel' },
      { el: this.constraintsInput, key: 'constraints' }
    ];

    inputs.forEach(item => {
      if (item.el) {
        item.el.addEventListener('input', (e) => {
          this.formData[item.key] = e.target.value;
          this.generatePrompt();
        });
      }
    });
  }

  loadTemplate(type) {
    const template = PROMPT_TEMPLATES[type];
    if (!template) return;

    this.formData.description = template.description;
    this.formData.techStack = template.techStack;
    this.formData.features = template.features;
    this.formData.styling = template.styling;
    this.formData.dataModel = template.dataModel;

    // Fill inputs
    if (this.appNameInput) this.appNameInput.value = this.formData.appName;
    if (this.descriptionInput) this.descriptionInput.value = this.formData.description;
    if (this.techStackInput) this.techStackInput.value = this.formData.techStack;
    if (this.featuresInput) this.featuresInput.value = this.formData.features;
    if (this.stylingInput) this.stylingInput.value = this.formData.styling;
    if (this.dataModelInput) this.dataModelInput.value = this.formData.dataModel;
    if (this.constraintsInput) this.constraintsInput.value = this.formData.constraints;

    this.generatePrompt();
  }

  navigate(direction) {
    const newStep = this.currentStep + direction;
    if (newStep >= 1 && newStep <= this.totalSteps) {
      this.currentStep = newStep;
      this.updateUI();
    }
  }

  updateUI() {
    // Show/hide step panels
    this.stepContents.forEach((content, index) => {
      if (index + 1 === this.currentStep) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });

    // Update step indicator classes
    this.stepIndicators.forEach((indicator, index) => {
      if (index + 1 <= this.currentStep) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });

    // Navigation buttons state
    this.prevBtn.style.visibility = this.currentStep === 1 ? 'hidden' : 'visible';
    
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    if (this.currentStep === this.totalSteps) {
      this.nextBtn.textContent = lang === 'zh' ? '生成提示词' : 'Generate';
      this.nextBtn.classList.remove('btn-primary');
      this.nextBtn.classList.add('btn-accent');
    } else {
      this.nextBtn.textContent = lang === 'zh' ? '下一步' : 'Next';
      this.nextBtn.classList.remove('btn-accent');
      this.nextBtn.classList.add('btn-primary');
    }

    this.generatePrompt();
  }

  generatePrompt() {
    const markdown = `# Initial System Prompt: ${this.formData.appName}

## Goal & Summary
I want to build a highly polished, fully functional web application named **${this.formData.appName}**.
**Description:** ${this.formData.description}

---

## Technical Stack & Architecture
- **Stack:** ${this.formData.techStack}
- **Style Standard:** ${this.formData.styling}

---

## Core Feature Checklist
${this.formData.features.split('\n').map(f => f.trim()).filter(f => f.length > 0).map(f => `- [ ] ${f}`).join('\n') || '- [ ] (Define features in the wizard)'}

---

## Data Schema & Entities
\`\`\`json
{
  "project": "${this.formData.appName}",
  "collections": {
    ${this.formData.dataModel.split(',').map(item => {
      const parts = item.split('(');
      const name = parts[0].trim();
      const fields = parts[1] ? parts[1].replace(')', '').split(' ').map(x => x.trim()).filter(x => x) : [];
      return `"${name}": ${JSON.stringify(fields)}`
    }).join(',\n    ') || '"records": []'}
  }
}
\`\`\`

---

## System Constraints & Coding Instructions
${this.formData.constraints.split('\n').map(c => `- ${c.trim()}`).join('\n')}

---
*Created using VibeStudio Prompt Architect*`;

    this.promptPreviewText.value = markdown;
  }

  copyPromptToClipboard() {
    this.promptPreviewText.select();
    this.promptPreviewText.setSelectionRange(0, 99999);
    
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    navigator.clipboard.writeText(this.promptPreviewText.value)
      .then(() => {
        const msg = lang === 'zh' ? '提示词蓝图已复制到剪贴板！' : 'Copied Prompt Blueprint to clipboard!';
        this.showToast(msg, 'success');
      })
      .catch(() => {
        const msg = lang === 'zh' ? '复制失败，请手动复制预览。' : 'Failed to copy. Please manually copy the preview.';
        this.showToast(msg, 'error');
      });
  }
}
