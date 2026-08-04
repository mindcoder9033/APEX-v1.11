Excellent choice. A mobile-first progressive web app ensures that APEX is accessible everywhere—on the desktop while racing, and on mobile for review, planning, and motivation. This creates a seamless experience that keeps users engaged with their learning journey.

Now that I have a complete understanding of your design preferences, I'll create a comprehensive DESIGN.md document.

Here's a summary of the design decisions we've made:

| Aspect | Your Choice | Rationale |
|--------|-------------|-----------|
| **Visual Design Theme** | A) Dark & Immersive (Sim Racing Aesthetic) | Creates a serious, immersive racing atmosphere that reduces eye strain |
| **Dashboard Layout** | A) "Next Session" Focused (Action-Oriented) | Reduces decision fatigue, creates a clear path forward |
| **Session Guide** | A) Minimal Overlay Mode (Immersive Driving Focus) | Maximizes driving focus, audio coaching as primary feedback |
| **Progression Visualization** | D) Hybrid: Circuit View with Grid Drill-Down | Immersive motivation + functional detail when needed |
| **Traffic Light Metrics** | A) Simple Indicator Grid (Dashboard Style) | Clear, instant feedback, easy to understand |
| **Audio Coaching** | A) Professional Instructor Voice (Calm, Authoritative) | Builds trust and credibility, clear delivery |
| **Mobile Experience** | A) Mobile-First Progressive Web App (Full Experience) | Seamless access everywhere, complete experience |

---

# APEX Product Design Document (DESIGN.md)

**Version:** 1.0  
**Date:** August 4, 2026  
**Product:** APEX - Simracing Coach Webapp  
**Document Type:** Product Design Document  
**PRD Reference:** APEX PRD V3.0  
**TRD Reference:** APEX TRD V1.0

---

## 1. Design Philosophy

### 1.1 Core Principles

| Principle | Description | Application |
|-----------|-------------|-------------|
| **Immersion Through Simplicity** | Create a racing atmosphere without visual clutter | Dark theme, focus on essential elements, racing-inspired visuals |
| **Clarity Over Complexity** | Beginners need clear, unambiguous guidance | Simple traffic light metrics, minimal overlay, professional audio coaching |
| **Progress as Motivation** | Visible progress drives continued engagement | Circuit view, session completion indicators, milestone celebrations |
| **Action-Oriented Design** | Reduce friction between opening the app and starting a session | Dashboard focused on "Next Session," large CTA buttons |
| **Consistency Builds Trust** | Predictable patterns reduce cognitive load | Consistent UI patterns, predictable color coding, reliable coaching |

### 1.2 Brand Personality

**APEX is:**
- **Professional** - Like a real racing instructor
- **Focused** - No distractions, clear purpose
- **Supportive** - Encouraging without being pandering
- **High-Performance** - Serious about skill development
- **Accessible** - Approachable for beginners

**APEX is NOT:**
- Flashy or gimmicky
- Overwhelming or complicated
- Casual or game-like
- Cold or impersonal

---

## 2. Visual Design System

### 2.1 Color Palette

#### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **APEX Red** | `#E8102C` | Primary accent, CTAs, progress indicators, brand |
| **APEX Red Dark** | `#B00C22` | Hover states, secondary accent |
| **APEX Red Glow** | `rgba(232, 16, 44, 0.3)` | Glow effects, selection states |

#### Neutral Colors (Dark Theme)

| Name | Hex | Usage |
|------|-----|-------|
| **Background** | `#0A0A0F` | Primary background |
| **Surface** | `#14141C` | Cards, panels, elevated surfaces |
| **Surface Elevated** | `#1C1C28` | Hover states, active elements |
| **Surface Highlight** | `#282838` | Selected items, active states |
| **Border** | `#2A2A3A` | Borders, dividers |
| **Text Primary** | `#F0F0F5` | Primary text |
| **Text Secondary** | `#A0A0B8` | Secondary text, labels, hints |
| **Text Muted** | `#606078` | Disabled text, placeholders |

