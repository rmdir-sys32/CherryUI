# CherryDB - Implementation Guide
## Step-by-Step Cursor IDE Instructions

---

## 🚀 Quick Start Setup

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager
- Git for version control
- Cursor IDE (or VS Code)

### Initial Project Creation

```bash
# Create new React project with TypeScript
npx create-react-app cherrydb-demo --template typescript

# Navigate to project
cd cherrydb-demo

# Install required dependencies
npm install axios lucide-react

# Install development dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
```

---

## 🛠️ Configuration Files

### 1. tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        cherry: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        terminal: {
          green: '#10b981',
          red: '#ef4444',
          blue: '#3b82f6',
          orange: '#f97316',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(239, 68, 68, 0.5)',
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.5)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
      },
      animation: {
        blink: 'blink 0.7s infinite',
        fadeIn: 'fadeIn 0.3s ease-out',
        slideUp: 'slideUp 0.4s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shake: 'shake 0.3s ease-in-out',
      },
    },
  },
  plugins: [],
}
```

### 2. postcss.config.js

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 3. .env

```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_API_TIMEOUT=5000
```

### 4. .env.production

```
REACT_APP_API_URL=https://your-production-api.com/api
REACT_APP_API_TIMEOUT=10000
```

---

## 📁 Directory Structure with Code Examples

### Create Directory Structure

```bash
mkdir -p src/components/{Header,Terminal,InfoPanel,SettingsPanel,UI}
mkdir -p src/hooks
mkdir -p src/services
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/styles
```

---

## 💾 Type Definitions

### src/types/index.ts

```typescript
export interface TerminalCommand {
  id: string;
  text: string;
  timestamp: Date;
  type: 'command' | 'response';
}

