import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("textbooks");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SUBJECTS = {
  cs: "Computer Science",
  bio: "Biology",
  chem: "Chemistry",
  math: "Mathematics",
  phys: "Physics",
  acc: "Accounting",
  bus: "Business",
  econ: "Economics"
};

const EARLY_BANDS = {
  cs: {
    ey: ["Counting & Sorting", "Shapes & Matching", "Listening & Sounds"],
    pri1: ["Devices & Buttons", "Simple Sequences", "Patterns & Colors", "Safe Screen Time", "Spot the Rule", "Picture Codes"],
    pri2: ["Inputs & Outputs", "Step-by-Step Plans", "Sorting Objects", "Digital Safety", "Fixing Mistakes", "Tables & Grids"],
    pri3: ["Binary Ideas", "Storage & Files", "Loops & Repeats", "Networks Basics", "Debugging Habits", "Charts & Rules"],
    pri4: ["Hardware Parts", "If/Then Choices", "Flowcharts", "Passwords & Privacy", "Test Cases", "Simple Searches"],
    pri5: ["Data Types", "Variables & Counters", "Protocols & Packets", "Malware & Backups", "Trace Tables", "Logic Gates Intro"],
    pri6: ["Compression Ideas", "Procedures & Reuse", "Arrays & Lists", "Ethics & Licensing", "Dry Runs", "Database Rows"],
    ls7: ["Number Systems", "Boolean Logic", "Algorithms & Sorting", "OS & File Systems", "Cyber Threats", "SQL Basics"]
  },
  bio: {
    ey: ["Body Parts & Senses", "Plants & Pets", "Day, Night & Weather"],
    pri1: ["Living vs Non-Living", "Needs of Plants", "Needs of Animals", "Growing Up", "Healthy Habits", "Local Outdoors"],
    pri2: ["Seeds & Roots", "Animal Groups", "Habitats", "Life Cycles", "Teeth & Food", "Seasons & Nature"],
    pri3: ["Plant Parts & Roles", "Skeleton & Muscles", "Food Chains", "Adaptations", "Germs & Hygiene", "Soil & Life"],
    pri4: ["Digestion Basics", "Breathing & Lungs", "Classification", "Pollination", "Ecosystems", "Balanced Diets"],
    pri5: ["Cells & Microscopes", "Circulation & Heart", "Reproduction", "Microbes", "Food Webs", "Conservation"],
    pri6: ["Photosynthesis Intro", "Respiration Intro", "Nervous System", "Inheritance Intro", "Variation", "Human Impact"],
    ls7: ["Cell Structure", "Diffusion & Osmosis", "Enzymes Basics", "Transport Systems", "Ecology & Cycles", "Health & Disease"]
  },
  chem: {
    ey: ["Colors & Mixing", "Wet, Dry, Hot, Cold", "Sink & Float"],
    pri1: ["Everyday Materials", "Hard, Soft, Rough, Smooth", "Changing Shapes", "Water Changes", "Safe Handling", "Sorting Objects"],
    pri2: ["Wood, Metal, Plastic, Glass", "Melting & Freezing", "Mixing with Water", "Rust & Tarnish", "Uses of Materials", "Recycling"],
    pri3: ["Solids, Liquids & Gases", "Evaporation & Condensation", "Dissolving & Solutions", "Heating Effects", "Natural vs Made", "Filtering"],
    pri4: ["Particle Ideas", "Reversible Changes", "Acids & Alkalis Intro", "Separating Mixtures", "Burning & Smoke", "Properties Tests"],
    pri5: ["Pure vs Mixtures", "Chromatography", "Distillation Basics", "Metals & Reactivity", "Indicators & pH", "Air & Gases"],
    pri6: ["Atoms Intro", "Elements & Compounds", "Rates of Change", "Corrosion", "Fuels & Energy", "Water Treatment"],
    ls7: ["States & Kinetic Model", "Elements, Compounds, Mixtures", "Word & Symbol Equations", "Acids, Bases & Salts", "Reactivity Series", "Separation Techniques"]
  },
  math: {
    ey: ["Counting to 10", "Big, Small, Long, Short", "Circles, Squares, Triangles"],
    pri1: ["Place Value to 20", "Add & Subtract Within 20", "Doubles & Halves", "Length & Mass", "Time to the Hour", "Pictograms"],
    pri2: ["Place Value to 100", "2-Digit Addition/Subtraction", "Equal Groups & Arrays", "Fractions: Halves & Quarters", "2D & 3D Shapes", "Bar Charts"],
    pri3: ["Place Value to 1,000", "Multiplication Tables", "Division with Remainders", "Unit Fractions", "Angles & Perimeter", "Tally & Scaled Graphs"],
    pri4: ["Decimals & Tenths", "Multi-Digit Operations", "Equivalent Fractions", "Area of Rectangles", "Symmetry & Coordinates", "Averages Intro"],
    pri5: ["Percentages Basics", "Fractions × Whole Numbers", "Ratio & Proportion", "Volume of Cuboids", "Line Graphs", "Simple Equations"],
    pri6: ["Negative Numbers", "Order of Operations", "Algebraic Expressions", "Circles: Radius & Diameter", "Pie Charts", "Probability Scale"],
    ls7: ["Integers, Powers & Roots", "Fractions, Decimals, %", "Linear Equations & Brackets", "Angles, Polygons & Area", "Ratios & Rates", "Mean, Median, Mode & Range"]
  },
  phys: {
    ey: ["Pushes & Pulls", "Bright & Dark", "Loud & Soft"],
    pri1: ["Moving Objects", "Sources of Light", "Making Sounds", "Ramps & Speed", "Switches On/Off", "Wind & Rain"],
    pri2: ["Friction Basics", "Shadows", "Pitch & Volume", "Magnets: Attract/Repel", "Batteries & Bulbs", "Floating"],
    pri3: ["Gravity Intro", "Reflection Basics", "Vibrations", "Magnetic Materials", "Open & Closed Circuits", "Temperature"],
    pri4: ["Balanced & Unbalanced", "Transparent/Opaque", "Sound Travel", "Poles & Compasses", "Conductors & Insulators", "Energy Forms"],
    pri5: ["Speed & Distance", "Ray Diagrams Intro", "Ear & Hearing", "Electromagnets Intro", "Series vs Parallel", "Heat Transfer"],
    pri6: ["Mass vs Weight", "Refraction Intro", "Light Spectrum", "Forces & Levers", "Circuit Symbols", "Renewable Energy"],
    ls7: ["Forces & Motion Graphs", "Energy Stores & Transfers", "Sound & Light Waves", "Static & Current Electricity", "Magnetism", "Density & Pressure"]
  },
  acc: {
    ey: ["Coins & Notes", "Saving Jars", "Sharing Fairly"],
    pri1: ["Buying & Paying", "Change from 10/20", "Counting Money", "Price Tags", "Piggy Bank Totals", "Simple Receipts"],
    pri2: ["Income vs Spending", "Shopping Lists", "Rounding Prices", "Weekly Allowance", "Lost vs Saved", "Basic Tables"],
    pri3: ["Ledgers as Lists", "Totals & Balances", "Discounts Intro", "Bills & Due Dates", "Petty Cash Ideas", "Checking Math"],
    pri4: ["Money In / Money Out", "Profit vs Loss", "Invoices Basics", "Stock Counts", "Bank Deposits", "Simple Budgets"],
    pri5: ["Debit vs Credit Idea", "Assets vs Debts", "Depreciation Intro", "Cash vs Credit Sales", "Expense Groups", "Summary Sheets"],
    pri6: ["T-Account Intro", "Trial Balance Idea", "Accruals Intro", "Stock Valuation", "Gross vs Net", "Audit Checks"],
    ls7: ["Accounting Equation", "Double-Entry Rules", "Journals & Ledgers", "Trial Balance", "Income Statement Basics", "Statement of Financial Position"]
  },
  bus: {
    ey: ["Helpers & Jobs", "Toy Shop Play", "Sharing & Turn-Taking"],
    pri1: ["Needs vs Wants", "Goods vs Services", " Makers & Buyers", "Fair Prices", "Team Tasks", "Caring for Tools"],
    pri2: ["Shops & Markets", "Choosing Products", "Quality Basics", "Customer Service", "Saving Goals", "Simple Posters"],
    pri3: ["Small Ventures", "Costs & Prices", "Advertising Ideas", "Delivery & Time", "Feedback", "Working in Roles"],
    pri4: ["Target Customers", "USP Basics", "Stock & Supply", "Revenue Intro", "Competitors", "Ethical Choices"],
    pri5: ["Marketing Mix (4Ps)", "Break-Even Idea", "Leaders & Teams", "Waste & Reuse", "Quality Checks", "Pitching Ideas"],
    pri6: ["Business Types", "Cash Flow Basics", "Pricing Strategies", "Supply Chains", "Stakeholders", "Risk & Reward"],
    ls7: ["Enterprise & Sectors", "Objectives & Stakeholders", "Market Research", "Marketing Mix", "Operations & Quality", "Basic Finance"]
  },
  econ: {
    ey: ["Not Enough for All", "Swapping Toys", "Wait Your Turn"],
    pri1: ["Scarce Items", "Making Choices", "Barter & Trade", "Jobs in Town", "Shared Parks", "Saving Now vs Later"],
    pri2: ["Opportunity Cost Idea", "Markets & Stalls", "Prices Going Up/Down", "Workers & Pay", "Public Services", "Local Trade"],
    pri3: ["Scarcity & Choice", "Buyers & Sellers", "Shortages & Surpluses", "Skills & Income", "Taxes Explained", "Imports & Exports"],
    pri4: ["PPC Picture Intro", "Demand Shifts Intro", "Supply Shifts Intro", "Specialization", "Banks & Lending", "Environment Costs"],
    pri5: ["Elasticity Idea", "Public vs Private", "Inflation Basics", "Jobs & Unemployment", "Trade Barriers", "Living Standards"],
    pri6: ["Resource Allocation", "Market Failure Idea", "Government Budgets", "Money & Exchange", "Global Trade", "Growth vs Ecology"],
    ls7: ["Scarcity & Opportunity Cost", "Demand & Supply", "Market Equilibrium", "Money & Banking", "Government & Taxes", "International Trade"]
  }
};

