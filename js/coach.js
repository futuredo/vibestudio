// VibeStudio - Vibe Coach Chat Module
import { getTranslation } from './i18n.js';
import { safeStorage } from './storage.js';

export class VibeCoach {
  constructor(showToast, synth) {
    this.showToast = showToast;
    this.synth = synth;
    this.history = [];
    this.welcomeSent = false;
    
    this.init();
  }

  init() {
    this.cacheDOM();
    this.bindEvents();
    this.sendWelcomeMessage();
  }

  cacheDOM() {
    this.messagesContainer = document.getElementById('coach-messages');
    this.chatInput = document.getElementById('coach-chat-input');
    this.sendBtn = document.getElementById('coach-send-btn');
  }

  bindEvents() {
    this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    this.chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this.handleSendMessage();
      }
    });
  }

  sendWelcomeMessage() {
    if (this.welcomeSent) return;
    this.welcomeSent = true;
    
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    this.appendMessage('bot', getTranslation('coach_welcome', lang));
  }

  updateLanguage(lang) {
    if (this.history.length === 1 && this.history[0].sender === 'bot') {
      this.messagesContainer.innerHTML = '';
      this.history = [];
      this.welcomeSent = false;
      this.sendWelcomeMessage();
    }
  }

  handleSendMessage() {
    const text = this.chatInput.value.trim();
    if (!text) return;
    
    this.chatInput.value = '';
    this.appendMessage('user', text);
    
    this.showTypingIndicator();
    
    // Check if API Key is set
    const apiKey = safeStorage.getItem('gemini_api_key');
    
    setTimeout(() => {
      if (apiKey) {
        this.queryGeminiAPI(text, apiKey);
      } else {
        this.queryLocalRulesEngine(text);
      }
    }, 1000);
  }

  showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'chat-message bot typing';
    indicator.id = 'chat-typing-indicator';
    indicator.innerHTML = `
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    this.messagesContainer.appendChild(indicator);
    this.scrollToBottom();
  }

  hideTypingIndicator() {
    const indicator = document.getElementById('chat-typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  appendMessage(sender, text) {
    const message = document.createElement('div');
    message.className = `chat-message ${sender}`;
    
    // Basic Markdown formatter for code highlights, bullet points and bold text
    let formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 13px;">$1</code>')
      .replace(/- (.*?)(\n|$)/g, '<li style="margin-left: 20px; margin-top: 4px;">$1</li>')
      .replace(/\n/g, '<br>');

    // Format code blocks
    formattedText = formattedText.replace(/```([a-z]*)\n([\s\S]*?)```/g, (match, lang, code) => {
      return `<pre style="background: #030303; border: 1px solid rgba(255,255,255,0.07); padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; margin: 10px 0; overflow-x: auto; white-space: pre-wrap; color: #93c5fd;">${code.trim()}</pre>`;
    });

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    const senderName = sender === 'bot' ? 'Vibe Coach' : (lang === 'zh' ? '您' : 'You');
    
    message.innerHTML = `
      <div class="message-bubble">
        ${formattedText}
      </div>
      <span class="message-meta">${senderName} • ${time}</span>
    `;
    
    this.messagesContainer.appendChild(message);
    this.scrollToBottom();
    
    // Save to history
    this.history.push({ sender, text });
  }

  scrollToBottom() {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  queryLocalRulesEngine(text) {
    this.hideTypingIndicator();
    const query = text.toLowerCase();
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    
    let response = "";
    
    if (query.includes('loop') || query.includes('stuck') || query.includes('revert') ||
        query.includes('循环') || query.includes('卡住') || query.includes('回滚')) {
      response = getTranslation('coach_offline_loop', lang);
    } 
    else if (query.includes('cursor') || query.includes('windsurf') || query.includes('rules') ||
             query.includes('规则')) {
      response = getTranslation('coach_offline_rules', lang);
    }
    else if (query.includes('context') || query.includes('memory') || query.includes('limit') ||
             query.includes('上下文') || query.includes('内存') || query.includes('限制')) {
      response = getTranslation('coach_offline_context', lang);
    }
    else if (query.includes('hello') || query.includes('hi') || query.includes('hey') ||
             query.includes('你好') || query.includes('嗨') || query.includes('喂')) {
      response = getTranslation('coach_offline_hello', lang);
    }
    else {
      response = getTranslation('coach_offline_fallback', lang);
    }
    
    this.appendMessage('bot', response);
  }

  async queryGeminiAPI(text, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    // Prepare conversation context for Gemini
    const lang = safeStorage.getItem('vibe_lang') || 'en';
    const systemPrompt = `You are VibeCoach, a top-tier Product Manager and Technical Architect specializing in "Vibe Coding" workflows. 
Your goal is to guide the user in building high-quality software using AI coding agents (like Cursor, Windsurf, Claude Code, Bolt, Lovable).
Provide very concise, highly structured technical suggestions. Address issues such as agent looping, context limits, file tree layout, state architecture, and prompt engineering. Keep formatting clean with standard Markdown. Use bullet points and code blocks.
IMPORTANT: You must respond in Simplified Chinese if the user's language setting is 'zh'. Otherwise respond in English. The current language setting is '${lang}'.`;

    // Map history to Gemini content structure
    const contents = [];
    
    // Get last 4 messages to save tokens
    const recentHistory = this.history.slice(-5);
    recentHistory.forEach(msg => {
      contents.push({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    });

    // Add current query if not added
    if (contents.length === 0 || contents[contents.length-1].role === 'model') {
      contents.push({
        role: 'user',
        parts: [{ text: text }]
      });
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: contents,
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000
          }
        })
      });

      this.hideTypingIndicator();

      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }

      const data = await response.json();
      const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (botResponse) {
        this.appendMessage('bot', botResponse);
      } else {
        this.appendMessage('bot', lang === 'zh' ? "⚠️ 从 Gemini API 收到空响应。请检查您的请求格式。" : "⚠️ Received empty response from Gemini API. Check your request format.");
      }

    } catch (error) {
      console.error("Gemini API error:", error);
      this.hideTypingIndicator();
      const errMsg = lang === 'zh' 
        ? `❌ **连接 Gemini API 失败。**\n\n详情: ${error.message}。请仔细检查设置中的 API 密钥或验证网络连接。正在退回到预设规则引擎。` 
        : `❌ **Error connecting to Gemini API.**\n\nDetails: ${error.message}. Please double-check your API key in settings or verify your network connection. Falling back to rules engine.`;
      this.appendMessage('bot', errMsg);
      this.queryLocalRulesEngine(text);
    }
  }
}
