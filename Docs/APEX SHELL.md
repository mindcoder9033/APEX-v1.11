# APEX Application Shell Documentation (APP_SHELL.md)

**Version:** 1.0  
**Date:** August 4, 2026  
**Product:** APEX - Simracing Coach Webapp  
**Document Type:** Application Shell Architecture  
**PRD Reference:** APEX PRD V3.0  
**TRD Reference:** APEX TRD V1.0  
**DESIGN Reference:** APEX DESIGN.md V1.0

---

## 1. Executive Summary

The APEX Application Shell defines the core architecture, routing, state management, and foundational structure of the web application. This document outlines the shell components, navigation patterns, global state, and the overall application skeleton that will be shared across all pages and features of APEX.

---

## 2. Application Architecture

### 2.1 Shell Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION SHELL                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  HEADER                                                     ││
│  │  ┌───────┐  ┌──────────────────────────────────────────────┐││
│  │  │ LOGO   │  │  NAVIGATION  │  PROGRESS  │  USER  │  │
│  │  │ APEX   │  │  Dashboard   │  Indicator │  Menu  │  │
│  │  └───────┘  └──────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  MAIN CONTENT AREA                                         ││
│  │  ┌──────────────────────────────────────────────────────────┐││
│  │  │                                                          │││
│  │  │              ROUTER OUTLET                              │││
│  │  │    (Dashboard | Curriculum | Session | Progress)        │││
│  │  │                                                          │││
│  │  └──────────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  SESSION OVERLAY (Conditional)                             ││
│  │  ┌──────────────────────────────────────────────────────────┐││
│  │  │  Minimal overlay with telemetry, coaching, controls    │││
│  │  └──────────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  MOBILE NAVIGATION (Bottom Bar - Mobile Only)              ││
│  │  ┌───────┐  ┌───────┐  ┌───────┐  ┌───────┐               ││
│  │  │  🏠   │  │  📚   │  │  📊   │  │  👤   │               ││
│  │  │ Home  │  │ Learn │  │ Stats │  │Profile│               ││
│  │  └───────┘  └───────┘  └───────┘  └───────┘               ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack (Shell Specific)

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Framework** | React 18+ | UI rendering |
| **Routing** | React Router v6 | Navigation, route management |
| **State Management** | Zustand / Context API | Global state, session state |
| **PWA** | Workbox + Service Worker | Offline support, installable |
| **Styling** | Tailwind CSS + CSS Modules | Styling, dark theme |
| **WebSocket** | Socket.io client | Real-time telemetry |
| **Audio** | Web Audio API | TTS, audio coaching |
| **Telemetry** | WebSocket / UDP | Forza data ingestion |

---

## 3. Routing Architecture

### 3.1 Route Structure

```javascript
// Route Configuration
const routes = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        loader: dashboardLoader
      },
      {
        path: 'curriculum',
        element: <Curriculum />,
        children: [
          {
            index: true,
            element: <CurriculumOverview />,
            loader: curriculumLoader
          },
          {
            path: ':moduleId',
            element: <ModuleDetail />,
            loader: moduleLoader
          },
          {
            path: ':moduleId/session/:sessionId',
            element: <SessionDetail />,
            loader: sessionLoader
          }
        ]
      },
      {
        path: 'session',
        element: <SessionGuard />,
        children: [
          {
            path: 'active',
            element: <ActiveSession />,
            loader: activeSessionLoader
          },
          {
            path: ':sessionId',
            element: <SessionGuide />,
            loader: sessionGuideLoader
          }
        ]
      },
      {
        path: 'progress',
        element: <Progress />,
        loader: progressLoader
      },
      {
        path: 'profile',
        element: <Profile />,
        children: [
          {
            index: true,
            element: <ProfileSettings />
          },
          {
            path: 'hardware',
            element: <HardwareSetup />
          },
          {
            path: 'achievements',
            element: <Achievements />
          }
        ]
      },
      {
        path: 'setup',
        element: <SetupWizard />
      },
      {
        path: 'auth',
        element: <Auth />,
        children: [
          { path: 'login', element: <Login /> },
          { path: 'register', element: <Register /> },
          { path: 'logout', element: <Logout /> }
        ]
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
];
```

### 3.2 Route Guards