export interface ApiResponse {
  success: boolean;
  output: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface HistoryEntry extends TerminalCommand {
  command: string;
  response: ApiResponse;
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

export interface UIGradientSettings {
  color1: string;
  color2: string;
  angle: number;
}

export interface AppSettings {
  terminal: TerminalSettings;
  ui: UIGradientSettings;
}

export interface ConnectionStatus {
  isConnected: boolean;
  lastPing: Date | null;
  uptime: number;
}
```

---

## 🔌 API Service

### src/services/api.ts

```typescript
import axios, { AxiosInstance } from 'axios';
import { ApiResponse, ConnectionStatus } from '../types';

class APIService {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: parseInt(process.env.REACT_APP_API_TIMEOUT || '5000'),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async executeCommand(command: string): Promise<ApiResponse> {
    try {
      const response = await this.client.post('/execute', { command });
      return response.data;
    } catch (error: any) {
      console.error('Command execution error:', error);
      return {
        success: false,
        output: error.message || 'Failed to connect to server',
        type: 'error',
      };
    }
  }

  async checkHealth(): Promise<ConnectionStatus> {
    try {
      const response = await this.client.get('/health');
      return {
        isConnected: true,
        lastPing: new Date(),
        uptime: response.data.uptime || 0,
      };
    } catch {
      return {
        isConnected: false,
        lastPing: null,
        uptime: 0,
      };
    }
  }

  getBaseURL(): string {
    return this.baseURL;
  }
}

export default new APIService();
```

### src/services/storage.ts

```typescript
import { AppSettings, TerminalSettings, UIGradientSettings } from '../types';

const SETTINGS_KEY = 'cherrydb_settings';

export const DEFAULT_SETTINGS: AppSettings = {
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

export const PRESET_THEMES = {
  solarized: {
    terminal: {
      textColor: '#839496',
      backgroundColor: '#002b36',
      accentColor: '#dc322f',
      fontSize: 14,
      transparency: 0.95,
      animationsEnabled: true,
      soundEnabled: false,
    },
    ui: {
      color1: '#002b36',
      color2: '#b58900',
      angle: 135,
    },
  },
  dracula: {
    terminal: {
      textColor: '#f8f8f2',
      backgroundColor: '#282a36',
      accentColor: '#ff79c6',
      fontSize: 14,
      transparency: 0.95,
      animationsEnabled: true,
      soundEnabled: false,
    },
    ui: {
      color1: '#282a36',
      color2: '#bd93f9',
      angle: 135,
    },
  },
  gruvbox: {
    terminal: {
      textColor: '#ebdbb2',
      backgroundColor: '#282828',
      accentColor: '#fb4934',
      fontSize: 14,
      transparency: 0.95,
      animationsEnabled: true,
      soundEnabled: false,
    },
    ui: {
      color1: '#282828',
      color2: '#b8bb26',
      angle: 135,
    },
  },
  nord: {
    terminal: {
      textColor: '#eceff4',
      backgroundColor: '#2e3440',
      accentColor: '#bf616a',
      fontSize: 14,
      transparency: 0.95,
      animationsEnabled: true,
      soundEnabled: false,
    },
    ui: {
      color1: '#2e3440',
      color2: '#88c0d0',
      angle: 135,
    },
  },
};

export const loadSettings = (): AppSettings => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (settings: AppSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const resetSettings = (): void => {
  try {
    localStorage.removeItem(SETTINGS_KEY);
  } catch (error) {
    console.error('Failed to reset settings:', error);
  }
};

export const applyTheme = (theme: string): AppSettings => {
  const themeSettings = PRESET_THEMES[theme as keyof typeof PRESET_THEMES];
  if (themeSettings) {
    saveSettings(themeSettings);
    return themeSettings;
  }
  return loadSettings();
};
```

---

## 🎣 Custom Hooks

### src/hooks/useTerminal.ts

```typescript
import { useState, useCallback, useRef, useEffect } from 'react';
import { HistoryEntry, ApiResponse } from '../types';
import apiService from '../services/api';

export const useTerminal = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [commandIndex, setCommandIndex] = useState(-1);
  const commandHistoryRef = useRef<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  const executeCommand = useCallback(async (command: string) => {
    if (!command.trim()) return;

    // Add to command history
    commandHistoryRef.current.push(command);
    setCommandIndex(-1);

    // Create command entry
    const commandEntry: HistoryEntry = {
      id: Date.now().toString(),
      text: command,
      timestamp: new Date(),
      type: 'command',
      command: command,
      response: { success: false, output: '', type: 'info' },
    };

    setIsLoading(true);

    // Execute command via API
    const response: ApiResponse = await apiService.executeCommand(command);

    // Add response entry
    commandEntry.response = response;
    setHistory(prev => [...prev, commandEntry]);
    
    setInput('');
    setIsLoading(false);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistoryRef.current.length > 0) {
        const newIndex = Math.min(
          commandIndex + 1,
          commandHistoryRef.current.length - 1
        );
        setCommandIndex(newIndex);
        setInput(
          commandHistoryRef.current[
            commandHistoryRef.current.length - 1 - newIndex
          ]
        );
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex > 0) {
        const newIndex = commandIndex - 1;
        setCommandIndex(newIndex);
        setInput(
          commandHistoryRef.current[
            commandHistoryRef.current.length - 1 - newIndex
          ]
        );
      } else if (commandIndex === 0) {
        setCommandIndex(-1);
        setInput('');
      }
    }
  }, [input, commandIndex, executeCommand]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    commandHistoryRef.current = [];
    setCommandIndex(-1);
  }, []);

  return {
    history,
    input,
    setInput,
    executeCommand,
    handleKeyDown,
    isLoading,
    clearHistory,
    terminalEndRef,
  };
};
```

### src/hooks/useSettings.ts

```typescript
import { useState, useCallback, useEffect } from 'react';
import { AppSettings } from '../types';
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from '../services/storage';

