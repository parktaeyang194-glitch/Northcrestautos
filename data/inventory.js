/**
 * Northcrest Automotive Inventory and Catalog Database
 */

window.TESLA_CATALOG = {
  categories: [
    { id: "all", name: "All Vehicles" },
    { id: "sedans", name: "Sedans", models: ["Model S", "Model 3"] },
    { id: "suvs", name: "SUVs", models: ["Model X", "Model Y"] },
    { id: "pickup-trucks", name: "Pickup trucks", models: ["Cybertruck"] },
    { id: "sports-cars", name: "Sports cars", models: ["Roadster"] },
    { id: "commercial", name: "Commercial vehicles", models: ["Semi"] },
    { id: "autonomous", name: "Autonomous Concepts", models: ["Cybercab", "Robovan"] }
  ],
  models: [
    {
      model: "Model S",
      category: "Sedans",
      segment: "Luxury sedan",
      currentVariants: ["Model S Long Range", "Model S AWD", "Model S Plaid", "Model S Signature Edition"],
      historicalVariants: ["40", "60", "70", "75", "85", "90D", "100D", "P85D", "P90D", "P100D"],
      image: "images/model-s-plaid.jpg"
    },
    {
      model: "Model 3",
      category: "Sedans",
      segment: "Electric sedan",
      currentVariants: ["Model 3 Standard", "Model 3 Rear-Wheel Drive", "Model 3 Long Range RWD", "Model 3 Long Range AWD", "Model 3 Performance"],
      historicalVariants: ["Standard Range", "Mid Range", "Standard Range Plus", "Long Range", "Performance"],
      image: "images/model-3-2024.jpg"
    },
    {
      model: "Model X",
      category: "SUVs",
      segment: "Luxury SUV",
      currentVariants: ["Model X AWD", "Model X Long Range", "Model X Plaid", "Model X Signature Edition"],
      historicalVariants: ["60D", "75D", "90D", "100D", "P90D", "P100D"],
      image: "images/model-x.jpg"
    },
    {
      model: "Model Y",
      category: "SUVs",
      segment: "Electric SUV",
      currentVariants: ["Model Y Standard", "Model Y Rear-Wheel Drive", "Model Y Long Range", "Model Y Premium", "Model Y L Premium", "Model Y Performance"],
      historicalVariants: ["Standard Range", "Long Range", "Performance"],
      image: "images/model-y-l-premium.jpg"
    },
    {
      model: "Cybertruck",
      category: "Pickup trucks",
      segment: "Electric pickup truck",
      currentVariants: ["Cybertruck AWD", "Cybertruck Cyberbeast", "Cybertruck Foundation Series"],
      historicalVariants: ["Cybertruck Rear-Wheel Drive (historical)"],
      image: "images/cybertruck.jpg"
    },
    {
      model: "Roadster",
      category: "Sports cars",
      segment: "Sports car",
      currentVariants: ["Second-generation Roadster (announced)"],
      historicalVariants: ["Base", "First-generation Roadster", "Roadster Sport"],
      image: "images/roadster-2010.jpg"
    },
    {
      model: "Semi",
      category: "Commercial vehicles",
      segment: "Electric commercial truck",
      currentVariants: ["Standard Commercial Semi"],
      historicalVariants: [],
      image: "images/semi.jpg"
    },
    {
      model: "Cybercab",
      category: "Autonomous Concepts",
      segment: "Autonomous robotaxi",
      currentVariants: ["Cybercab"],
      historicalVariants: [],
      image: "images/cybercab.jpg"
    },
    {
      model: "Robovan",
      category: "Autonomous Concepts",
      segment: "Autonomous passenger/cargo concept",
      currentVariants: ["Robovan"],
      historicalVariants: [],
      image: "images/cybercab.jpg"
    }
  ]
};