```javascript
// Route Guard Components
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  
  return children;
};

const SessionGuard = ({ children }) => {
  const { activeSession } = useSessionStore();
  const location = useLocation();
  
  // If trying to access a specific session without being in it
  if (!activeSession && location.pathname.includes('/session/')) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const HardwareGuard = ({ children }) => {
  const { isHardwareConfigured } = useHardwareStore();
  const location = useLocation();
  
  // Redirect to setup if hardware not configured (except for setup route)
  if (!isHardwareConfigured && location.pathname !== '/setup') {
    return <Navigate to="/setup" replace />;
  }
  
  return children;
};
```

### 3.3 Route Loaders

```javascript
// Route Data Loaders
const dashboardLoader = async ({ request }) => {
  const user = await getCurrentUser();
  const progress = await getUserProgress(user.id);
  const nextSession = await getNextSession(user.id);
  const recentSessions = await getRecentSessions(user.id, 5);
  
  return {
    user,
    progress,
    nextSession,
    recentSessions
  };
};

const curriculumLoader = async () => {
  const modules = await getModulesWithProgress();
  return { modules };
};

const moduleLoader = async ({ params }) => {
  const moduleId = params.moduleId;
  const module = await getModule(moduleId);
  const sessions = await getModuleSessions(moduleId);
  const progress = await getModuleProgress(moduleId);
  
  return { module, sessions, progress };
};

const sessionLoader = async ({ params }) => {
  const sessionId = params.sessionId;
  const session = await getSession(sessionId);
  const module = await getModule(session.moduleId);
  
  return { session, module };
};
```

---

## 4. State Management

### 4.1 Global State Structure (Zustand)

```javascript
// Store: User
const useUserStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await authService.login(email, password);
      set({ user, isAuthenticated: true, isLoading: false });
      return user;
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },
  
  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false });
  },
  
  updateProfile: async (data) => {
    const updated = await userService.updateProfile(get().user.id, data);
    set({ user: updated });
    return updated;
  }
}));

// Store: Hardware
const useHardwareStore = create((set, get) => ({
  isConfigured: false,
  wheel: null,
  settings: null,
  
  configure: async (settings) => {
    await hardwareService.saveConfiguration(settings);
    set({ isConfigured: true, settings });
  },
  
  getConfiguration: () => {
    return get().settings;
  }
}));

// Store: Curriculum
const useCurriculumStore = create((set, get) => ({
  modules: [],
  currentModule: null,
  currentSession: null,
  
  setModules: (modules) => set({ modules }),
  setCurrentModule: (moduleId) => {
    const module = get().modules.find(m => m.id === moduleId);
    set({ currentModule: module });
  },
  
  getNextSession: () => {
    const { modules } = get();
    // Find first incomplete session
    for (const module of modules) {
      const next = module.sessions.find(s => s.status === 'available');
      if (next) return { module, session: next };
    }
    return null;
  }
}));

// Store: Session
const useSessionStore = create((set, get) => ({
  activeSession: null,
  telemetry: [],
  metrics: {},
  coachingCues: [],
  isActive: false,
  
  startSession: async (sessionId) => {
    const session = await sessionService.start(sessionId);
    set({ 
      activeSession: session, 
      isActive: true,
      telemetry: [],
      metrics: {}
    });
    return session;
  },
  
  endSession: async () => {
    const { activeSession, metrics } = get();
    const result = await sessionService.end(activeSession.id, metrics);
    set({ 
      activeSession: null, 
      isActive: false,
      telemetry: [],
      metrics: {}
    });
    return result;
  },
  
  updateTelemetry: (data) => {
    set((state) => ({
      telemetry: [...state.telemetry, data]
    }));
    // Process metrics
    get().processMetrics(data);
  },
  
  processMetrics: (data) => {
    const { metrics } = get();
    // Update traffic light metrics
    // Simplified example
    const updatedMetrics = {
      ...metrics,
      speed: data.speed,
      throttle: data.throttle,
      brake: data.brake,
      steering: data.steerAngle,
      // Compute traffic lights
      trafficLights: {
        apexSpeed: data.speed > 45 ? 'green' : data.speed > 38 ? 'yellow' : 'red',
        exitSpeed: data.speed > 65 ? 'green' : data.speed > 55 ? 'yellow' : 'red',
        // ... more metrics
      }
    };
    set({ metrics: updatedMetrics });
  },
  
  addCoachingCue: (cue) => {
    set((state) => ({
      coachingCues: [...state.coachingCues, {
        ...cue,
        timestamp: Date.now()
      }]
    }));
  }
}));

// Store: Progress
const useProgressStore = create((set, get) => ({
  overallProgress: 0,
  moduleProgress: {},
  sessionProgress: {},
  achievements: [],
  
  updateProgress: async (sessionId, metrics) => {
    const progress = await progressService.update(sessionId, metrics);
    set({
      overallProgress: progress.overall,
      moduleProgress: progress.modules,
      sessionProgress: progress.sessions
    });
    return progress;
  },
  
  unlockAchievement: (achievement) => {
    set((state) => ({
      achievements: [...state.achievements, achievement]
    }));
  }
}));
```