export const useSettings = () => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings on mount
  useEffect(() => {
    const loaded = loadSettings();
    setSettings(loaded);
    applySettingsToDOM(loaded);
    setIsLoading(false);
  }, []);

  const applySettingsToDOM = useCallback((appSettings: AppSettings) => {
    const root = document.documentElement;
    root.style.setProperty('--terminal-text-color', appSettings.terminal.textColor);
    root.style.setProperty('--terminal-bg-color', appSettings.terminal.backgroundColor);
    root.style.setProperty('--terminal-accent-color', appSettings.terminal.accentColor);
    root.style.setProperty('--ui-gradient-1', appSettings.ui.color1);
    root.style.setProperty('--ui-gradient-2', appSettings.ui.color2);
    root.style.setProperty('--ui-gradient-angle', `${appSettings.ui.angle}deg`);
    root.style.setProperty('--terminal-font-size', `${appSettings.terminal.fontSize}px`);
    root.style.setProperty('--terminal-transparency', `${appSettings.terminal.transparency}`);
  }, []);

  const updateSettings = useCallback((newSettings: Partial<AppSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      saveSettings(updated);
      applySettingsToDOM(updated);
      return updated;
    });
  }, [applySettingsToDOM]);

  const updateTerminalColor = useCallback(
    (key: keyof AppSettings['terminal'], value: any) => {
      setSettings(prev => {
        const updated = {
          ...prev,
          terminal: { ...prev.terminal, [key]: value },
        };
        saveSettings(updated);
        applySettingsToDOM(updated);
        return updated;
      });
    },
    [applySettingsToDOM]
  );

  const updateUIGradient = useCallback(
    (key: keyof AppSettings['ui'], value: any) => {
      setSettings(prev => {
        const updated = {
          ...prev,
          ui: { ...prev.ui, [key]: value },
        };
        saveSettings(updated);
        applySettingsToDOM(updated);
        return updated;
      });
    },
    [applySettingsToDOM]
  );

  const resetToDefaults = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
    applySettingsToDOM(DEFAULT_SETTINGS);
  }, [applySettingsToDOM]);

  return {
    settings,
    isLoading,
    updateSettings,
    updateTerminalColor,
    updateUIGradient,
    resetToDefaults,
  };
};
```

### src/hooks/useConnectionStatus.ts

```typescript
import { useState, useEffect, useCallback } from 'react';
import { ConnectionStatus } from '../types';
import apiService from '../services/api';

export const useConnectionStatus = () => {
  const [status, setStatus] = useState<ConnectionStatus>({
    isConnected: false,
    lastPing: null,
    uptime: 0,
  });
  const [isChecking, setIsChecking] = useState(false);

  const checkConnection = useCallback(async () => {
    setIsChecking(true);
    const newStatus = await apiService.checkHealth();
    setStatus(newStatus);
    setIsChecking(false);
  }, []);

  // Check connection on mount and periodically
  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 10000); // Every 10 seconds
    return () => clearInterval(interval);
  }, [checkConnection]);

  return { status, isChecking, checkConnection };
};
```

---

## 🧩 Component Code Examples

### src/components/Header/Header.tsx

```typescript
import React, { useState } from 'react';
import { Moon, Sun, Power } from 'lucide-react';
import { ConnectionStatus } from '../../types';

interface HeaderProps {
  isDarkMode: boolean;
  onThemeToggle: () => void;
  connectionStatus: ConnectionStatus;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onThemeToggle,
  connectionStatus,
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <span className="text-2xl">🍒</span>
            <div className="flex flex-col gap-0.5">
              <h1 className="font-display text-2xl font-bold text-white">
                CherryDB
              </h1>
              <p className="text-xs text-slate-400">
                Lightweight In-Memory Database
              </p>
            </div>
          </div>

          {/* Status & Controls */}
          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <div
                className={`w-2 h-2 rounded-full ${
                  connectionStatus.isConnected
                    ? 'bg-green-500 animate-pulse'
                    : 'bg-red-500'
                }`}
              />
              <span className="text-xs text-slate-300">
                {connectionStatus.isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} className="text-blue-400" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
```

### src/components/Terminal/Terminal.tsx

```typescript
import React, { useEffect } from 'react';
import { HistoryEntry } from '../../types';
import TerminalOutput from './TerminalOutput';
import TerminalInput from './TerminalInput';

interface TerminalProps {
  history: HistoryEntry[];
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (command: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  isLoading: boolean;
}

export const Terminal: React.FC<TerminalProps> = ({
  history,
  input,
  onInputChange,
  onSubmit,
  onKeyDown,
  isLoading,
}) => {
  return (
    <div className="relative">
      {/* Terminal Container */}
      <div
        className="relative rounded-2xl border border-white/10 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, var(--ui-gradient-1) 0%, var(--ui-gradient-2) 100%)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Terminal Body */}
        <div
          className="h-[500px] overflow-y-auto p-6 space-y-3"
          style={{
            backgroundColor: `rgba(var(--terminal-bg-color-rgb), ${
              parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue(
                  '--terminal-transparency'
                ) || '0.95'
              )
            })`,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 'var(--terminal-font-size)',
            color: 'var(--terminal-text-color)',
          }}
        >
          {/* Welcome Message */}
          {history.length === 0 && (
            <div className="text-slate-400 space-y-2">
              <p>Welcome to CherryDB Terminal</p>
              <p className="text-xs">Type HELLO to get started, or [i] for help</p>
            </div>
          )}

          {/* Command History */}
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1 animate-fadeIn">
              {/* Command Line */}
              <div className="flex gap-2">
                <span style={{ color: 'var(--terminal-accent-color)' }}>
                  cherrydb&gt;
                </span>
                <span>{entry.command}</span>
              </div>
              
              {/* Response */}
              <TerminalOutput response={entry.response} />
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-2 animate-fadeIn">
              <span style={{ color: 'var(--terminal-accent-color)' }}>
                cherrydb&gt;
              </span>
              <span className="animate-blink">▌</span>
            </div>
          )}
        </div>

