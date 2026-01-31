# CherryDB - Interactive Terminal Demo
## Complete Design & Implementation Document

---

## 📋 Project Overview

**Project Name**: CherryDB  
**Description**: An interactive web-based terminal demo showcasing a lightweight, Redis-like in-memory database built to demonstrate fundamental database operations.

**Tech Stack**:
- React 18+
- TypeScript
- Tailwind CSS
- shadcn/ui
- Axios (for API calls)
- Custom Terminal Component

**Supported Commands**:
- `HELLO` - Connection test, returns welcome message
- `SET key value` - Store a key-value pair
- `GET key` - Retrieve value by key
- `PING` - Connection status check

---

## 🎨 Design Vision & Aesthetic Direction

### Overall Aesthetic: **Modern macOS Terminal + Premium Dev Tool**

The interface should feel like a premium, contemporary macOS application with:
- **Elegant simplicity** with purposeful details
- **Glassmorphism elements** (frosted glass effects)
- **Smooth animations** (spring-based, not jarring)
- **Premium typography** with careful hierarchy
- **Customizable gradients** that don't feel generic
- **Dark-first design** reflecting modern dev tools (Xcode, VS Code)

### Color Palette (Default Theme)
```
Primary Background: Deep charcoal (#0f172a)
Accent Primary: Cherry Red (#ef4444)
Accent Secondary: Warm Orange (#f97316)
Text Primary: Off-white (#f8fafc)
Text Secondary: Light gray (#cbd5e1)
Terminal Background: Near-black with subtle grain (#1a202c)
Terminal Text: Bright green (#10b981) [CRT-style, customizable]
Highlight: Cherry Red accent
```

### Typography
- **Display Font**: "Syne" or "Space Grotesk" for headings (modern, geometric)
- **UI Font**: "Inter" or "System font" for body (clean, readable)
- **Terminal Font**: "JetBrains Mono" or "Fira Code" (monospace)

---

## 📐 Layout Specifications

### Overall Structure
```
┌─────────────────────────────────────────┐
│                                         │
│          CHERRYDB HEADER                │
│  (Logo + Title, Theme Toggle)           │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│                                         │
│        INTERACTIVE TERMINAL              │
│        (Center of screen)               │
│        Magic UI Terminal                │
│        Min height: 500px                │
│                                         │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│    [i] INFO     [Settings]              │
│                                         │
└─────────────────────────────────────────┘
```

### Responsive Breakpoints
- **Desktop (1024px+)**: Full layout with centered terminal, generous padding
- **Tablet (768px-1023px)**: Adjusted spacing, terminal fills more width
- **Mobile (< 768px)**: Stacked layout, terminal takes full width with padding

---

## 🧩 Component Specifications

### 1. Header Component
**Location**: Top of page

**Elements**:
- **Logo + Title**: "CherryDB" with a cherry icon (🍒)
- **Subtitle**: "A Lightweight In-Memory Database"
- **Theme Toggle Button**: Icon button (sun/moon icon) on right
- **Status Badge**: "Connected" / "Disconnected" with pulse animation

**Styling**:
- Semi-transparent background with backdrop blur (glassmorphism)
- Subtle border-bottom with gradient
- Height: 72px
- Sticky positioning

**Variants**:
- Light mode: Light background, dark text
- Dark mode: Dark background, light text

---

### 2. Main Terminal Component
**Location**: Center of screen, full width with padding

**Elements**:

#### Terminal Display Area
- **Command History**: Scrollable list of previous commands and responses
- **Input Field**: Single-line input at bottom of terminal
- **Command Prompt**: `cherrydb>` prefix
- **Output Display**: Results with syntax highlighting