### 4.2 Context Providers

```javascript
// Auth Context
const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check auth state on mount
    auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
  }, []);
  
  const value = {
    user,
    loading,
    login: auth.login,
    logout: auth.logout,
    register: auth.register
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Telemetry Context
const TelemetryContext = createContext(null);

const TelemetryProvider = ({ children }) => {
  const [connection, setConnection] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [telemetry, setTelemetry] = useState(null);
  
  const connect = (sessionId) => {
    const socket = io(process.env.WS_URL, {
      query: { sessionId }
    });
    
    socket.on('connect', () => setIsConnected(true));
    socket.on('telemetry', (data) => setTelemetry(data));
    socket.on('coaching', (cue) => {
      // Handle coaching cue
    });
    socket.on('disconnect', () => setIsConnected(false));
    
    setConnection(socket);
    return socket;
  };
  
  const disconnect = () => {
    if (connection) {
      connection.disconnect();
      setConnection(null);
      setIsConnected(false);
    }
  };
  
  const value = {
    connection,
    isConnected,
    telemetry,
    connect,
    disconnect
  };
  
  return (
    <TelemetryContext.Provider value={value}>
      {children}
    </TelemetryContext.Provider>
  );
};

// Progress Context
const ProgressContext = createContext(null);

const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState({
    overall: 0,
    modules: {},
    sessions: {}
  });
  
  const updateProgress = useCallback(async (sessionId, metrics) => {
    const updated = await progressService.update(sessionId, metrics);
    setProgress(updated);
    return updated;
  }, []);
  
  const value = {
    progress,
    updateProgress,
    getModuleProgress: (moduleId) => progress.modules[moduleId],
    getSessionProgress: (sessionId) => progress.sessions[sessionId]
  };
  
  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};
```

---

## 5. Layout Components

### 5.1 App Shell

```jsx
// AppShell.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { SessionOverlay } from './SessionOverlay';
import { useSessionStore } from '../stores/sessionStore';
import { useMediaQuery } from '../hooks/useMediaQuery';

export const AppShell = () => {
  const { isActive } = useSessionStore();
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return (
    <div className="app-shell min-h-screen bg-background">
      <Header />
      
      <main className={`app-main ${isActive ? 'session-active' : ''}`}>
        <Outlet />
      </main>
      
      {isActive && <SessionOverlay />}
      
      {isMobile && <MobileNav />}
    </div>
  );
};
```

### 5.2 Header Component

```jsx
// Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { ProgressIndicator } from './ProgressIndicator';
import { UserMenu } from './UserMenu';
import { useAuth } from '../contexts/AuthContext';
import { useProgressStore } from '../stores/progressStore';

export const Header = () => {
  const { user } = useAuth();
  const { overallProgress } = useProgressStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="header fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <Logo variant="compact" />
          <span className="text-xl font-bold text-text-primary hidden sm:inline">
            APEX
          </span>
        </Link>
        
        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/" 
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            Dashboard
          </Link>
          <Link 
            to="/curriculum" 
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            Curriculum
          </Link>
          <Link 
            to="/progress" 
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            Progress
          </Link>
        </nav>
        
        {/* Progress + User */}
        <div className="flex items-center gap-4">
          <ProgressIndicator progress={overallProgress} />
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface-highlight transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              {user?.displayName?.[0] || 'U'}
            </div>
            <span className="hidden sm:inline text-text-secondary">
              {user?.displayName || 'User'}
            </span>
          </button>
          
          {isMenuOpen && <UserMenu onClose={() => setIsMenuOpen(false)} />}
        </div>
      </div>
    </header>
  );
};
```

