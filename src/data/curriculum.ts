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
    focus: "Racing philosophy, problem-solving framework, line, exit speed, braking hierarchy",
    recommendedCars: ["Mazda MX-5 2016"],
    learningObjectives: [
      "Understand the three fundamental racing problems (line, exit speed, braking)",
      "Identify the racing line on a simple track",
      "Recognize the importance of corner exit speed over entry speed",
      "Understand basic threshold braking concepts",
      "Complete 5 consistent laps on Lime Rock - South",
      "Develop self-awareness about the 4 primary driving errors"
    ],
    successCriteria: [
      { criterion: "Completion", requirement: "All 12 sessions completed" },
      { criterion: "Practice", requirement: "Minimum 5 sessions with actual driving" },
      { criterion: "Line Consistency", requirement: "5 clean laps on Lime Rock - South" },
      { criterion: "Knowledge Check", requirement: "80%+ on module quiz" },
      { criterion: "Self-Assessment", requirement: "Complete post-module reflection" }
    ],
    phases: [
      { phase: "PHASE 1", title: "Foundation", days: "Days 1-7", sessions: ["1.1", "1.2", "1.3", "1.4", "1.5"] },
      { phase: "PHASE 2", title: "Development", days: "Days 8-21", sessions: ["1.6", "1.7", "1.8", "1.9", "1.10"] },
      { phase: "PHASE 3", title: "Consolidation", days: "Days 22-30", sessions: ["1.11", "1.12"] }
    ],
    sessions: [
      {
        id: "1.1",
        moduleId: 1,
        sessionNumber: "1.1",
        title: "Introduction to Racing Mindset",
        objective: "Understand race driving as a systematic problem-solving discipline, not an act of bravery",
        car: "N/A",
        track: "N/A",
        durationMinutes: 45,
        isTheory: true,
        keyActivity: "Study the problem-solving framework and skill hierarchy",
        passingCriteria: "Understand core problem-solving priority order (Line → Exit Speed → Braking)",
        quotes: [
          { quote: "I would take one ounce of brains over two pounds of bravado.", author: "David Loring" },
          { quote: "You have to be willing to experiment. Once you find a line that works, you still have to keep looking for something better.", author: "Bryan Herta" }
        ],
        theorySections: [
          {
            title: "The Problem-Solving Framework",
            content: "Racing is not about bravery—it's about solving problems systematically. Every corner presents three fundamental questions:",
            bulletPoints: [
              "1. Where should I drive? → The Line (1st Priority: Accuracy & Radius)",
              "2. How fast can I exit? → Exit Speed (2nd Priority: Straightaway Velocity)",
              "3. How do I slow down? → Braking (3rd Priority: Lap Time Refinement)"
            ]
          },
          {
            title: "The Skill Progression",
            content: "Always approach learning in this exact sequence:",
            tableData: {
              headers: ["Question", "Answer", "Skill Priority"],
              rows: [
                ["Where do I drive?", "The line", "1st"],
                ["How do I carry speed?", "Corner exit speed", "2nd"],
                ["How do I slow down?", "Braking & entering", "3rd"]
              ]
            }
          }
        ],
        keyTakeaways: [
          { takeaway: "Racing is problem-solving", details: "Not about being fearless or taking wild risks." },
          { takeaway: "Three fundamental problems", details: "Line, exit speed, braking—in that exact order." },
          { takeaway: "Brains over bravado", details: "Accuracy and planning beat aggression every time." }
        ]
      },
      {
        id: "1.2",
        moduleId: 1,
        sessionNumber: "1.2",
        title: "The Mayhem of Racing",
        objective: "Experience and demystify the controlled chaos of track driving through slow observation",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 50,
        keyActivity: "First slow, observational lap at 30-45 MPH focusing on visual orientation",
        passingCriteria: "Identify track reference markers and maintain visual focus 300ft ahead",
        quotes: [
          { quote: "It seems like chaos because the novice isn't clued in to the thinking and planning that is going on inside the helmet of the driver.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "Misperception vs. Reality",
            content: "What looks like chaotic speed to an observer is carefully calculated anticipation for a trained driver:",
            tableData: {
              headers: ["Misperception", "Reality"],
              rows: [
                ["It's chaos", "It's planned and controlled"],
                ["The driver is reacting", "The driver is anticipating"],
                ["It's about bravery", "It's about skill and planning"],
                ["Speed is the goal", "Control is the goal"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Leave the pits and build to a comfortable, controlled speed (30-45 MPH).",
          "Notice how the track looks at this speed without lap time pressure.",
          "Observe track edges, elevation shifts, and curbs.",
          "Identify reference points (curbs, trees, distance markers)."
        ],
        debriefQuestions: [
          "What did you notice that surprised you?",
          "Where was the most challenging part of the track?",
          "How did the car feel at this slow speed?"
        ],
        keyTakeaways: [
          { takeaway: "Racing is planned", details: "The driver is thinking and anticipating, not reacting." },
          { takeaway: "Speed is earned", details: "Go fast by being accurate first." },
          { takeaway: "Control is the goal", details: "The thrill comes from complete mastery and precision." }
        ]
      },
      {
        id: "1.3",
        moduleId: 1,
        sessionNumber: "1.3",
        title: "The Three Abilities",
        objective: "Identify and isolate the three fundamental capabilities of a racecar on track",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 50,
        keyActivity: "Lap exercise mentally categorizing full throttle, braking, and steering zones",
        passingCriteria: "Zero overlap between 100% braking force and initial turn-in steering",
        quotes: [
          { quote: "It doesn't take much talent to hold the steering wheel straight and press the gas pedal to the floor.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Three Fundamental Capabilities",
            content: "A car operates in three distinct states around a lap:",
            tableData: {
              headers: ["Ability", "What it means", "Zone on Track"],
              rows: [
                ["Acceleration", "Using 100% of horsepower", "Straights (70-80% of lap)"],
                ["Braking", "Slowing the car down", "Approaching corners"],
                ["Cornering", "Changing direction", "Through corners"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Complete a lap at 40-50 MPH.",
          "Mentally mark where you are full throttle, braking, and turning.",
          "Note how 70-80% of the lap duration is dedicated to acceleration."
        ],
        debriefQuestions: [
          "How much of the lap was at full throttle?",
          "Where were the braking zones?",
          "What did you notice about cornering transitions?"
        ],
        keyTakeaways: [
          { takeaway: "Acceleration dominates", details: "70-80% of the lap is spent accelerating." },
          { takeaway: "Cornering is critical", details: "Corner exit speed dictates speed down the entire next straight." },
          { takeaway: "Braking is precise", details: "Refining brake points is the final step in lap time optimization." }
        ]
      },
      {
        id: "1.4",
        moduleId: 1,
        sessionNumber: "1.4",
        title: "Finding the Line",
        objective: "Understand and practice the geometry of the outside-inside-outside racing line",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 55,
        keyActivity: "Hit Turn-In, Apex, and Track-Out reference points consistently",
        passingCriteria: "Hit all apex curbs within 1 meter for 5 consecutive laps",
        quotes: [
          { quote: "The speed a car can attain is directly related to the radius of the arc it's on.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Three Reference Points",
            content: "Every corner requires three precise geographical markers:",
            tableData: {
              headers: ["Point", "Location", "Action"],
              rows: [
                ["Turn-In", "Outside track edge", "Initiate wheel rotation"],
                ["Apex", "Inside track edge", "Car reaches closest point to inside curb"],
                ["Track-Out", "Outside track edge", "Complete arc, unwind wheel, apply full throttle"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Drive at 40-55 MPH focusing strictly on accuracy over speed.",
          "Verbalize reference points aloud: 'Turn-in... Apex... Track-out...'",
          "Focus on Turn 1 (Classic right-hander), Turn 2 (Uphill banking), and Turn 3 (Sharp right)."
        ],
        debriefQuestions: [
          "Which reference point was hardest to spot early?",
          "Did you hit all 3 reference points on every lap?",
          "How did hitting the apex affect your exit position?"
        ],
        keyTakeaways: [
          { takeaway: "Racing line = largest radius", details: "Bigger radius allows higher cornering speed." },
          { takeaway: "Reference points are mandatory", details: "Never guess where to turn; use fixed visual markers." },
          { takeaway: "Accuracy before speed", details: "Master placement at 50% pace before adding speed." }
        ]
      },
      {
        id: "1.5",
        moduleId: 1,
        sessionNumber: "1.5",
        title: "Understanding Radius",
        objective: "Prove mathematically and practically how corner radius dictates maximum vehicle speed",
        car: "Mazda MX-5 2016",
        track: "Maple Valley - Short",
        durationMinutes: 55,
        keyActivity: "Compare apex speeds across inside, outside, and racing line arcs",
        passingCriteria: "Demonstrate +10 MPH higher apex speed on the racing line vs. tight inside line",
        quotes: [
          { quote: "The bigger you make the radius, the higher the potential speed.", author: "Going Faster!" },
          { quote: "Although you drive almost 5% further on the line, you do it 37% faster.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Cornering Speed Formula",
            content: "Cornering velocity is bound by physics: Speed² = 15 × G × Radius",
            tableData: {
              headers: ["Line Option", "Arc Radius", "Max Speed", "Comparison"],
              rows: [
                ["Inside line", "103 ft", "39.3 MPH", "Baseline (Tightest)"],
                ["Outside line", "130 ft", "44.1 MPH", "+12% faster"],
                ["Racing line", "195 ft", "54.0 MPH", "+37% faster"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Drive Turn 1 on the tight INSIDE line. Record apex speed (approx ~39 MPH).",
          "Drive Turn 1 on the RACING line (outside-inside-outside). Record apex speed (~54 MPH).",
          "Observe how the longer path is dramatically faster overall."
        ],
        debriefQuestions: [
          "What was the exact speed difference between the inside line and racing line?",
          "Did the racing line feel smoother or more abrupt?",
          "Why does speed gain outweigh the extra distance driven?"
        ],
        keyTakeaways: [
          { takeaway: "Bigger radius = higher speed", details: "You cannot bypass physical grip laws." },
          { takeaway: "Distance penalty is worth it", details: "5% extra distance for 37% higher speed is a massive net win." },
          { takeaway: "Maximize track width", details: "Use every inch of pavement from edge to edge." }
        ]
      },
      {
        id: "1.6",
        moduleId: 1,
        sessionNumber: "1.6",
        title: "Corner Exit Speed",
        objective: "Understand why exit speed governs straightaway velocity and learn wheel unwinding",
        car: "Mazda MX-5 2016",
        track: "Watkins Glen - Short",
        durationMinutes: 55,
        targetExitSpeed: 68,
        keyActivity: "Throttle timing drill exiting the final corner onto the main straight",
        passingCriteria: "Gain +3 MPH top speed at the end of the main straight via improved exit speed",
        quotes: [
          { quote: "Corner exit speed determines straightaway speed.", author: "Going Faster!" },
          { quote: "If you're accelerating and cornering, you need to increase the radius of the arc you're on. You do this by gradually unwinding the steering wheel as you exit the turn.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Math of Exit Speed",
            content: "A small exit speed advantage compounds down the entire length of the straightaway:",
            tableData: {
              headers: ["Corner Exit Speed", "Straightaway Gain", "Top Speed at Brake Point", "Distance Advantage"],
              rows: [
                ["55 MPH", "+100 MPH", "155 MPH", "Baseline"],
                ["57 MPH", "+100 MPH", "157 MPH", "+60 feet (4 car lengths!)"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Focus on the final turn onto the main straight at Watkins Glen.",
          "Prioritize patience on entry: get the car rotated early.",
          "Squeeze throttle progressively while unwinding the steering wheel towards track-out.",
          "Observe top speed at the end of the straight."
        ],
        debriefQuestions: [
          "How much did a 2 MPH higher exit speed change your top speed at the end of the straight?",
          "What happened if you applied throttle without unwinding the steering wheel?",
          "Why is patience on entry required for a fast exit?"
        ],
        keyTakeaways: [
          { takeaway: "Exit speed is king", details: "Straightaway speed is created in the corner exit." },
          { takeaway: "Unwind steering wheel", details: "As you open the throttle, open the steering angle." },
          { takeaway: "Slow in, fast out", details: "Never sacrifice exit speed for a rushed entry." }
        ]
      },
      {
        id: "1.7",
        moduleId: 1,
        sessionNumber: "1.7",
        title: "Braking Fundamentals",
        objective: "Master threshold braking pressure and establish consistent brake reference markers",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 55,
        keyActivity: "Progressive brake pressure modulation & brake marker consistency drill into Turn 1",
        passingCriteria: "Initiate braking within +/- 5 feet of target marker on 5 consecutive laps",
        quotes: [
          { quote: "Threshold, because to get to the 100% level of stopping power, you're at the threshold of wheel lockup, right on the edge.", author: "Going Faster!" },
          { quote: "You need to come up with ways to approach the limit in heavy braking in a way that can whittle the time down without taking too big a bite.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "Braking Principles & Procedure",
            content: "Braking slows the car while transferring weight to the front tires for steering traction:",
            bulletPoints: [
              "Squeeze, don't stomp: Apply pressure rapidly but progressively to load front tires.",
              "Find the threshold: Hold pressure right at 85-90% before wheel lockup.",
              "Reference points: Always use physical track markers (distance boards, curb starts).",
              "The Procedure: Brake early → Find threshold limit → Move brake marker later incrementally."
            ]
          }
        ],
        exerciseInstructions: [
          "Approach Turn 1 braking zone from high speed.",
          "Start braking conservatively at the 150m board.",
          "Focus on squeezing the brake pedal to threshold without locking.",
          "Move brake point forward in 5-foot increments once consistent."
        ],
        debriefQuestions: [
          "What did threshold pressure feel like through the brake pedal?",
          "Were your brake markers consistent lap after lap?",
          "What happens if you stomp the brake pedal abruptly?"
        ],
        keyTakeaways: [
          { takeaway: "Squeeze, don't stomp", details: "Progressive pressure transfers weight cleanly to front tires." },
          { takeaway: "Use visual markers", details: "Never brake by feel alone; rely on fixed distance markers." },
          { takeaway: "Incremental approach", details: "Move brake markers closer to turn-in step by step." }
        ]
      },
      {
        id: "1.8",
        moduleId: 1,
        sessionNumber: "1.8",
        title: "The Framework of Fast Laps",
        objective: "Integrate line, exit speed, and braking into a unified, fluid lap execution",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 55,
        keyActivity: "Full lap integration applying line, exit throttle, and threshold braking in flow",
        passingCriteria: "3 consecutive clean laps hitting line, exit speed target, and brake markers",
        quotes: [
          { quote: "Line, exit speed, braking. Master them in that order, and speed will follow naturally.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Complete Lap Coding Framework",
            content: "Visualize a lap as distinct input transition zones:",
            tableData: {
              headers: ["Zone", "Action", "Focus"],
              rows: [
                ["Straightaway", "Full Throttle (100%)", "Maximum acceleration & shift points"],
                ["Braking Zone", "Threshold Braking", "Straight-line deceleration & weight transfer"],
                ["Turn-In to Apex", "Trail/Release & Coast", "Radius arc geometry & apex alignment"],
                ["Apex to Exit", "Unwind & Squeeze Throttle", "Corner exit speed onto next straight"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Lap 1: Focus 100% on line placement accuracy.",
          "Lap 2: Add focus on smooth exit throttle unwinding.",
          "Lap 3: Add threshold braking at designated markers.",
          "Laps 4-5: Combine all 3 skills into seamless flow."
        ],
        debriefQuestions: [
          "Which of the three skills required the most mental focus?",
          "Did combining all three feel natural or rushed?",
          "How did your lap times compare to single-skill focus laps?"
        ],
        keyTakeaways: [
          { takeaway: "Skills build sequentially", details: "Line → Exit Speed → Braking." },
          { takeaway: "Consistency over peak speed", details: "Clean, repeatable laps yield lower average times." },
          { takeaway: "Seamless transitions", details: "Smoothly transition between throttle, brake, and steering inputs." }
        ]
      },
      {
        id: "1.9",
        moduleId: 1,
        sessionNumber: "1.9",
        title: "Charting a Lap",
        objective: "Develop the mental visualization discipline to map every corner before driving",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 50,
        keyActivity: "Complete the interactive lap chart for Lime Rock Park - South and execute on track",
        passingCriteria: "100% recall of written lap chart parameters during driving execution",
        quotes: [
          { quote: "A good driver knows what needs to be done at every point on the racetrack and takes the time to develop the skill needed to make the proper moves.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The Lap Planning Discipline",
            content: "Before turning the wheel, a driver must specify 5 variables per corner:",
            bulletPoints: [
              "1. Brake Marker (Distance board, curbing, tree)",
              "2. Turn-In Point (Outside track edge mark)",
              "3. Apex Location (Inside curb geometry)",
              "4. Track-Out Target (Outside exit edge)",
              "5. Gear Selection (RPM powerband maintenance)"
            ]
          }
        ],
        lapChartTemplate: [
          { cornerName: "Turn 1 (Big Bend)", brakePoint: "100m Board", turnIn: "Outer Curb Start", apex: "Mid-Curb Apex", trackOut: "Exit Curbing", suggestedGear: "3rd Gear" },
          { cornerName: "Turn 2 (The Uphill)", brakePoint: "50m Board", turnIn: "Right Edge Marker", apex: "Banking Compression", trackOut: "Left Edge", suggestedGear: "3rd Gear" },
          { cornerName: "Turn 3 (West Bend)", brakePoint: "75m Marker", turnIn: "Outside Curb", apex: "Inner Curb Peak", trackOut: "Outside Curbing", suggestedGear: "4th Gear" }
        ],
        exerciseInstructions: [
          "Review and customize your Lap Chart template.",
          "Drive a session reciting each corner's plan before arriving at the turn-in point.",
          "Note any corner where actual performance deviated from the chart."
        ],
        debriefQuestions: [
          "Did your physical lap match your mental lap chart?",
          "Where did you deviate from your plan?",
          "How did charting reduce in-car anxiety and mental overload?"
        ],
        keyTakeaways: [
          { takeaway: "Plan before you drive", details: "Mental mapping eliminates hesitation." },
          { takeaway: "Specific reference points", details: "Define exact visual markers for every single corner." },
          { takeaway: "Refine continuously", details: "Update your chart as your pace and reference points evolve." }
        ]
      },
      {
        id: "1.10",
        moduleId: 1,
        sessionNumber: "1.10",
        title: "Sample Run & Target Pace",
        objective: "Calibrate driving smoothness against benchmark video/telemetry reference runs",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 50,
        keyActivity: "Pacing exercise striving for maximum input smoothness behind coach reference pace",
        passingCriteria: "Maintain lap time consistency within 2.0 seconds of benchmark target pace",
        quotes: [
          { quote: "It's remarkable how something so repetitive can be so much fun.", author: "Going Faster!" },
          { quote: "The same car, driven closer to its limits, would be some four seconds per lap faster.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "Attributes of a Benchmark Run",
            content: "Fast laps appear effortless because inputs are smooth and progressive:",
            bulletPoints: [
              "Steering: Single continuous arc without mid-corner sawing or corrections.",
              "Braking: Immediate rise to threshold followed by clean trail release.",
              "Throttle: Squeezed smoothly in synchronization with unwinding steering.",
              "Chassis Balance: Car remains settled without abrupt pitch or roll oscillations."
            ]
          }
        ],
        exerciseInstructions: [
          "Review sample run telemetry and video cues.",
          "Drive 5 laps concentrating on minimal steering wheel motion.",
          "Strive for smooth, effortless pace over aggressive driving."
        ],
        debriefQuestions: [
          "Where did your driving feel rushed compared to the sample run?",
          "What effect did smoother inputs have on your lap times?",
          "Did effortless driving feel faster or slower?"
        ],
        keyTakeaways: [
          { takeaway: "Smooth is fast", details: "Aggressive inputs scrub tire speed and disrupt chassis balance." },
          { takeaway: "Fast looks effortless", details: "The best laps feel calm and relaxed inside the cockpit." },
          { takeaway: "Calibrate your baseline", details: "Compare your telemetry data overlays against benchmark runs." }
        ]
      },
      {
        id: "1.11",
        moduleId: 1,
        sessionNumber: "1.11",
        title: "Diagnosing Beginner Errors",
        objective: "Identify, diagnose, and self-correct the four most common beginner driving mistakes",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 50,
        keyActivity: "Diagnose early apexing, over-braking, bad downshifts, and trailing throttle oversteer",
        passingCriteria: "Identify and self-correct 3 simulated early-apex entry errors without spinning",
        quotes: [
          { quote: "An early apex is by far the most common mistake that gets both novice and experienced race drivers off the racetrack.", author: "Going Faster!" }
        ],
        theorySections: [
          {
            title: "The 4 Primary Beginner Errors",
            content: "Recognize symptoms and immediately apply the corrective driver action:",
            tableData: {
              headers: ["Mistake", "Symptom", "Root Cause", "Correction"],
              rows: [
                ["1. Early Apexing", "Running wide at exit / needing more lock", "Turned in too early", "Delay turn-in point; apex later"],
                ["2. Over-Braking / Late Brakes", "Blowing past turn-in / lockup", "No reference point / panic", "Establish fixed brake marker early"],
                ["3. Bad Downshifts", "Rear tire chirp / tail wiggle", "Mismatched engine revs", "Blip throttle on downshift"],
                ["4. Careless Throttle Lifts", "Sudden rear end slide (TTO)", "Abruptly lifting gas in corner", "Maintain maintenance throttle or smooth lift"]
              ]
            }
          }
        ],
        exerciseInstructions: [
          "Drive a session paying close attention to corner exits.",
          "If you run out of room at track-out, diagnose: 'I turned in too early (early apex)'.",
          "On subsequent lap, delay turn-in by 10 feet and check track-out room."
        ],
        debriefQuestions: [
          "Which of the 4 mistakes occurred most frequently in your driving?",
          "How did delaying turn-in resolve exit space problems?",
          "Did you experience any trailing throttle oversteer from abrupt gas lifts?"
        ],
        keyTakeaways: [
          { takeaway: "Early apex is enemy #1", details: "Turning in too early forces you wide at exit." },
          { takeaway: "Fix root causes", details: "Adjust reference points rather than forcing the steering wheel." },
          { takeaway: "Smooth pedal releases", details: "Never snap off throttle or dump the clutch abruptly." }
        ]
      },
      {
        id: "1.12",
        moduleId: 1,
        sessionNumber: "1.12",
        title: "Module 1 Review & Assessment",
        objective: "Validate comprehensive Module 1 mastery through Knowledge Check Quiz and 5-Lap Assessment",
        car: "Mazda MX-5 2016",
        track: "Lime Rock Park - South",
        durationMinutes: 60,
        keyActivity: "Complete 15-question Knowledge Check Quiz, 5-lap driving assessment, and self-reflection",
        passingCriteria: "Score >= 80% on quiz assessment AND complete 5 clean consistent laps",
        quizQuestions: [
          {
            id: 1,
            section: 'A',
            question: "What are the three fundamental problems in race driving in order of priority?",
            options: [
              "Braking, Top Speed, Steering",
              "Line, Corner Exit Speed, Braking",
              "Entry Speed, Apex Speed, Exit Speed",
              "Downshifting, Throttle Control, Tire Care"
            ],
            correctAnswer: 1,
            explanation: "The Skip Barber framework establishes Line (1st), Corner Exit Speed (2nd), and Braking (3rd)."
          },
          {
            id: 2,
            section: 'A',
            question: "What physical parameter dictates maximum potential cornering speed?",
            options: [
              "Engine Horsepower",
              "Corner Radius of the arc",
              "Gear Ratio",
              "Steering Wheel Diameter"
            ],
            correctAnswer: 1,
            explanation: "Speed² = 15 × G × Radius. A larger radius allows a higher cornering velocity."
          },
          {
            id: 3,
            section: 'A',
            question: "Why is corner exit speed more important than entry speed?",
            options: [
              "It saves brake pad wear",
              "It determines velocity down the entire following straightaway",
              "It prevents front tire understeer",
              "It looks smoother on camera"
            ],
            correctAnswer: 1,
            explanation: "A 2 MPH exit speed advantage carries down the entire straight, giving a multi-car length advantage."
          },
          {
            id: 4,
            section: 'A',
            question: "What is the classic 'outside-inside-outside' path called?",
            options: [
              "The Defensive Line",
              "The Rain Line",
              "The Racing Line",
              "The Geometric Center Line"
            ],
            correctAnswer: 2,
            explanation: "The Racing Line connects Turn-In (outside), Apex (inside), and Track-Out (outside) for maximum radius."
          },
          {
            id: 5,
            section: 'A',
            question: "What are the three mandatory reference points for every corner?",
            options: [
              "Speed, RPM, Gear",
              "Turn-In, Apex, Track-Out",
              "Brake, Clutch, Throttle",
              "Start, Middle, Finish"
            ],
            correctAnswer: 1,
            explanation: "Every corner is defined by Turn-In, Apex, and Track-Out reference markers."
          },
          {
            id: 6,
            section: 'B',
            question: "What is threshold braking?",
            options: [
              "Braking at 50% pedal pressure to save tires",
              "100% braking right at the edge of wheel lockup",
              "Stomping the brake pedal as fast as possible",
              "Braking only after turn-in is complete"
            ],
            correctAnswer: 1,
            explanation: "Threshold braking operates right at 85-90% pressure at the edge of tire lockup."
          },
          {
            id: 7,
            section: 'B',
            question: "What should you do if a tire begins to lock under heavy braking?",
            options: [
              "Press the brake pedal harder",
              "Turn the steering wheel sharply",
              "Slightly relax brake pressure, then re-apply",
              "Pull the handbrake"
            ],
            correctAnswer: 2,
            explanation: "Relaxing brake pedal pressure restores tire rotation and steering control."
          },
          {
            id: 8,
            section: 'B',
            question: "Why are visual brake markers necessary?",
            options: [
              "They are required by track marshals",
              "They ensure consistent braking points lap after lap",
              "They help cool the brakes",
              "They indicate when to upshift"
            ],
            correctAnswer: 1,
            explanation: "Fixed markers eliminate guessing and allow systematic incremental adjustment."
          },
          {
            id: 9,
            section: 'B',
            question: "How should initial brake pedal pressure be applied?",
            options: [
              "Stomp abruptly",
              "Squeeze progressively to load front tires",
              "Pump the pedal three times",
              "Tap gently and coast"
            ],
            correctAnswer: 1,
            explanation: "Squeezing loads front tires progressively, expanding the friction limit."
          },
          {
            id: 10,
            section: 'B',
            question: "What is 'The Procedure' for refining braking markers?",
            options: [
              "Brake as late as possible on Lap 1",
              "Start conservative, find threshold, then move brake point later incrementally",
              "Brake at the same spot regardless of speed",
              "Never move brake markers once set"
            ],
            correctAnswer: 1,
            explanation: "Start safe, establish threshold pressure, then move brake markers closer step-by-step."
          },
          {
            id: 11,
            section: 'C',
            question: "What is the single most common mistake made by novice drivers?",
            options: [
              "Late turn-in",
              "Early apexing",
              "Braking too early",
              "Shifting too late"
            ],
            correctAnswer: 1,
            explanation: "Early apexing forces the car wide at corner exit, scrubing speed or causing off-tracks."
          },
          {
            id: 12,
            section: 'C',
            question: "What causes Trailing Throttle Oversteer (TTO)?",
            options: [
              "Smoothly accelerating at exit",
              "Abruptly lifting off the throttle mid-corner",
              "Braking in a straight line",
              "Upshifting on a straight"
            ],
            correctAnswer: 1,
            explanation: "Lifting abruptly shifts weight off the rear tires, causing the rear end to slide out."
          },
          {
            id: 13,
            section: 'C',
            question: "What technique is used to unwind the steering wheel at corner exit?",
            options: [
              "Hold steering lock fixed and floor gas",
              "Open steering angle progressively as throttle is squeezed",
              "Cross arms over wheel",
              "Let go of steering wheel completely"
            ],
            correctAnswer: 1,
            explanation: "As throttle opens, open steering angle towards track-out to increase exit radius."
          },
          {
            id: 14,
            section: 'C',
            question: "What is the Golden Rule of Exit Speed?",
            options: [
              "Entry speed matters most",
              "Corner exit speed determines straightaway speed",
              "Brake as late as possible",
              "Apex as early as possible"
            ],
            correctAnswer: 1,
            explanation: "Exit speed governs top speed down the entire next straightaway."
          },
          {
            id: 15,
            section: 'C',
            question: "What is the correct mindset for race driving according to Skip Barber?",
            options: [
              "Bravery and risk-taking",
              "Systematic problem-solving",
              "Aggressive defending",
              "Pure instinct without planning"
            ],
            correctAnswer: 1,
            explanation: "Racing is a problem-solving discipline: brains over bravado."
          }
        ],
        keyTakeaways: [
          { takeaway: "You have the framework", details: "Line → Exit Speed → Braking hierarchy established." },
          { takeaway: "You have the tools", details: "Reference points, smooth inputs, and self-diagnostics." },
          { takeaway: "Ready for Module 2", details: "Consolidate these fundamentals as you move to 'The Three Basics'." }
        ]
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
