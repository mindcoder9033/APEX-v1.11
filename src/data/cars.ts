export interface CarInfo {
  id: string;
  name: string;
  year: number;
  class: string;
  driveType: 'RWD' | 'FWD' | 'AWD';
  horsepower: number;
  weightLbs: number;
  topSpeedMph: number;
  description: string;
}

export const CARS_DATABASE: Record<string, CarInfo> = {
  "Mazda MX-5 2016": {
    id: "mazda_mx5_2016",
    name: "Mazda MX-5 Global Cup",
    year: 2016,
    class: "D Class",
    driveType: "RWD",
    horsepower: 155,
    weightLbs: 2337,
    topSpeedMph: 125,
    description: "The ultimate beginner learning car. Communicatively balanced, lightweight, and teaches momentum."
  },
  "Mazda MX-5 Miata 1994": {
    id: "mazda_mx5_1994",
    name: "Mazda MX-5 Miata",
    year: 1994,
    class: "E Class",
    driveType: "RWD",
    horsepower: 128,
    weightLbs: 2293,
    topSpeedMph: 118,
    description: "Analog, mechanical feedback perfect for mastering weight transfer and pedal modulation."
  },
  "Subaru BRZ 2013": {
    id: "subaru_brz_2013",
    name: "Subaru BRZ",
    year: 2013,
    class: "D Class",
    driveType: "RWD",
    horsepower: 200,
    weightLbs: 2762,
    topSpeedMph: 135,
    description: "Low center of gravity sports coupe designed for balance, yaw control, and progressive slides."
  },
  "Honda Civic Type R 2018": {
    id: "honda_civic_2018",
    name: "Honda Civic Type R",
    year: 2018,
    class: "C Class",
    driveType: "FWD",
    horsepower: 306,
    weightLbs: 3117,
    topSpeedMph: 169,
    description: "Benchmark front-wheel drive performance hatch. Teaches lift-off oversteer and FWD traction management."
  },
  "BMW M3 1997": {
    id: "bmw_m3_1997",
    name: "BMW M3 E36",
    year: 1997,
    class: "C Class",
    driveType: "RWD",
    horsepower: 240,
    weightLbs: 3175,
    topSpeedMph: 145,
    description: "Iconic chassis balance with inline-6 engine. Outstanding feedback for heel-toe downshifting."
  },
  "Ford Mustang GT 2018": {
    id: "ford_mustang_2018",
    name: "Ford Mustang GT",
    year: 2018,
    class: "B Class",
    driveType: "RWD",
    horsepower: 460,
    weightLbs: 3705,
    topSpeedMph: 155,
    description: "High torque V8 rear-wheel drive car. Crucial for practicing power oversteer control."
  },
  "Dodge Challenger SRT Hellcat 2015": {
    id: "dodge_hellcat_2015",
    name: "Dodge Challenger SRT Hellcat",
    year: 2015,
    class: "A Class",
    driveType: "RWD",
    horsepower: 707,
    weightLbs: 4449,
    topSpeedMph: 199,
    description: "700+ HP muscle car. Forces precise throttle discipline, rotation management, and spin recovery."
  },
  "Porsche 911 GT3 2007": {
    id: "porsche_911_2007",
    name: "Porsche 911 GT3 (997)",
    year: 2007,
    class: "S Class",
    driveType: "RWD",
    horsepower: 415,
    weightLbs: 3075,
    topSpeedMph: 192,
    description: "Rear-engine precision tool. Demands master-level trail-braking to load front tires before apex."
  },
  "Chevrolet Camaro ZL1 2017": {
    id: "camaro_zl1_2017",
    name: "Chevrolet Camaro ZL1",
    year: 2017,
    class: "A Class",
    driveType: "RWD",
    horsepower: 650,
    weightLbs: 3883,
    topSpeedMph: 190,
    description: "Track-focused supercharged sports car with magnetic ride control."
  },
  "Ferrari 458 Italia 2009": {
    id: "ferrari_458_2009",
    name: "Ferrari 458 Italia",
    year: 2009,
    class: "S Class",
    driveType: "RWD",
    horsepower: 562,
    weightLbs: 3042,
    topSpeedMph: 202,
    description: "High-revving mid-engine supercar with sharp turn-in response and race mode electronic differential."
  },
  "Formula Mazda 2015": {
    id: "formula_mazda_2015",
    name: "Formula Mazda",
    year: 2015,
    class: "A Class",
    driveType: "RWD",
    horsepower: 250,
    weightLbs: 1350,
    topSpeedMph: 150,
    description: "Lightweight open-wheel formula car. Teaches aerodynamic downforce dependencies."
  }
};
