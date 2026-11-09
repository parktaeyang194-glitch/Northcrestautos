/**
 * Tesla Dealership Inventory and Catalog Database
 * Structured according to production inventory schema specifications.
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
      image: "https://images.openai.com/static-rsc-4/QcHHH8p02i2M7qmysCiXp7RL76bpc19DopoB2rDcS8AVCUrUGLNFs03fiyFbdLbSlLqU128KHe-S4QuQ9_w4Sy8Bler0O-t22De0Q7etgN0VxWzJMjPi3OxnqTsOwLQeRxExz3i9gCPS8HI56IM8cjfRXIlt824E7rIGs32fGMc?purpose=inline"
    },
    {
      model: "Model 3",
      category: "Sedans",
      segment: "Electric sedan",
      currentVariants: ["Model 3 Standard", "Model 3 Rear-Wheel Drive", "Model 3 Long Range RWD", "Model 3 Long Range AWD", "Model 3 Performance"],
      historicalVariants: ["Standard Range", "Mid Range", "Standard Range Plus", "Long Range", "Performance"],
      image: "https://images.openai.com/static-rsc-4/affvS8Z6TBLk6bAxxCbZIcCfI0o_YyTYUQtRaMR1lxLa_Cw2J1OZBDMWYqTgu5S2X6j5ZlSewhyo4kHK4SrmCK_nBWK4fzU4Qx1S343Vl-LKN-XRqTQ_aCH-847L965Vqywe7fyW20g5SSP9C5gaL6PnEWU7dpCGkQmLGFsho-s?purpose=inline"
    },
    {
      model: "Model X",
      category: "SUVs",
      segment: "Luxury SUV",
      currentVariants: ["Model X AWD", "Model X Long Range", "Model X Plaid", "Model X Signature Edition"],
      historicalVariants: ["60D", "75D", "90D", "100D", "P90D", "P100D"],
      image: "https://images.openai.com/static-rsc-4/RZlOrOj0we8oB1LCojLMKvTAvT8yYiK0zwula26XC2kTRntLVAe3q9qI7h6Lcbw6ytXkW00vHPNmGgFeBcM99up4ZurY9DGjR_VZlQvkyuVm-mg_rXdYQLAHKz20u6bfDAT0KaNjweIYq7CHUoqwZIAn_qYb2kCp2vXMY3Tyn2A?purpose=inline"
    },
    {
      model: "Model Y",
      category: "SUVs",
      segment: "Electric SUV",
      currentVariants: ["Model Y Standard", "Model Y Rear-Wheel Drive", "Model Y Long Range", "Model Y Premium", "Model Y Performance", "Model Y L"],
      historicalVariants: ["Standard Range", "Long Range", "Performance"],
      image: "https://images.openai.com/static-rsc-4/R50SaPYBhizJvVoh7WrghO5B6MtYnjw3B3kpYeJy5Wi0Kn6Sj-jh2mfdmjgOqOabWmoI_QwBQwL-l3Di-gU6IBIG6PzWGyPrAheDpkXwU6hKC39Y2xr5t6aoTy1ssvJwXq7ZouhdCzZjgWSrsTojq8151NQEfzMFyZ4Dg3718LY?purpose=inline"
    },
    {
      model: "Cybertruck",
      category: "Pickup trucks",
      segment: "Electric pickup truck",
      currentVariants: ["Cybertruck AWD", "Cybertruck Cyberbeast", "Cybertruck Foundation Series"],
      historicalVariants: ["Cybertruck Rear-Wheel Drive (historical)"],
      image: "https://images.openai.com/static-rsc-4/Gs7kBXKXkk6XY-9BfuldIFV2NfyYKSWGtsQFspOtZChtEqHY17aVVDthWERY3cWlFSqARhREv0wNQFfDiw32xcrELI8_G9syjTHE4O7S4evvYPGJqO4V2rViW4218SrVPawq2QqD_8rhWN7IaxxZ-6DQmWwa_biNNYXvVZmhLGs?purpose=inline"
    },
    {
      model: "Roadster",
      category: "Sports cars",
      segment: "Sports car",
      currentVariants: ["Second-generation Roadster (announced)"],
      historicalVariants: ["Base", "First-generation Roadster", "Roadster Sport"],
      image: "https://images.openai.com/static-rsc-4/cMKHOW07NsPfEduZ0t_-SuN_hL6qffwkM9R8LqGbcj4T2yS-ool3sTKCjMNK6ZB20HMXjpBkiaAqwlTS2BrRWoyGrdXz12dcVMnxhpAb4WjGs_xOCfZLJLXjKuj6BwrJ0_zrNPjU77olTMgOEuI7Uk-4khaMABqFlsowUPS3c-w?purpose=inline"
    },
    {
      model: "Semi",
      category: "Commercial vehicles",
      segment: "Electric commercial truck",
      currentVariants: ["Standard Commercial Semi"],
      historicalVariants: [],
      image: "https://images.openai.com/static-rsc-4/mbU8ZmLLw5bXkH-ba_JtgSn3x9aSCLwrE2NNTAHYEe_b6PRzwNtFOujcD4cqYtQLhjI8Dvgr1d2b2bYj3XHKKeXDPgu2gbSJ_-vOkxqJ5hsHMbGVzFsiwhcJ7vid9iiS7KslaihDjIbZbj4Xryi-XcrTu75uX-4ui_KoEV96ld4?purpose=inline"
    },
    {
      model: "Cybercab",
      category: "Autonomous Concepts",
      segment: "Autonomous robotaxi",
      currentVariants: ["Cybercab"],
      historicalVariants: [],
      image: "https://images.openai.com/static-rsc-4/AtSg22_8Rt6xBDM6KcJiQYI07wOmQT7BVXj-6zQumrcZ_DGr8tQ0_eWBH5KRNVmbzmufVjaA7Ou5wTRUZKgaf64Qjr_kcT9U5RlOrqKP0nvESRi8OVGUGs4r38Enh2eugiwgDAUEdviuPn5nd3QC43gCJ-8jWkjBW-dDaQt2mjU?purpose=inline"
    },
    {
      model: "Robovan",
      category: "Autonomous Concepts",
      segment: "Autonomous passenger/cargo concept",
      currentVariants: ["Robovan"],
      historicalVariants: [],
      image: "https://images.openai.com/static-rsc-4/JSVlW5XKjRaK1LicQ4w3ftF-yYwPadzeufVUs3OFzUJaDd-U8YMpyWdt3D6AYNgLs7qBx0yNzjThXkxifPwemRJzeyZQMyjgmzHytpHt4srFrzckuSTTARi7G9U6yb_SM6hGhAYjmnGWHEFW9ZAGLsqWbLJo-So8gGfwW5Y1JAE?purpose=inline"
    }
  ]
};

window.TESLA_INVENTORY = [
  {
    id: "TS001",
    brand: "Tesla",
    model: "Model 3",
    variant: "Long Range AWD",
    year: 2024,
    category: "Sedans",
    price: 35000,
    originalPrice: 47740,
    mileage: 12000,
    condition: "Used",
    availability: "Available",
    vin: "5YJ3E1EB8RF120934",
    exteriorColor: "Stealth Grey",
    interiorColor: "All Black Premium",
    wheels: "19\" Nova Wheels",
    autopilot: "Full Self-Driving Capable",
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
      "https://images.openai.com/static-rsc-4/affvS8Z6TBLk6bAxxCbZIcCfI0o_YyTYUQtRaMR1lxLa_Cw2J1OZBDMWYqTgu5S2X6j5ZlSewhyo4kHK4SrmCK_nBWK4fzU4Qx1S343Vl-LKN-XRqTQ_aCH-847L965Vqywe7fyW20g5SSP9C5gaL6PnEWU7dpCGkQmLGFsho-s?purpose=inline"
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
    exteriorColor: "Pearl White Multi-Coat",
    interiorColor: "Black and White",
    wheels: "18\" Aero Wheels",
    autopilot: "Autopilot with Highway Steer",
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
      "https://images.openai.com/static-rsc-4/affvS8Z6TBLk6bAxxCbZIcCfI0o_YyTYUQtRaMR1lxLa_Cw2J1OZBDMWYqTgu5S2X6j5ZlSewhyo4kHK4SrmCK_nBWK4fzU4Qx1S343Vl-LKN-XRqTQ_aCH-847L965Vqywe7fyW20g5SSP9C5gaL6PnEWU7dpCGkQmLGFsho-s?purpose=inline"
    ]
  },
  {
    id: "TS003",
    brand: "Tesla",
    model: "Model S",
    variant: "Model S Plaid",
    year: 2024,
    category: "Sedans",
    price: 84900,
    originalPrice: 89990,
    mileage: 6200,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "5YJSA1E68RF401923",
    exteriorColor: "Ultra Red",
    interiorColor: "Ebony & Carbon Fiber",
    wheels: "21\" Arachnid Wheels",
    autopilot: "Full Self-Driving (Supervised)",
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
      "https://images.openai.com/static-rsc-4/QcHHH8p02i2M7qmysCiXp7RL76bpc19DopoB2rDcS8AVCUrUGLNFs03fiyFbdLbSlLqU128KHe-S4QuQ9_w4Sy8Bler0O-t22De0Q7etgN0VxWzJMjPi3OxnqTsOwLQeRxExz3i9gCPS8HI56IM8cjfRXIlt824E7rIGs32fGMc?purpose=inline"
    ]
  },
  {
    id: "TS004",
    brand: "Tesla",
    model: "Model X",
    variant: "Model X Long Range",
    year: 2023,
    category: "SUVs",
    price: 72500,
    originalPrice: 81990,
    mileage: 14800,
    condition: "Used",
    availability: "Available",
    vin: "7SAXCDE64PF381203",
    exteriorColor: "Solid Black",
    interiorColor: "Cream with Walnut Décor (6 Seats)",
    wheels: "20\" Cyberstream Wheels",
    autopilot: "Enhanced Autopilot",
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
      "https://images.openai.com/static-rsc-4/RZlOrOj0we8oB1LCojLMKvTAvT8yYiK0zwula26XC2kTRntLVAe3q9qI7h6Lcbw6ytXkW00vHPNmGgFeBcM99up4ZurY9DGjR_VZlQvkyuVm-mg_rXdYQLAHKz20u6bfDAT0KaNjweIYq7CHUoqwZIAn_qYb2kCp2vXMY3Tyn2A?purpose=inline"
    ]
  },
  {
    id: "TS005",
    brand: "Tesla",
    model: "Model Y",
    variant: "Model Y Long Range",
    year: 2024,
    category: "SUVs",
    price: 44800,
    originalPrice: 48990,
    mileage: 9100,
    condition: "Used",
    availability: "Available",
    vin: "7SAYGDEE1RF229811",
    exteriorColor: "Deep Blue Metallic",
    interiorColor: "All Black Premium",
    wheels: "20\" Induction Wheels",
    autopilot: "Full Self-Driving Capable",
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
      "https://images.openai.com/static-rsc-4/R50SaPYBhizJvVoh7WrghO5B6MtYnjw3B3kpYeJy5Wi0Kn6Sj-jh2mfdmjgOqOabWmoI_QwBQwL-l3Di-gU6IBIG6PzWGyPrAheDpkXwU6hKC39Y2xr5t6aoTy1ssvJwXq7ZouhdCzZjgWSrsTojq8151NQEfzMFyZ4Dg3718LY?purpose=inline"
    ]
  },
  {
    id: "TS006",
    brand: "Tesla",
    model: "Cybertruck",
    variant: "Cybertruck Cyberbeast",
    year: 2024,
    category: "Pickup trucks",
    price: 104900,
    originalPrice: 119990,
    mileage: 3400,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "7G2CEHED9RA004921",
    exteriorColor: "Stainless Steel Exoskeleton",
    interiorColor: "Tactical Grey & White",
    wheels: "20\" Cyber Wheels with 35\" All-Terrain Tires",
    autopilot: "Full Self-Driving (Supervised)",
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
      "https://images.openai.com/static-rsc-4/Gs7kBXKXkk6XY-9BfuldIFV2NfyYKSWGtsQFspOtZChtEqHY17aVVDthWERY3cWlFSqARhREv0wNQFfDiw32xcrELI8_G9syjTHE4O7S4evvYPGJqO4V2rViW4218SrVPawq2QqD_8rhWN7IaxxZ-6DQmWwa_biNNYXvVZmhLGs?purpose=inline"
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
    interiorColor: "Hand-Stitched Executive Tan Leather",
    wheels: "16\" Front / 17\" Rear Forged Alloy Wheels",
    autopilot: "Manual Analog Driving Experience",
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
      "https://images.openai.com/static-rsc-4/cMKHOW07NsPfEduZ0t_-SuN_hL6qffwkM9R8LqGbcj4T2yS-ool3sTKCjMNK6ZB20HMXjpBkiaAqwlTS2BrRWoyGrdXz12dcVMnxhpAb4WjGs_xOCfZLJLXjKuj6BwrJ0_zrNPjU77olTMgOEuI7Uk-4khaMABqFlsowUPS3c-w?purpose=inline"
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
      "https://images.openai.com/static-rsc-4/mbU8ZmLLw5bXkH-ba_JtgSn3x9aSCLwrE2NNTAHYEe_b6PRzwNtFOujcD4cqYtQLhjI8Dvgr1d2b2bYj3XHKKeXDPgu2gbSJ_-vOkxqJ5hsHMbGVzFsiwhcJ7vid9iiS7KslaihDjIbZbj4Xryi-XcrTu75uX-4ui_KoEV96ld4?purpose=inline"
    ]
  },
  {
    id: "TS009",
    brand: "Tesla",
    model: "Model S",
    variant: "Model S Long Range AWD",
    year: 2023,
    category: "Sedans",
    price: 64900,
    originalPrice: 74990,
    mileage: 18200,
    condition: "Used",
    availability: "Available",
    vin: "5YJSA1E21PF398210",
    exteriorColor: "Pearl White Multi-Coat",
    interiorColor: "All Black Premium with Oak Wood",
    wheels: "19\" Tempest Wheels",
    autopilot: "Full Self-Driving (Supervised)",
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
      "https://images.openai.com/static-rsc-4/QcHHH8p02i2M7qmysCiXp7RL76bpc19DopoB2rDcS8AVCUrUGLNFs03fiyFbdLbSlLqU128KHe-S4QuQ9_w4Sy8Bler0O-t22De0Q7etgN0VxWzJMjPi3OxnqTsOwLQeRxExz3i9gCPS8HI56IM8cjfRXIlt824E7rIGs32fGMc?purpose=inline"
    ]
  },
  {
    id: "TS010",
    brand: "Tesla",
    model: "Model Y",
    variant: "Model Y Performance",
    year: 2024,
    category: "SUVs",
    price: 51900,
    originalPrice: 53490,
    mileage: 4200,
    condition: "Certified Pre-Owned",
    availability: "Available",
    vin: "7SAYGDEF9RF410294",
    exteriorColor: "Solid Black",
    interiorColor: "Black and White",
    wheels: "21\" Überturbine Wheels",
    autopilot: "Full Self-Driving (Supervised)",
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
      "https://images.openai.com/static-rsc-4/R50SaPYBhizJvVoh7WrghO5B6MtYnjw3B3kpYeJy5Wi0Kn6Sj-jh2mfdmjgOqOabWmoI_QwBQwL-l3Di-gU6IBIG6PzWGyPrAheDpkXwU6hKC39Y2xr5t6aoTy1ssvJwXq7ZouhdCzZjgWSrsTojq8151NQEfzMFyZ4Dg3718LY?purpose=inline"
    ]
  },
  {
    id: "TS011",
    brand: "Tesla",
    model: "Cybertruck",
    variant: "Cybertruck Foundation Series AWD",
    year: 2024,
    category: "Pickup trucks",
    price: 93500,
    originalPrice: 99990,
    mileage: 5800,
    condition: "Used",
    availability: "Available",
    vin: "7G2CEHEE5RA008432",
    exteriorColor: "Stainless Steel Exoskeleton with Satin Black Wrap",
    interiorColor: "Tactical White Décor",
    wheels: "20\" Foundation Series Wheels",
    autopilot: "Full Self-Driving (Supervised)",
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
      "https://images.openai.com/static-rsc-4/Gs7kBXKXkk6XY-9BfuldIFV2NfyYKSWGtsQFspOtZChtEqHY17aVVDthWERY3cWlFSqARhREv0wNQFfDiw32xcrELI8_G9syjTHE4O7S4evvYPGJqO4V2rViW4218SrVPawq2QqD_8rhWN7IaxxZ-6DQmWwa_biNNYXvVZmhLGs?purpose=inline"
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
      "https://images.openai.com/static-rsc-4/AtSg22_8Rt6xBDM6KcJiQYI07wOmQT7BVXj-6zQumrcZ_DGr8tQ0_eWBH5KRNVmbzmufVjaA7Ou5wTRUZKgaf64Qjr_kcT9U5RlOrqKP0nvESRi8OVGUGs4r38Enh2eugiwgDAUEdviuPn5nd3QC43gCJ-8jWkjBW-dDaQt2mjU?purpose=inline"
    ]
  }
];
