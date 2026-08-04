# APEX Technical Requirements Document (TRD)

**Version:** 1.0  
**Date:** August 4, 2026  
**Product:** APEX - Simracing Coach Webapp  
**Document Type:** Technical Requirements Document  
**PRD Reference:** APEX PRD V3.0

---

## 1. Executive Summary

APEX is a Progressive Web Application (PWA) that provides a structured, curriculum-based simracing coaching program. The application integrates with Forza Motorsport 2023's telemetry API to deliver real-time coaching, performance tracking, and progress management for beginner simracers using the Moza R3 wheel.

This document outlines the technical architecture, system components, APIs, data models, infrastructure requirements, and development considerations for building APEX.

---

## 2. Technical Architecture Overview

### 2.1 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │   Web App   │  │   PWA       │  │   Audio Processing      ││
│  │   (React)   │  │   Service   │  │   (Web Audio API)       ││
│  │             │  │   Worker    │  │                         ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API GATEWAY                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │   REST API  │  │  WebSocket  │  │   Telemetry Ingestion   ││
│  │             │  │  (Live)     │  │                         ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                       SERVICE LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │  Session    │  │  Coaching   │  │   Data Analysis         ││
│  │  Manager    │  │  Engine     │  │   Engine                ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │  Curriculum │  │  Progress   │  │   Telemetry             ││
│  │  Engine     │  │  Tracker    │  │   Processor             ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │  PostgreSQL │  │  Redis      │  │   Firebase Auth         ││
│  │  (Primary)  │  │  (Cache)    │  │   (User Mgmt)           ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│
│  │  S3/Cloud   │  │  Telemetry  │  │   Session Data          ││
│  │  Storage    │  │  Store      │  │   Store                 ││
│  └─────────────┘  └─────────────┘  └─────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL INTEGRATIONS                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │           Forza Motorsport 2023 Telemetry API              ││
│  │           (UDP Data-Out on XBOX)                           ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Frontend** | React 18+ with TypeScript | Component-based, strong typing, excellent ecosystem |
| **PWA** | Workbox + Service Workers | Offline support, installable experience |
| **State Management** | Zustand / Redux Toolkit | Predictable state, DevTools support |
| **UI Framework** | Tailwind CSS + Radix UI | Rapid development, accessible components |
| **Backend API** | Node.js + Express.js (or Python/FastAPI) | High performance, WebSocket support |
| **WebSocket** | Socket.io | Real-time telemetry processing |
| **Database** | PostgreSQL 15+ | ACID compliance, JSON support, reliability |
| **Cache** | Redis 7+ | Session state, real-time data, pub/sub |
| **Object Storage** | AWS S3 / Cloudflare R2 | Session recordings, user data |
| **Authentication** | Firebase Auth / Auth0 | Managed auth, social providers, security |
| **Analytics** | Plausible / PostHog | Privacy-focused, event tracking |

---

## 3. System Components

### 3.1 Frontend Application (APEX Web App)

#### 3.1.1 Core Pages/Views

| Page | Description | Key Features |
|------|-------------|--------------|
| **Dashboard** | User landing page | Module progress, next session, quick stats |
| **Curriculum** | Full curriculum view | 16 module map, session breakdown, completion status |
| **Session Guide** | Active session view | Objectives, track/car info, coaching audio, telemetry |
| **Progress** | Performance analytics | Traffic light metrics, lap time trends, skill graphs |
| **Profile** | User settings | Hardware settings, preferences, account management |
| **Setup Wizard** | Hardware configuration | Step-by-step Moza R3 setup guide |

#### 3.1.2 Session Guide UI Components

```
┌─────────────────────────────────────────────────────────────┐
│  Session 2.6: Throttle Application           ⏱ 42:15/60:00│
│  ┌─────────────────────────────────────────────────────────┐│
│  │  Objective: Practice smooth throttle squeeze          ││
│  │  Car: Mazda MX-5 Miata 1994                           ││
│  │  Track: Maple Valley - Short                          ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │  [                                                      ││
│  │    LIVE TELEMETRY FEED                                 ││
│  │                                                         ││
│  │  Speed: 78 MPH  |  Throttle: 65%  |  Brake: 0%       ││
│  │  Steering: -12°  |  RPM: 5,200  |  Gear: 3           ││
│  │                                                         ││
│  │  ]                                                      ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌───────────────────┐  ┌───────────────────────────────┐│
│  │  🟢 Apex Speed    │  │  📊 Session Stats             ││
│  │  🟡 Exit Speed    │  │  Laps: 8    Avg: 1:24.3      ││
│  │  🟢 Smoothness    │  │  Best: 1:23.1   Goal: 1:24.0 ││
│  └───────────────────┘  └───────────────────────────────┘│
│  [🎙 Audio Coaching: "Squeeze the throttle, don't stomp it"]│
└─────────────────────────────────────────────────────────────┘
```

#### 3.1.3 PWA Configuration

```javascript
// manifest.json
{
  "name": "APEX Simracing Coach",
  "short_name": "APEX",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a0f",
  "theme_color": "#e8102c",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "categories": ["sports", "games", "education"],
  "offline_enabled": true
}
```

### 3.2 Forza Motorsport Integration

#### 3.2.1 Telemetry Data Format

Forza Motorsport 2023 outputs telemetry via UDP on port 9999 (default). The data format consists of a fixed-length packet with the following critical fields:

```javascript
// ForzaTelemetryPacket interface
interface ForzaTelemetryPacket {
  // Header
  IsRaceOn: number;           // 1 = racing, 0 = not racing
  // Car Status
  Speed: number;              // MPH
  RPM: number;               // Engine RPM
  Gear: number;              // 0 = neutral, -1 = reverse
  Throttle: number;          // 0-1 (percentage)
  Brake: number;             // 0-1 (percentage)
  Clutch: number;            // 0-1 (percentage)
  SteerAngle: number;        // Radians
  // Position
  CarPosX: number;           // World coordinates
  CarPosY: number;
  CarPosZ: number;
  // Additional
  TireTempFL: number;        // Fahrenheit
  TireTempFR: number;
  TireTempRL: number;
  TireTempRR: number;
  TrackTemperature: number;  // Fahrenheit
  AirTemperature: number;    // Fahrenheit
  LapTimeCurrent: number;    // Seconds
  // Current lap (entire packet includes 60+ more fields)
}
```

