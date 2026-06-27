// VibeStudio - Data and Skeletons Repository

export const PROMPT_TEMPLATES = {
  saas: {
    name: "Full-Stack SaaS MVP",
    description: "Ideal for web apps with authentication, dashboard, billing, and CRUD features.",
    techStack: "Vite + React (Frontend), Tailwind CSS (Aesthetics), Firebase/Supabase (Backend/Auth)",
    features: "User auth (signup/login), profile management, a dashboard listing user records, item creation forms, and simulated pricing cards.",
    styling: "Dark-mode, cyber-minimalist style with indigo accents, rounded-xl borders, subtle card glows, and Outfit font.",
    dataModel: "users (id, email, name, plan), projects (id, userId, title, status, createdAt, data)"
  },
  extension: {
    name: "Chrome Extension Utility",
    description: "Perfect for browser action tools, tab managers, scraper tools, or productivity overlays.",
    techStack: "Vanilla JS, CSS Variables, Chrome Extension Manifest V3",
    features: "Action popup with custom toggles, content scripts injected to scrape page elements or insert buttons, options page for configuration, and storage sync.",
    styling: "Clean compact card structure, glassmorphic layout, micro-interactions, responsive sizing, cyber cyan accents.",
    dataModel: "settings (enabledStatus, themeMode, customFilters, savedItemsArray)"
  },
  dashboard: {
    name: "Interactive Component Widget",
    description: "Excellent for reusable UI widgets like charts, maps, drag-and-drop Kanbans, or tables.",
    techStack: "HTML5 Canvas/SVG, CSS Grid, Chart.js (optional), ES6 Modules",
    features: "Dynamic visual rendering, smooth resize support, click/hover details popovers, filters panel, exports CSV/Image functionality.",
    styling: "Glassmorphism styling, clean dark borders, glowing markers, custom scrollbars, outfit typography.",
    dataModel: "chartData (labelsArray, dataPointsArray, colorPalette, currentSelection)"
  },
  portfolio: {
    name: "Mobile-First Web App (SPA)",
    description: "Great for quick utilities: habit trackers, workout planners, recipe books, split-bills.",
    techStack: "HTML, Vanilla CSS, JavaScript ES6 Modules, localStorage for persistent storage",
    features: "Bottom tab-bar navigation, swipe gestures (or easy clicks), modal overlay sheets, streak counters, state history undo/redo.",
    styling: "Mobile viewport optimization, premium glassmorphism bottom-sheet, violet accents, rich haptic-like animations.",
    dataModel: "records (id, timestamp, title, category, completedStreak, notes)"
  }
};