window.TESLA_INVENTORY = [
  {
    id: "TS013",
    brand: "Tesla",
    model: "Model Y",
    variant: "Model Y L Premium (Long Wheelbase)",
    year: 2026,
    category: "SUVs",
    price: 65630,
    originalPrice: 65630,
    mileage: 15,
    condition: "New",
    availability: "Available",
    vin: "7SAYGDE8XTF000113",
    exteriorColor: "Quicksilver",
    interiorColor: "6-Seat Long Wheelbase Premium (89 cu ft Cargo)",
    wheels: "19\" or 20\" Aero Wheels",
    autopilot: "Full Self-Driving (Supervised) Ready",
    description: "Long-wheelbase 6-seat Model Y L Premium featuring second-row heated/ventilated captain seats, power-reclining third row, acoustic glass, 18-speaker audio with subwoofer, first- and second-row touchscreens, 89 cu ft of cargo volume, and up to 172 miles of Supercharging in 15 minutes.",
    specs: {
      range: "332 miles (EPA est.)",
      acceleration: "4.4s (0-60 mph)",
      topSpeed: "--",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "100%",
      warranty: "Basic: 4 yr / 50,000 mi | Battery & Drive Unit: 8 yr / 120,000 mi"
    },
    history: {
      owners: 0,
      accidents: 0,
      title: "New Vehicle Certificate of Origin",
      inspection: "250 kW Supercharging (Up to 172 mi in 15 min)"
    },
    images: [
      "images/model-y-l-premium.jpg"
    ]
  },
  {
    id: "TS001",
    brand: "Tesla",
    model: "Model 3",
    variant: "Long Range AWD",
    year: 2024,
    category: "Sedans",
    price: 34900,
    originalPrice: 47740,
    mileage: 12000,
    condition: "Used",
    availability: "Available",
    vin: "5YJ3E1EB8RF120934",
    exteriorColor: "Ultra Red",
    interiorColor: "All Black Premium",
    wheels: "18\" Photon Wheels",
    autopilot: "Full Self-Driving Capable",
    description: "Refreshed Highland-generation 2024 Model 3 Long Range AWD finished in Ultra Red. Equipped with acoustic cabin glass, ventilated front seats, rear passenger touchscreen, ambient interior lighting, and verified 99% battery state of health under active factory warranty.",
    specs: {
      range: "341 miles",
      acceleration: "4.2s (0-60 mph)",
      topSpeed: "125 mph",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "99%",
      warranty: "Active Tesla Factory Warranty (4 yr / 50k mi)"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "120-Point Certified EV Inspection Passed"
    },
    images: [
      "images/model-3-2024.jpg"
    ]
  },
  {
    id: "TS002",
    brand: "Tesla",
    model: "Model 3",
    variant: "Long Range AWD",
    year: 2021,
    category: "Sedans",
    price: 23900,
    originalPrice: 49990,
    mileage: 39500,
    condition: "Used",
    availability: "Available",
    vin: "5YJ3E1EB2MF981442",
    exteriorColor: "Red Multi-Coat",
    interiorColor: "All Black Premium",
    wheels: "19\" Sport Wheels",
    autopilot: "Autopilot with Highway Steer",
    description: "Well-maintained single-owner 2021 Model 3 Long Range AWD featuring factory heat pump efficiency, power trunk, dual wireless phone chargers, and 19\" Sport wheels. Clean Carfax history with battery degradation independently verified under 7%.",
    specs: {
      range: "353 miles",
      acceleration: "4.2s (0-60 mph)",
      topSpeed: "145 mph",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "93%",
      warranty: "Battery & Drive Unit Warranty until 2029"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Battery Degradation Verified Under 7%"
    },
    images: [
      "images/model-3-2021.jpg"
    ]
  },
  {
    id: "TS003",
    brand: "Tesla",
    model: "Model S",
    variant: "Model S Plaid",
    year: 2024,
    category: "Sedans",
    price: 79900,
    originalPrice: 89990,
    mileage: 6200,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "5YJSA1E68RF401923",
    exteriorColor: "Deep Blue Metallic",
    interiorColor: "Black & White with Carbon Fiber",
    wheels: "21\" Arachnid Wheels",
    autopilot: "Full Self-Driving (Supervised)",
    description: "Tri-motor 1,020-horsepower Model S Plaid capable of 1.99s 0–60 mph and a 200 mph top speed. Finished in Deep Blue Metallic over Black & White interior with carbon fiber trim, adaptive air suspension, and 100% certified battery health.",
    specs: {
      range: "359 miles",
      acceleration: "1.99s (0-60 mph)",
      topSpeed: "200 mph",
      drivetrain: "Tri-Motor All-Wheel Drive (1,020 hp)",
      batteryHealth: "100%",
      warranty: "Factory Bumper-to-Bumper + Extended 1 yr"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Track Pack Certified Brake Inspection Passed"
    },
    images: [
      "images/model-s-plaid.jpg"
    ]
  },
  {
    id: "TS004",
    brand: "Tesla",
    model: "Model X",
    variant: "Model X Long Range",
    year: 2023,
    category: "SUVs",
    price: 61500,
    originalPrice: 81990,
    mileage: 14800,
    condition: "Used",
    availability: "Available",
    vin: "7SAXCDE64PF381203",
    exteriorColor: "Silver Metallic",
    interiorColor: "All Black Premium (6 Seats)",
    wheels: "22\" Turbine Wheels",
    autopilot: "Enhanced Autopilot",
    description: "Six-passenger 2023 Model X Long Range with panoramic windshield, motorized Falcon Wing rear doors, adaptive air suspension, rear entertainment screen, and Enhanced Autopilot. Clean title with full actuator and battery diagnostics completed.",
    specs: {
      range: "335 miles",
      acceleration: "3.8s (0-60 mph)",
      topSpeed: "155 mph",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "97%",
      warranty: "Factory Warranty until 2027"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Falcon Wing Door Actuators Tested & Calibrated"
    },
    images: [
      "images/model-x.jpg"
    ]
  },
  {
    id: "TS005",
    brand: "Tesla",
    model: "Model Y",
    variant: "Model Y Long Range",
    year: 2024,
    category: "SUVs",
    price: 37800,
    originalPrice: 48990,
    mileage: 9100,
    condition: "Used",
    availability: "Available",
    vin: "7SAYGDEE1RF229811",
    exteriorColor: "Pearl White Multi-Coat",
    interiorColor: "All Black Premium",
    wheels: "19\" Gemini Wheels",
    autopilot: "Full Self-Driving Capable",
    description: "Low-mileage 2024 Model Y Long Range AWD in Pearl White Multi-Coat with HW4 Autopilot cameras, matrix LED headlights, dual-pane front acoustic glass, and spacious fold-flat cargo area. Backed by remaining factory warranty until 2028.",
    specs: {
      range: "310 miles",
      acceleration: "4.8s (0-60 mph)",
      topSpeed: "135 mph",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "99%",
      warranty: "Factory Warranty until 2028"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Tesla Certified Pre-Owned Verification"
    },
    images: [
      "images/model-y.jpg"
    ]
  },
  {
    id: "TS006",
    brand: "Tesla",
    model: "Cybertruck",
    variant: "Cybertruck Cyberbeast",
    year: 2024,
    category: "Pickup trucks",
    price: 92900,
    originalPrice: 119990,
    mileage: 3400,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "7G2CEHED9RA004921",
    exteriorColor: "Stainless Steel Exoskeleton",
    interiorColor: "Tactical Grey & White",
    wheels: "20\" Cyber Wheels with 35\" All-Terrain Tires",
    autopilot: "Full Self-Driving (Supervised)",
    description: "Tri-motor 845 hp Cybertruck Cyberbeast with 48V steer-by-wire, rear-wheel steering, adaptive air suspension, motorized vault tonneau cover, and 11,000-lb towing rating. Verified 100% battery health with full diagnostics complete.",
    specs: {
      range: "320 miles",
      acceleration: "2.6s (0-60 mph)",
      topSpeed: "130 mph",
      drivetrain: "Tri-Motor AWD (845 hp)",
      batteryHealth: "100%",
      warranty: "Factory Warranty until 2028"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Air Suspension & Steer-By-Wire Diagnostics Verified"
    },
    images: [
      "images/cybertruck.jpg"
    ]
  },
  {
    id: "TS007",
    brand: "Tesla",
    model: "Roadster",
    variant: "Roadster Sport",
    year: 2010,
    category: "Sports cars",
    price: 118000,
    originalPrice: 128500,
    mileage: 16500,
    condition: "Collector Classic",
    availability: "Available",
    vin: "5YJRE11B8AA000628",
    exteriorColor: "Radiant Red Metallic",
    interiorColor: "Hand-Stitched Executive Black Leather",
    wheels: "16\" Front / 17\" Rear Forged Alloy Wheels",
    autopilot: "Manual Analog Driving Experience",
    description: "Collector-grade 2010 Tesla Roadster Sport finished in Radiant Red Metallic with Tesla's official 3.0 battery upgrade installed (244-mile range, 95% SOH). Includes documented PEM service records, carbon-fiber accent package, and clean collector title.",
    specs: {
      range: "244 miles (Upgraded 3.0 Battery)",
      acceleration: "3.7s (0-60 mph)",
      topSpeed: "125 mph",
      drivetrain: "Rear-Wheel Drive AC Induction",
      batteryHealth: "95% (Tesla 3.0 Battery Upgrade Installed)",
      warranty: "Dealership 1-Year Collector Limited Warranty"
    },
    history: {
      owners: 2,
      accidents: 0,
      title: "Clean Title (Collector Certificate)",
      inspection: "PEM (Power Electronics Module) Serviced & Certified"
    },
    images: [
      "images/roadster-2010.jpg"
    ]
  },
  {
    id: "TS008",
    brand: "Tesla",
    model: "Semi",
    variant: "Standard Commercial Semi",
    year: 2025,
    category: "Commercial vehicles",
    price: 220000,
    originalPrice: 250000,
    mileage: 500,
    condition: "New",
    availability: "Reserved",
    vin: "7G2SEM1T5SA000109",
    exteriorColor: "Matte Commercial Black",
    interiorColor: "Center Driver Ergonomic Cockpit",
    wheels: "Heavy-Duty Low Rolling Resistance Wheels",
    autopilot: "Enhanced Autopilot with Convoy Platooning",
    description: "Class 8 all-electric Tesla Semi rated for 500 miles at a full 82,000-lb GCW. Features tri-motor rear axle drive, centered ergonomic cab with dual displays, regenerative downhill braking, and Megacharger compatibility.",
    specs: {
      range: "500 miles (Fully Loaded 82,000 lbs)",
      acceleration: "20s (0-60 mph fully loaded)",
      topSpeed: "65 mph (Regulated)",
      drivetrain: "Tri-Motor Heavy Commercial AWD",
      batteryHealth: "100%",
      warranty: "Tesla Commercial Megawatt Fleet Warranty"
    },
    history: {
      owners: 0,
      accidents: 0,
      title: "Certificate of Origin",
      inspection: "Megawatt Charging System Verified"
    },
    images: [
      "images/semi.jpg"
    ]
  },
  {
    id: "TS009",
    brand: "Tesla",
    model: "Model S",
    variant: "Model S Long Range AWD",
    year: 2023,
    category: "Sedans",
    price: 54900,
    originalPrice: 74990,
    mileage: 18200,
    condition: "Used",
    availability: "Available",
    vin: "5YJSA1E21PF398210",
    exteriorColor: "Deep Blue Metallic",
    interiorColor: "All Black Premium with Oak Wood",
    wheels: "19\" Tempest Wheels",
    autopilot: "Full Self-Driving (Supervised)",
    description: "Executive 2023 Model S Long Range AWD offering a 402-mile EPA range, adaptive air suspension, motorized tilting 17\" center display, tri-zone climate control, and FSD (Supervised) hardware. Single-owner clean title with 98% battery health.",
    specs: {
      range: "402 miles",
      acceleration: "3.1s (0-60 mph)",
      topSpeed: "155 mph",
      drivetrain: "Dual Motor All-Wheel Drive",
      batteryHealth: "98%",
      warranty: "Factory Warranty until 2027"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Comprehensive EV Battery & Inverter Test Passed"
    },
    images: [
      "images/model-s-lr.jpg"
    ]
  },
  {
    id: "TS010",
    brand: "Tesla",
    model: "Model Y",
    variant: "Model Y Performance",
    year: 2024,
    category: "SUVs",
    price: 42900,
    originalPrice: 53490,
    mileage: 4200,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "7SAYGDEF9RF410294",
    exteriorColor: "Pearl White Multi-Coat",
    interiorColor: "All Black Premium",
    wheels: "19\" Crossflow Wheels",
    autopilot: "Full Self-Driving (Supervised)",
    description: "Near-new 2024 Model Y Performance with just 4,200 miles, Track Mode software, performance braking hardware, carbon-fiber rear spoiler, and 3.5-second 0–60 mph acceleration. Certified 100% battery health with full factory warranty.",
    specs: {
      range: "285 miles",
      acceleration: "3.5s (0-60 mph)",
      topSpeed: "155 mph",
      drivetrain: "Performance Dual Motor AWD",
      batteryHealth: "100%",
      warranty: "Full Factory Warranty (4 yr / 50k mi)"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Performance Brakes & Lowered Suspension Verified"
    },
    images: [
      "images/model-y-perf.jpg"
    ]
  },
  {
    id: "TS011",
    brand: "Tesla",
    model: "Cybertruck",
    variant: "Cybertruck Foundation Series AWD",
    year: 2024,
    category: "Pickup trucks",
    price: 76900,
    originalPrice: 99990,
    mileage: 5800,
    condition: "Used",
    availability: "Available",
    vin: "7G2CEHEE5RA008432",
    exteriorColor: "Stainless Steel Exoskeleton",
    interiorColor: "Tactical White Décor",
    wheels: "20\" Foundation Series Wheels",
    autopilot: "Full Self-Driving (Supervised)",
    description: "Laser-etched Foundation Series Cybertruck Dual Motor AWD featuring Powershare home/jobsite 120V/240V bed outlets, all-weather interior liners, 340-mile range, and Full Self-Driving (Supervised) included.",
    specs: {
      range: "340 miles",
      acceleration: "4.1s (0-60 mph)",
      topSpeed: "112 mph",
      drivetrain: "Dual Motor All-Wheel Drive (600 hp)",
      batteryHealth: "99%",
      warranty: "Full Factory Warranty Active"
    },
    history: {
      owners: 1,
      accidents: 0,
      title: "Clean Title",
      inspection: "Full Off-Road & Towing Package Certified"
    },
    images: [
      "images/cybertruck-foundation.jpg"
    ]
  },
  {
    id: "TS012",
    brand: "Tesla",
    model: "Cybercab",
    variant: "Autonomous Robotaxi Concept",
    year: 2026,
    category: "Autonomous Concepts",
    price: 30000,
    originalPrice: 30000,
    mileage: 10,
    condition: "Concept / Pre-Order",
    availability: "Reserved",
    vin: "7G2CAB000TA000001",
    exteriorColor: "Liquid Gold Stainless Finish",
    interiorColor: "Two-Passenger Lounge (Steering Wheel-Free)",
    wheels: "Aerodynamic Disc Wheel Covers",
    autopilot: "Level 5 Unsupervised Autonomous Fleet Vision",
    description: "Two-seat autonomous Tesla Cybercab showcase allocation featuring butterfly doors, inductive wireless charging architecture, steering-wheel-free lounge cabin, and wide-screen passenger infotainment.",
    specs: {
      range: "300+ miles (Inductive Wireless Charging)",
      acceleration: "Sub-5.0s (0-60 mph)",
      topSpeed: "100 mph",
      drivetrain: "Single Motor Rear Induction",
      batteryHealth: "100%",
      warranty: "Autonomous Commercial Fleet Support Plan"
    },
    history: {
      owners: 0,
      accidents: 0,
      title: "Reservation Allocation Slot",
      inspection: "Pre-Production Showcase Vehicle"
    },
    images: [
      "images/cybercab.jpg"
    ]
  }
];

window.TESLA_INVENTORY_READY = Promise.resolve();