#### 3.2.2 Telemetry Ingestion Service

```python
import socket
import struct
from typing import Dict, Any

class ForzaTelemetryIngestor:
    """Handles UDP telemetry from Forza Motorsport"""
    
    def __init__(self):
        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        self.sock.bind(('0.0.0.0', 9999))
        self.sock.settimeout(0.1)
    
    def parse_packet(self, data: bytes) -> Dict[str, Any]:
        """Parse raw UDP packet into structured telemetry"""
        # Forza data format - packet structure version 3
        # Full format includes 60+ fields
        format_string = '<IIIIIIIIIIIIIIIIIIIIIIIIIIf'
        fields = struct.unpack(format_string, data[:128])
        
        return {
            'timestamp': datetime.utcnow().isoformat(),
            'is_racing': fields[1] == 1,
            'speed': fields[6] * 3.6,  # Convert to km/h or use MPH
            'rpm': fields[7],
            'gear': fields[8],
            'throttle': fields[11] / 100.0,
            'brake': fields[12] / 100.0,
            'clutch': fields[13] / 100.0,
            'steer_angle': fields[14],
            'position_x': fields[16],
            'position_y': fields[17],
            'position_z': fields[18],
            'lap_time': fields[22],
        }
    
    def start_ingestion(self, session_id: str, callback):
        """Start ingesting telemetry for a session"""
        while True:
            try:
                data, addr = self.sock.recvfrom(2048)
                telemetry = self.parse_packet(data)
                callback(session_id, telemetry)
            except socket.timeout:
                continue
            except Exception as e:
                logger.error(f"Telemetry error: {e}")
```

#### 3.2.3 Forza Setup Integration

```javascript
// Forza Setup Instructions (displayed in UI)
const ForzaSetupInstructions = {
  xbox: [
    "1. Launch Forza Motorsport 2023",
    "2. Navigate to Settings > Gameplay & HUD",
    "3. Set 'Telemetry' to 'UDP Only'",
    "4. Note the IP address displayed (PC/XBOX IP)",
    "5. Return to APEX and enter the IP address"
  ],
  udp_ports: {
    default: 9999,
    alternate: 8888
  },
  data_rate: "60 Hz (default)",
  packet_size: "Variable (140-250 bytes)"
};
```

### 3.3 Core Services

#### 3.3.1 Session Manager Service

```python
from typing import Dict, List
from datetime import datetime

class SessionManager:
    """Manages active coaching sessions"""
    
    def __init__(self, redis_client):
        self.redis = redis_client
        self.SESSION_TTL = 3600  # 1 hour
    
    def start_session(self, user_id: str, module_id: str, session_id: str) -> dict:
        """Initialize a new coaching session"""
        session_data = {
            'user_id': user_id,
            'module_id': module_id,
            'session_id': session_id,
            'start_time': datetime.utcnow().isoformat(),
            'status': 'active',
            'telemetry': [],
            'metrics': {
                'laps': 0,
                'best_lap': None,
                'apex_speeds': [],
                'exit_speeds': [],
                'brake_points': [],
                'consistency_score': 0
            }
        }
        
        self.redis.hset(f'session:{session_id}', mapping=session_data)
        self.redis.expire(f'session:{session_id}', self.SESSION_TTL)
        
        return session_data
    
    def end_session(self, session_id: str) -> dict:
        """Finalize and save session data"""
        session = self.redis.hgetall(f'session:{session_id}')
        session['status'] = 'completed'
        session['end_time'] = datetime.utcnow().isoformat()
        
        # Persist to PostgreSQL
        self.persist_session(session)
        
        # Remove from Redis
        self.redis.delete(f'session:{session_id}')
        
        return session
    
    def get_active_session(self, user_id: str) -> dict:
        """Get current active session for a user"""
        pattern = f'session:*'
        keys = self.redis.keys(pattern)
        
        for key in keys:
            session = self.redis.hgetall(key)
            if session.get('user_id') == user_id and session.get('status') == 'active':
                return session
        
        return None
```

#### 3.3.2 Coaching Engine Service

```python
class CoachingEngine:
    """Real-time coaching logic engine"""
    
    def __init__(self):
        self.thresholds = self.load_thresholds()
        self.audio_library = AudioLibrary()
    
    def process_telemetry(self, session_id: str, telemetry: dict) -> list:
        """Process incoming telemetry and generate coaching events"""
        events = []
        
        # 1. Check line position
        line_event = self.check_line_position(telemetry)
        if line_event:
            events.append(line_event)
        
        # 2. Check braking
        brake_event = self.check_braking(telemetry)
        if brake_event:
            events.append(brake_event)
        
        # 3. Check throttle application
        throttle_event = self.check_throttle(telemetry)
        if throttle_event:
            events.append(throttle_event)
        
        # 4. Check for slides/oversteer
        slide_event = self.detect_slide(telemetry)
        if slide_event:
            events.append(slide_event)
        
        # 5. Update metrics
        self.update_metrics(session_id, telemetry)
        
        return events
    
    def check_line_position(self, telemetry: dict) -> dict:
        """Compare current position to ideal racing line"""
        # Simplified position tracking
        # Real implementation uses track-specific waypoints
        ideal_apex = self.get_apex_position(telemetry)
        current_pos = (telemetry['position_x'], telemetry['position_z'])
        
        deviation = self.calculate_offline_distance(current_pos, ideal_apex)
        
        if deviation > 3.0:  # 3 meters offline
            return {
                'type': 'line_error',
                'severity': 'warning' if deviation < 5 else 'error',
                'message': 'You're drifting off the racing line. Focus on your reference points.',
                'instruction': 'look_to_apex'
            }
        return None
    
    def check_braking(self, telemetry: dict) -> dict:
        """Evaluate brake application"""
        # Simplified brake evaluation
        brake_pressure = telemetry['brake'] * 100
        speed = telemetry['speed']
        
        # Check for abrupt braking
        if brake_pressure > 80 and speed > 50:
            return {
                'type': 'brake_advice',
                'severity': 'info',
                'message': 'Smooth brake application, don\'t stomp. Squeeze the pedal gently.',
                'instruction': 'smooth_brake'
            }
        
        # Check for insufficient braking
        if brake_pressure < 30 and speed > 80:
            return {
                'type': 'brake_advice',
                'severity': 'warning',
                'message': 'You might need more brake pressure for this corner. Build up to it.',
                'instruction': 'increase_brake'
            }
        
        return None
    
    def check_throttle(self, telemetry: dict) -> dict:
        """Evaluate throttle application"""
        throttle = telemetry['throttle'] * 100
        
        # Check for abrupt throttle application
        if telemetry.get('throttle_rate', 0) > 0.7:
            return {
                'type': 'throttle_advice',
                'severity': 'warning',
                'message': 'Squeeze the throttle on gradually. Feel the car rotate.',
                'instruction': 'smooth_throttle'
            }
        
        return None
    
    def detect_slide(self, telemetry: dict) -> dict:
        """Detect oversteer or understeer events"""
        # Simplified detection based on yaw rate and steering angle
        # Real implementation uses more advanced vehicle dynamics
        yaw_rate = telemetry.get('yaw_rate', 0)
        steer_angle = telemetry['steer_angle']
        
        # Check for oversteer
        if yaw_rate > 0.5 and abs(steer_angle) < 0.2:
            return {
                'type': 'slide_detected',
                'severity': 'warning',
                'message': 'Rear end is coming around. Steer INTO the slide.',
                'instruction': 'correct_oversteer'
            }
        
        return None
    
    def update_metrics(self, session_id: str, telemetry: dict):
        """Update session metrics in Redis"""
        # Implementation updates lap counters, best lap, segment times
        pass
```