**Features**:
- Auto-scroll to latest command
- Syntax highlighting for different output types
- Colored output:
  - Success: Green (#10b981)
  - Errors: Red (#ef4444)
  - Info: Blue (#3b82f6)
  - Warnings: Orange (#f97316)
- Command history navigation (arrow keys: up/down)
- Cursor blinking animation

**Terminal Styling**:
```css
Terminal Background: Linear gradient or solid dark color
Terminal Border: Subtle rounded border with glow effect
Font: Monospace (JetBrains Mono, 14px)
Line Height: 1.6
Character Spacing: 0.05em
Gutter Padding: 20px
```

**Terminal Content Example**:
```
cherrydb> HELLO
"Hello from CherryDB! Connected successfully."

cherrydb> SET mykey "Hello World"
(ok) - Key 'mykey' stored successfully

cherrydb> GET mykey
"Hello World"

cherrydb> _
```

**Input Styling**:
- Dark input field with subtle border
- Placeholder text: "Type a command and press Enter..."
- Focus state: Glowing border (cherry red accent)
- Character limit visual indicator (optional)

---

### 3. Info Panel (Bottom Left)
**Trigger**: Click "i" icon button

**Dialog Type**: Modal or Slide-out Drawer (recommend Modal)

**Content**:
```
╔════════════════════════════════════╗
║         CHERRYDB COMMANDS          ║
╠════════════════════════════════════╣
║                                    ║
║  HELLO                             ║
║  Description: Test connection      ║
║  Usage: HELLO                      ║
║  Response: Welcome message         ║
║                                    ║
║  ────────────────────────────────  ║
║                                    ║
║  SET key value                     ║
║  Description: Store a value        ║
║  Usage: SET mykey "Hello World"    ║
║  Response: (ok) confirmation       ║
║                                    ║
║  ────────────────────────────────  ║
║                                    ║
║  GET key                           ║
║  Description: Retrieve a value     ║
║  Usage: GET mykey                  ║
║  Response: The stored value        ║
║                                    ║
║  ────────────────────────────────  ║
║                                    ║
║  PING                              ║
║  Description: Health check         ║
║  Usage: PING                       ║
║  Response: PONG                    ║
║                                    ║
╚════════════════════════════════════╝
```

**Styling**:
- Dark background with border
- Syntax-highlighted code blocks
- Scrollable if content exceeds viewport
- Close button (X) in top-right
- Smooth fade-in animation

---

### 4. Settings Panel (Bottom Right)
**Trigger**: Click "Settings" button

**Dialog Type**: Modal or Slide-out Drawer

**Sections**:

#### A. Terminal Colors
- **Text Color**: Color picker + preset buttons
- **Background Color**: Color picker
- **Accent Color**: Color picker
- **Preset Themes**:
  - Solarized Dark
  - Dracula
  - Gruvbox
  - Nord
  - Custom

#### B. UI Gradient Background
- **Background Gradient**: Multiple color stops
  - Preset Options: 5-6 attractive gradients
  - Custom Gradient Builder:
    - Color stop 1 (angle control)
    - Color stop 2
    - Angle slider (0-360°)
  - Live Preview of current settings

#### C. Additional Settings
- **Font Size**: Slider (12px - 18px)
- **Terminal Transparency**: Slider (70% - 100%)
- **Animations**: Toggle on/off
- **Sound Effects**: Toggle on/off

#### D. Action Buttons
- **Save Settings**: Stores to localStorage
- **Reset to Default**: Resets all customizations
- **Export Settings**: Downloads JSON config
- **Import Settings**: Loads from JSON file

**Styling**:
- Clean form layout with sections
- Toggle switches for boolean options
- Sliders with value labels
- Color pickers with visual feedback
- Live preview of changes in real-time

---

## 🎨 Customization System

### Theme Storage
All user settings stored in `localStorage` under key `cherrydb_settings`:

```json
{
  "terminalColors": {
    "textColor": "#10b981",
    "backgroundColor": "#1a202c",
    "accentColor": "#ef4444"
  },
  "uiGradient": {
    "color1": "#1e293b",
    "color2": "#7c3aed",
    "angle": 135
  },
  "fontSize": 14,
  "transparency": 0.95,
  "animationsEnabled": true,
  "soundEnabled": false
}
```

### CSS Variables
All colors defined as CSS custom properties for easy switching:

```css
:root {
  --terminal-text-color: #10b981;
  --terminal-bg-color: #1a202c;
  --terminal-accent-color: #ef4444;
  --ui-gradient-1: #1e293b;
  --ui-gradient-2: #7c3aed;
  --ui-gradient-angle: 135deg;
  --terminal-font-size: 14px;
  --terminal-transparency: 0.95;
}
```

---

## 🔌 API Integration

### Endpoint Structure
**Base URL**: `http://localhost:3001/api` (or your backend URL)

### API Endpoints

#### 1. Execute Command
```
POST /api/execute
Content-Type: application/json

Request Body:
{
  "command": "SET mykey myvalue"
}

Response (Success):
{
  "success": true,
  "output": "(ok) - Key 'mykey' stored successfully",
  "type": "success"
}

Response (Error):
{
  "success": false,
  "output": "Invalid command syntax",
  "type": "error"
}
```

#### 2. Health Check (Optional)
```
GET /api/health

Response:
{
  "status": "healthy",
  "uptime": 3600,
  "commandsExecuted": 42
}
```

---

## 🎭 Animation & Interaction Specifications

### Page Load Animation
1. Header fades in (200ms)
2. Terminal container slides up from bottom (400ms, ease-out)
3. Command prompt appears with typing effect (300ms)
4. Info/Settings buttons fade in (300ms delay, 200ms)

### Terminal Interactions
1. **Cursor Blink**: 700ms interval
2. **Command Submission**: 
   - Input field slightly shrinks
   - Command appears in history with fade-in (100ms)
   - Brief loading state if response pending
   - Output appears with staggered line animation (50ms per line)

3. **Error Display**: 
   - Red flash on terminal border (100ms)
   - Error text shakes slightly (200ms)

4. **Success Display**:
   - Green highlight flash (100ms)
   - Subtle scale-up animation (100ms)

5. **Theme Toggle**:
   - 300ms smooth transition between themes
   - All colors animate simultaneously

### Hover States
- Info/Settings buttons: Scale up 1.05x, shadow enhancement
- Terminal input: Border glow effect
- History commands: Subtle background highlight

### Modal Animations
- Fade-in with scale (0.95 → 1.0) over 200ms
- Backdrop blur effect
- Slide-out closing animation (optional)

---

## 🚀 Performance Considerations

### Optimization Strategies
1. **Terminal History Limit**: Max 100 lines in memory, older lines removed
2. **Lazy Loading**: Load settings panel only when opened
3. **Debounced Input**: Debounce command validation (100ms)
4. **Memoization**: Memoize terminal display components
5. **CSS Animations**: Use GPU-accelerated transforms
6. **Bundle Optimization**: Tree-shake unused Tailwind classes

---

## 📁 Project File Structure

```
cherrydb-demo/
├── public/
│   ├── index.html
│   └── favicon.ico (cherry emoji)
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── Header.module.css
│   │   ├── Terminal/
│   │   │   ├── Terminal.tsx
│   │   │   ├── TerminalInput.tsx
│   │   │   ├── TerminalOutput.tsx
│   │   │   └── Terminal.module.css
│   │   ├── InfoPanel/
│   │   │   ├── InfoPanel.tsx
│   │   │   └── InfoPanel.module.css
│   │   ├── SettingsPanel/
│   │   │   ├── SettingsPanel.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   ├── GradientBuilder.tsx
│   │   │   └── SettingsPanel.module.css
│   │   └── UI/
│   │       ├── ThemeToggle.tsx
│   │       └── Button.tsx
│   ├── hooks/
│   │   ├── useTerminal.ts
│   │   ├── useSettings.ts
│   │   └── useAPI.ts
│   ├── services/
│   │   ├── api.ts (API integration)
│   │   ├── storage.ts (localStorage management)
│   │   └── commands.ts (command parsing)
│   ├── types/
│   │   ├── index.ts
│   │   └── api.ts
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css (CSS custom properties)
│   │   └── animations.css
│   ├── utils/
│   │   ├── formatOutput.ts
│   │   └── validators.ts
│   ├── App.tsx
│   ├── App.css
│   └── index.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── .env (API endpoint)
```

---

## 🔧 Implementation Instructions for Cursor IDE

### Step 1: Project Setup
```bash
npx create-react-app cherrydb-demo --template typescript
cd cherrydb-demo
npm install axios @radix-ui/react-dialog @radix-ui/react-popover lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 2: Configure Tailwind
Update `tailwind.config.js`:
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Syne', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'cherry': '#ef4444',
        'terminal-green': '#10b981',
      },
    },
  },
  plugins: [],
}
```

### Step 3: Create Environment File
Create `.env`:
```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_API_TIMEOUT=5000
```

### Step 4: Build Core Components

#### A. Create types/index.ts
```typescript
export interface Command {
  text: string;
  timestamp: Date;
}

export interface Response {
  success: boolean;
  output: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface TerminalSettings {
  textColor: string;
  backgroundColor: string;
  accentColor: string;
  fontSize: number;
  transparency: number;
  animationsEnabled: boolean;
  soundEnabled: boolean;
}

export interface UISettings {
  color1: string;
  color2: string;
  angle: number;
}
```

#### B. Create services/api.ts
```typescript
import axios from 'axios';
import { Response } from '../types';

const API_URL = process.env.REACT_APP_API_URL;
const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT || '5000');

export const executeCommand = async (command: string): Promise<Response> => {
  try {
    const response = await axios.post(
      `${API_URL}/execute`,
      { command },
      { timeout: API_TIMEOUT }
    );
    return response.data;
  } catch (error) {
    return {
      success: false,
      output: 'Failed to connect to CherryDB server',
      type: 'error',
    };
  }
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    await axios.get(`${API_URL}/health`, { timeout: 3000 });
    return true;
  } catch {
    return false;
  }
};
```

#### C. Create services/storage.ts
```typescript
import { TerminalSettings, UISettings } from '../types';

const SETTINGS_KEY = 'cherrydb_settings';

const DEFAULT_SETTINGS = {
  terminal: {
    textColor: '#10b981',
    backgroundColor: '#1a202c',
    accentColor: '#ef4444',
    fontSize: 14,
    transparency: 0.95,
    animationsEnabled: true,
    soundEnabled: false,
  },
  ui: {
    color1: '#1e293b',
    color2: '#7c3aed',
    angle: 135,
  },
};

export const loadSettings = () => {
  const stored = localStorage.getItem(SETTINGS_KEY);
  return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
};

export const saveSettings = (settings: any) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const resetSettings = () => {
  localStorage.removeItem(SETTINGS_KEY);
};
```

#### D. Create hooks/useTerminal.ts
```typescript
import { useState, useCallback, useRef } from 'react';
import { Command, Response } from '../types';
import { executeCommand } from '../services/api';

export const useTerminal = () => {
  const [history, setHistory] = useState<(Command & Response)[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [commandIndex, setCommandIndex] = useState(-1);
  const historyRef = useRef<string[]>([]);

  const executeInput = useCallback(async (command: string) => {
    if (!command.trim()) return;

    setIsLoading(true);
    historyRef.current.push(command);
    setCommandIndex(-1);

    const response = await executeCommand(command);
    setHistory(prev => [...prev, {
      text: command,
      timestamp: new Date(),
      ...response,
    }]);
    setInput('');
    setIsLoading(false);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeInput(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandIndex < historyRef.current.length - 1) {
        const newIndex = commandIndex + 1;
        setCommandIndex(newIndex);
        setInput(historyRef.current[historyRef.current.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex > 0) {
        const newIndex = commandIndex - 1;
        setCommandIndex(newIndex);
        setInput(historyRef.current[historyRef.current.length - 1 - newIndex]);
      } else if (commandIndex === 0) {
        setCommandIndex(-1);
        setInput('');
      }
    }
  }, [input, commandIndex, executeInput]);

  return {
    history,
    input,
    setInput,
    executeInput,
    handleKeyDown,
    isLoading,
  };
};
```

### Step 5: Build Components

**Note**: Follow the component specifications detailed above. Each component should:
1. Use TypeScript for type safety
2. Utilize Tailwind CSS for styling
3. Implement smooth animations with CSS transitions/animations
4. Include proper error handling
5. Support the customization system via CSS variables

### Step 6: Integration Steps

1. **Apply CSS Variables**: All color and sizing values should use CSS custom properties
2. **Connect Settings to UI**: Settings panel changes should immediately update terminal styling
3. **localStorage Integration**: Automatically save/load user preferences
4. **API Integration**: Ensure all commands route through the `executeCommand` service
5. **Error Handling**: Graceful fallbacks for API failures

### Step 7: Testing Checklist
- [ ] Commands execute and display responses correctly
- [ ] Theme customization works end-to-end
- [ ] Settings persist after page reload
- [ ] Command history navigation works (arrow keys)
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Animations perform smoothly (60fps)
- [ ] API error handling displays user-friendly messages
- [ ] Keyboard shortcuts work as intended

---

## 📝 Design Details for Each Component

### Header Component Details

**Responsive Behavior**:
- Desktop: Full horizontal layout, logo and title on left, toggle on right
- Mobile: Stacked or reduced size, maintain functionality

**Status Badge Animation**:
- Connected: Pulsing green dot animation (1.5s cycle)
- Disconnected: Static red dot with warning color

**Theme Toggle**:
- Icon changes from sun to moon
- Smooth 300ms color transition
- Tooltip on hover: "Toggle dark/light mode"

---

### Terminal Component Details

**Syntax Highlighting Rules**:
- Command names: Bright accent color (#ef4444)
- Strings: Quoted values in secondary color (#cbd5e1)
- Keys in responses: Terminal accent color
- Status indicators: Green for success, red for errors

**Scrolling Behavior**:
- Auto-scroll to bottom on new output
- Manual scroll doesn't auto-correct (UX best practice)
- Smooth scrolling behavior

**Command Parsing**:
- Case-insensitive command recognition
- Trim whitespace before processing
- Validate syntax before sending to API

---

### Info Panel Details

**Content Organization**:
- Command name as header
- Description in subtitle color
- Usage example in monospace font
- Response example in terminal green color
- Visual separator between commands

**Search Feature** (Optional):
- Input field to filter commands
- Real-time filtering as user types
- Highlight matching text

---

### Settings Panel Details

**Color Picker Implementation**:
- Input field for hex codes
- Visual color swatch display
- Click swatch to open native color picker
- Real-time preview in terminal

**Gradient Builder Details**:
- Two color inputs with swatches
- Angle slider with degree label (0-360°)
- Live gradient preview in background
- Direction indicator (arrow showing angle)

**Preset Themes**:
Each preset should define:
- Terminal text color
- Terminal background color
- Terminal accent color
- UI gradient colors
- Example: "Dracula" = purple/pink theme

---

## ✨ Advanced Features (Optional Enhancements)

### Phase 2 Features
1. **Command Autocomplete**: Suggestions as user types
2. **Command History Search**: Filter previous commands
3. **Export Terminal History**: Save session as text file
4. **Keyboard Shortcuts Display**: Show help on ? key
5. **Database Statistics**: Display in header (keys count, memory usage)
6. **Dark/Light Mode Toggle**: System preference detection
7. **Custom Font Selection**: Dropdown for monospace fonts

---

## 🎯 Quality Checklist

- [ ] **Performance**: Page load < 2 seconds, animations 60fps
- [ ] **Accessibility**: ARIA labels, keyboard navigation, color contrast
- [ ] **Browser Support**: Chrome, Firefox, Safari, Edge (latest 2 versions)
- [ ] **Mobile Responsive**: Functions on all screen sizes
- [ ] **Error Handling**: Graceful degradation on API failure
- [ ] **Code Quality**: Clean, commented, follows React best practices
- [ ] **Testing**: Unit tests for custom hooks, integration tests for API
- [ ] **Documentation**: Code comments, README with setup instructions

---

## 📚 Resources & Documentation

### External Libraries Documentation
- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev
- Axios: https://axios-http.com
- Radix UI: https://www.radix-ui.com/docs

### Design Inspiration
- macOS Terminal styling
- Modern code editors (VS Code, Cursor)
- Dev tool dashboards (Vercel, Railway)

---

## 🎬 Project Kickoff Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 📞 Support & Notes

This document provides comprehensive specifications for building CherryDB. Follow each section systematically, and refer back to the design vision for any ambiguous decisions. The component specifications are detailed enough to guide implementation while allowing creative flexibility in micro-interactions and transitions.

**Contact with questions**: Refer to the design principles and prioritize the aesthetic direction when making decisions.

---

**Document Version**: 1.0  
**Last Updated**: January 29, 2026  
**Status**: Ready for Implementation
