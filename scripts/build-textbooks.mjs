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

const EARLY_UNITS = {
  cs: [
    "Devices & Input/Output", "Patterns, Algorithms & Sequencing", "Binary & Storing Info",
    "Networks & Online Safety", "Loops, Conditions & Debugging", "Data Tables & Logic"
  ],
  bio: [
    "Living vs Non-Living", "Plants & Growth", "Animals & Habitats",
    "Life Cycles", "Human Body & Senses", "Health, Diet & Ecosystems"
  ],
  chem: [
    "Everyday Materials", "Solids, Liquids & Gases", "Mixing & Dissolving",
    "Heating, Cooling & Changes", "Simple Reactions & Acids", "Separating Mixtures"
  ],
  math: [
    "Counting & Place Value", "Addition & Subtraction", "Multiplication & Division",
    "Fractions, Decimals & Percentages", "Shapes, Angles & Area", "Graphs, Ratios & Equations"
  ],
  phys: [
    "Pushes, Pulls & Forces", "Light & Shadows", "Sound & Vibrations",
    "Magnets", "Simple Circuits", "Energy, Motion & Heat"
  ],
  acc: [
    "Coins, Notes & Change", "Saving vs Spending", "Lists & Simple Totals",
    "Income vs Expenses", "Basic Balance Sheets", "Tracking Profit & Loss"
  ],
  bus: [
    "Needs vs Wants", "Goods & Services", " makers & Sellers",
    "Customers & Pricing", "Mini Projects & Teams", "Quality & Costs"
  ],
  econ: [
    "Choices & Limited Items", "Trading & Barter", "Supply & Demand Basics",
    "Jobs & Wages", "Taxes & Public Services", "Trade Between Places"
  ]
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
      `Define core terms and rules for ${title}`,
      `Apply ${title} in structured questions and checks`
    ],
    sections: [
      { heading: "Core Concepts", body: `Key principles, definitions, and relationships for ${title}.`, formulaOrRule: "" },
      { heading: "Worked Method & Traps", body: `Step-by-step setup, units/conditions, and common mistakes in ${title}.`, formulaOrRule: "" }
    ],
    workedExamples: [
      {
        problem: `Standard ${levelLabel} ${subjectName} check on ${title}.`,
        steps: "Identify given values, pick the matching rule/formula, substitute carefully.",
        answer: "Verify units, signs, and direct question wording."
      }
    ],
    keyTerms: [title],
    examTraps: [`Missing units, conditions, or direct context in ${title}.`],
    checkYourself: [
      { q: `What is the main takeaway of ${title}?`, a: `State the core rule for ${title} and link it to the prompt.` }
    ]
  }));
}

const manifest = { version: 3, generatedAt: "2026-12-23", stages: { EARLY: [], OL: [], AL: [] } };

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

// Early stages up to Grade/Year 7 (EY, PRI 1-6, LS 7)
const earlyStages = [
  { prefix: "ey", label: "Early Years" },
  { prefix: "pri1", label: "Grade/Year 1" },
  { prefix: "pri2", label: "Grade/Year 2" },
  { prefix: "pri3", label: "Grade/Year 3" },
  { prefix: "pri4", label: "Grade/Year 4" },
  { prefix: "pri5", label: "Grade/Year 5" },
  { prefix: "pri6", label: "Grade/Year 6" },
  { prefix: "ls7", label: "Grade/Year 7" }
];

for (const st of earlyStages) {
  for (const key of Object.keys(SUBJECTS)) {
    const id = `${key}-${st.prefix}`;
    const slice = EARLY_UNITS[key].slice(0, st.prefix === "ey" ? 3 : 6);
    writePack(id, "EARLY", st.label, key, slice);
  }
}

// O-Level
for (const key of Object.keys(SUBJECTS)) {
  writePack(`${key}-ol`, "OL", "O-Level", key, OL_UNITS[key]);
}

// AS & A-Level
for (const key of Object.keys(SUBJECTS)) {
  writePack(`${key}-al`, "AL", "AS/A-Level", key, AL_UNITS[key]);
}

fs.writeFileSync(path.join(OUT_DIR, "index.json"), JSON.stringify(manifest, null, 2));
console.log(`Wrote ${Object.values(manifest.stages).flat().length} packs to textbooks/`);