#### 3.3.3 Audio Coaching System

```python
class AudioCoachingSystem:
    """Generates and manages audio coaching cues"""
    
    def __init__(self):
        self.cue_library = {
            # Session 1.x - Introduction
            'look_to_apex': 'Look to the apex. Focus on where you want the car to go.',
            'slow_approach': 'Approaching the corner. Prepare to turn in.',
            'smooth_steer': 'Smooth steering input. No jerky movements.',
            
            # Session 2.x - Line Fundamentals
            'find_reference': 'Find your reference point. Look for the turn-in marker.',
            'track_out': 'Let the car track out. Use all of the road.',
            'outside_inside_outside': 'Outside, inside, outside. The racing line.',
            
            # Session 2.6 - Throttle Application
            'smooth_throttle': 'Squeeze the throttle. Don\'t stomp it.',
            'unwind_wheel': 'Unwind the steering wheel as you apply power.',
            'feel_rotation': 'Feel the car rotate. That\'s the grip working.',
            
            # Session 4.x - Car Control
            'correct_oversteer': 'Rear\'s coming out. Steer INTO the slide.',
            'pause_recovery': 'Wait for the pause... Now unwind the wheel.',
            'understeer_lift': 'Front\'s washing out. Try a little throttle lift.',
            
            # Session 5.x - Braking
            'brake_point': 'Brake point approaching. Squeeze the pedal.',
            'trail_brake': 'Carry the brake into the corner. Smooth release.',
            'threshold_brake': 'Threshold braking. Feel the limit.',
            
            # Session 12.x - Rain
            'rain_line': 'Stay off the polished line. Find grip on the outside.',
            'wet_braking': 'Brake earlier. Squeeze gently.',
            'smooth_wet': 'Smooth inputs. The rain demands patience.',
        }
    
    def get_cue(self, cue_key: str) -> dict:
        """Retrieve a coaching cue"""
        cue_text = self.cue_library.get(cue_key, '')
        return {
            'text': cue_text,
            'tts': self.generate_tts(cue_text),
            'duration': self.calculate_duration(cue_text)
        }
    
    def generate_tts(self, text: str) -> bytes:
        """Generate TTS audio using Web Speech API or external service"""
        # Option 1: Browser-based Web Speech API
        # Option 2: Cloud TTS (Google, Azure, ElevenLabs)
        # Option 3: Pre-generated audio files
        pass
    
    def get_session_cues(self, module_id: str, session_id: str, telemetry: dict) -> list:
        """Get context-specific coaching cues"""
        cues = []
        
        # Base on session type
        module = self.get_module(module_id)
        session = self.get_session(module_id, session_id)
        
        # Add session-specific cues based on user performance
        for trigger in session['triggers']:
            if self.check_trigger(trigger, telemetry):
                cues.append(self.get_cue(trigger['cue_key']))
        
        return cues
```

### 3.4 Curriculum Engine

#### 3.4.1 Curriculum Data Structure

```python
# Curriculum data model
CURRICULUM = {
    'modules': [
        {
            'id': 'module_1',
            'title': 'A Plan of Attack',
            'duration_days': 30,
            'sessions': [
                {
                    'id': '1_1',
                    'title': 'Introduction to Racing Mindset',
                    'is_theory': True,
                    'objective': 'Understand the plan of attack',
                    'car': None,
                    'track': None,
                    'success_criteria': {
                        'type': 'comprehension',
                        'passing_score': 80
                    }
                },
                {
                    'id': '1_2',
                    'title': 'The Mayhem of Racing',
                    'is_theory': False,
                    'objective': 'Understand the chaos of track driving',
                    'car': 'mazda_mx5_2016',
                    'track': 'lime_rock_south',
                    'max_speed': 45,  # MPH - slow observation
                    'success_criteria': {
                        'type': 'clean_laps',
                        'count': 5,
                        'max_off_tracks': 0
                    }
                },
                # ... 10 more sessions
            ]
        }
        # ... 16 modules total
    ]
}

# Car data model
CARS = {
    'mazda_mx5_2016': {
        'id': 'mazda_mx5_2016',
        'name': 'Mazda MX-5 2016',
        'class': 'D',
        'drive_type': 'RWD',
        'horsepower': 155,
        'weight': 2337,
        'available_in_forza': True
    },
    # ... more cars
}

# Track data model
TRACKS = {
    'lime_rock_south': {
        'id': 'lime_rock_south',
        'name': 'Lime Rock Park - South',
        'layout': 'South',
        'length_km': 2.4,
        'corners': 8,
        'difficulty': 'Beginner',
        'available_in_forza': True,
        'reference_points': {
            'turn_1': {
                'turn_in': {'x': 100, 'z': 50},
                'apex': {'x': 120, 'z': 30},
                'track_out': {'x': 140, 'z': 10}
            }
            # ... all corners
        }
    }
    # ... more tracks
}
```

