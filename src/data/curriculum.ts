import { Module } from '../types';

export const CURRICULUM_DATA: Module[] = [
  {
    id: 0,
    title: "Hardware Setup & First Steps",
    bookChapter: "Hardware Setup & Introduction",
    durationDays: 3,
    sessionCount: 2,
    focus: "Wheel setup & configuration",
    recommendedCars: ["Mazda MX-5 2016"],
    learningObjectives: [
      "Configure Moza R3 for Forza Motorsport 2023",
      "Understand force feedback basics",
      "Set preferred driving position",
      "Complete first slow lap without pressure"
    ],
    sessions: [
      {
        id: "0.1",
        moduleId: 0,
        sessionNumber: "0.1",
        title: "Wheel Setup & Telemetry Wizard",
        objective: "Configure Moza R3 wheel and verify UDP telemetry data stream",
        car: "N/A",
        track: "N/A",
        durationMinutes: 30,
        isTheory: true,
        keyActivity: "Step-by-step setup wizard & force feedback test",
        passingCriteria: "Telemetry stream active & wheel calibrated"
      },
      {
        id: "0.2",
        moduleId: 0,
        sessionNumber: "0.2",
        title: "First Drive & FFB Feeling",
        objective: "Feel the wheel, pedals, and weight transfer at low speed",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        isTheory: false,
        keyActivity: "Slow, no-pressure drive around Lime Rock Park",
        passingCriteria: "Complete 5 clean laps without spinning"
      }
    ]
  },
  {
    id: 1,
    title: "A Plan of Attack",
    bookChapter: "Chapter 1 - A Plan of Attack",
    durationDays: 30,
    sessionCount: 12,
    focus: "Mindset, goals, fundamental framework",
    recommendedCars: ["Mazda MX-5 2016"],
    learningObjectives: [
      "Understand the three fundamental racing problems",
      "Identify the racing line on a simple track",
      "Recognize the importance of corner exit speed",
      "Understand basic braking concepts",
      "Demonstrate correct line on Lime Rock - South"
    ],
    sessions: [
      {
        id: "1.1",
        moduleId: 1,
        sessionNumber: "1.1",
        title: "Introduction to Racing Mindset",
        objective: "Understand the 'Plan of Attack' philosophy from Skip Barber",
        car: "N/A",
        track: "N/A",
        durationMinutes: 30,
        isTheory: true,
        keyActivity: "Read & analyze fundamental racing framework",
        passingCriteria: "Understand core concepts"
      },
      {
        id: "1.2",
        moduleId: 1,
        sessionNumber: "1.2",
        title: "The Mayhem of Racing",
        objective: "Understand the chaos of track driving & visual orientation",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Slow, observational lap focusing on vision ahead",
        passingCriteria: "Maintain visual focus 300ft ahead"
      },
      {
        id: "1.3",
        moduleId: 1,
        sessionNumber: "1.3",
        title: "The Three Abilities",
        objective: "Identify acceleration, braking, and cornering grip limits",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Separate acceleration, turn-in, and braking inputs",
        passingCriteria: "No overlap between full braking and steering"
      },
      {
        id: "1.4",
        moduleId: 1,
        sessionNumber: "1.4",
        title: "Finding the Line",
        objective: "Learn the classic outside-inside-outside geometry",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Track walk + line practice hitting turn-in, apex, track-out",
        passingCriteria: "Hit all apexes within 1 meter"
      },
      {
        id: "1.5",
        moduleId: 1,
        sessionNumber: "1.5",
        title: "Understanding Radius",
        objective: "Experience how corner radius dictates maximum speed",
        car: "Mazda MX-5 2016",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Practice tight vs wide radii cornering",
        passingCriteria: "Maintain consistent cornering radius"
      },
      {
        id: "1.6",
        moduleId: 1,
        sessionNumber: "1.6",
        title: "Corner Exit Speed",
        objective: "Understand why exit speed governs straightaway velocity",
        car: "Mazda MX-5 2016",
        track: "Watkins Glen - Short",
        durationMinutes: 45,
        keyActivity: "Focus on early throttle application onto straights",
        passingCriteria: "Achieve +3 MPH top speed on main straight",
        targetExitSpeed: 68
      },
      {
        id: "1.7",
        moduleId: 1,
        sessionNumber: "1.7",
        title: "Braking Fundamentals",
        objective: "Learn initial brake application and reference points",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Brake marker consistency practice at Turn 1",
        passingCriteria: "Brake within +/- 5 feet of target marker"
      },
      {
        id: "1.8",
        moduleId: 1,
        sessionNumber: "1.8",
        title: "The Framework in Action",
        objective: "Integrate line, exit speed, and braking into fluid laps",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Apply all three core skills simultaneously",
        passingCriteria: "3 consecutive clean laps"
      },
      {
        id: "1.9",
        moduleId: 1,
        sessionNumber: "1.9",
        title: "Charting a Lap",
        objective: "Mental visualization and corner mapping exercise",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Map brake points and apexes before driving",
        passingCriteria: "100% reference point recall"
      },
      {
        id: "1.10",
        moduleId: 1,
        sessionNumber: "1.10",
        title: "Sample Run & Target Pace",
        objective: "Follow target ghost lap to calibrate pace",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Pacing exercise behind coach reference lap",
        passingCriteria: "Within 2.0s of benchmark lap"
      },
      {
        id: "1.11",
        moduleId: 1,
        sessionNumber: "1.11",
        title: "Diagnosing Beginner Errors",
        objective: "Identify early apexing and abrupt steering inputs",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Recognize error symptoms and self-correct",
        passingCriteria: "Correct 3 early-apex entries"
      },
      {
        id: "1.12",
        moduleId: 1,
        sessionNumber: "1.12",
        title: "Module 1 Assessment",
        objective: "Demonstrate mastery of fundamental line and exit speed",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 60,
        keyActivity: "10-lap timed assessment run",
        passingCriteria: "Average lap time consistency score > 85%"
      }
    ]
  },
  {
    id: 2,
    title: "The Three Basics",
    bookChapter: "Chapter 2 - Line, Exit Speed, Braking",
    durationDays: 45,
    sessionCount: 18,
    focus: "Line, exit speed, braking fundamentals",
    recommendedCars: ["Mazda MX-5 2016", "Mazda MX-5 Miata 1994"],
    learningObjectives: [
      "Demonstrate consistent racing line on multiple tracks",
      "Apply smooth throttle application for exit speed",
      "Identify and correct understeer and oversteer",
      "Find and hit consistent brake points",
      "Demonstrate basic trail-braking technique"
    ],
    sessions: [
      {
        id: "2.1",
        moduleId: 2,
        sessionNumber: "2.1",
        title: "Line Fundamentals Review",
        objective: "Solidify geometry of corners with reference markers",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Precision apex clipping drills",
        passingCriteria: "Apex accuracy score > 90%"
      },
      {
        id: "2.2",
        moduleId: 2,
        sessionNumber: "2.2",
        title: "Geometry of Corners",
        objective: "Understand relationship between corner radius and vehicle velocity",
        car: "Mazda MX-5 2016",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Experiment with wide vs shallow turn-in arcs",
        passingCriteria: "Find optimal radius for max mid-corner speed"
      },
      {
        id: "2.3",
        moduleId: 2,
        sessionNumber: "2.3",
        title: "Developing Visual Reference Points",
        objective: "Establish braking, turn-in, apex, and track-out markers",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Lock in 4 visual markers per turn",
        passingCriteria: "Zero missed reference points"
      },
      {
        id: "2.4",
        moduleId: 2,
        sessionNumber: "2.4",
        title: "Common Line Errors",
        objective: "Learn to diagnose early vs late apex mistakes",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Intentionally misjudge apex and practice recovery",
        passingCriteria: "Successfully recover track position without spinning"
      },
      {
        id: "2.5",
        moduleId: 2,
        sessionNumber: "2.5",
        title: "Exit Speed Theory & Practice",
        objective: "Maximize straightaway speed by sacrificing entry speed",
        car: "Mazda MX-5 2016",
        track: "Watkins Glen - Short",
        durationMinutes: 45,
        keyActivity: "Slow in, fast out throttle timing drills",
        passingCriteria: "Exit speed > 65 MPH on main straight"
      },
      {
        id: "2.6",
        moduleId: 2,
        sessionNumber: "2.6",
        title: "Throttle Application & Squeeze",
        objective: "Learn smooth throttle application to avoid breaking rear traction",
        car: "Mazda MX-5 Miata 1994",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Progressive throttle squeeze out of Turns 2 & 4",
        passingCriteria: "Throttle smoothness index > 80%",
        targetApexSpeed: 45,
        targetExitSpeed: 62
      },
      {
        id: "2.7",
        moduleId: 2,
        sessionNumber: "2.7",
        title: "Cornering Balance Basics",
        objective: "Understand neutral steer, understeer, and oversteer states",
        car: "Mazda MX-5 Miata 1994",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Explore vehicle balance at steady-state cornering",
        passingCriteria: "Identify grip loss symptoms via FFB"
      },
      {
        id: "2.8",
        moduleId: 2,
        sessionNumber: "2.8",
        title: "Correcting Understeer",
        objective: "Learn throttle-based front grip restoration",
        car: "Mazda MX-5 Miata 1994",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Smooth throttle lift when front tires push wide",
        passingCriteria: "Restore front grip within 1 second of understeer"
      },
      {
        id: "2.9",
        moduleId: 2,
        sessionNumber: "2.9",
        title: "Correcting Oversteer",
        objective: "Learn opposite lock steering and pause technique",
        car: "Mazda MX-5 Miata 1994",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Countersteer drills on low-grip corner exit",
        passingCriteria: "Catch rear slide without tank-slapping"
      },
      {
        id: "2.10",
        moduleId: 2,
        sessionNumber: "2.10",
        title: "Braking Physics & Thresholds",
        objective: "Understand tire friction limit during maximum deceleration",
        car: "N/A",
        track: "N/A",
        durationMinutes: 30,
        isTheory: true,
        keyActivity: "Study threshold braking mechanics & weight transfer",
        passingCriteria: "Understand peak braking force curve"
      },
      {
        id: "2.11",
        moduleId: 2,
        sessionNumber: "2.11",
        title: "Brake Pedal Modulation",
        objective: "Practice squeezing to 85% pressure without locking wheels",
        car: "Mazda MX-5 Miata 1994",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Brake pressure modulation drills into T1",
        passingCriteria: "Maintain 80-90% brake pressure consistently"
      },
      {
        id: "2.12",
        moduleId: 2,
        sessionNumber: "2.12",
        title: "Brake Point Consistency",
        objective: "Repeatedly hit exact braking markers under high speed",
        car: "Mazda MX-5 Miata 1994",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "10 consecutive braking entries at T1 marker",
        passingCriteria: "Brake point variance < 0.2 seconds"
      },
      {
        id: "2.13",
        moduleId: 2,
        sessionNumber: "2.13",
        title: "Straight-Line Threshold Braking",
        objective: "Maximum deceleration in a straight line before turn-in",
        car: "Mazda MX-5 Miata 1994",
        track: "Watkins Glen - Short",
        durationMinutes: 45,
        keyActivity: "High-speed brake stop exercise from 90 MPH to 30 MPH",
        passingCriteria: "Minimum stopping distance achieved"
      },
      {
        id: "2.14",
        moduleId: 2,
        sessionNumber: "2.14",
        title: "Introduction to Trail-Braking",
        objective: "Gently bleed off brake pedal while initiating turn-in",
        car: "Mazda MX-5 Miata 1994",
        track: "Mid-Ohio - Full",
        durationMinutes: 45,
        keyActivity: "Trail-brake into Keyhole corner",
        passingCriteria: "Smooth brake release during steering rotation"
      },
      {
        id: "2.15",
        moduleId: 2,
        sessionNumber: "2.15",
        title: "Combining Line, Exit & Braking",
        objective: "Harmonize all three basics in a continuous flow",
        car: "Mazda MX-5 Miata 1994",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Full lap integration with live audio feedback",
        passingCriteria: "All 4 metrics green on session dashboard"
      },
      {
        id: "2.16",
        moduleId: 2,
        sessionNumber: "2.16",
        title: "The Analytical Driver",
        objective: "Develop self-analysis habits using telemetry traffic lights",
        car: "Mazda MX-5 Miata 1994",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Post-lap traffic light review and self-correction",
        passingCriteria: "Identify weakest segment and improve by 0.3s"
      },
      {
        id: "2.17",
        moduleId: 2,
        sessionNumber: "2.17",
        title: "Guided Free Practice",
        objective: "Consolidate technique with minimalist audio cues",
        car: "Mazda MX-5 Miata 1994",
        track: "Watkins Glen - Short",
        durationMinutes: 45,
        keyActivity: "Free driving session with real-time cue alerts",
        passingCriteria: "15 clean consecutive laps"
      },
      {
        id: "2.18",
        moduleId: 2,
        sessionNumber: "2.18",
        title: "Module 2 Final Assessment",
        objective: "Evaluation of line accuracy, exit speed, and braking",
        car: "Mazda MX-5 Miata 1994",
        track: "Lime Rock Park - South",
        durationMinutes: 60,
        keyActivity: "12-lap timed evaluation",
        passingCriteria: "Pass score > 90% across all traffic lights"
      }
    ]
  },
  {
    id: 3,
    title: "The Real-World Line",
    bookChapter: "Chapter 3 - The Real-World Line",
    durationDays: 45,
    sessionCount: 18,
    focus: "Advanced line concepts, compromise corners",
    recommendedCars: ["Subaru BRZ 2013", "Honda Civic Type R 2018"],
    learningObjectives: [
      "Identify and correct early/late apex at speed",
      "Handle decreasing, increasing, and constant radius corners",
      "Execute compromise corner strategies",
      "Recognize and use track camber",
      "Adapt line for variable grip conditions"
    ],
    sessions: [
      {
        id: "3.1",
        moduleId: 3,
        sessionNumber: "3.1",
        title: "Speed Changes Things",
        objective: "How speed shifts optimal apex location",
        car: "Subaru BRZ 2013",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Compare low vs high speed line choices",
        passingCriteria: "Late apex positioning at higher speeds"
      },
      {
        id: "3.9",
        moduleId: 3,
        sessionNumber: "3.9",
        title: "Compromise Corners & Linking Turns",
        objective: "Sacrifice speed in turn 1 to maximize turn 2 exit velocity",
        car: "Honda Civic Type R 2018",
        track: "Mid-Ohio - Full",
        durationMinutes: 45,
        keyActivity: "Practice the Keyhole complex at Mid-Ohio",
        passingCriteria: "Higher exit speed onto back straightaway"
      }
    ]
  },
  {
    id: 4,
    title: "Mastering Car Control",
    bookChapter: "Chapter 4 - Mastering Car Control",
    durationDays: 60,
    sessionCount: 24,
    focus: "Oversteer, understeer, rotation, slides",
    recommendedCars: ["Subaru BRZ 2013", "Ford Mustang GT 2018", "Dodge Challenger SRT Hellcat 2015"],
    learningObjectives: [
      "Feel and recognize understeer and oversteer",
      "Master the correction-pause-recovery technique",
      "Manage trailing throttle and power oversteer",
      "Control rotation at corner entry and exit",
      "Develop confidence at the limit of traction"
    ],
    sessions: [
      {
        id: "4.3",
        moduleId: 4,
        sessionNumber: "4.3",
        title: "Slip Angle & Yaw Feeling",
        objective: "Feel optimal tire slip angle through force feedback",
        car: "Subaru BRZ 2013",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Sustain 6-8 degree slip angle through long sweeper",
        passingCriteria: "Maintain maximum lateral acceleration"
      },
      {
        id: "4.9",
        moduleId: 4,
        sessionNumber: "4.9",
        title: "Correction, Pause, Recovery Technique",
        objective: "Master the 3-step oversteer catch method from Skip Barber",
        car: "Ford Mustang GT 2018",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Induce rear slide and apply Correction -> Pause -> Recovery",
        passingCriteria: "Catch slide without secondary snap"
      }
    ]
  },
  {
    id: 5,
    title: "Braking and Entering",
    bookChapter: "Chapter 5 - Braking and Entering",
    durationDays: 45,
    sessionCount: 18,
    focus: "Trail-braking, threshold braking, transitions",
    recommendedCars: ["Honda Civic Type R 2018", "BMW M3 1997"],
    learningObjectives: [
      "Master throttle-brake and brake-throttle transitions",
      "Execute threshold braking effectively",
      "Understand and apply the friction circle concept",
      "Demonstrate advanced trail-braking technique"
    ],
    sessions: [
      {
        id: "5.8",
        moduleId: 5,
        sessionNumber: "5.8",
        title: "Brake-Turning & Trail-Braking Mechanics",
        objective: "Use trailing brake force to rotate car into corner entry",
        car: "BMW M3 1997",
        track: "Mid-Ohio - Full",
        durationMinutes: 45,
        keyActivity: "Progressive brake pressure release during turn-in",
        passingCriteria: "Rotate nose into apex using brake pedal"
      }
    ]
  },
  {
    id: 6,
    title: "Shifting",
    bookChapter: "Chapter 6 - Shifting",
    durationDays: 30,
    sessionCount: 12,
    focus: "Heel-toe downshifting, throttle blipping, upshifting",
    recommendedCars: ["Mazda MX-5 Miata 1994", "BMW M3 1997"],
    learningObjectives: [
      "Execute proper heel-toe downshifts",
      "Master throttle blipping during braking",
      "Perform quick, smooth upshifts without unsettling chassis"
    ],
    sessions: [
      {
        id: "6.3",
        moduleId: 6,
        sessionNumber: "6.3",
        title: "Heel-Toe Downshift Technique",
        objective: "Blip throttle while holding constant brake pedal pressure",
        car: "Mazda MX-5 Miata 1994",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "Practice 3-2 downshift braking into T1",
        passingCriteria: "No rear wheel hop or brake pressure drop during shift"
      }
    ]
  },
  {
    id: 7,
    title: "Working Up a Track",
    bookChapter: "Chapter 7 - Working Up a Track: From Map to Laps",
    durationDays: 45,
    sessionCount: 18,
    focus: "Track analysis, reference points, systematic learning",
    recommendedCars: ["BMW M3 1997", "Chevrolet Camaro ZL1 2017"],
    learningObjectives: [
      "Systematically analyze a new track layout",
      "Identify key reference points and corner priorities",
      "Develop line, brake points, and exit speeds methodically"
    ],
    sessions: [
      {
        id: "7.5",
        moduleId: 7,
        sessionNumber: "7.5",
        title: "First Slow Lap & Reference Mapping",
        objective: "Systematically dissect a brand new circuit at 50% pace",
        car: "BMW M3 1997",
        track: "Silverstone Circuit - GP",
        durationMinutes: 45,
        keyActivity: "Walk through braking markers, turn-in points, and apexes",
        passingCriteria: "Map out all 18 corners on Silverstone GP"
      }
    ]
  },
  {
    id: 8,
    title: "Finding Lap Time",
    bookChapter: "Chapter 8 - Finding Lap Time",
    durationDays: 45,
    sessionCount: 18,
    focus: "Data analysis, telemetry review, improvement strategies",
    recommendedCars: ["Chevrolet Camaro ZL1 2017", "Porsche 911 GT3 2007"],
    learningObjectives: [
      "Understand basic telemetry and data collection",
      "Identify time loss areas using sector analysis",
      "Compare braking, throttle, and steering data overlays"
    ],
    sessions: [
      {
        id: "8.5",
        moduleId: 8,
        sessionNumber: "8.5",
        title: "Comparing Sector Data",
        objective: "Analyze sector speeds to locate hidden time losses",
        car: "Porsche 911 GT3 2007",
        track: "Watkins Glen - Full",
        durationMinutes: 45,
        keyActivity: "Overlay telemetry telemetry delta against benchmark lap",
        passingCriteria: "Find and eliminate 0.5s time loss in Sector 2"
      }
    ]
  },
  {
    id: 9,
    title: "Passing",
    bookChapter: "Chapter 9 - Passing",
    durationDays: 30,
    sessionCount: 12,
    focus: "Racecraft, drafting, out-braking, defending",
    recommendedCars: ["BMW M3 1997", "Porsche 911 GT3 2007"],
    learningObjectives: [
      "Understand passing rules and racing etiquette",
      "Execute drafting and slipstream passes",
      "Perform braking zone and corner-entry passes safely"
    ],
    sessions: [
      {
        id: "9.6",
        moduleId: 9,
        sessionNumber: "9.6",
        title: "Braking Zone Overtaking",
        objective: "Out-brake opponent on inside line into corner entry",
        car: "BMW M3 1997",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Execute clean inside pass under threshold braking",
        passingCriteria: "Complete pass without contact or running off-track"
      }
    ]
  },
  {
    id: 10,
    title: "The Reality of Racing",
    bookChapter: "Chapter 10 - The Reality of Racing",
    durationDays: 30,
    sessionCount: 12,
    focus: "Starts, race strategy, traffic, mental preparation",
    recommendedCars: ["Porsche 911 GT3 2007", "Ferrari 458 Italia 2009"],
    learningObjectives: [
      "Execute qualifying and race starts smoothly",
      "Manage race distance and tire degradation",
      "Maintain focus and consistency under race pressure"
    ],
    sessions: [
      {
        id: "10.5",
        moduleId: 10,
        sessionNumber: "10.5",
        title: "Rolling Starts & Lap 1 Positioning",
        objective: "Survive and gain positions on chaotic initial race laps",
        car: "Ferrari 458 Italia 2009",
        track: "Watkins Glen - Full",
        durationMinutes: 45,
        keyActivity: "Simulated rolling start into T1 traffic",
        passingCriteria: "Gain 2 positions on Lap 1 cleanly"
      }
    ]
  },
  {
    id: 11,
    title: "Accidents",
    bookChapter: "Chapter 11 - Accidents",
    durationDays: 15,
    sessionCount: 6,
    focus: "Spins, recovery, accident avoidance, safety",
    recommendedCars: ["Dodge Challenger SRT Hellcat 2015"],
    learningObjectives: [
      "Execute both-feet-in spin recovery",
      "Identify early signs of loss of control",
      "Avoid secondary collisions"
    ],
    sessions: [
      {
        id: "11.1",
        moduleId: 11,
        sessionNumber: "11.1",
        title: "Spin Recovery & Both Feet In",
        objective: "Press clutch and brake simultaneously during a spin",
        car: "Dodge Challenger SRT Hellcat 2015",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "Induce high-speed spin and execute Both Feet In",
        passingCriteria: "Stop car straight without hitting barriers"
      }
    ]
  },
  {
    id: 12,
    title: "Racing in the Rain",
    bookChapter: "Chapter 12 - Racing in the Rain",
    durationDays: 30,
    sessionCount: 12,
    focus: "Wet weather lines, smooth inputs, rim shot technique",
    recommendedCars: ["Subaru BRZ 2013", "Audi R8 V10 plus 2016"],
    learningObjectives: [
      "Find wet weather racing line off the rubbered rubber line",
      "Execute the rim shot technique around corner exteriors",
      "Modulate inputs for reduced friction limits"
    ],
    sessions: [
      {
        id: "12.3",
        moduleId: 12,
        sessionNumber: "12.3",
        title: "Finding the Rain Line",
        objective: "Drive around rubbered dry apexes to find grip on bare asphalt",
        car: "Subaru BRZ 2013",
        track: "Lime Rock Park - South (Wet)",
        durationMinutes: 45,
        keyActivity: "Practice outer rain line around Big Bend",
        passingCriteria: "Gain +4 MPH mid-corner speed over dry line in wet"
      }
    ]
  },
  {
    id: 13,
    title: "Tires",
    bookChapter: "Chapter 13 - Tires",
    durationDays: 30,
    sessionCount: 12,
    focus: "Tire management, slip angles, temperatures, wear",
    recommendedCars: ["Porsche 911 GT3 2007", "Chevrolet Corvette Z06 2015"],
    learningObjectives: [
      "Understand friction circle and tire load sensitivity",
      "Manage tire thermal degradation over stint distance",
      "Optimize tire pressures and slip percentages"
    ],
    sessions: [
      {
        id: "13.4",
        moduleId: 13,
        sessionNumber: "13.4",
        title: "Optimum Tire Temperature & Management",
        objective: "Keep tire surface temps in peak operating window (180-210°F)",
        car: "Chevrolet Corvette Z06 2015",
        track: "Grand Oak Raceway - Club",
        durationMinutes: 45,
        keyActivity: "15-lap stint monitoring tire degradation",
        passingCriteria: "Maintain core tire temps within 15°F target window"
      }
    ]
  },
  {
    id: 14,
    title: "Chassis Adjustments",
    bookChapter: "Chapter 14 - Chassis Adjustments",
    durationDays: 45,
    sessionCount: 18,
    focus: "Car setup, roll bars, springs, dampers, brake bias",
    recommendedCars: ["Porsche 911 GT3 2007", "Ferrari 458 Italia 2009"],
    learningObjectives: [
      "Understand load transfer and roll stiffness balance",
      "Adjust brake bias, anti-roll bars, and damper clickers",
      "Diagnose and fix handling imbalance (understeer/oversteer)"
    ],
    sessions: [
      {
        id: "14.2",
        moduleId: 14,
        sessionNumber: "14.2",
        title: "Brake Bias Tuning",
        objective: "Adjust front/rear brake balance for optimal stopping stability",
        car: "Porsche 911 GT3 2007",
        track: "Maple Valley - Short",
        durationMinutes: 45,
        keyActivity: "Tune brake bias from 60% front down to 52% front",
        passingCriteria: "Achieve shortest stopping distance without rear locking"
      }
    ]
  },
  {
    id: 15,
    title: "Comparing Cars",
    bookChapter: "Chapter 15 - Comparing Cars",
    durationDays: 30,
    sessionCount: 12,
    focus: "Adapting technique across FWD, RWD, AWD, and Formula cars",
    recommendedCars: ["Formula Mazda 2015", "Honda Civic Type R 2018", "Porsche 918 Spyder 2014"],
    learningObjectives: [
      "Transfer core racing fundamentals across drastically different car types",
      "Adapt technique to front-wheel drive vs high-downforce open wheelers",
      "Manage aero downforce at high speed"
    ],
    sessions: [
      {
        id: "15.1",
        moduleId: 15,
        sessionNumber: "15.1",
        title: "Formula Open-Wheel Dynamics",
        objective: "Experience low weight, high downforce formula car driving",
        car: "Formula Mazda 2015",
        track: "Lime Rock Park - South",
        durationMinutes: 45,
        keyActivity: "High aero cornering exercise",
        passingCriteria: "Trust high speed downforce in uphill turn"
      }
    ]
  },
  {
    id: 16,
    title: "Inside the World of Racing",
    bookChapter: "Chapter 16 - Inside the World of Racing",
    durationDays: 15,
    sessionCount: 6,
    focus: "Career, fitness, mental prep, business of motorsport",
    recommendedCars: ["N/A"],
    learningObjectives: [
      "Understand physical and mental preparation routines for race day",
      "Plan long-term simracing and track day progression",
      "Reflect on full curriculum mastery"
    ],
    sessions: [
      {
        id: "16.3",
        moduleId: 16,
        sessionNumber: "16.3",
        title: "Mental Preparation & Pre-Race Routines",
        objective: "Develop pre-session mental focus, breathing, and visualization",
        car: "N/A",
        track: "N/A",
        durationMinutes: 30,
        isTheory: true,
        keyActivity: "Build personal pre-race mental routine",
        passingCriteria: "Complete mental preparation plan"
      }
    ]
  }
];
