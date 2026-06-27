// VibeStudio - Internationalization (i18n) Engine

export const translations = {
  en: {
    // Logo
    logo_subtitle: "AI COMPANION",

    // Navigation
    nav_wizard: "Prompt Wizard",
    nav_architect: "Architecture Tree",
    nav_sandbox: "UI Sandbox",
    nav_radar: "Vibe Radar Feed",
    nav_coach: "AI Vibe Coach",
    nav_settings: "Settings",

    // Prompt Wizard
    wiz_title: "Prompt Architect Wizard",
    wiz_desc: "Design a perfectly formatted initial system prompt for coding agents to prevent early hallucinations.",
    wiz_step1_title: "Step 1: Choose Starter Template",
    wiz_step1_desc: "Selecting a blueprint configures base stack assumptions, coding limits, and data model skeletons.",
    wiz_temp_saas_title: "Fullstack SaaS MVP",
    wiz_temp_saas_desc: "Auth, dashboards, metrics & database CRUD integrations.",
    wiz_temp_ext_title: "Chrome Extension",
    wiz_temp_ext_desc: "Injectable scripts, browser icons, and local popups.",
    wiz_temp_dash_title: "Interactive Widget",
    wiz_temp_dash_desc: "Charts, interactive SVG dashboards, responsive grids.",
    wiz_temp_port_title: "Mobile SPA Tool",
    wiz_temp_port_desc: "Mobile-first UI layouts, storage systems, and cards.",
    
    wiz_step2_title: "Step 2: Describe Goal & Tech Stack",
    wiz_label_name: "Application Name",
    wiz_placeholder_name: "e.g. FitTracker",
    wiz_label_desc: "Detailed Description",
    wiz_placeholder_desc: "Describe the application scope, key target audience, and primary functionality...",
    wiz_label_stack: "Target Tech Stack Choice",
    wiz_placeholder_stack: "e.g. React Vite + Tailwind CSS + Firebase Auth",

    wiz_step3_title: "Step 3: Define Features & Data Schema",
    wiz_label_features: "Core Features (one per line)",
    wiz_placeholder_features: "Add habit record checklist\nStreak visualizer dashboard\nCalendar heat map tracker",
    wiz_label_schema: "Data Schema Skeletons",
    wiz_placeholder_schema: "e.g. habits (id title streak lastUpdate), achievements (id badgeName)",
    wiz_schema_hint: "Format: collection1 (field1 field2), collection2 (field1)",

    wiz_step4_title: "Step 4: Design Aesthetics & Rules",
    wiz_label_styling: "Design Style System",
    wiz_placeholder_styling: "e.g. Cyberpunk Dark Theme, glassmorphism panel headers, violet gradient shadows",
    wiz_label_constraints: "Coding Constraints & Instructions",
    wiz_placeholder_constraints: "e.g. Avoid external icon kits. Write modular JS files. Require unit test configs.",
    
    wiz_btn_back: "Back",
    wiz_btn_next: "Next",
    wiz_preview_title: "System Prompt Preview",
    wiz_btn_copy: "Copy Prompt",

    // Architecture
    arch_title: "Architecture Blueprint Builder",
    arch_desc: "Design multi-file frameworks and access the chronological prompt sequencing that prevents agent confusion.",
    arch_label_select: "Application Blueprint Type",
    arch_opt_saas: "Fullstack SaaS Application",
    arch_opt_extension: "Chrome Extension Utility",
    arch_opt_dashboard: "Interactive Component Grid",
    arch_opt_portfolio: "Mobile-First SPA Tool",
    arch_label_tree: "Target Folder Tree Structure",
    arch_roadmap_title: "Sequenced Prompting Strategy",
    arch_roadmap_desc: "Paste these prompts one-by-one in new clean chat sessions to build your project step-by-step.",

    // UI Sandbox
    sand_title: "Modern UI Component Sandbox",
    sand_desc: "Customize premium glassmorphic/glowing components visually and extract copyable HTML/CSS code blocks.",
    sand_lib_title: "Components Library",
    sand_params_title: "Styling Parameters",
    sand_param_hue: "Accent Hue",
    sand_param_radius: "Border Radius",
    sand_param_padding: "Card Padding",
    sand_param_blur: "Glassmorphism Blur",
    sand_param_glow: "Glow strength",
    sand_tab_html: "HTML Template",
    sand_tab_css: "Compiled CSS Styles",
    sand_btn_copy: "Copy Code",

    // Vibe Radar
    radar_title: "Vibe Coding Social Radar",
    radar_desc: "Monitors trending posts, developer screenshots, and discussions from X (Twitter), Reddit, and Hacker News.",
    radar_btn_sync: "Sync Radar Feed",
    radar_filter_all: "All Streams",
    radar_filter_twitter: "Twitter / X",
    radar_filter_hn: "Hacker News",
    radar_filter_reddit: "Reddit",
    radar_placeholder_search: "Search keywords or authors...",
    radar_empty: "No vibe coding news items match your filters.",
    radar_offline_title: "Vibe Radar Database Offline",
    radar_offline_desc: "Run the news aggregator script in your workspace terminal to fetch the latest social feeds:",
    radar_btn_syncing: "Scanning Socials...",
    radar_toast_syncing: "Re-scanning Twitter, HN & Reddit. Aggregating fresh posts...",
    radar_toast_success: "Social feeds aggregated successfully!",
    radar_toast_fallback: "Using cached radar data. Run get_news.py to manually update.",
    radar_card_link: "Open Original Thread",
    radar_time_recent: "Recent",
    radar_hud_range: "SCANNING RANGE",
    radar_hud_range_val: "GLOBAL WEB VIBE",
    radar_hud_targets: "TARGETS MONITORED",
    radar_hud_status: "DECODER STATUS",
    radar_hud_status_val: "STANDBY / ACTIVE",
    radar_hud_last_sync: "LAST SCAN SEQUENCE",

    // AI Coach
    coach_title: "AI Vibe Coach Terminal",
    coach_desc: "Ask coding design questions, debug looping errors, and receive prompt optimization advice instantly.",
    coach_core_title: "VibeCoach Expert Core",
    coach_badge: "Gemini Powered",
    coach_placeholder: "Type your coding agent query (e.g. 'How do I stop my agent from infinite editing?')...",
    coach_welcome: `👋 Welcome to the **Vibe Coach Studio**! 
    
I am your personal AI Agent companion. I specialize in helping developers write better prompts, resolve infinite loops with coding agents, organize folder structures, and optimize AI-assisted coding workflows.

*💡 Quick Tip: Add your **Gemini API Key** in settings to unlock full, live conversation. Otherwise, I will run in offline expert rules-mode.*

Try asking me questions like:
- *How do I stop my agent from loop-editing the same file?*
- *What is the best way to structure my .cursorrules file?*
- *How do I prevent context window collapse in Windsurf or Cursor?*`,

    coach_offline_loop: `⚠️ **Agent Infinite Loops** are one of the most frustrating vibe-coding challenges. When your agent keeps making the same incorrect replacement over and over:
      
1. **Break the Command:** Kill the terminal process running the agent immediately.
2. **Revert and Pinpoint:** Git reset/discard the file changes to a clean working state.
3. **Change the Context:** Agents loop when the context contains bad files. Open only the file you want to edit and close all others.
4. **Feed the Logs:** Paste the console error logs directly into the prompt and say: *"Do not edit file X until you read this error trace. The error occurs because..."*`,

    coach_offline_rules: `⚙️ **Setting Up .cursorrules or System Rules:**
Adding instructions in a workspace rule file keeps the agent aligned. Here is a recommended configuration skeleton:

\`\`\`markdown
# Developer Persona & Stack guidelines
- Use clean, modular ES6 JavaScript module imports.
- Do not use Tailwind CSS unless explicitly requested; favor custom CSS variables.
- Write inline descriptions explaining key state machines.

# Agent Constraints
- Do not rewrite entire files if you are only changing minor lines. Use targeted code replacement.
- Before suggesting installation of new dependencies, verify if the feature can be implemented using native APIs.
\`\`\`

Place this inside a file named \`.cursorrules\` (for Cursor) or \`.windsurfrules\` (for Windsurf) in your project root!`,

    coach_offline_context: `🧠 **Managing Agent Context Collapse:**
When a chat session runs for too long, the agent hits its token limit. It will start hallucinating, forgetting earlier files, or rewriting working components.

- **Use the Slash Commands:** Start a new clean session whenever a major component is completed.
- **Maintain a task.md:** Keep a simple checklist file. When starting a new session, supply the agent with \`task.md\` so it knows exactly where the project stands.
- **Git Commit Often:** Commit your files at every small milestone. If the agent wipes out a file, you can restore it in seconds.`,

    coach_offline_hello: `Hello! How can I help you vibe code today? You can ask me about troubleshooting coding agents, design patterns, prompt structuring, or debugging.`,

    coach_offline_fallback: `🤖 *(Offline Mode)* I heard you! Since you haven't linked a Gemini API key, here are some essential vibe coding principles:

- **Create a plan first:** Write a simple plan (like our Prompt Wizard does!) and request the agent's approval before writing code.
- **Write code step-by-step:** Don't ask the agent to build the database, auth, and frontend all at once. Divide into small sequential files.
- **Use visual tools:** Generate component structures and layouts first, check they look good, then hook up state logic.

*To activate dynamic AI responses, insert your Gemini API Key in the settings tab.*`,

    // Settings
    sett_title: "Companion Workspace Settings",
    sett_desc: "Configure developer profile settings, custom API keys, and color themes.",
    sett_card_api_title: "Gemini API Key Integration",
    sett_card_api_desc: "Link your Gemini Key securely. Key remains client-side inside local storage and is never uploaded.",
    sett_btn_save: "Save",
    sett_btn_clear: "Clear",
    sett_card_level_title: "Developer Persona Level",
    sett_card_level_desc: "Tailor prompt recommendations based on your AI agent experience level.",
    sett_opt_viber: "Basic Viber (AI handles everything)",
    sett_opt_master: "Tech Master (Structured prompting + Git checkpoints)",
    sett_opt_architect: "Agent Architect (Multi-agent orchestration configs)",
    sett_card_theme_title: "VibeStudio Color Accents",
    sett_card_theme_desc: "Adjust visual parameters, cyberglow accents, and HSL highlights of this application layout.",
    sett_opt_indigo: "Electric Indigo (Neon Violet / Cyan)",
    sett_opt_cyan: "Cyber Cyan (Emerald Green highlights)",
    sett_opt_purple: "Neon Purple (Violet / Indigo)",
    sett_opt_rose: "Cyber Rose (Crimson / Violet)",

    sett_card_lang_title: "Global Language Switch",
    sett_card_lang_desc: "Shift dashboard text between English and Simplified Chinese.",

    // App persona labels
    role_viber: "Vibe Coder",
    role_master: "Tech Master",
    role_architect: "Agent Architect",

    // Toasts
    toast_welcome: "VibeStudio ready. Happy Vibe Coding! 🚀",
    toast_enter_key: "Please enter a valid key.",
    toast_key_saved: "Gemini API Key saved securely!",
    toast_key_unchanged: "API Key remains unchanged.",
    toast_key_invalid: 'Invalid API Key format. Must start with "AIza".',
    toast_key_removed: "API Key removed.",
    toast_profile_updated: "Developer level profile updated to: ",
    toast_accent_shifted: "Theme accent shifted to: ",
    toast_lang_shifted: "Language shifted to: "
  },
  zh: {
    // Logo
    logo_subtitle: "AI 开发伴侣",

    // Navigation
    nav_wizard: "提示词向导",
    nav_architect: "架构蓝图树",
    nav_sandbox: "UI 组件沙盒",
    nav_radar: "Vibe 社交雷达",
    nav_coach: "AI Vibe 导师",
    nav_settings: "全局设置",

    // Prompt Wizard
    wiz_title: "提示词架构向导",
    wiz_desc: "为 AI 编码智能体设计格式完美的系统提示词，有效预防前期幻觉与迷失。",
    wiz_step1_title: "步骤 1：选择初始化模版",
    wiz_step1_desc: "选择蓝图可以预配置基础技术栈假设、代码生成约束与数据模型骨架。",
    wiz_temp_saas_title: "全栈 SaaS MVP",
    wiz_temp_saas_desc: "包含鉴权、仪表板、数据统计与数据库 CRUD 集成。",
    wiz_temp_ext_title: "Chrome 浏览器插件",
    wiz_temp_ext_desc: "包含注入脚本、浏览器动作图标与本地 Popup 弹出页。",
    wiz_temp_dash_title: "交互式数据微件",
    wiz_temp_dash_desc: "包含图表分析、交互式 SVG 仪表板与响应式网格布局。",
    wiz_temp_port_title: "移动端单页应用工具",
    wiz_temp_port_desc: "包含移动优先 UI 布局、本地存储系统与状态展示卡片。",
    
    wiz_step2_title: "步骤 2：描述目标和技术栈",
    wiz_label_name: "应用名称",
    wiz_placeholder_name: "例如：FitTracker 健身记录器",
    wiz_label_desc: "详细功能描述",
    wiz_placeholder_desc: "描述应用的使用范围、目标受众与最核心的交互功能...",
    wiz_label_stack: "选定目标技术栈",
    wiz_placeholder_stack: "例如：React Vite + Tailwind CSS + Firebase Auth",

    wiz_step3_title: "步骤 3：定义核心功能与数据模型",
    wiz_label_features: "核心功能列表 (每行一个)",
    wiz_placeholder_features: "添加习惯记录复选框\n打卡天数可视化仪表板\n日历热力图打卡追踪",
    wiz_label_schema: "数据骨架模式 (Schema)",
    wiz_placeholder_schema: "例如: habits (id title streak lastUpdate), achievements (id badgeName)",
    wiz_schema_hint: "格式：集合名称1 (字段1 字段2), 集合名称2 (字段1)",

    wiz_step4_title: "步骤 4：界面设计美学与编写规则",
    wiz_label_styling: "UI 设计风格系统",
    wiz_placeholder_styling: "例如：赛博朋克暗黑主题，玻璃拟态面板头部，紫色发光阴影效果",
    wiz_label_constraints: "智能体编码约束与特别指令",
    wiz_placeholder_constraints: "例如：避免引入外部图标库。编写模块化 ES6 JS 文件。包含测试配置。",
    
    wiz_btn_back: "上一步",
    wiz_btn_next: "下一步",
    wiz_preview_title: "系统提示词预览 (Markdown)",
    wiz_btn_copy: "复制提示词",

    // Architecture
    arch_title: "项目架构蓝图生成器",
    arch_desc: "设计清晰的多文件目录框架，获取循序渐进的时序提示词，避免智能体陷入逻辑混乱。",
    arch_label_select: "项目应用蓝图类型",
    arch_opt_saas: "全栈 SaaS 应用程序",
    arch_opt_extension: "Chrome 插件工具",
    arch_opt_dashboard: "交互式组件网格仪表板",
    arch_opt_portfolio: "移动优先 SPA 工具",
    arch_label_tree: "目标文件夹目录树结构",
    arch_roadmap_title: "时序提示词构建策略",
    arch_roadmap_desc: "在全新的、干净的对话会话中，逐一复制并发送这些提示词，分步构建你的项目。",

    // UI Sandbox
    sand_title: "现代 UI 组件沙盒",
    sand_desc: "通过可视化滑块调节高级玻璃拟态/霓虹发光组件，一键提取开箱即用的 HTML/CSS 代码。",
    sand_lib_title: "组件库模板",
    sand_params_title: "实时样式调节参数",
    sand_param_hue: "色相 (Accent Hue)",
    sand_param_radius: "圆角 (Border Radius)",
    sand_param_padding: "卡片内边距 (Card Padding)",
    sand_param_blur: "玻璃模糊度 (Glass Blur)",
    sand_param_glow: "发光投影强度 (Glow strength)",
    sand_tab_html: "HTML 模版代码",
    sand_tab_css: "编译的 CSS 样式",
    sand_btn_copy: "复制代码",

    // Vibe Radar
    radar_title: "Vibe Coding 社交雷达",
    radar_desc: "实时监听并汇总来自 Twitter/X、Hacker News 以及 Reddit 社区关于 AI 编程的最新动态和推文。",
    radar_btn_sync: "同步雷达动态",
    radar_filter_all: "所有平台",
    radar_filter_twitter: "Twitter / X",
    radar_filter_hn: "Hacker News",
    radar_filter_reddit: "Reddit 社区",
    radar_placeholder_search: "搜索关键字或作者名字...",
    radar_empty: "未找到符合过滤条件的 Vibe Coding 动态。",
    radar_offline_title: "Vibe 雷达本地数据库离线",
    radar_offline_desc: "请在工作区终端运行新闻聚合脚本来拉取最新的社交动态数据：",
    radar_btn_syncing: "正在扫描社交平台...",
    radar_toast_syncing: "正在重新扫描 Twitter、HN 和 Reddit，聚合最新动态...",
    radar_toast_success: "社交平台动态同步成功！",
    radar_toast_fallback: "使用了本地缓存数据。可运行 get_news.py 脚本手动更新。",
    radar_card_link: "查看原始链接",
    radar_time_recent: "最近",
    radar_hud_range: "扫描范围",
    radar_hud_range_val: "全球互联网编程氛围",
    radar_hud_targets: "监听目标源",
    radar_hud_status: "解码器状态",
    radar_hud_status_val: "准备就绪 / 活跃",
    radar_hud_last_sync: "最近扫描序列",

    // AI Coach
    coach_title: "AI Vibe 导师控制台",
    coach_desc: "提问开发设计细节，解答智能体死循环修改等棘手问题，获取提示词优化意见。",
    coach_core_title: "VibeCoach 导师专家核心",
    coach_badge: "Gemini 强力驱动",
    coach_placeholder: "输入你的编码提问 (如：'如何防止 Cursor 陷入无限文件修改？')...",
    coach_welcome: `👋 欢迎来到 **Vibe 导师工作室**！ 
    
我是您的专属 AI 编码伴侣。我专注于帮助开发者编写更好的系统提示词、解决智能体陷入死循环修改文件的问题、规划项目目录结构，以及优化 AI 辅助开发工作流。

*💡 小贴士：在设置中保存您的 **Gemini API 密钥** 即可解锁完整的、有上下文的动态 AI 聊天。否则我将运行在本地预设规则模式。*

您可以向我提问：
- *如何防止智能体陷入无限死循环修改同一个文件？*
- *配置 .cursorrules 的最佳实践是什么？*
- *如何防止 Windsurf 或 Cursor 在长会话中发生上下文折叠（遗忘）？*`,

    coach_offline_loop: `⚠️ **智能体无限修改循环 (Infinite Loops)** 是 vibe-coding 中最常见且令人头疼的挑战。如果智能体反复进行相同的错误修改：
      
1. **强行终止：** 立即在终端中 kill 掉运行智能体的进程或命令。
2. **版本回滚：** 使用 Git 撤销修改，恢复到上一个干净的、能运行的提交状态。
3. **隔离上下文：** 关闭编辑器中所有不相关的代码文件，仅保留待修改的文件。上下文越干净，AI 越不容易犯错。
4. **精确喂给错误：** 复制终端报错日志发送给 AI 并说：*“在理清此报错之前请停止写入。这个错误是因为...”*`,

    coach_offline_rules: `⚙️ **设置 .cursorrules 或项目系统规则：**
在项目根目录放置一个规则文件，可以极大地对齐 AI 智能体的编码规范。以下是推荐的配置骨架：

\`\`\`markdown
# 开发者人设与技术栈规范
- 采用干净、模块化的 ES6 JavaScript 模块导入。
- 除非明确要求，否则不要使用 Tailwind CSS；优先使用自定义 CSS 变量。
- 在关键的状态机与逻辑处编写单行行内注释。

# 智能体编码约束
- 不要只为了修改几行代码而重写整个文件，采用精准的目标块替换。
- 在引入外部第三方库之前，优先确认是否可以用原生 API 干净地实现。
\`\`\`

请将以上内容保存到项目根目录下的 \`.cursorrules\` (Cursor) 或 \`.windsurfrules\` (Windsurf) 中！`,

    coach_offline_context: `🧠 **应对智能体上下文折叠 (Context Collapse)：**
当一个对话会话持续太长时，AI 就会达到其 Token 限制上限。它会开始胡言乱语、遗忘之前的架构或重写原本完好的功能。

- **及时新建会话：** 每次完成一个大的组件或阶段功能后，立即开启一个干净的新聊天。
- **维护 task.md：** 在项目根目录保留一个简单的任务清单文件。开启新会话时，先将 \`task.md\` 发给 AI，让它快速理清当前进度。
- **高频 Git 提交：** 每次哪怕完成一个小细节也进行 Commit。一旦 AI 把代码写崩了，你可以在几秒内撤销恢复。`,

    coach_offline_hello: `你好！今天想就哪些 Vibe Coding 技巧进行探讨？你可以询问我关于智能体除错、设计模式、提示词结构或是长会话管理。`,

    coach_offline_fallback: `🤖 *(离线专家模式)* 收到您的提问！由于您还没有绑定 Gemini API 密钥，以下是几条核心的 Vibe Coding 黄金准则：

- **谋定而后动：** 动工前先写一份简单的执行计划（就像我们的“提示词向导”所做的！），让 AI 确认无误后再动笔。
- **小步快跑分步做：** 绝不要让 AI 一次性去写完数据库、鉴权和前端。把任务拆解成小的、连续的单文件。
- **视觉驱动开发：** 先生成组件的外观骨架与布局，确认美观后再让 AI 接入数据逻辑。

*您可以在“全局设置”中绑定 Gemini API 密钥来激活动态的 AI 实时对话。*`,

    // Settings
    sett_title: "伴侣工作区设置",
    sett_desc: "配置开发者资料、API 密钥、界面颜色主题以及全局显示语言。",
    sett_card_api_title: "集成 Gemini API 密钥",
    sett_card_api_desc: "安全地绑定您的 Gemini 密钥。密钥将保存在浏览器本地 localStorage 中，绝不会上传到第三方服务器。",
    sett_btn_save: "保存密钥",
    sett_btn_clear: "清除密钥",
    sett_card_level_title: "开发者技能等级等级",
    sett_card_level_desc: "根据您对 AI 智能体的使用经验定制提示词向导的建议细节。",
    sett_opt_viber: "基础 Viber (AI 负责一切)",
    sett_opt_master: "技术大师 (结构化提示词 + Git 提交点)",
    sett_opt_architect: "智能体架构师 (多智能体编排与上下文控制)",
    sett_card_theme_title: "VibeStudio 颜色主题",
    sett_card_theme_desc: "调整本应用的视觉参数、霓虹发光色相以及 HSL 重点色。",
    sett_opt_indigo: "电子靛蓝 (霓虹紫 / 青色高亮)",
    sett_opt_cyan: "赛博青色 (翡翠绿高亮)",
    sett_opt_purple: "霓虹紫色 (紫罗兰 / 靛蓝高亮)",
    sett_opt_rose: "赛博玫瑰 (绯红 / 紫色高亮)",

    sett_card_lang_title: "全局语言切换",
    sett_card_lang_desc: "在英文和简体中文之间快速切换整个仪表盘的文字显示。",

    // App persona labels
    role_viber: "Vibe 程序员",
    role_master: "技术大师",
    role_architect: "智能体架构师",

    // Toasts
    toast_welcome: "VibeStudio 准备就绪，祝 Vibe Coding 愉快！🚀",
    toast_enter_key: "请输入有效的密钥。",
    toast_key_saved: "Gemini API 密钥已安全保存！",
    toast_key_unchanged: "API 密钥未发生更改。",
    toast_key_invalid: 'API 密钥格式无效，必须以 "AIza" 开头。',
    toast_key_removed: "API 密钥已移除。",
    toast_profile_updated: "开发者角色等级已更新为：",
    toast_accent_shifted: "主题颜色已切换为：",
    toast_lang_shifted: "界面显示语言已切换为："
  }
};

export function getTranslation(key, lang = 'en') {
  return translations[lang]?.[key] || translations['en']?.[key] || key;
}

export function translatePage(lang = 'en') {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = translations[lang]?.[key];
    if (translation) {
      // Check if it's an input or textarea with placeholder attribute
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.setAttribute('placeholder', translation);
        } else {
          el.value = translation;
        }
      } else if (el.tagName === 'OPTION') {
        el.textContent = translation;
      } else {
        el.innerHTML = translation;
      }
    }
  });
}
