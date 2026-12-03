/* =========================
   GR Certified Page Data
   Structured data for /certified:
   - Core certification pillars (4 cards)
   - Spotlight checks (7 core highlights)
   - Report showcase cards (3 portrait cards)
   - Full 150-point inspection breakdown (7 categories, 150 total items)
   - 3-step reconditioning process
   - Orbital categories
   - FAQs (6 items)
========================= */

export interface InspectionCategory {
  id: string;
  label: string;
  items: string[];
}

export interface CertifiedPillar {
  id: "inspection" | "exchange" | "warranty" | "carfax";
  title: string;
  subtitle: string;
}

export interface ReportCardItem {
  id: string;
  title: string;
  subtitle: string;
  imageKey: "inspection" | "diagnostics" | "carfax";
  badge: string;
}

export interface ReconditioningStep {
  title: string;
  description: string;
  imageKey: "inspect" | "address" | "review";
}

export interface CertifiedFaqItem {
  question: string;
  answer: string;
}

export const CERTIFICATION_PILLARS: CertifiedPillar[] = [
  {
    id: "inspection",
    title: "150-point inspection",
    subtitle: "See everything we checked.",
  },
  {
    id: "exchange",
    title: "10-day exchange",
    subtitle: "Make sure it feels right.",
  },
  {
    id: "warranty",
    title: "6-month warranty",
    subtitle: "Get coverage after you buy.",
  },
  {
    id: "carfax",
    title: "CARFAX history report",
    subtitle: "See the car's reported history.",
  },
];

export const SPOTLIGHT_CHECKS: string[] = [
  "Engine & Powertrain Performance",
  "Transmission & Drivetrain Health",
  "Brake Rotor, Pad & Fluid Check",
  "OBD2 Computer & Sensor Diagnostics",
  "Suspension, Steering & Alignment",
  "Battery & Charging System Health",
  "No Flood, Frame or Salvage History",
];

export const REPORT_CARDS: ReportCardItem[] = [
  {
    id: "inspection-report",
    title: "Inspection report",
    subtitle: "See all 150 results.",
    imageKey: "inspection",
    badge: "150-Point Certified",
  },
  {
    id: "diagnostics-detailing",
    title: "Diagnostics & detailing",
    subtitle: "Mechanical checks plus triple-stage detailing.",
    imageKey: "diagnostics",
    badge: "Shop Verified",
  },
  {
    id: "carfax-report",
    title: "CARFAX report",
    subtitle: "See the car's history.",
    imageKey: "carfax",
    badge: "Clean History",
  },
];

/**
 * Exact 150-point checklist grouped into 7 categories:
 * 11 + 4 + 17 + 42 + 50 + 19 + 7 = 150 total checks.
 */