#### 3.4.2 Progress Tracker

```python
class ProgressTracker:
    """Tracks user progress through the curriculum"""
    
    def __init__(self, db_connection):
        self.db = db_connection
    
    def get_user_progress(self, user_id: str) -> dict:
        """Get complete progress for a user"""
        progress = self.db.query("""
            SELECT 
                m.module_id,
                m.title,
                COUNT(s.id) as total_sessions,
                COUNT(c.id) as completed_sessions,
                c.last_completed
            FROM modules m
            LEFT JOIN sessions s ON s.module_id = m.id
            LEFT JOIN completions c ON c.session_id = s.id AND c.user_id = %s
            GROUP BY m.id, c.last_completed
            ORDER BY m.order
        """, [user_id])
        
        # Calculate completion percentage per module
        for module in progress:
            module['completion_rate'] = (
                module['completed_sessions'] / module['total_sessions'] * 100
            )
            module['status'] = self.get_module_status(module)
        
        return progress
    
    def get_module_status(self, module_data: dict) -> str:
        """Determine module status"""
        rate = module_data.get('completion_rate', 0)
        if rate >= 100:
            return 'completed'
        elif rate > 0:
            return 'in_progress'
        else:
            return 'locked'
    
    def get_current_session(self, user_id: str) -> dict:
        """Get the next incomplete session for the user"""
        # Find the first incomplete session in order
        result = self.db.query("""
            SELECT s.*, m.title as module_title, m.id as module_id
            FROM sessions s
            JOIN modules m ON m.id = s.module_id
            WHERE s.id NOT IN (
                SELECT session_id FROM completions WHERE user_id = %s
            )
            AND s.id <= (SELECT MAX(s2.id) FROM completions c2 
                        JOIN sessions s2 ON s2.id = c2.session_id 
                        WHERE c2.user_id = %s AND s2.module_id = m.id)
            ORDER BY m.order, s.order
            LIMIT 1
        """, [user_id, user_id])
        
        return result[0] if result else None
    
    def complete_session(self, user_id: str, session_id: str, metrics: dict):
        """Mark a session as completed"""
        self.db.insert('completions', {
            'user_id': user_id,
            'session_id': session_id,
            'completed_at': datetime.utcnow(),
            'metrics': json.dumps(metrics)
        })
        
        # Check if module is complete
        self.check_module_completion(user_id, session_id)
    
    def check_module_completion(self, user_id: str, session_id: str):
        """Check if module is complete and unlock next"""
        # Find module for session
        module = self.db.query("""
            SELECT m.* FROM modules m
            JOIN sessions s ON s.module_id = m.id
            WHERE s.id = %s
        """, [session_id])
        
        # Check all sessions in module are complete
        result = self.db.query("""
            SELECT 
                COUNT(s.id) as total,
                COUNT(c.id) as completed
            FROM sessions s
            LEFT JOIN completions c ON c.session_id = s.id AND c.user_id = %s
            WHERE s.module_id = %s
        """, [user_id, module['id']])
        
        if result['total'] == result['completed']:
            # Module complete - unlock next module
            self.unlock_next_module(user_id, module['id'])
```

### 3.5 Data Analysis Engine

```python
class DataAnalysisEngine:
    """Analyzes telemetry data for performance insights"""
    
    def analyze_session(self, session_id: str) -> dict:
        """Comprehensive analysis of a session"""
        telemetry = self.get_session_telemetry(session_id)
        
        analysis = {
            'laps': self.analyze_laps(telemetry),
            'corners': self.analyze_corners(telemetry),
            'braking': self.analyze_braking(telemetry),
            'throttle': self.analyze_throttle(telemetry),
            'consistency': self.calculate_consistency(telemetry),
            'improvements': self.identify_improvements(telemetry)
        }
        
        return analysis
    
    def analyze_laps(self, telemetry: list) -> dict:
        """Extract lap data"""
        laps = []
        current_lap = {'start': None, 'end': None, 'data': []}
        
        for data in telemetry:
            if data.get('lap_started', False):
                if current_lap['start']:
                    laps.append(current_lap)
                current_lap = {'start': data['timestamp'], 'end': None, 'data': []}
            current_lap['data'].append(data)
        
        # Calculate lap statistics
        result = {
            'total': len(laps),
            'best_lap': min([l['data'][-1].get('lap_time', 999) for l in laps if l['data']]),
            'average_lap': sum([l['data'][-1].get('lap_time', 0) for l in laps]) / len(laps) if laps else 0,
            'consistency': self.calculate_lap_consistency(laps)
        }
        
        # Generate traffic light metrics
        result['traffic_lights'] = self.generate_traffic_lights(result)
        
        return result
    
    def generate_traffic_lights(self, metrics: dict) -> dict:
        """Convert metrics to traffic light colors"""
        return {
            'apex_speed': self.green_yellow_red(metrics.get('apex_speed', 0), 45, 40),
            'exit_speed': self.green_yellow_red(metrics.get('exit_speed', 0), 65, 58),
            'brake_consistency': self.green_yellow_red(metrics.get('brake_consistency', 0), 0.9, 0.7),
            'smoothness': self.green_yellow_red(metrics.get('smoothness', 0), 0.8, 0.6)
        }
    
    def green_yellow_red(self, value: float, green_threshold: float, yellow_threshold: float) -> str:
        """Convert numeric value to traffic light color"""
        if value >= green_threshold:
            return 'green'
        elif value >= yellow_threshold:
            return 'yellow'
        else:
            return 'red'
    
    def calculate_consistency(self, telemetry: list) -> float:
        """Calculate consistency score across laps"""
        # Simplified - compare lap times variance
        # Real implementation uses more sophisticated metrics
        lap_times = self.extract_lap_times(telemetry)
        if len(lap_times) < 2:
            return 0
        
        mean = sum(lap_times) / len(lap_times)
        variance = sum((t - mean) ** 2 for t in lap_times) / len(lap_times)
        std_dev = variance ** 0.5
        
        # Higher score = more consistent
        # 1.0 = perfect consistency, 0.0 = very inconsistent
        consistency = 1.0 - min(std_dev / mean, 1.0)
        return consistency
```