#### Traffic Light Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success (Green)** | `#00E868` | "Green" traffic light, session completion, achievements |
| **Green Dark** | `#00B850` | Hover states, secondary green |
| **Warning (Yellow)** | `#E8C800` | "Yellow" traffic light, caution, needs attention |
| **Yellow Dark** | `#B89800` | Hover states, secondary yellow |
| **Danger (Red)** | `#E83030` | "Red" traffic light, critical errors, off-track |
| **Red Dark** | `#B82020` | Hover states, secondary red |

#### Status Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Completed** | `#00E868` | Module/session completed |
| **In Progress** | `#E8C800` | Module/session in progress |
| **Locked** | `#2A2A3A` | Module/session locked |
| **Available** | `#F0F0F5` | Module/session available to start |

### 2.2 Typography

#### Font Family

```css
/* Primary Font: Inter - Clean, modern, highly readable */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

/* Racing Numbers Font: Seven Segment for telemetry displays */
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&display=swap');
```

#### Type Scale

| Name | Size | Weight | Line Height | Usage |
|------|------|--------|-------------|-------|
| **H1** | 40px | 800 | 48px | Page titles, hero text |
| **H2** | 32px | 700 | 40px | Section headers, module titles |
| **H3** | 24px | 600 | 32px | Card titles, session titles |
| **H4** | 20px | 600 | 28px | Subsection headers, metric labels |
| **Body Large** | 18px | 400 | 28px | Body text, descriptions |
| **Body** | 16px | 400 | 24px | Standard body text |
| **Body Small** | 14px | 400 | 20px | Labels, captions, hints |
| **Body XS** | 12px | 400 | 16px | Tiny text, metadata |
| **Telemetry** | 36px | 800 | 40px | Speed, RPM, gear display |

#### Typography Examples

```
// Headers
h1: "Master the Art of Race Driving"
h2: "Module 2: The Three Basics"
h3: "Throttle Application"

// Body
body: "Squeeze the throttle gradually. Feel the car rotate and grip."

// Telemetry
telemetry: "78" (speed in MPH)
telemetry: "5,200" (RPM)
telemetry: "3" (gear)
```

### 2.3 Spacing & Layout

#### Spacing System (8px Grid)

| Scale | Value | Usage |
|-------|-------|-------|
| **XS** | 4px | Icon spacing, small gaps |
| **S** | 8px | Compact spacing, inline elements |
| **M** | 16px | Standard spacing, between elements |
| **L** | 24px | Section spacing, card padding |
| **XL** | 32px | Major sections, between modules |
| **XXL** | 48px | Page margins, hero spacing |
| **XXXL** | 64px | Large section spacing |

#### Layout Grid

```
Desktop (1280px+):
┌─────────────────────────────────────────────────────┐
│  Container: 1280px max, centered                   │
│  Padding: 24px (sides)                             │
│  Columns: 12                                       │
│  Gutter: 24px                                      │
└─────────────────────────────────────────────────────┘

Tablet (768px - 1279px):
┌─────────────────────────────────────────────────────┐
│  Container: 100% width                             │
│  Padding: 20px                                     │
│  Columns: 8                                        │
│  Gutter: 20px                                      │
└─────────────────────────────────────────────────────┘

Mobile (<768px):
┌─────────────────────────────────────────────────────┐
│  Container: 100% width                             │
│  Padding: 16px                                     │
│  Columns: 4                                        │
│  Gutter: 16px                                      │
└─────────────────────────────────────────────────────┘
```

### 2.4 Iconography

#### Icon Set

| Icon | Name | Usage |
|------|------|-------|
| 🏁 | Flag | Racing, sessions |
| 📊 | Chart | Analytics, metrics |
| 🎯 | Target | Goals, objectives |
| 🏆 | Trophy | Achievements, completions |
| ⏱️ | Timer | Session timer, lap times |
| 🚗 | Car | Vehicle selection |
| 🛤️ | Track | Track selection |
| 🔊 | Speaker | Audio coaching |
| 📱 | Mobile | Mobile views |
| 🔒 | Lock | Locked modules |

#### Icon Style

