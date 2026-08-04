export interface TrackInfo {
  id: string;
  name: string;
  location: string;
  layout: string;
  lengthMiles: number;
  turns: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
}

export const TRACKS_DATABASE: Record<string, TrackInfo> = {
  "Lime Rock Park - South": {
    id: "lime_rock_south",
    name: "Lime Rock Park",
    location: "Lakeville, Connecticut, USA",
    layout: "South Chicane",
    lengthMiles: 1.50,
    turns: 7,
    difficulty: "Beginner",
    description: "Short, flowing circuit perfect for learning momentum, line geometry, and rhythm."
  },
  "Maple Valley - Short": {
    id: "maple_valley_short",
    name: "Maple Valley",
    location: "Vermont, USA",
    layout: "Short Circuit",
    lengthMiles: 1.15,
    turns: 6,
    difficulty: "Beginner",
    description: "Elevation changes and cambered turns ideal for feeling weight transfer and throttle squeeze."
  },
  "Watkins Glen - Short": {
    id: "watkins_glen_short",
    name: "Watkins Glen International",
    location: "Watkins Glen, New York, USA",
    layout: "Short Course",
    lengthMiles: 2.45,
    turns: 8,
    difficulty: "Intermediate",
    description: "High-speed straights with heavy threshold braking zones into banked corners."
  },
  "Watkins Glen - Full": {
    id: "watkins_glen_full",
    name: "Watkins Glen International",
    location: "Watkins Glen, New York, USA",
    layout: "Full Course with Bus Stop",
    lengthMiles: 3.40,
    turns: 11,
    difficulty: "Advanced",
    description: "Iconic North American Grand Prix venue demanding high precision through the Essess and Boot."
  },
  "Grand Oak Raceway - Club": {
    id: "grand_oak_club",
    name: "Grand Oak Raceway",
    location: "USA",
    layout: "Club Circuit",
    lengthMiles: 1.82,
    turns: 10,
    difficulty: "Beginner",
    description: "Wide runoffs with constant-radius corners ideal for skidpan, car control, and slide recovery."
  },
  "Mid-Ohio - Full": {
    id: "mid_ohio_full",
    name: "Mid-Ohio Sports Car Course",
    location: "Lexington, Ohio, USA",
    layout: "Full Course",
    lengthMiles: 2.25,
    turns: 15,
    difficulty: "Advanced",
    description: "Technical, elevation-rich layout featuring blind crests, off-camber turns, and compromise complexes."
  },
  "Silverstone Circuit - GP": {
    id: "silverstone_gp",
    name: "Silverstone Circuit",
    location: "Towcester, Northamptonshire, UK",
    layout: "Grand Prix",
    lengthMiles: 3.66,
    turns: 18,
    difficulty: "Advanced",
    description: "Legendary high-speed British venue with Maggotts-Becketts combination testing aerodynamic flow."
  }
};