export const INSPECTION_CATEGORIES: InspectionCategory[] = [
  {
    id: "road-test",
    label: "Road test",
    items: [
      "Road Test",
      "Powertrain Performance",
      "Transmission Performance",
      "Differential Performance",
      "Wheel Bearing Performance",
      "Braking Performance",
      "Suspension Performance",
      "Steering Performance",
      "Engine Starting",
      "Tire Pressure System (TPMS)",
      "Computer Diagnosis / OBD2",
    ],
  },
  {
    id: "safety",
    label: "Safety",
    items: [
      "Correct VIN Plate",
      "Anti-Theft Labels",
      "Clean Vehicle History",
      "No Reported Flood Damage / Salvage / Frame Issues",
    ],
  },
  {
    id: "wheels-tires",
    label: "Wheels and tires",
    items: [
      "Front Left Tire Manufacturer & Size",
      "Front Right Tire Manufacturer & Size",
      "Rear Left Tire Manufacturer & Size",
      "Rear Right Tire Manufacturer & Size",
      "Front Left Tire Condition",
      "Front Right Tire Condition",
      "Rear Left Tire Condition",
      "Rear Right Tire Condition",
      "Front Left Wheel Condition",
      "Front Right Wheel Condition",
      "Rear Left Wheel Condition",
      "Rear Right Wheel Condition",
      "Front Left Tire Tread Depth",
      "Front Right Tire Tread Depth",
      "Rear Left Tire Tread Depth",
      "Rear Right Tire Tread Depth",
      "Spare Tire / Mobility Kit",
    ],
  },
  {
    id: "exterior",
    label: "Exterior",
    items: [
      "Front Wiper Blades",
      "Rear Wiper Blade",
      "Windshield Washer System",
      "Body Panel Alignment",
      "Exterior Scratches Check",
      "Exterior Dings Check",
      "Exterior Dents Check",
      "Paint Finish & Clearcoat",
      "Weatherstripping & Door Seals",
      "Undercarriage & Body Rust Check",
      "Headlights (Low & High Beam)",
      "Daytime Running Lights",
      "Front Turn Signals",
      "Rear Turn Signals",
      "Brake Lights & High-Mount Stop Light",
      "Tail Lights & License Plate Lights",
      "Fog / Auxiliary Lights",
      "Driver Side Mirror & Housing",
      "Passenger Side Mirror & Housing",
      "Front Bumper Condition",
      "Rear Bumper Condition",
      "Frame & Structural Damage Check",
      "Front Windshield Glass",
      "Rear Window Glass",
      "Front Left Window Glass",
      "Front Right Window Glass",
      "Rear Left Window Glass",
      "Rear Right Window Glass",
      "Sunroof / Moonroof Glass & Seal",
      "Body Filler Detection",
      "Hood Panel & Latch",
      "Driver Front Door",
      "Passenger Front Door",
      "Driver Rear Door",
      "Passenger Rear Door",
      "Floor Pan Integrity",
      "Left Rocker Panel",
      "Right Rocker Panel",
      "Front Left Fender / Quarter Panel",
      "Front Right Fender / Quarter Panel",
      "Rear Left Quarter Panel",
      "Rear Right Quarter Panel",
    ],
  },
  {
    id: "interior",
    label: "Interior",
    items: [
      "Steering Wheel & Tilt / Telescoping",
      "Horn Operation",
      "Cruise Control Operation",
      "Driver Seat & Adjustments",
      "Passenger Seat & Adjustments",
      "Rear Bench / Bucket Seats",
      "Seat Upholstery & Bolsters",
      "Heated / Ventilated Seat Functions",
      "Driver Seat Belt & Retractor",
      "Passenger Seat Belt & Retractor",
      "Rear Left Seat Belt & Retractor",
      "Rear Center Seat Belt & Retractor",
      "Rear Right Seat Belt & Retractor",
      "Digital Clock & Display",
      "Infotainment / Radio / Navigation",
      "Audio Speakers & Bluetooth",
      "Driver Front Inner Door Panel",
      "Passenger Front Inner Door Panel",
      "Driver Rear Inner Door Panel",
      "Passenger Rear Inner Door Panel",
      "Liftgate / Trunk Inner Trim",
      "Power Door Locks",
      "Master Window Switch Assembly",
      "Driver Front Window Regulator",
      "Passenger Front Window Regulator",
      "Driver Rear Window Regulator",
      "Passenger Rear Window Regulator",
      "Rear Quarter / Sunroof Switch",
      "Center Console & Armrest",
      "Dashboard & Trim Condition",
      "Driver & Passenger Sun Visors",
      "Warning & Indicator Lights",
      "Instrument Cluster & Gauges",
      "Interior Dome & Ambient Lighting",
      "Air Conditioning Performance",
      "Cabin Heater Performance",
      "Front & Rear Defroster",
      "HVAC Blower Motor & Speeds",
      "Carpet Condition",
      "Floor Mats Fit & Condition",
      "No Cigarette / Burn Marks",
      "Interior Odor Check",
      "Cup Holders & Storage Compartments",
      "Headliner Condition",
      "Rearview Mirror & Auto-Dimming",
      "A-Pillar & B-Pillar Trim",
      "C-Pillar & Cargo Trim",
      "Door Sill Scuff Plates",
      "Glove Box & Latch",
      "Triple-Stage Interior Detailing",
    ],
  },
  {
    id: "mechanical",
    label: "Mechanical",
    items: [
      "Engine Air Filter",
      "12V Battery Load & Condition",
      "Alternator / Charging System",
      "Cooling Fan Operation",
      "Radiator Cap Pressure Seal",
      "Coolant & Heater Hoses",
      "Radiator Core & Mounts",
      "Engine / Powertrain Coolant Level",
      "Coolant Leak Inspection",
      "Power Steering System & Fluid",
      "Engine / Powertrain Fluid Leaks",
      "Transmission Fluid & Leaks",
      "Brake Pads, Rotors & Calipers",
      "Brake Fluid & Line Leaks",
      "Differential / Transfer Case Leaks",
      "CV Joints, Boots & Axles",
      "Shocks, Struts & Bushings",
      "Ball Joints & Tie Rod Ends",
      "Key Fob & Remote Entry",
    ],
  },
  {
    id: "powertrain",
    label: "Powertrain & EV",
    items: [
      "Engine / Motor Compression & Health",
      "OBD2 Emission & Readiness Monitors",
      "Fuel / High-Voltage Delivery System",
      "Exhaust / Thermal Management System",
      "Drivetrain Control Module",
      "Low-Voltage Electrical & Wiring",
      "Vehicle Control Unit Communication",
    ],
  },
];

export const RECONDITIONING_STEPS: ReconditioningStep[] = [
  {
    title: "We inspect it",
    description:
      "Our technicians check 150 points across safety, mechanical systems, road performance, and appearance.",
    imageKey: "inspect",
  },
  {
    title: "We address it",
    description:
      "We recondition the vehicle, complete required repairs, and finish with triple-stage detailing before listing.",
    imageKey: "address",
  },
  {
    title: "You review it",
    description:
      "Review the inspection summary, warranty coverage, and full CARFAX report before you buy.",
    imageKey: "review",
  },
];

export const ORBIT_CATEGORY_IDS = [
  "road-test",
  "safety",
  "wheels-tires",
  "exterior",
  "interior",
  "mechanical",
  "powertrain",
] as const;

export const CERTIFIED_FAQS: CertifiedFaqItem[] = [
  {
    question: "What does GR Certified mean?",
    answer:
      "Every GR Certified vehicle passes a thorough 150-point inspection, reconditioning, and triple-stage detailing before we list it for sale.",
  },
  {
    question: "Can I see the inspection before buying?",
    answer:
      "Yes. You can inspect our 150-point checklist right here and request the vehicle's full inspection report before finalizing your purchase.",
  },
  {
    question: "What warranty is included?",
    answer:
      "Every vehicle includes a 6-month warranty and roadside assistance, with optional extended protection plans available for extra peace of mind.",
  },
  {
    question: "Can I see the car's history?",
    answer:
      "Yes. Every vehicle comes with a detailed CARFAX history report—verified free of flood damage, frame damage, salvage history, or odometer issues.",
  },
  {
    question: "Can I exchange the vehicle if it's not right?",
    answer:
      "Yes. GR Cars offers a 10-day exchange guarantee so you can buy with complete confidence.",
  },
  {
    question: "Are brakes, tires, and mechanical systems covered?",
    answer:
      "Our technicians road-test and inspect brakes, tires, suspension, steering, engine, transmission, electrical, and climate systems on every vehicle.",
  },
];