### 3.6 Traffic Light Metrics System

```python
class TrafficLightMetrics:
    """Simplified performance metrics for beginners"""
    
    def __init__(self, telemetry_data: list, session_config: dict):
        self.telemetry = telemetry_data
        self.config = session_config
        self.metrics = {}
    
    def process(self) -> dict:
        """Process telemetry into traffic light metrics"""
        # Extract all metrics
        self.metrics = {
            'apex_speed': self.calculate_apex_speed(),
            'exit_speed': self.calculate_exit_speed(),
            'brake_point': self.calculate_brake_point_consistency(),
            'throttle_smoothness': self.calculate_throttle_smoothness(),
            'line_consistency': self.calculate_line_consistency(),
            'steering_smoothness': self.calculate_steering_smoothness()
        }
        
        # Convert to traffic lights
        self.metrics['traffic_lights'] = {
            'apex_speed': self.to_traffic_light('apex_speed', 45, 38),
            'exit_speed': self.to_traffic_light('exit_speed', 65, 55),
            'brake_point': self.to_traffic_light('brake_point', 0.8, 0.6),
            'throttle_smoothness': self.to_traffic_light('throttle_smoothness', 0.85, 0.7),
            'line_consistency': self.to_traffic_light('line_consistency', 0.8, 0.6),
            'steering_smoothness': self.to_traffic_light('steering_smoothness', 0.8, 0.6)
        }
        
        return self.metrics
    
    def calculate_apex_speed(self) -> float:
        """Calculate average apex speed"""
        apex_speeds = []
        for data in self.telemetry:
            if self.is_at_apex(data):
                apex_speeds.append(data['speed'])
        
        return sum(apex_speeds) / len(apex_speeds) if apex_speeds else 0
    
    def calculate_exit_speed(self) -> float:
        """Calculate average exit speed"""
        exit_speeds = []
        for data in self.telemetry:
            if self.is_at_exit(data):
                exit_speeds.append(data['speed'])
        
        return sum(exit_speeds) / len(exit_speeds) if exit_speeds else 0
    
    def calculate_throttle_smoothness(self) -> float:
        """Calculate smoothness of throttle application"""
        # Check throttle rate of change
        rates = []
        for i in range(1, len(self.telemetry)):
            prev = self.telemetry[i-1]
            curr = self.telemetry[i]
            if curr['throttle'] > prev['throttle']:
                rate = (curr['throttle'] - prev['throttle']) / (curr['timestamp'] - prev['timestamp'])
                rates.append(rate)
        
        if not rates:
            return 0.5
        
        # Lower rate = smoother
        avg_rate = sum(rates) / len(rates)
        smoothness = max(0, min(1, 1 - (avg_rate * 2)))
        return smoothness
    
    def to_traffic_light(self, metric_key: str, green_threshold: float, yellow_threshold: float) -> str:
        """Convert a metric value to traffic light"""
        value = self.metrics.get(metric_key, 0)
        if value >= green_threshold:
            return 'green'
        elif value >= yellow_threshold:
            return 'yellow'
        else:
            return 'red'
```

---

## 4. Data Models

### 4.1 Database Schema (PostgreSQL)

```sql
-- Users table (auth managed by Firebase/Auth0)
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    settings JSONB DEFAULT '{}',
    hardware_config JSONB DEFAULT '{}'
);

-- Modules
CREATE TABLE modules (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    book_chapter VARCHAR(50),
    duration_days INTEGER NOT NULL,
    session_count INTEGER NOT NULL,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sessions
CREATE TABLE sessions (
    id VARCHAR(50) PRIMARY KEY,
    module_id VARCHAR(50) REFERENCES modules(id),
    title VARCHAR(255) NOT NULL,
    objective TEXT NOT NULL,
    is_theory BOOLEAN DEFAULT FALSE,
    car_id VARCHAR(100),
    track_id VARCHAR(100),
    order_index INTEGER NOT NULL,
    max_speed INTEGER, -- Speed cap for beginner sessions
    success_criteria JSONB NOT NULL,
    duration_minutes INTEGER DEFAULT 45,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User progress
CREATE TABLE user_progress (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(id),
    session_id VARCHAR(50) REFERENCES sessions(id),
    status VARCHAR(20) DEFAULT 'in_progress', -- in_progress, completed, failed
    metrics JSONB DEFAULT '{}',
    completed_at TIMESTAMP,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, session_id)
);

-- Session telemetry (separate table for time-series data)
CREATE TABLE session_telemetry (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(id),
    session_id VARCHAR(50) REFERENCES sessions(id),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    speed FLOAT,
    rpm INTEGER,
    gear INTEGER,
    throttle FLOAT,
    brake FLOAT,
    steer_angle FLOAT,
    position_x FLOAT,
    position_y FLOAT,
    position_z FLOAT,
    lap_time FLOAT,
    segment_time FLOAT
);

-- Cars
CREATE TABLE cars (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class VARCHAR(10),
    drive_type VARCHAR(10),
    horsepower INTEGER,
    weight INTEGER,
    available_in_forza BOOLEAN DEFAULT TRUE,
    image_url VARCHAR(500)
);

-- Tracks
CREATE TABLE tracks (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    layout VARCHAR(100),
    length_km FLOAT,
    corners INTEGER,
    difficulty VARCHAR(20),
    available_in_forza BOOLEAN DEFAULT TRUE,
    image_url VARCHAR(500),
    reference_points JSONB
);

-- Session recordings (for review)
CREATE TABLE session_recordings (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(id),
    session_id VARCHAR(50) REFERENCES sessions(id),
    recording_url VARCHAR(500),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Achievements / milestones
CREATE TABLE achievements (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(id),
    achievement_type VARCHAR(50),
    title VARCHAR(255),
    description TEXT,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_progress_user ON user_progress(user_id);
CREATE INDEX idx_progress_session ON user_progress(session_id);
CREATE INDEX idx_telemetry_user ON session_telemetry(user_id);
CREATE INDEX idx_telemetry_session ON session_telemetry(session_id);
CREATE INDEX idx_telemetry_timestamp ON session_telemetry(timestamp);
CREATE INDEX idx_recordings_user ON session_recordings(user_id);
```