### 5.3 Progress Indicator

```jsx
// ProgressIndicator.jsx
import React from 'react';

export const ProgressIndicator = ({ progress = 0 }) => {
  const percentage = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className="flex items-center gap-3" title={`${percentage}% complete`}>
      <span className="text-sm text-text-secondary hidden sm:inline">
        {percentage}%
      </span>
      <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
```

### 5.4 Mobile Navigation

```jsx
// MobileNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, BookOpenIcon, ChartBarIcon, UserIcon } from '@heroicons/react/24/outline';

export const MobileNav = () => {
  const navItems = [
    { to: '/', icon: HomeIcon, label: 'Home' },
    { to: '/curriculum', icon: BookOpenIcon, label: 'Learn' },
    { to: '/progress', icon: ChartBarIcon, label: 'Stats' },
    { to: '/profile', icon: UserIcon, label: 'Profile' }
  ];
  
  return (
    <nav className="mobile-nav fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border md:hidden">
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `
              flex flex-col items-center gap-0.5 px-3 py-1.5 transition-colors
              ${isActive ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}
            `}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
```

### 5.5 Session Overlay

```jsx
// SessionOverlay.jsx
import React, { useState, useEffect } from 'react';
import { useSessionStore } from '../stores/sessionStore';
import { TrafficLightGrid } from './TrafficLightGrid';
import { AudioCoachingIndicator } from './AudioCoachingIndicator';
import { TelemetryDisplay } from './TelemetryDisplay';

export const SessionOverlay = () => {
  const { 
    activeSession, 
    metrics, 
    telemetry, 
    coachingCues, 
    endSession 
  } = useSessionStore();
  
  const [isExpanded, setIsExpanded] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  
  // Timer
  useEffect(() => {
    if (!activeSession) return;
    const interval = setInterval(() => {
      setElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  if (!activeSession) return null;
  
  return (
    <div className={`
      session-overlay fixed z-40 transition-all duration-300
      ${isExpanded ? 'bottom-0 right-0 w-96 h-auto' : 'bottom-4 right-4 w-72'}
    `}>
      <div className="bg-surface border border-border rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div 
          className="flex items-center justify-between p-3 bg-surface-highlight cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">
              🏁 {activeSession.title}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-secondary font-mono">
              {formatTime(elapsed)}
            </span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="text-text-secondary hover:text-text-primary"
            >
              {isExpanded ? '▼' : '▲'}
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className={`p-4 ${isExpanded ? 'block' : 'hidden'}`}>
          {/* Car & Track Info */}
          <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
            <span>🚗 {activeSession.car}</span>
            <span>🛤️ {activeSession.track}</span>
          </div>
          
          {/* Traffic Lights */}
          <TrafficLightGrid metrics={metrics.trafficLights || {}} />
          
          {/* Telemetry */}
          <TelemetryDisplay data={telemetry} compact />
          
          {/* Coaching Cue */}
          {coachingCues.length > 0 && (
            <div className="mt-3 p-3 bg-background rounded-lg border border-border">
              <div className="flex items-start gap-2">
                <span className="text-lg">🎙</span>
                <p className="text-sm text-text-primary">
                  {coachingCues[coachingCues.length - 1].message}
                </p>
              </div>
            </div>
          )}
          
          {/* Audio Control */}
          <AudioCoachingIndicator />
          
          {/* End Session */}
          <button
            onClick={endSession}
            className="mt-3 w-full py-2 text-center text-sm font-medium text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            ⏹ End Session
          </button>
        </div>
      </div>
    </div>
  );
};
```

---

## 6. Core UI Components

### 6.1 Traffic Light Grid