- **Line-style icons** (2px stroke)
- **Consistent styling** across all icons
- **Color-coded** to match status (green/yellow/red)
- **Accessible** - includes aria-labels

```css
/* Icon component example */
.icon {
  width: 24px;
  height: 24px;
  stroke: currentColor;
  stroke-width: 2px;
  fill: none;
  display: inline-block;
  flex-shrink: 0;
}
```

---

## 3. Component Library

### 3.1 Buttons

#### Button Variants

| Variant | Use | Example |
|---------|-----|---------|
| **Primary** | Main CTAs, important actions | "Start Session" |
| **Secondary** | Secondary actions | "View Details" |
| **Ghost** | Tertiary actions, navigation | "View All" |
| **Danger** | Destructive actions | "End Session" |
| **Success** | Completion states | "Continue" |

#### Button Specifications

```css
/* Primary Button */
.btn-primary {
  background: #E8102C;
  color: #FFFFFF;
  padding: 12px 32px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}

.btn-primary:hover {
  background: #B00C22;
  transform: translateY(-1px);
  box-shadow: 0 4px 24px rgba(232, 16, 44, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: none;
}

/* Example usage */
<button class="btn-primary btn-lg">
  🏁 Start Session
</button>
```

### 3.2 Cards

#### Card Specifications

```css
.card {
  background: #14141C;
  border: 1px solid #2A2A3A;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s ease;
}

.card:hover {
  border-color: #3A3A50;
  background: #1C1C28;
}

.card-active {
  border-color: #E8102C;
  box-shadow: 0 0 24px rgba(232, 16, 44, 0.1);
}

.card-completed {
  border-color: #00E868;
}

.card-locked {
  opacity: 0.5;
}
```

### 3.3 Traffic Light Indicators

#### Component Design

```css
/* Traffic Light Component */
.traffic-light {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px 4px 4px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.traffic-light .indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.traffic-light.green .indicator {
  background: #00E868;
  box-shadow: 0 0 12px rgba(0, 232, 104, 0.4);
}

.traffic-light.yellow .indicator {
  background: #E8C800;
  box-shadow: 0 0 12px rgba(232, 200, 0, 0.4);
}

.traffic-light.red .indicator {
  background: #E83030;
  box-shadow: 0 0 12px rgba(232, 48, 48, 0.4);
}
```

#### Traffic Light Grid

```
┌──────────────────────────────────────────────────────┐
│  Session Performance                               │
│                                                    │
│  ┌──────────────────────────────────────────────┐  │
│  │  Apex Speed  │  🟢  45 MPH   │  Goal: 45+   │  │
│  │  Exit Speed  │  🟡  62 MPH   │  Goal: 65+   │  │
│  │  Brake Point │  🟢  Good     │  Consistent  │  │
│  │  Smoothness  │  🟡  78%      │  Goal: 80%+  │  │
│  └──────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

### 3.4 Progress Indicators

#### Curriculum Progress

```css
/* Module Progress Bar */
.progress-bar {
  width: 100%;
  height: 6px;
  background: #2A2A3A;
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #E8102C, #FF6B35);
  border-radius: 3px;
  transition: width 0.5s ease;
}

/* Circular Progress (for individual metrics) */
.progress-ring {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  position: relative;
}

.progress-ring svg {
  transform: rotate(-90deg);
}

.progress-ring .ring-bg {
  fill: none;
  stroke: #2A2A3A;
  stroke-width: 4;
}