export const COMPONENT_TEMPLATES = [
  {
    id: "glass-card",
    name: "Glassmorphic Card",
    category: "Cards",
    html: `<div class="glass-card">
  <div class="card-badge">PRO</div>
  <h3 class="card-title">Cloud Analytics</h3>
  <p class="card-desc">Scale and monitor your vibe-coding systems automatically with real-time feedback loops.</p>
  <div class="card-stats">
    <div class="stat-item">
      <span class="stat-val">99.9%</span>
      <span class="stat-label">Uptime</span>
    </div>
    <div class="stat-item">
      <span class="stat-val">12ms</span>
      <span class="stat-label">Latency</span>
    </div>
  </div>
</div>`,
    css: `.glass-card {
  background: rgba(15, 17, 23, 0.45);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
  max-width: 350px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -50%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.03),
    transparent
  );
  transform: skewX(-25deg);
  transition: 0.75s;
}

.glass-card:hover::before {
  left: 125%;
}

.glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(99, 102, 241, 0.1);
}

.card-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  background: rgba(99, 102, 241, 0.2);
  color: #818cf8;
  padding: 4px 8px;
  border-radius: 20px;
  margin-bottom: 16px;
  letter-spacing: 0.05em;
  border: 1px solid rgba(99, 102, 241, 0.3);
}

.card-title {
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.card-desc {
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.card-stats {
  display: flex;
  gap: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 16px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-val {
  color: #06b6d4;
  font-size: 18px;
  font-weight: 700;
}

.stat-label {
  color: #64748b;
  font-size: 11px;
  text-transform: uppercase;
  margin-top: 2px;
}`
  },
  {
    id: "neon-button",
    name: "Cyber Glowing Button",
    category: "Buttons",
    html: `<button class="neon-btn">
  <span class="btn-text">INJECT PROMPT</span>
  <span class="btn-glow"></span>
</button>`,
    css: `.neon-btn {
  position: relative;
  background: #030303;
  color: #ffffff;
  border: 1px solid #6366f1;
  padding: 14px 28px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.2);
}

.neon-btn:hover {
  background: #6366f1;
  box-shadow: 0 0 25px rgba(99, 102, 241, 0.6), 0 0 50px rgba(6, 182, 212, 0.3);
  border-color: transparent;
  transform: translateY(-2px);
}

.btn-text {
  position: relative;
  z-index: 2;
}

.btn-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 140%;
  height: 140%;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 60%);
  transform: translate(-50%, -50%) scale(0);
  transition: transform 0.5s ease;
  z-index: 1;
}

.neon-btn:hover .btn-glow {
  transform: translate(-50%, -50%) scale(1);
}`
  },
  {
    id: "cyber-input",
    name: "Cybernetic Input Field",
    category: "Inputs",
    html: `<div class="cyber-input-wrapper">
  <input type="text" class="cyber-input" required placeholder=" " id="prompt-key">
  <label for="prompt-key" class="cyber-label">Enter Gemini API Key</label>
  <span class="cyber-border-glow"></span>
</div>`,
    css: `.cyber-input-wrapper {
  position: relative;
  width: 100%;
  max-width: 320px;
  margin: 20px 0;
}

.cyber-input {
  width: 100%;
  padding: 14px 16px;
  background: rgba(10, 10, 15, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

.cyber-label {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
  font-size: 14px;
  pointer-events: none;
  transition: all 0.3s ease;
  font-family: sans-serif;
}

/* Floating effect */
.cyber-input:focus ~ .cyber-label,
.cyber-input:not(:placeholder-shown) ~ .cyber-label {
  top: 0;
  font-size: 11px;
  color: #06b6d4;
  background: #08090c;
  padding: 0 6px;
  transform: translateY(-50%) scale(0.9);
}

.cyber-border-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0%;
  height: 2px;
  background: linear-gradient(to right, #6366f1, #06b6d4);
  transition: width 0.4s ease;
}

.cyber-input:focus ~ .cyber-border-glow {
  width: 100%;
}

.cyber-input:focus {
  border-color: rgba(99, 102, 241, 0.5);
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.15);
}`
  },
  {
    id: "glowing-tag",
    name: "Glowing Status Tag",
    category: "Badges",
    html: `<div class="glowing-tag active">
  <span class="tag-pulse"></span>
  <span class="tag-text">SYSTEM ONLINE</span>
</div>`,
    css: `.glowing-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.06);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: 30px;
  padding: 6px 14px;
  color: #10b981;
  font-family: monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.05);
}

.tag-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
  position: relative;
}

.tag-pulse::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid #10b981;
  animation: pulse-ring 1.8s infinite ease-out;
}

@keyframes pulse-ring {
  0% { transform: scale(0.6); opacity: 1; }
  100% { transform: scale(1.6); opacity: 0; }
}`
  }
];

