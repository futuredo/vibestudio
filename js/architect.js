// VibeStudio - Architecture Sequence Planner Module with Interactive Canvas Node Graph
import { ARCHITECTURE_TREES } from './templates.js';
import { safeStorage } from './storage.js';

export class ArchitecturePlanner {
  constructor(showToast, synth) {
    this.showToast = showToast;
    this.synth = synth;
    this.trees = ARCHITECTURE_TREES;
    this.selectedProject = 'saas';
    
    // Physics & Canvas State
    this.nodes = [];
    this.links = [];
    this.animating = false;
    this.packetTime = 0;
    
    this.selectedNode = null;
    this.hoveredNode = null;
    this.draggedNode = null;
    
    this.init();
  }

  init() {
    this.cacheDOM();
    this.initCanvas();
    this.bindEvents();
    this.renderPlanner();
  }

  cacheDOM() {
    this.projectSelect = document.getElementById('arch-project-select');
    this.canvas = document.getElementById('arch-node-canvas');
    this.stepsContainer = document.getElementById('arch-steps-container');
    this.hudName = document.getElementById('node-hud-name');
    this.hudDesc = document.getElementById('node-hud-desc');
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
    if (this.projectSelect) {
      this.projectSelect.addEventListener('change', (e) => {
        this.selectedProject = e.target.value;
        this.selectedNode = null;
        this.hoveredNode = null;
        this.draggedNode = null;
        if (this.synth) this.synth.playClick();
        this.buildNetwork();
        this.renderPlanner();
      });
    }

    if (this.canvas) {
      const getMousePos = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      };

      this.canvas.addEventListener('mousedown', (e) => {
        const pos = getMousePos(e);
        const clickedNode = this.findNodeAt(pos.x, pos.y);
        
        if (clickedNode) {
          this.draggedNode = clickedNode;
          this.selectedNode = clickedNode;
          this.canvas.style.cursor = 'grabbing';
          
          if (this.synth) this.synth.playClick();
          
          // Show HUD info
          this.updateHUD(clickedNode);
          
          // Scroll and highlight step
          const stepIdx = this.getStepIndexForNode(clickedNode.fullName);
          this.highlightStepCard(stepIdx);
        } else {
          this.selectedNode = null;
        }
      });

      this.canvas.addEventListener('mousemove', (e) => {
        const pos = getMousePos(e);
        
        if (this.draggedNode) {
          this.draggedNode.x = pos.x;
          this.draggedNode.y = pos.y;
          // Keep velocity zero when dragging
          this.draggedNode.vx = 0;
          this.draggedNode.vy = 0;
        } else {
          const node = this.findNodeAt(pos.x, pos.y);
          if (node) {
            if (this.hoveredNode !== node) {
              this.hoveredNode = node;
              this.canvas.style.cursor = 'pointer';
              if (this.synth) this.synth.playTerminalTick();
              this.updateHUD(node);
            }
          } else {
            if (this.hoveredNode) {
              this.hoveredNode = null;
              this.canvas.style.cursor = 'grab';
              if (this.selectedNode) {
                this.updateHUD(this.selectedNode);
              } else {
                this.resetHUD();
              }
            }
          }
        }
      });

      const endDrag = () => {
        if (this.draggedNode) {
          this.draggedNode = null;
          this.canvas.style.cursor = this.hoveredNode ? 'pointer' : 'grab';
        }
      };

      this.canvas.addEventListener('mouseup', endDrag);
      this.canvas.addEventListener('mouseleave', endDrag);
    }
  }

  findNodeAt(x, y) {
    const hitRadius = 15;
    return this.nodes.find(node => {
      const dx = node.x - x;
      const dy = node.y - y;
      return Math.hypot(dx, dy) < (node.radius + hitRadius);
    });
  }

  updateHUD(node) {
    if (this.hudName && this.hudDesc) {
      this.hudName.textContent = node.fullName;
      this.hudDesc.textContent = node.desc || (node.type === 'folder' ? 'Directory container / 文件夹目录结构' : 'Source file module / 源码逻辑模块');
    }
  }

  resetHUD() {
    if (this.hudName && this.hudDesc) {
      const lang = safeStorage.getItem('vibe_lang') || 'en';
      this.hudName.textContent = lang === 'zh' ? '交互拓扑网络结构' : 'Interactive Topology Grid';
      this.hudDesc.textContent = lang === 'zh' 
        ? '在左侧拓扑网中悬停或拖拽节点以查看描述信息，点击节点将同步高亮右侧步骤。' 
        : 'Hover, grab or click file nodes in the graphical grid to inspect metadata diagnostics and sync sequence steps.';
    }
  }

  getStepIndexForNode(fullName) {
    if (this.selectedProject === 'saas') {
      if (fullName.includes('firebase.js') || fullName.includes('AuthContext')) {
        return 1;
      } else if (fullName.includes('Auth.jsx') || fullName.includes('App.jsx') || fullName === 'src/components') {
        return 2;
      } else if (fullName.includes('useFirestore.js') || fullName.includes('Dashboard.jsx') || fullName === 'src/hooks') {
        return 3;
      }
      return 0;
    } else if (this.selectedProject === 'extension') {
      if (fullName.includes('popup.html') || fullName.includes('popup.js') || fullName.includes('popup.css')) {
        return 1;
      } else if (fullName.includes('content.js') || fullName.includes('background.js') || fullName === 'scripts') {
        return 2;
      }
      return 0;
    } else if (this.selectedProject === 'dashboard') {
      if (fullName.includes('styles.css')) {
        return 1;
      } else if (fullName.startsWith('js') || fullName.includes('main.js') || fullName.includes('chartRenderer.js') || fullName.includes('dataFetcher.js')) {
        return 2;
      }
      return 0;
    } else if (this.selectedProject === 'portfolio') {
      if (fullName.includes('style.css')) {
        return 1;
      } else if (fullName.startsWith('js') || fullName.includes('app.js') || fullName.includes('storage.js')) {
        return 2;
      }
      return 0;
    }
    return 0;
  }

  highlightStepCard(stepIdx) {
    const stepCards = this.stepsContainer.querySelectorAll('.roadmap-step');
    stepCards.forEach((c, idx) => {
      if (idx === stepIdx) {
        c.classList.add('active-highlight');
        c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        c.classList.remove('active-highlight');
      }
    });
  }

  buildNetwork() {
    const data = this.trees[this.selectedProject];
    if (!data || !this.canvas) return;

    const width = this.canvas.width / this.dpr;
    const height = this.canvas.height / this.dpr;
    const centerX = width / 2;
    const centerY = height / 2;

    this.nodes = [];
    this.links = [];

    // Colors
    const style = getComputedStyle(document.documentElement);
    const colorPrimary = style.getPropertyValue('--primary').trim() || '#6366f1';
    const colorSecondary = style.getPropertyValue('--secondary').trim() || '#06b6d4';

    // Parse nodes
    data.tree.forEach((item, index) => {
      // Calculate initial position on circular layout
      const angle = (index / data.tree.length) * Math.PI * 2;
      const r = 90 + Math.random() * 40;
      
      this.nodes.push({
        id: item.name,
        name: item.name.split('/').pop(),
        fullName: item.name,
        type: item.type,
        desc: item.desc || '',
        indent: item.indent || 0,
        x: centerX + Math.cos(angle) * r,
        y: centerY + Math.sin(angle) * r,
        vx: 0,
        vy: 0,
        radius: item.type === 'folder' ? 12 : 7,
        color: item.type === 'folder' ? colorPrimary : colorSecondary
      });
    });

    // Parse links based on tree path hierarchies
    this.nodes.forEach(node => {
      let parent = null;
      const parts = node.fullName.split('/');
      if (parts.length > 1) {
        parts.pop();
        const parentPath = parts.join('/');
        parent = this.nodes.find(n => n.fullName === parentPath);
      }
      if (parent) {
        this.links.push({ source: parent, target: node });
      }
    });
  }

  renderPlanner() {
    const data = this.trees[this.selectedProject];
    if (!data) return;

    if (this.nodes.length === 0) {
      this.buildNetwork();
    }

    // Render sequenced prompts on the right
    this.stepsContainer.innerHTML = '';
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    const btnText = lang === 'zh' ? '复制提示词' : 'Copy Prompt';
    
    data.steps.forEach((step, index) => {
      const stepCard = document.createElement('div');
      stepCard.className = 'roadmap-step';
      
      stepCard.innerHTML = `
        <div class="roadmap-step-header">
          <h4>${lang === 'zh' ? '步骤' : 'Step'} ${index + 1}: ${step.title}</h4>
          <span class="badge badge-indigo">${lang === 'zh' ? '序列' : 'Sequence'} #${index + 1}</span>
        </div>
        <p>${step.desc}</p>
        <div class="roadmap-prompt">
          <button class="btn btn-sm btn-primary roadmap-prompt-copy" data-index="${index}">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            ${btnText}
          </button>
          <code>${step.prompt}</code>
        </div>
      `;
      
      this.stepsContainer.appendChild(stepCard);
    });

    // Bind copy triggers
    this.stepsContainer.querySelectorAll('.roadmap-prompt-copy').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const stepIdx = parseInt(e.currentTarget.getAttribute('data-index'));
        const promptText = data.steps[stepIdx].prompt;
        const currentLang = safeStorage.getItem('vibe_lang') || 'en';
        
        navigator.clipboard.writeText(promptText)
          .then(() => {
            const msg = currentLang === 'zh' 
              ? `步骤 #${stepIdx + 1} 提示词已复制到剪贴板！` 
              : `Prompt #${stepIdx + 1} copied to clipboard!`;
            this.showToast(msg, 'success');
          })
          .catch(() => {
            const msg = currentLang === 'zh' 
              ? '复制失败，请手动复制代码。' 
              : 'Copy failed. Please copy text manually.';
            this.showToast(msg, 'error');
          });
      });
    });

    this.resetHUD();

    // Start physics animation loop
    if (!this.animating) {
      this.animating = true;
      this.animate();
    }
  }

  animate() {
    // Stop physics simulation if the view is no longer active
    const viewEl = document.getElementById('architect-view');
    if (!viewEl || !viewEl.classList.contains('active')) {
      this.animating = false;
      return;
    }

    this.updatePhysics();
    this.drawNetwork();

    this.packetTime += 0.015;
    requestAnimationFrame(() => this.animate());
  }

  updatePhysics() {
    const width = this.canvas.width / this.dpr;
    const height = this.canvas.height / this.dpr;
    const centerX = width / 2;
    const centerY = height / 2;

    const kRepel = 750;
    const kSpring = 0.045;
    const lRest = 45;
    const kCenter = 0.015;

    // 1. Repulsion between all nodes
    for (let i = 0; i < this.nodes.length; i++) {
      const n1 = this.nodes[i];
      for (let j = i + 1; j < this.nodes.length; j++) {
        const n2 = this.nodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy || 1;
        const dist = Math.sqrt(distSq);
        
        const force = kRepel / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        
        if (n1 !== this.draggedNode) {
          n1.vx -= fx;
          n1.vy -= fy;
        }
        if (n2 !== this.draggedNode) {
          n2.vx += fx;
          n2.vy += fy;
        }
      }
    }

    // 2. Spring force along connections
    this.links.forEach(link => {
      const n1 = link.source;
      const n2 = link.target;
      const dx = n2.x - n1.x;
      const dy = n2.y - n1.y;
      const dist = Math.hypot(dx, dy) || 1;
      
      const force = kSpring * (dist - lRest);
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      
      if (n1 !== this.draggedNode) {
        n1.vx += fx;
        n1.vy += fy;
      }
      if (n2 !== this.draggedNode) {
        n2.vx -= fx;
        n2.vy -= fy;
      }
    });

    // 3. Attract roots to center & update positions
    this.nodes.forEach(node => {
      if (node === this.draggedNode) return;
      
      node.vx += (centerX - node.x) * kCenter;
      node.vy += (centerY - node.y) * kCenter;
      
      node.x += node.vx;
      node.y += node.vy;
      
      node.vx *= 0.82;
      node.vy *= 0.82;

      // Keep inside bounds
      const margin = 20;
      if (node.x < margin) { node.x = margin; node.vx *= -0.5; }
      if (node.x > width - margin) { node.x = width - margin; node.vx *= -0.5; }
      if (node.y < margin) { node.y = margin; node.vy *= -0.5; }
      if (node.y > height - margin) { node.y = height - margin; node.vy *= -0.5; }
    });
  }

  drawNetwork() {
    const width = this.canvas.width / this.dpr;
    const height = this.canvas.height / this.dpr;
    this.ctx.clearRect(0, 0, width, height);

    // Get color theme references
    const style = getComputedStyle(document.documentElement);
    const colorPrimary = style.getPropertyValue('--primary').trim() || '#6366f1';
    
    // Draw links
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    this.ctx.lineWidth = 1.2;
    this.links.forEach(link => {
      this.ctx.beginPath();
      this.ctx.moveTo(link.source.x, link.source.y);
      this.ctx.lineTo(link.target.x, link.target.y);
      this.ctx.stroke();

      // Flowing packets
      const t = (this.packetTime + link.source.x * 0.005) % 1;
      const px = link.source.x + (link.target.x - link.source.x) * t;
      const py = link.source.y + (link.target.y - link.source.y) * t;
      
      this.ctx.beginPath();
      this.ctx.arc(px, py, 2, 0, Math.PI * 2);
      this.ctx.fillStyle = link.target.color;
      this.ctx.save();
      this.ctx.shadowBlur = 4;
      this.ctx.shadowColor = link.target.color;
      this.ctx.fill();
      this.ctx.restore();
    });

    // Draw nodes
    this.nodes.forEach(node => {
      const isSelected = this.selectedNode === node;
      const isHovered = this.hoveredNode === node;
      
      this.ctx.save();
      
      if (isSelected || isHovered) {
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = node.color;
      }
      
      // Outer ring
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      this.ctx.strokeStyle = node.color;
      this.ctx.lineWidth = isSelected ? 3 : 1.5;
      this.ctx.stroke();
      
      // Inner node details
      this.ctx.beginPath();
      if (node.type === 'folder') {
        // Outer concentric double ring for folder directories
        this.ctx.arc(node.x, node.y, node.radius * 0.5, 0, Math.PI * 2);
        this.ctx.fillStyle = node.color;
        this.ctx.fill();
      } else {
        // Single central dot for files
        this.ctx.arc(node.x, node.y, node.radius * 0.45, 0, Math.PI * 2);
        this.ctx.fillStyle = isSelected ? '#ffffff' : node.color;
        this.ctx.fill();
      }
      
      this.ctx.restore();
      
      // Draw labels
      this.ctx.font = isSelected ? 'bold 11px "Fira Code", monospace' : '10px "Fira Code", monospace';
      this.ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.7)';
      this.ctx.textAlign = 'center';
      
      // Add a clean backdrop blur or dark shield rectangle for text readability
      const labelY = node.y + node.radius + 14;
      this.ctx.fillText(node.name, node.x, labelY);
    });
  }

  updateLanguage(lang) {
    this.renderPlanner();
  }
}