.progress-ring .ring-fill {
  fill: none;
  stroke: #E8102C;
  stroke-width: 4;
  stroke-linecap: round;
  transition: stroke-dasharray 0.5s ease;
}
```

### 3.5 Module & Session Cards

#### Module Card (Circuit View)

```
┌─────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────┐│
│  │  🏁  Module 2: The Three Basics               ││
│  │  📅 45 days  📚 18 sessions                    ││
│  │  ████████████░░░░░░░░  65% complete           ││
│  │                                                  ││
│  │  🔓 Sessions: 12/18 completed                   ││
│  │  ⏱️ Next: "Throttle Application"               ││
│  └─────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘
```

#### Session Card (Grid View)

```
┌─────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────┐│
│  │  2.6  Throttle Application                     ││
│  │  🚗 Mazda MX-5 Miata 1994                     ││
│  │  🛤️ Maple Valley - Short                      ││
│  │  ⏱️ 45 min                                     ││
│  │                                                  ││
│  │  🟢  Apex Speed  │  🟡  Exit Speed            ││
│  │  🟢  Brake Point │  🟡  Smoothness            ││
│  │                                                  ││
│  │  [ Start Session ]   [ View Details ]          ││
│  └─────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘
```

---

## 4. Page Designs

### 4.1 Dashboard (Home)

#### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  APEX  │  Curriculum  │  Progress  │  Settings  │  👤  User   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  🏁  Continue Your Journey                                ││
│  │  Module 2: The Three Basics                               ││
│  │  Session 2.6: Throttle Application                       ││
│  │  🚗 Mazda MX-5 Miata 1994  │  🛤️ Maple Valley - Short   ││
│  │  ⏱️ 45 min  │  📊 65% complete                          ││
│  │                                                             ││
│  │  ┌───────────────────────────────────────────────────────┐ ││
│  │  │       [ 🏁 Start Session ]                          │ ││
│  │  └───────────────────────────────────────────────────────┘ ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌───────────────────────────────┐  ┌──────────────────────────┐│
│  │  Your Progress                │  │  Session Stats           ││
│  │                               │  │                          ││
│  │  ██████████████░░░░░░░░  65% │  │  12  sessions completed  ││
│  │  16 Modules  │  230 Sessions │  │  08:24  total time       ││
│  │                               │  │  3.2s  improvement       ││
│  └───────────────────────────────┘  └──────────────────────────┘│
│                                                                 │
│  ┌───────────────────────────────┐  ┌──────────────────────────┐│
│  │  Recent Sessions              │  │  Quick Tips              ││
│  │                               │  │                          ││
│  │  2.5  Exit Speed    🟢  Pass  │  │  💡 "Squeeze the throt- ││
│  │  2.4  Line Errors   🟡  Good  │  │  tle, don't stomp it."  ││
│  │  2.3  Brake Points  🟢  Pass  │  │                          ││
│  └───────────────────────────────┘  └──────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

#### Mobile Dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│  APEX  │  👤 User                                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  🏁 Continue Your Journey                                  ││
│  │  Session 2.6: Throttle Application                         ││
│  │  🚗 Mazda MX-5  │  🛤️ Maple Valley                      ││
│  │  ┌───────────────────────────────────────────────────────┐ ││
│  │  │  [ 🏁 Start ]                                       │ ││
│  │  └───────────────────────────────────────────────────────┘ ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Progress: ██████████████░░░░░░░░  65%                        │
│  12 sessions completed  │  08:24 total                        │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │  🏆 65%    │  │  📊 3.2s   │  │  📅 12/18  │          │
│  │  Complete   │  │  Improve    │  │  Sessions   │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 Curriculum View

#### Circuit View (Primary)

```
┌─────────────────────────────────────────────────────────────────┐
│  📚 Curriculum                    │  🏁 65% Complete          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    ┌───┐                                   ││
│  │              ┌─────│ 1 │─────┐                            ││
│  │              │     └───┘     │                            ││
│  │          ┌───┘               └───┐                       ││
│  │          │   ┌───┐              │                       ││
│  │          │   │ 2 │              │                       ││
│  │          │   └───┘              │                       ││
│  │  ┌───┐   │                      │                       ││
│  │  │16 │   │                      │   ┌───┐              ││
│  │  └───┘   │                      │   │ 3 │              ││
│  │          │   ┌───┐              │   └───┘              ││
│  │          │   │15 │              │                       ││
│  │          │   └───┘              │                       ││
│  │          └───┐               ┌───┘                       ││
│  │              │   ┌───┐       │                            ││
│  │              └───│14 │───────┘                            ││
│  │                  └───┘                                   ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Click a module to view sessions                               │
└─────────────────────────────────────────────────────────────────┘
```

#### Module Detail (Grid View)

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back to Curriculum    Module 2: The Three Basics           │
│  📅 45 days  │  📚 18 sessions  │  🏁 65% complete            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  2.1  Line Fundamentals         🟢  Completed  45 min     ││
│  │  2.2  Geometry of Corners       🟢  Completed  45 min     ││
│  │  2.3  Reference Points          🟢  Completed  45 min     ││
│  │  2.4  Common Line Errors        🟢  Completed  45 min     ││
│  │  2.5  Exit Speed - Theory       🟢  Completed  45 min     ││
│  │  2.6  Throttle Application      🟡  In Progress  45 min   ││
│  │  2.7  Cornering Balance         🔒  Locked      45 min   ││
│  │  2.8  Correcting Understeer     🔒  Locked      45 min   ││
│  │  2.9  Correcting Oversteer      🔒  Locked      45 min   ││
│  │  2.10 Braking - Theory          🔒  Locked      45 min   ││
│  │  ...                                                    ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### 4.3 Session Guide

#### Desktop Session View (Minimal Overlay)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                                                                 │
│              ┌─────────────────────────────────────┐          │
│              │  🏁  Session 2.6                   │          │
│              │  Throttle Application              │          │
│              │  ⏱️ 12:45/45:00                   │          │
│              │  🚗 Mazda MX-5 Miata 1994         │          │
│              │  🛤️ Maple Valley - Short          │          │
│              │                                     │          │
│              │  ┌───────────┐  ┌───────────┐      │          │
│              │  │  🟢 45    │  │  🟡 62    │      │          │
│              │  │ Apex      │  │ Exit      │      │          │
│              │  └───────────┘  └───────────┘      │          │
│              │  ┌───────────┐  ┌───────────┐      │          │
│              │  │  🟢 Good  │  │  🟡 78%   │      │          │
│              │  │ Brake     │  │ Smooth    │      │          │
│              │  └───────────┘  └───────────┘      │          │
│              │                                     │          │
│              │  🎙 "Squeeze the throttle..."       │          │
│              │                                     │          │
│              │  [ ⏹ End Session ]                 │          │
│              └─────────────────────────────────────┘          │
│                                                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Mobile Session View

```
┌─────────────────────────────────────────────────────────────────┐
│  ⏱️ 12:45                      🏁  Session 2.6               │
├─────────────────────────────────────────────────────────────────┤
│  Throttle Application                                          │
│  🚗 Mazda MX-5  │  🛤️ Maple Valley                         │
│                                                                 │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐                │
│  │  🟢 45    │  │  🟡 62    │  │  🟢 Good  │                │
│  │  Apex     │  │  Exit     │  │  Brake    │                │
│  └───────────┘  └───────────┘  └───────────┘                │
│                                                                 │
│  🎙 "Squeeze the throttle gradually..."                        │
│                                                                 │
│  [ ⏹ End Session ]                                             │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 Progress & Analytics