        {/* Terminal Input */}
        <TerminalInput
          input={input}
          onInputChange={onInputChange}
          onKeyDown={onKeyDown}
          onSubmit={onSubmit}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Terminal;
```

### src/components/Terminal/TerminalInput.tsx

```typescript
import React from 'react';

interface TerminalInputProps {
  input: string;
  onInputChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSubmit: (command: string) => void;
  isLoading: boolean;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  input,
  onInputChange,
  onKeyDown,
  onSubmit,
  isLoading,
}) => {
  return (
    <div
      className="border-t border-white/10 px-6 py-4 flex gap-2"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
      }}
    >
      <span
        style={{
          color: 'var(--terminal-accent-color)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 'var(--terminal-font-size)',
        }}
      >
        cherrydb&gt;
      </span>
      
      <input
        type="text"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a command and press Enter..."
        disabled={isLoading}
        className="flex-1 bg-transparent outline-none text-white placeholder-slate-500 font-mono"
        style={{
          fontSize: 'var(--terminal-font-size)',
          color: 'var(--terminal-text-color)',
        }}
        autoFocus
      />
    </div>
  );
};

export default TerminalInput;
```

### src/components/Terminal/TerminalOutput.tsx

```typescript
import React from 'react';
import { ApiResponse } from '../../types';

interface TerminalOutputProps {
  response: ApiResponse;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ response }) => {
  const getColorClass = () => {
    switch (response.type) {
      case 'success':
        return 'text-terminal-green';
      case 'error':
        return 'text-terminal-red';
      case 'warning':
        return 'text-terminal-orange';
      case 'info':
      default:
        return 'text-slate-300';
    }
  };

  return (
    <div className={`text-sm pl-2 border-l-2 border-slate-700 ${getColorClass()}`}>
      {response.output}
    </div>
  );
};

export default TerminalOutput;
```

### src/components/InfoPanel/InfoPanel.tsx

```typescript
import React from 'react';
import { X } from 'lucide-react';

interface Command {
  name: string;
  description: string;
  usage: string;
  response: string;
}

const COMMANDS: Command[] = [
  {
    name: 'HELLO',
    description: 'Test connection to CherryDB',
    usage: 'HELLO',
    response: '"Hello from CherryDB! Connected successfully."',
  },
  {
    name: 'SET',
    description: 'Store a key-value pair in the database',
    usage: 'SET mykey "Hello World"',
    response: '(ok) - Key stored successfully',
  },
  {
    name: 'GET',
    description: 'Retrieve the value of a key',
    usage: 'GET mykey',
    response: '"Hello World"',
  },
  {
    name: 'PING',
    description: 'Check if server is responsive',
    usage: 'PING',
    response: 'PONG',
  },
];