```jsx
// TrafficLightGrid.jsx
import React from 'react';
import { TrafficLight } from './TrafficLight';

export const TrafficLightGrid = ({ metrics = {}, compact = false }) => {
  const items = [
    { key: 'apexSpeed', label: 'Apex Speed', value: metrics.apexSpeed, suffix: 'MPH' },
    { key: 'exitSpeed', label: 'Exit Speed', value: metrics.exitSpeed, suffix: 'MPH' },
    { key: 'brakePoint', label: 'Brake Point', value: metrics.brakePoint, suffix: '' },
    { key: 'throttleSmoothness', label: 'Smoothness', value: metrics.throttleSmoothness, suffix: '%' },
    { key: 'lineConsistency', label: 'Line', value: metrics.lineConsistency, suffix: '' },
    { key: 'steeringSmoothness', label: 'Steering', value: metrics.steeringSmoothness, suffix: '' }
  ];
  
  const gridClass = compact 
    ? 'grid grid-cols-3 gap-1.5' 
    : 'grid grid-cols-2 gap-2';
  
  return (
    <div className={gridClass}>
      {items.map(({ key, label, value, suffix }) => (
        <TrafficLight
          key={key}
          label={label}
          status={value || 'none'}
          value={value}
          suffix={suffix}
          compact={compact}
        />
      ))}
    </div>
  );
};
```

### 6.2 Traffic Light Component

```jsx
// TrafficLight.jsx
import React from 'react';

const STATUS_COLORS = {
  green: {
    bg: 'bg-green-500/20',
    dot: 'bg-green-500',
    text: 'text-green-500',
    label: 'Good'
  },
  yellow: {
    bg: 'bg-yellow-500/20',
    dot: 'bg-yellow-500',
    text: 'text-yellow-500',
    label: 'Needs Work'
  },
  red: {
    bg: 'bg-red-500/20',
    dot: 'bg-red-500',
    text: 'text-red-500',
    label: 'Needs Focus'
  },
  none: {
    bg: 'bg-surface-highlight',
    dot: 'bg-border',
    text: 'text-text-muted',
    label: 'Pending'
  }
};

export const TrafficLight = ({ 
  label, 
  status = 'none', 
  value, 
  suffix = '',
  compact = false 
}) => {
  const colors = STATUS_COLORS[status] || STATUS_COLORS.none;
  
  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 p-1.5 rounded ${colors.bg}`}>
        <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
        <span className="text-xs text-text-secondary">{label}</span>
        {value && (
          <span className={`text-xs font-medium ${colors.text}`}>
            {typeof value === 'number' ? Math.round(value) : value}
            {suffix}
          </span>
        )}
      </div>
    );
  }
  
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg ${colors.bg}`}>
      <div className={`w-3 h-3 rounded-full ${colors.dot} flex-shrink-0`} />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-text-secondary">{label}</div>
        {value && (
          <div className={`text-lg font-bold ${colors.text}`}>
            {typeof value === 'number' ? Math.round(value) : value}
            {suffix}
          </div>
        )}
      </div>
      <div className={`text-xs font-medium ${colors.text}`}>
        {colors.label}
      </div>
    </div>
  );
};
```

### 6.3 Telemetry Display

```jsx
// TelemetryDisplay.jsx
import React from 'react';

export const TelemetryDisplay = ({ data = {}, compact = false }) => {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="text-center text-text-muted text-sm py-4">
        Waiting for telemetry...
      </div>
    );
  }
  
  return (
    <div className={compact ? 'grid grid-cols-3 gap-1.5' : 'grid grid-cols-4 gap-2'}>
      <TelemetryMetric label="Speed" value={data.speed || 0} unit="MPH" compact={compact} />
      <TelemetryMetric label="RPM" value={data.rpm || 0} unit="" compact={compact} format="number" />
      <TelemetryMetric label="Throttle" value={(data.throttle || 0) * 100} unit="%" compact={compact} />
      <TelemetryMetric label="Brake" value={(data.brake || 0) * 100} unit="%" compact={compact} />
      {!compact && (
        <>
          <TelemetryMetric label="Steering" value={data.steerAngle || 0} unit="°" compact={compact} />
          <TelemetryMetric label="Gear" value={data.gear || 0} unit="" compact={compact} />
        </>
      )}
    </div>
  );
};

const TelemetryMetric = ({ label, value, unit, compact, format = 'decimal' }) => {
  const displayValue = format === 'number' 
    ? Math.round(value).toLocaleString()
    : typeof value === 'number' ? Math.round(value) : value;
  
  return (
    <div className={`text-center ${compact ? 'p-1' : 'p-2'} bg-background rounded-lg border border-border`}>
      <div className={`font-mono font-bold text-text-primary ${compact ? 'text-sm' : 'text-xl'}`}>
        {displayValue}
        {unit && <span className="text-text-muted text-xs ml-0.5">{unit}</span>}
      </div>
      <div className={`text-text-muted ${compact ? 'text-[10px]' : 'text-xs'}`}>
        {label}
      </div>
    </div>
  );
};
```