export const ARCHITECTURE_TREES = {
  saas: {
    tree: [
      { type: "folder", name: "src" },
      { type: "folder", name: "src/components", indent: 1 },
      { type: "file", name: "src/components/Dashboard.jsx", desc: "Main metrics grid & project feed widget", indent: 2 },
      { type: "file", name: "src/components/Auth.jsx", desc: "User Signin/Signup with provider selection", indent: 2 },
      { type: "file", name: "src/components/Settings.jsx", desc: "Profile edits & subscription toggles", indent: 2 },
      { type: "folder", name: "src/context", indent: 1 },
      { type: "file", name: "src/context/AuthContext.jsx", desc: "Wraps provider details, login state hook", indent: 2 },
      { type: "folder", name: "src/hooks", indent: 1 },
      { type: "file", name: "src/hooks/useFirestore.js", desc: "Generic CRUD handlers linked to collections", indent: 2 },
      { type: "file", name: "src/index.css", desc: "Tailwind import + core custom gradient classes" },
      { type: "file", name: "src/App.jsx", desc: "Routes gatekeeper checking Auth state" },
      { type: "file", name: "src/main.jsx", desc: "Vite React DOM setup entrypoint" },
      { type: "file", name: "firebase.js", desc: "Config initializations for DB and Authentication" },
      { type: "file", name: "package.json", desc: "Lists packages (React Router, Firebase, Tailwind)" }
    ],
    steps: [
      {
        title: "Initialize Base Application Structure",
        desc: "Request the agent to spin up a clean Vite template and write the configuration file dependencies.",
        prompt: `Initialize a Vite React application. Set up a clean folder structure: 'src/components', 'src/context', 'src/hooks'. Modify 'package.json' to include standard dependencies for 'react-router-dom', 'firebase', and 'lucide-react'. Write an initial 'index.html' setting up Google Fonts Outfit/Inter.`
      },
      {
        title: "Integrate Firebase Config & Auth Provider",
        desc: "Implement authorization middleware and custom state wrappers.",
        prompt: `Create a 'firebase.js' configuration setup. Then create 'src/context/AuthContext.jsx' which wraps Firebase auth state listener ('onAuthStateChanged') and exposes sign-in, sign-up, sign-out operations. Ensure components can consume the state via a custom 'useAuth' hook.`
      },
      {
        title: "Build Responsive Layout Shell & Auth Pages",
        desc: "Build the visual scaffolding including modern responsive header and sidebar.",
        prompt: `Create 'src/components/Auth.jsx' with responsive Sign In & Sign Up panels using standard HSL styling grids. Next, build 'src/App.jsx' to coordinate path routes. If the user is unauthenticated, redirect them to the Auth view, otherwise render the Dashboard layout.`
      },
      {
        title: "Build Dashboard CRUD Grid",
        desc: "Connect Firestore custom hooks to components to display database documents.",
        prompt: `Create 'src/hooks/useFirestore.js' containing a custom hook to query collections, add documents, update elements, and delete items. Integrate this hook into 'src/components/Dashboard.jsx' to show user projects in a gorgeous flex card deck.`
      }
    ]
  },
  extension: {
    tree: [
      { type: "folder", name: "manifest.json", desc: "Extension setup, scope approvals, popup reference" },
      { type: "folder", name: "popup" },
      { type: "file", name: "popup/popup.html", desc: "Sleek compact action widget frame", indent: 1 },
      { type: "file", name: "popup/popup.js", desc: "Popup UI handlers, storage updates", indent: 1 },
      { type: "file", name: "popup/popup.css", desc: "Compact glassmorphic style", indent: 1 },
      { type: "folder", name: "scripts" },
      { type: "file", name: "scripts/content.js", desc: "DOM scraper, inserts active action buttons", indent: 1 },
      { type: "file", name: "scripts/background.js", desc: "Service worker intercepting tabs/downloads", indent: 1 },
      { type: "folder", name: "icons" },
      { type: "file", name: "icons/icon-128.png", desc: "High-res brand graphic logo file", indent: 1 }
    ],
    steps: [
      {
        title: "Draft Core Manifest V3 Setup",
        desc: "Initialize browser configuration parameters and permissions mappings.",
        prompt: `Write a 'manifest.json' file using Manifest V3 parameters. Request background service workers ('scripts/background.js'), action popups ('popup/popup.html'), content scripts ('scripts/content.js' mapping to all URLs '<all_urls>'), and storage/activeTab permissions.`
      },
      {
        title: "Design Action popup layout",
        desc: "Design the small interface popout window with a toggle button.",
        prompt: `Create 'popup/popup.html', a clean compact interface containing a power switch toggle, target stats counter, and options anchor. Create 'popup/popup.css' using a deep dark layout theme, glowing badges, and smooth toggle transitions. Create 'popup/popup.js' that reads settings from chrome.storage.local.`
      },
      {
        title: "Build Page Content injection script",
        desc: "Write the script that extracts target web elements and injects custom interface widgets.",
        prompt: `Write 'scripts/content.js'. When the page loads, scan the DOM for specific headings or input fields. Inject a small floating action button next to them. Ensure when the button is clicked, it sends a message to the background service worker.`
      }
    ]
  },
  dashboard: {
    tree: [
      { type: "file", name: "index.html", desc: "Single Page App viewport containing container containers" },
      { type: "file", name: "styles.css", desc: "Glassmorphic sidebar, dashboard widgets styling" },
      { type: "folder", name: "js" },
      { type: "file", name: "js/main.js", desc: "Entry point bootstrapping chart configs & filters", indent: 1 },
      { type: "file", name: "js/chartRenderer.js", desc: "Handles SVG/Canvas metrics drawings", indent: 1 },
      { type: "file", name: "js/dataFetcher.js", desc: "Generates/transforms raw data matrices", indent: 1 }
    ],
    steps: [
      {
        title: "Create Main DOM Scaffold",
        desc: "Write the HTML container with layout partitions.",
        prompt: `Write a index.html for a dashboard component. Create sidebar navigation pane and main panel widgets. Set up links for Google Fonts Outfit and Inter. Structure container grid cells: stat card decks, canvas chart grids, activity datatables.`
      },
      {
        title: "Write Core CSS Grid layout",
        desc: "Implement modular styling parameters, borders, and responsive grid layouts.",
        prompt: `Create a styles.css containing dark theme tokens. Style the grids to be responsive (flex/grid). Apply a glassmorphism style to components: padding, glowing borders (hsl), and smooth hover scaling.`
      },
      {
        title: "Write Modular Data handlers",
        desc: "Develop dynamic modules to format datasets.",
        prompt: `Create 'js/dataFetcher.js' to produce mock records. Then create 'js/chartRenderer.js' that consumes standard data points and draws visual bars or lines inside HTML5 Canvas/SVG elements. Export these modules and tie them together in 'js/main.js'.`
      }
    ]
  },
  portfolio: {
    tree: [
      { type: "file", name: "index.html", desc: "Single Page App with bottom navigation layout" },
      { type: "file", name: "style.css", desc: "Mobile-first responsive views, slide overlay animations" },
      { type: "folder", name: "js" },
      { type: "file", name: "js/app.js", desc: "Router, tab switcher and dynamic template compiler", indent: 1 },
      { type: "file", name: "js/storage.js", desc: "Read/write records in localStorage wrapper", indent: 1 }
    ],
    steps: [
      {
        title: "Write Mobile-Optimized HTML Skeleton",
        desc: "Design the viewport limits and bottom nav-bar tags.",
        prompt: `Write 'index.html' optimized for mobile viewports (width=device-width, user-scalable=no). Create structured sections representing Tab Views (e.g. Tracker, Dashboard, History). Include a sticky footer bar layout with navigation action links.`
      },
      {
        title: "Build Touch-Ready CSS Layout",
        desc: "Implement responsive CSS blocks, navigation states, and smooth slide overlays.",
        prompt: `Write 'style.css' defining a layout capped at 500px centered on screen. Set up viewport heights (svh). Add bottom sheet styles that slide up from screen edge, glassmorphic backdrop-filters, and glowing active icons.`
      },
      {
        title: "Integrate localStorage & Tab Switching Router",
        desc: "Write the logic to switch views smoothly and persist items in the browser storage.",
        prompt: `Write 'js/storage.js' exposing functions to add, update and delete items from 'localStorage'. Then write 'js/app.js' to listen to click actions on the bottom tab bar. Toggle visibility classes with transitions and refresh DOM contents from storage.`
      }
    ]
  }
};