interface InfoPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="font-display text-2xl text-white">CherryDB Commands</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Commands List */}
        <div className="overflow-y-auto p-6 space-y-6">
          {COMMANDS.map((cmd) => (
            <div key={cmd.name} className="space-y-2">
              <div className="flex items-baseline gap-2">
                <code className="text-terminal-green font-mono font-bold text-lg">
                  {cmd.name}
                </code>
              </div>
              
              <p className="text-slate-300 text-sm">{cmd.description}</p>
              
              <div className="bg-slate-900 rounded p-3 space-y-1">
                <p className="text-xs text-slate-400">Usage:</p>
                <code className="text-white font-mono text-sm block">
                  {cmd.usage}
                </code>
              </div>
              
              <div className="bg-slate-900 rounded p-3 space-y-1">
                <p className="text-xs text-slate-400">Response:</p>
                <code className="text-terminal-green font-mono text-sm block">
                  {cmd.response}
                </code>
              </div>

              <div className="border-t border-white/5 pt-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
```

### src/components/SettingsPanel/SettingsPanel.tsx

```typescript
import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { AppSettings } from '../../types';
import { PRESET_THEMES, DEFAULT_SETTINGS } from '../../services/storage';
import ColorPicker from './ColorPicker';
import GradientBuilder from './GradientBuilder';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateTerminalColor: (key: keyof AppSettings['terminal'], value: any) => void;
  onUpdateUIGradient: (key: keyof AppSettings['ui'], value: any) => void;
  onReset: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateTerminalColor,
  onUpdateUIGradient,
  onReset,
}) => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'ui'>('terminal');

  if (!isOpen) return null;

  const presetThemeKeys = Object.keys(PRESET_THEMES);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="font-display text-2xl text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 px-6 pt-6 border-b border-white/10">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'terminal'
                ? 'border-cherry-500 text-white'
                : 'border-transparent text-slate-400'
            }`}
          >
            Terminal Colors
          </button>
          <button
            onClick={() => setActiveTab('ui')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'ui'
                ? 'border-cherry-500 text-white'
                : 'border-transparent text-slate-400'
            }`}
          >
            UI Gradient
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {activeTab === 'terminal' && (
            <>
              <ColorPicker
                label="Text Color"
                value={settings.terminal.textColor}
                onChange={(color) => onUpdateTerminalColor('textColor', color)}
              />
              
              <ColorPicker
                label="Background Color"
                value={settings.terminal.backgroundColor}
                onChange={(color) => onUpdateTerminalColor('backgroundColor', color)}
              />
              
              <ColorPicker
                label="Accent Color"
                value={settings.terminal.accentColor}
                onChange={(color) => onUpdateTerminalColor('accentColor', color)}
              />

              <div className="space-y-2">
                <label className="text-sm text-white">Font Size: {settings.terminal.fontSize}px</label>
                <input
                  type="range"
                  min="12"
                  max="18"
                  step="1"
                  value={settings.terminal.fontSize}
                  onChange={(e) =>
                    onUpdateTerminalColor('fontSize', parseInt(e.target.value))
                  }
                  className="w-full"
                />
              </div>
            </>
          )}

          {activeTab === 'ui' && (
            <GradientBuilder
              gradient={settings.ui}
              onChange={(key, value) => onUpdateUIGradient(key, value)}
            />
          )}

          {/* Preset Themes */}
          <div className="space-y-2">
            <label className="text-sm text-white">Preset Themes</label>
            <div className="grid grid-cols-2 gap-2">
              {presetThemeKeys.map((theme) => (
                <button
                  key={theme}
                  onClick={() => {
                    const presetSettings = PRESET_THEMES[theme as keyof typeof PRESET_THEMES];
                    Object.entries(presetSettings.terminal).forEach(([key, value]) => {
                      onUpdateTerminalColor(
                        key as keyof AppSettings['terminal'],
                        value
                      );
                    });
                    Object.entries(presetSettings.ui).forEach(([key, value]) => {
                      onUpdateUIGradient(key as keyof AppSettings['ui'], value);
                    });
                  }}
                  className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-white capitalize transition-colors"
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-6 py-4 flex justify-end gap-2">
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm flex items-center gap-2 transition-colors"
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cherry-600 hover:bg-cherry-700 text-white text-sm transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
```

### src/components/SettingsPanel/ColorPicker.tsx

```typescript
import React from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ label, value, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="text-sm text-white">{label}</label>
      <div className="flex gap-3 items-center">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-12 rounded cursor-pointer border border-white/10"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 bg-slate-900 text-white rounded border border-white/10 font-mono text-sm"
          placeholder="#000000"
        />
      </div>
    </div>
  );
};

export default ColorPicker;
```

### src/components/SettingsPanel/GradientBuilder.tsx

```typescript
import React from 'react';
import { UIGradientSettings } from '../../types';
import ColorPicker from './ColorPicker';

interface GradientBuilderProps {
  gradient: UIGradientSettings;
  onChange: (key: keyof UIGradientSettings, value: any) => void;
}

export const GradientBuilder: React.FC<GradientBuilderProps> = ({
  gradient,
  onChange,
}) => {
  return (
    <div className="space-y-4">
      <ColorPicker
        label="Gradient Color 1"
        value={gradient.color1}
        onChange={(color) => onChange('color1', color)}
      />

      <ColorPicker
        label="Gradient Color 2"
        value={gradient.color2}
        onChange={(color) => onChange('color2', color)}
      />

      <div className="space-y-2">
        <label className="text-sm text-white">Gradient Angle: {gradient.angle}°</label>
        <input
          type="range"
          min="0"
          max="360"
          step="5"
          value={gradient.angle}
          onChange={(e) => onChange('angle', parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Preview */}
      <div
        className="h-24 rounded-lg border border-white/10"
        style={{
          background: `linear-gradient(${gradient.angle}deg, ${gradient.color1}, ${gradient.color2})`,
        }}
      />
    </div>
  );
};

export default GradientBuilder;
```

---

## 📄 Main App Component

### src/App.tsx

```typescript
import React, { useState, useEffect } from 'react';
import { Info, Settings } from 'lucide-react';
import Header from './components/Header/Header';
import Terminal from './components/Terminal/Terminal';
import InfoPanel from './components/InfoPanel/InfoPanel';
import SettingsPanel from './components/SettingsPanel/SettingsPanel';
import { useTerminal } from './hooks/useTerminal';
import { useSettings } from './hooks/useSettings';
import { useConnectionStatus } from './hooks/useConnectionStatus';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const terminal = useTerminal();
  const settings = useSettings();
  const connectionStatus = useConnectionStatus();

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    // Implement light/dark mode logic
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Gradient */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: `linear-gradient(var(--ui-gradient-angle), var(--ui-gradient-1), var(--ui-gradient-2))`,
        }}
      />

      {/* Header */}
      <Header
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
        connectionStatus={connectionStatus.status}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Terminal
          history={terminal.history}
          input={terminal.input}
          onInputChange={terminal.setInput}
          onSubmit={terminal.executeCommand}
          onKeyDown={terminal.handleKeyDown}
          isLoading={terminal.isLoading}
        />
      </main>

      {/* Footer Controls */}
      <footer className="fixed bottom-6 left-6 flex gap-3 z-40">
        <button
          onClick={() => setInfoOpen(true)}
          className="w-12 h-12 rounded-full bg-cherry-600 hover:bg-cherry-700 flex items-center justify-center transition-all hover:shadow-glow"
          aria-label="Show command info"
        >
          <Info size={20} />
        </button>

        <button
          onClick={() => setSettingsOpen(true)}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 flex items-center gap-2 text-sm transition-colors"
        >
          <Settings size={18} />
          Settings
        </button>
      </footer>

      {/* Modals */}
      <InfoPanel isOpen={infoOpen} onClose={() => setInfoOpen(false)} />
      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings.settings}
        onUpdateTerminalColor={settings.updateTerminalColor}
        onUpdateUIGradient={settings.updateUIGradient}
        onReset={settings.resetToDefaults}
      />
    </div>
  );
}

export default App;
```

### src/App.css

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

html, body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', sans-serif;
  background: #000;
  color: #fff;
}

* {
  box-sizing: border-box;
}

input[type="range"] {
  width: 100%;
  accent-color: #ef4444;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
```

---

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server (will run on localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 📋 Quick Reference: Command to Execute

**Copy this entire setup to Cursor IDE's terminal:**

```bash
# Complete Setup
npx create-react-app cherrydb-demo --template typescript && \
cd cherrydb-demo && \
npm install axios lucide-react && \
npm install -D tailwindcss postcss autoprefixer && \
npx tailwindcss init -p && \
echo 'REACT_APP_API_URL=http://localhost:3001/api' > .env && \
npm start
```

Then manually create the components and configuration files following the code examples above.

---

## ✅ Verification Checklist

Before considering the project complete:

- [ ] All dependencies installed
- [ ] Tailwind configured correctly
- [ ] All components created
- [ ] API service integrated
- [ ] Settings persistence working
- [ ] Terminal commands executing
- [ ] Theme customization functional
- [ ] Responsive design verified
- [ ] No console errors
- [ ] Performance smooth (60fps)

---

**This implementation guide provides everything needed to build CherryDB in Cursor IDE. Follow each section systematically for successful project completion.**