### 6.4 Audio Coaching Indicator

```jsx
// AudioCoachingIndicator.jsx
import React, { useState, useEffect } from 'react';
import { useAudioStore } from '../stores/audioStore';

export const AudioCoachingIndicator = () => {
  const { isEnabled, isPlaying, currentCue, toggleEnabled } = useAudioStore();
  const [volume, setVolume] = useState(80);
  
  return (
    <div className="flex items-center gap-3 p-2 bg-background rounded-lg border border-border">
      <button
        onClick={toggleEnabled}
        className={`p-2 rounded-lg transition-colors ${
          isEnabled ? 'text-primary hover:bg-primary/10' : 'text-text-muted hover:bg-surface-highlight'
        }`}
        title={isEnabled ? 'Audio coaching on' : 'Audio coaching off'}
      >
        {isEnabled ? '🔊' : '🔇'}
      </button>
      
      {isEnabled && (
        <>
          <div className="flex-1">
            <div className="text-xs text-text-secondary">
              {isPlaying ? '🎙 Speaking...' : currentCue ? 'Ready' : 'Listening...'}
            </div>
            {currentCue && (
              <div className="text-xs text-text-primary truncate">
                {currentCue.message}
              </div>
            )}
          </div>
          
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setVolume(val);
              useAudioStore.getState().setVolume(val);
            }}
            className="w-16 accent-primary"
          />
        </>
      )}
    </div>
  );
};
```

---

## 7. Hooks

### 7.1 Custom Hooks

```javascript
// hooks/useTelemetry.js
import { useContext, useEffect, useState } from 'react';
import { TelemetryContext } from '../contexts/TelemetryContext';

export const useTelemetry = (sessionId) => {
  const { connect, disconnect, isConnected, telemetry } = useContext(TelemetryContext);
  
  useEffect(() => {
    if (sessionId) {
      connect(sessionId);
      return () => disconnect();
    }
  }, [sessionId]);
  
  return { isConnected, telemetry };
};

// hooks/useSession.js
import { useEffect } from 'react';
import { useSessionStore } from '../stores/sessionStore';
import { useTelemetry } from './useTelemetry';

export const useSession = (sessionId) => {
  const { 
    activeSession, 
    isActive, 
    metrics, 
    coachingCues, 
    startSession, 
    endSession, 
    updateTelemetry 
  } = useSessionStore();
  
  const { isConnected, telemetry } = useTelemetry(sessionId);
  
  // Update telemetry when received
  useEffect(() => {
    if (telemetry && isActive) {
      updateTelemetry(telemetry);
    }
  }, [telemetry, isActive]);
  
  return {
    session: activeSession,
    isActive,
    isConnected,
    metrics,
    coachingCues,
    startSession,
    endSession
  };
};

// hooks/useProgress.js
import { useContext } from 'react';
import { ProgressContext } from '../contexts/ProgressContext';

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

// hooks/useMediaQuery.js
import { useState, useEffect } from 'react';

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);
  
  useEffect(() => {
    const media = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    
    setMatches(media.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, [query]);
  
  return matches;
};

// hooks/useAudio.js
import { useAudioStore } from '../stores/audioStore';

export const useAudio = () => {
  const { 
    isEnabled, 
    isPlaying, 
    currentCue, 
    volume, 
    playCue, 
    stopCue, 
    toggleEnabled,
    setVolume
  } = useAudioStore();
  
  return {
    isEnabled,
    isPlaying,
    currentCue,
    volume,
    playCue,
    stopCue,
    toggleEnabled,
    setVolume
  };
};
```

---

## 8. Service Workers & PWA

### 8.1 Service Worker Configuration