```
┌─────────────────────────────────────────────────────────────────┐
│  📊 Your Progress                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │   Overall Progress                                        ││
│  │  ████████████████████░░░░░░░░░░░░  65%                   ││
│  │  149/230 sessions completed  │  8.5/12 months            ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌───────────────────────────────────┐  ┌──────────────────────┐│
│  │  Improvement Trends              │  │  Key Metrics         ││
│  │                                   │  │                      ││
│  │  Speed (MPH)      ████████░░░   │  │  Apex Speed: 45 ↑   ││
│  │  Consistency      ██████░░░░░   │  │  Exit Speed: 62 ↑   ││
│  │  Brake Precision  ███████░░░░   │  │  Smoothness: 78% ↑  ││
│  │  Throttle Smooth  ██████░░░░░   │  │  Consistency: 85% ↑ ││
│  └───────────────────────────────────┘  └──────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Module Completion                                       ││
│  │  M1 ████████████████████ 100%                            ││
│  │  M2 ████████████░░░░░░░░  65%                            ││
│  │  M3 ████░░░░░░░░░░░░░░░░  20%                            ││
│  │  M4 ░░░░░░░░░░░░░░░░░░░░   0%                            ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Interaction Patterns

### 5.1 Session Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  START SESSION FLOW                                            │
│                                                                 │
│  1. User clicks "Start Session" on Dashboard                    │
│     ↓                                                          │
│  2. Modal confirms: Car, Track, Objective, Duration            │
│     ↓                                                          │
│  3. User clicks "Confirm Start"                                │
│     ↓                                                          │
│  4. Session Guide appears (minimal overlay)                    │
│     ↓                                                          │
│  5. Audio coaching begins                                       │
│     ↓                                                          │
│  6. Telemetry streaming begins                                 │
│     ↓                                                          │
│  7. Traffic lights update in real-time                         │
│     ↓                                                          │
│  8. User completes session or clicks "End Session"             │
│     ↓                                                          │
│  9. Session summary appears (traffic lights, stats, pass/fail) │
│     ↓                                                          │
│  10. User clicks "Continue" to return to dashboard             │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Navigation Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  NAVIGATION PATTERN                                           │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │  Dashboard  │→│  Curriculum  │→│  Progress   │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│                                                                 │
│  Dashboard:                                                    │
│  - Next session (primary action)                               │
│  - Quick stats                                                 │
│  - Recent sessions                                             │
│  - Quick tips                                                  │
│                                                                 │
│  Curriculum:                                                   │
│  - Circuit view (all modules)                                  │
│  - Module detail (sessions)                                    │
│  - Session detail                                              │
│                                                                 │
│  Progress:                                                     │
│  - Overall progress                                            │
│  - Improvement trends                                          │
│  - Key metrics                                                 │
│  - Module completion                                           │
└─────────────────────────────────────────────────────────────────┘
```