### 4.2 Redis Data Structures

```redis
# Session Storage (String/JSON)
# Key: session:{session_id}
# TTL: 3600 seconds (1 hour)
{
  "user_id": "user_abc123",
  "module_id": "module_2",
  "session_id": "2_6",
  "start_time": "2026-08-04T14:30:00Z",
  "status": "active",
  "telemetry": [],  # Recent telemetry (last 60 seconds)
  "metrics": {
    "laps": 0,
    "best_lap": null,
    "apex_speeds": [],
    "exit_speeds": [],
    "brake_points": [],
    "consistency_score": 0
  },
  "coaching_history": [
    {"type": "line_error", "timestamp": "...", "message": "..."}
  ]
}

# Real-time Metrics (Sorted Set)
# Key: metrics:{user_id}:{session_id}:{metric_type}
# Score: timestamp, Value: metric_value
ZADD metrics:user_123:session_456:speed 1727277000 78.5
ZADD metrics:user_123:session_456:throttle 1727277000 0.65

# User Active Session Lookup (Hash)
# Key: user:{user_id}:active_session
HSET user:user_123:active_session session_id "session_456"

# Rate Limiting (String with TTL)
# Key: rate:user:{user_id}:{action}
# Example: rate:user_123:telemetry_pings
# TTL: 60 seconds, Increment on each call
INCR rate:user_123:telemetry_pings
```

---

## 5. API Specifications

### 5.1 REST API Endpoints

#### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
GET  /api/auth/me
```

#### Curriculum
```
GET    /api/curriculum
GET    /api/curriculum/modules
GET    /api/curriculum/modules/:module_id
GET    /api/curriculum/modules/:module_id/sessions
GET    /api/curriculum/sessions/:session_id
```

#### User Progress
```
GET    /api/progress
GET    /api/progress/modules/:module_id
GET    /api/progress/sessions/:session_id
POST   /api/progress/sessions/:session_id/complete
GET    /api/progress/next-session
```

#### Sessions
```
POST   /api/sessions/start
POST   /api/sessions/end
GET    /api/sessions/:session_id
GET    /api/sessions/:session_id/telemetry
GET    /api/sessions/:session_id/coaching
```

#### Telemetry
```
POST   /api/telemetry/ping
GET    /api/telemetry/stream
POST   /api/telemetry/session/:session_id/data
GET    /api/telemetry/session/:session_id/analysis
```

#### Hardware
```
GET    /api/hardware/setup
GET    /api/hardware/setup/instructions
POST   /api/hardware/setup/complete
```

#### User Settings
```
GET    /api/user/settings
PUT    /api/user/settings
GET    /api/user/profile
PUT    /api/user/profile
```

### 5.2 WebSocket API

#### Connection
```javascript
const socket = io('wss://api.apexcoach.com');
socket.emit('authenticate', { token: 'user_jwt_token' });
```

#### Events

**Client to Server:**
```javascript
// Start a session
socket.emit('session:start', {
  sessionId: '2_6',
  car: 'mazda_mx5_miata_1994',
  track: 'maple_valley_short'
});

// Send telemetry data
socket.emit('telemetry:data', {
  sessionId: '2_6',
  data: {
    speed: 78.5,
    rpm: 5200,
    throttle: 0.65,
    brake: 0.0,
    steerAngle: -0.15,
    // ...
  }
});

// Request coaching feedback
socket.emit('coaching:request', {
  sessionId: '2_6'
});

// End session
socket.emit('session:end', {
  sessionId: '2_6'
});
```

**Server to Client:**
```javascript
// Coaching feedback
socket.on('coaching:feedback', (data) => {
  // {
  //   type: 'throttle_advice',
  //   severity: 'warning',
  //   message: 'Squeeze the throttle on gradually...',
  //   instruction: 'smooth_throttle',
  //   audio_url: '/audio/cues/smooth_throttle.mp3'
  // }
});

// Metrics update
socket.on('metrics:update', (data) => {
  // {
  //   apexSpeed: { value: 45, color: 'green' },
  //   exitSpeed: { value: 62, color: 'yellow' },
  //   // ...
  // }
});

// Session status
socket.on('session:status', (data) => {
  // { status: 'active', duration: 1234, ... }
});

// Session complete
socket.on('session:complete', (data) => {
  // { sessionId: '2_6', metrics: {...}, nextSession: '2_7' }
});
```

### 5.3 API Request/Response Examples

#### Start Session
```http
POST /api/sessions/start
Authorization: Bearer <token>
Content-Type: application/json

{
  "session_id": "2_6",
  "car_id": "mazda_mx5_miata_1994",
  "track_id": "maple_valley_short"
}

Response:
{
  "status": "success",
  "session": {
    "id": "sess_123456",
    "user_id": "user_abc123",
    "module_id": "module_2",
    "session_id": "2_6",
    "title": "Throttle Application",
    "start_time": "2026-08-04T14:30:00Z",
    "car": "Mazda MX-5 Miata 1994",
    "track": "Maple Valley - Short",
    "objective": "Learn smooth throttle control",
    "coaching_instructions": [
      "Squeeze the throttle gradually",
      "Feel the car rotate",
      "Unwind the wheel as you apply power"
    ]
  }
}
```

#### Complete Session
```http
POST /api/sessions/end
Authorization: Bearer <token>
Content-Type: application/json

{
  "session_id": "sess_123456",
  "metrics": {
    "apex_speed": 45.2,
    "exit_speed": 62.8,
    "throttle_smoothness": 0.78,
    "consistency": 0.85,
    "traffic_lights": {
      "apex_speed": "green",
      "exit_speed": "yellow",
      "brake_point": "green",
      "throttle_smoothness": "yellow",
      "line_consistency": "green"
    }
  }
}