```javascript
// service-worker.js
const CACHE_NAME = 'apex-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/static/js/main.js',
  '/static/css/main.css',
  '/assets/logo.svg',
  '/assets/audio/cues/'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
  );
  self.skipWaiting();
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Skip telemetry and API requests
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/ws/')) {
    return fetch(event.request);
  }
  
  event.respondWith(
    caches.match(event.request)
      .then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            // Cache successful responses
            if (response.ok && event.request.method === 'GET') {
              const clone = response.clone();
              caches.open(CACHE_NAME)
                .then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => {
            // Fallback for offline
            return caches.match('/offline.html');
          });
      })
  );
});
```

### 8.2 Manifest Configuration

```json
{
  "name": "APEX - Simracing Coach",
  "short_name": "APEX",
  "description": "Learn race driving with structured coaching",
  "start_url": "/",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#0A0A0F",
  "theme_color": "#E8102C",
  "categories": ["sports", "games", "education"],
  "icons": [
    {
      "src": "/icons/icon-72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-152.png",
      "sizes": "152x152",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "screenshots": [
    {
      "src": "/screenshots/dashboard.png",
      "sizes": "1280x720",
      "type": "image/png",
      "form_factor": "wide"
    },
    {
      "src": "/screenshots/mobile.png",
      "sizes": "375x812",
      "type": "image/png",
      "form_factor": "narrow"
    }
  ],
  "related_applications": [],
  "prefer_related_applications": false
}
```

---

## 9. Build & Deployment

### 9.1 Build Configuration

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt'],
      manifest: {
        name: 'APEX - Simracing Coach',
        short_name: 'APEX',
        theme_color: '#E8102C',
        background_color: '#0A0A0F',
        display: 'standalone'
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,mp3}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.apexcoach\.com\/api\/.*/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 300
              }
            }
          },
          {
            urlPattern: /.*\.(mp3|wav|ogg)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio-cache',
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 604800 // 7 days
              }
            }
          }
        ]
      }
    })
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      '/ws': {
        target: 'ws://localhost:3001',
        ws: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['@heroicons/react', '@radix-ui/react-dialog'],
          state: ['zustand']
        }
      }
    }
  }
});
```

### 9.2 Environment Configuration

```javascript
// .env.production
VITE_API_URL=https://api.apexcoach.com
VITE_WS_URL=wss://api.apexcoach.com
VITE_FORZA_UDP_PORT=9999
VITE_ANALYTICS_ENABLED=true
VITE_SENTRY_DSN=https://sentry.apexcoach.com

// .env.development
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3001
VITE_FORZA_UDP_PORT=9999
VITE_ANALYTICS_ENABLED=false
VITE_SENTRY_DSN=
```

---

## 10. Performance Considerations

### 10.1 Performance Targets

| Metric | Target |
|--------|--------|
| **First Contentful Paint** | < 1.5s |
| **Largest Contentful Paint** | < 2.5s |
| **Time to Interactive** | < 3.0s |
| **First Input Delay** | < 100ms |
| **Cumulative Layout Shift** | < 0.1 |
| **Initial Bundle Size** | < 200KB |

### 10.2 Optimization Strategies

```javascript
// Code Splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Curriculum = lazy(() => import('./pages/Curriculum'));
const SessionGuide = lazy(() => import('./pages/SessionGuide'));
const Progress = lazy(() => import('./pages/Progress'));
const Profile = lazy(() => import('./pages/Profile'));

// Route-based lazy loading
<Routes>
  <Route path="/" element={<Suspense fallback={<LoadingSpinner />}><Dashboard /></Suspense>} />
  <Route path="/curriculum/*" element={<Suspense fallback={<LoadingSpinner />}><Curriculum /></Suspense>} />
  <Route path="/session/*" element={<Suspense fallback={<LoadingSpinner />}><SessionGuide /></Suspense>} />
  <Route path="/progress" element={<Suspense fallback={<LoadingSpinner />}><Progress /></Suspense>} />
  <Route path="/profile" element={<Suspense fallback={<LoadingSpinner />}><Profile /></Suspense>} />
</Routes>
```

---

## 11. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Aug 4, 2026 | Initial APP_SHELL.md created |

---

## 12. Approval

**Product Owner:** _________________  
**Tech Lead:** _________________  
**Lead Developer:** _________________  

**Date of Approval:** _________________

---

*This Application Shell document serves as the architectural foundation for APEX development. Any deviations from this document must be documented and approved by the Tech Lead and Product Owner.*