### 5.3 Audio Coaching Triggers

```
┌─────────────────────────────────────────────────────────────────┐
│  AUDIO COACHING TRIGGERS                                      │
│                                                                 │
│  SESSION START                                                 │
│  🎙 "Welcome to Session 2.6: Throttle Application."           │
│  🎙 "Your goal is to practice smooth throttle squeeze."       │
│                                                                 │
│  LINE TRACKING                                                 │
│  🎙 "Focus on your reference points."                          │
│  🎙 "Look to the apex."                                        │
│                                                                 │
│  BRAKING                                                       │
│  🎙 "Brake point approaching. Squeeze the pedal."             │
│  🎙 "Carry the brake into the corner."                        │
│                                                                 │
│  THROTTLE                                                      │
│  🎙 "Squeeze the throttle. Don't stomp it."                   │
│  🎙 "Unwind the wheel as you apply power."                    │
│                                                                 │
│  CAR CONTROL                                                   │
│  🎙 "Rear's coming out. Steer INTO the slide."                │
│  🎙 "Front's washing out. Try a little throttle lift."        │
│                                                                 │
│  SESSION END                                                   │
│  🎙 "Great job! Session completed."                           │
│  🎙 "Your results: 3 green, 2 yellow."                        │
│                                                                 │
│  ACHIEVEMENT                                                   │
│  🎙 "Achievement unlocked: Perfect Line."                     │
│  🎙 "5 sessions completed in a row. Keep it up!"              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Responsive Design

### 6.1 Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| **Mobile** | < 768px | 1-column, compact |
| **Tablet** | 768-1279px | 2-column, standard |
| **Desktop** | 1280+px | 3-column+, expanded |

### 6.2 Mobile Adaptations

| Element | Desktop | Mobile |
|---------|---------|--------|
| **Dashboard** | 3-column layout | 1-column, stacked |
| **Curriculum** | Circuit view + grid | Circuit view only (tap to expand) |
| **Session Guide** | Minimal overlay | Compact overlay |
| **Traffic Lights** | Grid with labels | Compact grid |
| **Navigation** | Top nav bar | Bottom nav bar |
| **Text** | Body 16px | Body 14px |

### 6.3 Mobile Navigation

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │  🏠     │  │  📚     │  │  📊     │  │  👤     │         │
│  │  Home   │  │  Learn  │  │  Stats  │  │  Profile│         │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 7. Accessibility

### 7.1 WCAG Compliance

| Guideline | Implementation |
|-----------|----------------|
| **Contrast** | All text meets WCAG AA (4.5:1 minimum) |
| **Keyboard Navigation** | Full keyboard support for all interactive elements |
| **Screen Reader** | ARIA labels, semantic HTML, proper heading hierarchy |
| **Color Blindness** | Traffic lights include text labels + shapes |
| **Font Size** | Minimum 16px body text, scalable |
| **Focus States** | Visible focus indicators for all interactive elements |

### 7.2 Color Blind Safe Design

```
Traffic Light Alternatives:
- Green: 🟢 "Apex Speed: 45" + ✓
- Yellow: 🟡 "Exit Speed: 62" + ⚠️
- Red: 🔴 "Brake Point: Inconsistent" + ✗
```

---

## 8. Animation & Motion

### 8.1 Micro-Interactions

| Element | Animation | Duration |
|---------|-----------|----------|
| **Button Hover** | Slight lift, shadow | 0.2s |
| **Card Hover** | Border color change, subtle lift | 0.2s |
| **Traffic Light Update** | Fade transition | 0.3s |
| **Page Transitions** | Fade in/out | 0.3s |
| **Session Start** | Fade in overlay | 0.4s |
| **Achievement Unlock** | Celebration pulse | 0.5s |

### 8.2 Loading States

```
┌─────────────────────────────────────────────────────────────────┐
│  LOADING STATES                                               │
│                                                                 │
│  Skeleton Loaders:                                             │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ████████████████████░░░░░  Loading...                    ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Spinner:                                                      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  [ ⟳ ]  Loading session...                                ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## 9. Design Assets