Response:
{
  "status": "success",
  "session": {
    "id": "sess_123456",
    "status": "completed",
    "duration_minutes": 48,
    "metrics": { ... },
    "assessment": {
      "passed": true,
      "message": "Great job! You're ready to move to the next session."
    },
    "next_session": {
      "id": "2_7",
      "title": "Cornering Balance",
      "objective": "Understand neutral/under/oversteer"
    }
  }
}
```

---

## 6. Infrastructure Requirements

### 6.1 Hosting & Deployment

| Component | Recommendation | Purpose |
|-----------|----------------|---------|
| **Web App** | Vercel / Netlify / Cloudflare Pages | Static site hosting, CDN, automatic deploys |
| **API** | AWS ECS / Google Cloud Run / Vercel | Containerized backend, auto-scaling |
| **WebSocket** | AWS ECS (dedicated service) | Real-time telemetry, WebSocket connections |
| **Database** | AWS RDS / Google Cloud SQL | PostgreSQL managed service |
| **Cache** | AWS ElastiCache / Redis Cloud | Redis managed service |
| **Storage** | AWS S3 / Cloudflare R2 | Session recordings, user data |
| **Auth** | Firebase / Auth0 / Supabase | Managed authentication |

### 6.2 Scaling Considerations

| Metric | Target | Scaling Strategy |
|--------|--------|------------------|
| **Concurrent Users** | 1,000+ | Auto-scaling API, WebSocket cluster |
| **Telemetry Rate** | 60 Hz per user | Rate limiting, batching |
| **Storage** | 1 GB per user | S3 tiered storage, telemetry compression |
| **Database** | 10,000+ users | Read replicas, connection pooling |
| **WebSocket** | 1,000+ concurrent connections | Horizontal scaling, Redis pub/sub |

### 6.3 Environment Variables

```bash
# Required environment variables
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:pass@host:5432/apex
DATABASE_POOL_SIZE=20

# Redis
REDIS_URL=redis://user:pass@host:6379
REDIS_SESSION_TTL=3600

# Authentication
AUTH_PROVIDER=firebase
FIREBASE_PROJECT_ID=apex-coach
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...

# Storage
S3_BUCKET=apex-session-recordings
S3_REGION=us-east-1
S3_ACCESS_KEY=...
S3_SECRET_KEY=...

# Forza Telemetry
FORZA_UDP_PORT=9999
FORZA_DATA_RATE_MS=16  # ~60 Hz

# Audio
TTS_PROVIDER=google
GOOGLE_TTS_API_KEY=...
AUDIO_CACHE_TTL=604800  # 7 days