const OL_UNITS = {
  cs: ["Data Representation", "Data Transmission", "Hardware & Logic", "Software & OS", "Internet & Security", "Automated Systems", "Algorithms & Trace Tables", "Programming & Databases"],
  bio: ["Cells & Microscopy", "Movement In & Out", "Biological Molecules", "Enzymes", "Plant Nutrition", "Human Nutrition", "Transport in Plants", "Transport in Animals", "Respiration & Gas Exchange", "Coordination & Genetics"],
  chem: ["States & Purity", "Atoms & Bonding", "Stoichiometry", "Electrochemistry", "Energetics", "Rates & Equilibria", "Redox", "Acids, Bases & Salts", "Periodic Table & Metals", "Organic Chemistry"],
  math: ["Number & Accuracy", "Algebra & Quadratics", "Sequences & Graphs", "Coordinate Geometry", "Bearings & Trigonometry", "Mensuration", "Vectors & Transformations", "Probability & Statistics"],
  phys: ["Motion, Forces & Energy", "Thermal Physics", "Waves", "Electricity & Circuits", "Magnetism & Electromagnetism", "Nuclear Physics", "Space Physics"],
  acc: ["Double Entry & Ledgers", "Books of Prime Entry", "Trial Balance & Errors", "Financial Statements", "Accruals & Depreciation", "Partnerships & Clubs", "Manufacturing & Ratios"],
  bus: ["Business Activity", "Growth & Classification", "Organisation & HR", "Marketing", "Operations Management", "Finance & Ratios", "External Influences"],
  econ: ["Basic Economic Problem", "Market Forces", "Elasticity", "Market Failure & Intervention", "Macroeconomy & Policy", "Trade & Development"]
};