### 9.1 Logo

```
APEX Logo (SVG)
┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ██████████████████████████████████████████████████████  ││
│  │  ██  ████████████████████████████████████████████████  ██ ││
│  │  ██  ██  ████████████████████████████████████████  ██  ██ ││
│  │  ██  ██  ██  ██████████████████████████████████  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ████████████████████████████  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ██  ██████████████████████  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ██  ██  ████████████████  ██  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ██  ██  ██  APEX  ██  ██  ██  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ██  ██  ████████████████  ██  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ██  ██████████████████████  ██  ██  ██ ││
│  │  ██  ██  ██  ██  ████████████████████████████  ██  ██  ██ ││
│  │  ██  ██  ██  ██████████████████████████████████  ██  ██  ██ ││
│  │  ██  ██  ████████████████████████████████████████  ██  ██ ││
│  │  ██  ████████████████████████████████████████████████  ██ ││
│  │  ██████████████████████████████████████████████████████  ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Wordmark: "APEX" in bold, with a subtle racing red accent    │
│  Tagline: "Simracing Coach"                                    │
└─────────────────────────────────────────────────────────────────┘
```

### 9.2 Color Swatches

```
┌─────────────────────────────────────────────────────────────────┐
│  COLOR SWATCHES                                               │
│                                                                 │
│  ████████████████  ████████████████  ████████████████        │
│  #0A0A0F           #14141C           #1C1C28                 │
│  Background        Surface           Surface Elevated         │
│                                                                 │
│  ████████████████  ████████████████  ████████████████        │
│  #282838           #F0F0F5           #A0A0B8                 │
│  Surface Highlight  Text Primary      Text Secondary          │
│                                                                 │
│  ████████████████  ████████████████  ████████████████        │
│  #606078           #E8102C           #B00C22                 │
│  Text Muted         APEX Red         APEX Red Dark           │
│                                                                 │
│  ████████████████  ████████████████  ████████████████        │
│  #00E868           #E8C800           #E83030                 │
│  Green              Yellow            Red                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 10. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Aug 4, 2026 | Initial DESIGN.md created |

---

## 11. Approval

**Product Owner:** _________________  
**Lead Designer:** _________________  
**Development Lead:** _________________  

**Date of Approval:** _________________

---

*This Product Design Document serves as the visual and interaction design blueprint for APEX development. Any deviations from this document must be documented and approved by the Lead Designer and Product Owner.*