# Analytics
ANALYTICS_PROVIDER=plausible
PLAUSIBLE_DOMAIN=apexcoach.com
PLAUSIBLE_HOST=https://plausible.io
```

---

## 7. Development Roadmap

### 7.1 Phase 1: Foundation (Weeks 1-4)

| Task | Priority | Description |
|------|----------|-------------|
| Project Setup | Critical | Initialize React + Node.js project, CI/CD |
| Database Schema | Critical | Set up PostgreSQL with migrations |
| Authentication | Critical | Firebase/Auth0 integration |
| Forza Telemetry | High | UDP receiver, packet parsing |
| Basic UI | High | Dashboard, session guide, progress views |
| Curriculum Data | High | Import 16 modules, 230 sessions |
| Hardware Setup | Medium | Moza R3 setup wizard |

### 7.2 Phase 2: Core Features (Weeks 5-10)

| Task | Priority | Description |
|------|----------|-------------|
| Session Manager | Critical | Start/end sessions, Redis storage |
| Telemetry Ingestion | Critical | WebSocket streaming, data processing |
| Traffic Light Metrics | High | Real-time metrics, color coding |
| Audio Coaching | High | TTS engine, cue library, context triggers |
| Progress Tracking | High | User progress, session completion |
| Analysis Engine | Medium | Session analysis, lap times, consistency |
| PWA Support | Medium | Service worker, offline caching |

### 7.3 Phase 3: Advanced Features (Weeks 11-16)

| Task | Priority | Description |
|------|----------|-------------|
| Session Recordings | High | Store telemetry, replay capability |
| Performance Analytics | High | Trends, improvement tracking |
| Advanced Coaching | Medium | Context-aware coaching, vehicle dynamics |
| Module 4 (Car Control) | High | Oversteer/understeer detection |
| Module 12 (Rain) | Medium | Weather adaptation coaching |
| Testing & QA | Critical | Unit tests, integration tests, user testing |

### 7.4 Phase 4: Polish & Launch (Weeks 17-20)

| Task | Priority | Description |
|------|----------|-------------|
| UI Polish | High | Animations, responsive design, accessibility |
| Performance Optimization | High | Load times, bundle size, CWV |
| Documentation | High | User guides, API docs, PRD/TRD |
| Beta Testing | High | 50-100 beta users, feedback collection |
| Launch | Critical | Production deployment, marketing |

---

## 8. Testing Strategy

### 8.1 Test Types

| Test Type | Framework | Coverage Target |
|-----------|-----------|-----------------|
| **Unit Tests** | Jest / PyTest | 80%+ |
| **Integration Tests** | Jest / PyTest | 70%+ |
| **End-to-End Tests** | Playwright / Cypress | 50%+ |
| **Performance Tests** | Lighthouse, k6 | 90+ Lighthouse score |
| **Load Tests** | k6 / Artillery | 1,000+ concurrent users |
| **Accessibility Tests** | axe-core | WCAG 2.1 AA |

### 8.2 Key Test Scenarios

```javascript
// Example E2E test
describe('Session Flow', () => {
  it('User starts and completes a session', async () => {
    await page.goto('/');
    await page.click('button[data-test="start-session"]');
    await page.fill('input[name="session-id"]', '2_6');
    await page.click('button[data-test="confirm-start"]');
    
    // Simulate telemetry
    await page.evaluate(() => {
      const telemetry = {
        speed: 45,
        throttle: 0.6,
        brake: 0.0,
        // ...
      };
      window.socket.emit('telemetry:data', telemetry);
    });
    
    await page.waitForSelector('.traffic-light.green');
    await page.click('button[data-test="end-session"]');
    
    const result = await page.textContent('.session-result');
    expect(result).toContain('Passed');
  });
});
```

---

## 9. Security Considerations

### 9.1 Security Requirements

| Requirement | Implementation |
|-------------|----------------|
| **Authentication** | Firebase/Auth0 JWT tokens, session management |
| **Authorization** | Role-based access control (user, admin) |
| **Data Encryption** | TLS 1.3 in transit, AES-256 at rest |
| **API Security** | Rate limiting, CORS, JWT validation |
| **Input Validation** | Sanitization, schema validation, SQL injection prevention |
| **Telemetry Data** | No PII in telemetry, encrypted storage |
| **User Data** | GDPR/CCPA compliant, data deletion capability |

---

## 10. Monitoring & Observability

### 10.1 Monitoring Setup

| Tool | Purpose |
|------|---------|
| **Sentry** | Error tracking, crash reporting |
| **Datadog / New Relic** | Performance monitoring, APM |
| **LogRocket** | Session replay, user behavior |
| **Plausible / PostHog** | Analytics, event tracking |
| **Uptime Robot** | Availability monitoring |
| **Prometheus + Grafana** | Custom metrics, dashboards |

### 10.2 Key Metrics to Monitor

| Metric | Alert Threshold | Purpose |
|--------|-----------------|---------|
| API Response Time | > 500ms | Performance degradation |
| WebSocket Latency | > 100ms | Real-time issues |
| Error Rate | > 1% | System stability |
| Session Start Rate | < 10% drop | Usage drop |
| Telemetry Loss | > 5% | Connectivity issues |
| Database Connections | > 80% capacity | Scaling needed |

---

## 11. Appendix: Forza Motorsport Telemetry Reference

### 11.1 Telemetry Packet Structure

Forza Motorsport 2023 telemetry packet format (UDP, version 3):

```
Offset  | Size  | Field
--------|-------|------
0       | 4     | IsRaceOn
4       | 4     | TimestampMS
8       | 4     | EngineMaxRPM
12      | 4     | EngineIdleRPM
16      | 4     | CurrentEngineRPM
20      | 4     | AccelerationX
24      | 4     | AccelerationY
28      | 4     | AccelerationZ
32      | 4     | VelocityX
36      | 4     | VelocityY
40      | 4     | VelocityZ
44      | 4     | AngularVelocityX
48      | 4     | AngularVelocityY
52      | 4     | AngularVelocityZ
56      | 4     | Yaw
60      | 4     | Pitch
64      | 4     | Roll
68      | 4     | NormalizedSuspensionTravelFL
72      | 4     | NormalizedSuspensionTravelFR
76      | 4     | NormalizedSuspensionTravelRL
80      | 4     | NormalizedSuspensionTravelRR
84      | 4     | TireSlipRatioFL
88      | 4     | TireSlipRatioFR
92      | 4     | TireSlipRatioRL
96      | 4     | TireSlipRatioRR
100     | 4     | WheelRotationSpeedFL
104     | 4     | WheelRotationSpeedFR
108     | 4     | WheelRotationSpeedRL
112     | 4     | WheelRotationSpeedRR
116     | 4     | WheelOnRumbleStripFL
120     | 4     | WheelOnRumbleStripFR
124     | 4     | WheelOnRumbleStripRL
128     | 4     | WheelOnRumbleStripRR
132     | 4     | WheelInPuddleDepthFL
136     | 4     | WheelInPuddleDepthFR
140     | 4     | WheelInPuddleDepthRL
144     | 4     | WheelInPuddleDepthRR
148     | 4     | SurfaceRumbleFL
152     | 4     | SurfaceRumbleFR
156     | 4     | SurfaceRumbleRL
160     | 4     | SurfaceRumbleRR
164     | 4     | TireSlipAngleFL
168     | 4     | TireSlipAngleFR
172     | 4     | TireSlipAngleRL
176     | 4     | TireSlipAngleRR
180     | 4     | TireCombinedSlipFL
184     | 4     | TireCombinedSlipFR
188     | 4     | TireCombinedSlipRL
192     | 4     | TireCombinedSlipRR
196     | 4     | SuspensionTravelMetersFL
200     | 4     | SuspensionTravelMetersFR
204     | 4     | SuspensionTravelMetersRL
208     | 4     | SuspensionTravelMetersRR
212     | 4     | CarOrdinal
216     | 4     | CarClass
220     | 4     | CarPerformanceIndex
224     | 4     | DrivetrainType
228     | 4     | NumCylinders
232     | 4     | CarPosX
236     | 4     | CarPosY
240     | 4     | CarPosZ
244     | 4     | NormalizedPositionX
248     | 4     | NormalizedPositionY
252     | 4     | NormalizedPositionZ
256     | 4     | CarSpeed (MPH)
260     | 4     | CarPower
264     | 4     | CarTorque
268     | 4     | CarFrontTirePressure
272     | 4     | CarRearTirePressure
276     | 4     | TireTempFL
280     | 4     | TireTempFR
284     | 4     | TireTempRL
288     | 4     | TireTempRR
292     | 4     | BrakeTempFL
296     | 4     | BrakeTempFR
300     | 4     | BrakeTempRL
304     | 4     | BrakeTempRR
308     | 4     | TrackTemperature
312     | 4     | AirTemperature
316     | 4     | PrecipitationLevel
320     | 4     | WindSpeed
324     | 4     | WindDirectionX
328     | 4     | WindDirectionY
332     | 4     | WindDirectionZ
336     | 4     | CurrentLapNumber
340     | 4     | LapTimeCurrent (seconds)
344     | 4     | LastLapTime (seconds)
348     | 4     | BestLapTime (seconds)
352     | 4     | CurrentRaceDistance
356     | 4     | CurrentRacePosition
360     | 4     | CurrentRaceLaps
364     | 4     | CurrentRaceTime
```

---

## 12. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Aug 4, 2026 | Initial TRD created |

---

## 13. Approval

**Product Owner:** _________________  
**Tech Lead:** _________________  
**DevOps Lead:** _________________  

**Date of Approval:** _________________

---

*This Technical Requirements Document serves as the architectural blueprint for APEX development. Any deviations from this document must be documented and approved by the Tech Lead and Product Owner.*