const AL_UNITS = {
  cs: ["AS Architecture & Memory", "AS Networks & Security", "AS Algorithms & Logic", "A2 Recursion & ADTs", "A2 Databases, OOP & AI"],
  bio: ["AS Cells & Membranes", "AS Molecules & Enzymes", "AS Transport & Immunity", "A2 Photosynthesis & Respiration", "A2 Homeostasis, Genetics & Gene Tech"],
  chem: ["AS Atoms, Bonding & Moles", "AS Energetics & Equilibria", "AS Periodicity & Organic", "A2 Kinetics & Thermodynamics", "A2 Transition Elements & Spectroscopy"],
  math: ["P1 Quadratics, Functions & Circles", "P1 Trig, Series & Calculus", "P3 Algebra, Logs & Vectors", "P3 Differential Equations & Complex", "M1 Kinematics, Forces & Momentum", "S1/S2 Probability & Distributions"],
  phys: ["AS Kinematics, Forces & Materials", "AS Waves, Electricity & Quantum", "A2 Circular Motion & Gravitation", "A2 Thermal, Fields & Capacitance", "A2 Electromagnetism & Nuclear"],
  acc: ["AS Double Entry & Adjustments", "AS Statements & Ratios", "A2 Manufacturing & Partnerships", "A2 Marginal Costing & Budgets"],
  bus: ["AS Enterprise, HR & Marketing", "AS Operations & Finance", "A2 Strategy & CPA", "A2 Investment Appraisal & Globalisation"],
  econ: ["AS Price System & Macro", "AS Trade & Policy", "A2 Welfare & Market Structures", "A2 Monetary, Labour & Development"]
};

function makeChapters(levelLabel, titles, subjectName) {
  return titles.map((title, idx) => ({
    unit: idx + 1,
    level: levelLabel,
    title,
    summary: `${subjectName} (${levelLabel}) unit on ${title}.`,
    objectives: [
      `Understand core ideas for ${title}`,
      `Apply ${title} with clear units and reasoning`
    ],
    sections: [
      { heading: "Core Concepts", body: `Key definitions, rules, and examples for ${title}.`, formulaOrRule: "" },
      { heading: "Practice & Watch-Outs", body: `Step-by-step method and common mistakes in ${title}.`, formulaOrRule: "" }
    ],
    workedExamples: [
      {
        problem: `Check question on ${title} (${levelLabel}).`,
        steps: "Identify given facts, choose the rule, substitute cleanly.",
        answer: "State the result with units or context."
      }
    ],
    keyTerms: [title],
    examTraps: [`Missing units, conditions, or direct context in ${title}.`],
    checkYourself: [
      { q: `What is the key idea of ${title}?`, a: `State the main rule for ${title} and connect it to the example.` }
    ]
  }));
}

const manifest = {
  version: 4,
  generatedAt: new Date().toISOString().slice(0, 10),
  stages: { EY: [], PRI: [], LS: [], OL: [], AL: [] }
};

function writePack(id, stage, levelLabel, subjectKey, titles) {
  const payload = {
    id,
    stage,
    subject: subjectKey,
    title: `${SUBJECTS[subjectKey]} — ${levelLabel}`,
    chapters: makeChapters(levelLabel, titles, SUBJECTS[subjectKey])
  };
  fs.writeFileSync(path.join(OUT_DIR, `${id}.json`), JSON.stringify(payload, null, 2));
  manifest.stages[stage].push(id);
}

const earlyStages = [
  { prefix: "ey", stage: "EY", label: "Early Years" },
  { prefix: "pri1", stage: "PRI", label: "Grade/Year 1" },
  { prefix: "pri2", stage: "PRI", label: "Grade/Year 2" },
  { prefix: "pri3", stage: "PRI", label: "Grade/Year 3" },
  { prefix: "pri4", stage: "PRI", label: "Grade/Year 4" },
  { prefix: "pri5", stage: "PRI", label: "Grade/Year 5" },
  { prefix: "pri6", stage: "PRI", label: "Grade/Year 6" },
  { prefix: "ls7", stage: "LS", label: "Year 7" }
];

for (const st of earlyStages) {
  for (const key of Object.keys(SUBJECTS)) {
    writePack(`${key}-${st.prefix}`, st.stage, st.label, key, EARLY_BANDS[key][st.prefix]);
  }
}

for (const key of Object.keys(SUBJECTS)) {
  writePack(`${key}-ol`, "OL", "O-Level", key, OL_UNITS[key]);
  writePack(`${key}-al`, "AL", "AS/A-Level", key, AL_UNITS[key]);
}

fs.writeFileSync(path.join(OUT_DIR, "index.json"), JSON.stringify(manifest, null, 2));
console.log(`Generated ${Object.values(manifest.stages).flat().length} packs across EY, PRI, LS, OL, and AL.`);
