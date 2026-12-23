window.MA_SYLLABUS_DETAIL = window.MA_SYLLABUS_DETAIL || {
  "bio-ol": [
    { unit: 1, name: "Cells & Transport", papers: ["P1", "P2", "P6"], subtopics: ["Microscopy & magnification", "Osmosis & water potential", "Active transport & diffusion"] },
    { unit: 2, name: "Enzymes & Nutrition", papers: ["P1", "P2", "P6"], subtopics: ["Lock-and-key & denaturation", "Balanced diet & deficiency", "Food tests & limiting factors"] },
    { unit: 3, name: "Respiration & Genetics", papers: ["P2", "P4", "P6"], subtopics: ["Aerobic vs anaerobic ATP", "Mitosis, meiosis & alleles", "Inheritance crosses & pedigree"] }
  ],
  "chem-ol": [
    { unit: 1, name: "Stoichiometry & Moles", papers: ["P1", "P2", "P4"], subtopics: ["Relative atomic/formula mass", "Mole calculations & gas volumes", "Limiting reagents & yield"] },
    { unit: 2, name: "Acids, Bases & Salts", papers: ["P1", "P2", "P4"], subtopics: ["Proton transfer & pH scale", "Titration & salt preparation", "Characteristic ion tests"] },
    { unit: 3, name: "Electrochemistry & Organic", papers: ["P2", "P4", "P6"], subtopics: ["Anode/cathode products", "Homologous series & isomerism", "Addition vs condensation polymers"] }
  ],
  "math-ol": [
    { unit: 1, name: "Quadratics & Algebra", papers: ["P2", "P4"], subtopics: ["Factorising & completing the square", "Quadratic formula & graphs", "Simultaneous equations"] },
    { unit: 2, name: "Coordinate Geometry & Bearings", papers: ["P2", "P4"], subtopics: ["Gradient, midpoint & length", "3-figure & back bearings", "Scale drawings & loci"] },
    { unit: 3, name: "Trigonometry & Mensuration", papers: ["P2", "P4"], subtopics: ["SOH CAH TOA, sine & cosine rules", "Arc length & sector area", "Surface area & volume"] }
  ],
  "phys-ol": [
    { unit: 1, name: "Motion, Forces & Energy", papers: ["P1", "P2", "P4", "P6"], subtopics: ["Kinematics graphs & SUVAT", "Newton's laws & momentum", "Work, GPE, KE & efficiency"] },
    { unit: 2, name: "Thermal Physics & Waves", papers: ["P2", "P4", "P6"], subtopics: ["Specific heat & latent heat", "Wave equation, refraction & TIR", "Diffraction & electromagnetic spectrum"] },
    { unit: 3, name: "Electricity & Magnetism", papers: ["P1", "P2", "P4", "P6"], subtopics: ["Series/parallel & I-V graphs", "Power, fuses & kWh billing", "Electromagnetic induction & transformers"] }
  ],
  "cs-ol": [
    { unit: 1, name: "Data Representation", papers: ["P1"], subtopics: ["Binary, denary & hex", "Two's complement & shifts", "Sound/image sampling & RLE"] },
    { unit: 2, name: "Networks & Security", papers: ["P1"], subtopics: ["Packet switching & protocols", "Encryption & firewalls", "Malware & authentication"] },
    { unit: 3, name: "Algorithms & Programming", papers: ["P2"], subtopics: ["Trace tables & dry runs", "Arrays, loops & validation", "Verification & test data"] }
  ],
  "bus-ol": [
    { unit: 1, name: "Business Activity", papers: ["P1", "P2"], subtopics: ["Needs, wants & specialisation", "Sectors & legal structures", "Stakeholder conflicts"] },
    { unit: 2, name: "Marketing & Operations", papers: ["P1", "P2"], subtopics: ["Market research & 4Ps", "Lean production & quality", "Break-even analysis"] },
    { unit: 3, name: "Finance & HR", papers: ["P2"], subtopics: ["Cash flow & working capital", "Motivation & leadership styles", "Recruitment & training"] }
  ],
  "acc-ol": [
    { unit: 1, name: "Double Entry & Ledgers", papers: ["P1", "P2"], subtopics: ["Books of prime entry", "Control accounts", "Capital vs revenue items"] },
    { unit: 2, name: "Financial Statements", papers: ["P2"], subtopics: ["Income statement adjustments", "Statement of financial position", "Depreciation methods"] },
    { unit: 3, name: "Verification & Ratios", papers: ["P2"], subtopics: ["Trial balance & suspense", "Liquidity & profitability ratios", "Accounting concepts"] }
  ],
  "econ-ol": [
    { unit: 1, name: "Basic Economic Problem", papers: ["P1", "P2"], subtopics: ["Scarcity & PPC shifts", "Opportunity cost", "Resource allocation"] },
    { unit: 2, name: "Market Forces & Elasticity", papers: ["P1", "P2"], subtopics: ["Demand, supply & equilibrium", "PED, PES & tax incidence", "Market failure & merit goods"] },
    { unit: 3, name: "Macroeconomy & Trade", papers: ["P2"], subtopics: ["Inflation, unemployment & GDP", "Fiscal, monetary & supply policy", "Exchange rates & tariffs"] }
  ]
};

window.MA_GENERATOR = (() => {
  const YEARS = ["2022", "2023", "2024", "2025"];
  const ALIASES = { "ls.hum": "ls-hum", "phy-al": "phys-al", "pri.sci": "pri-sci" };
  const normId = (id) => ALIASES[id] || id;

  function buildSubtopicQuestion(subjectId, unit, subtopic, idx, isAL) {
    const paper = (unit.papers && unit.papers[idx % unit.papers.length]) || (isAL ? "P2" : "P1");
    const year = YEARS[idx % YEARS.length];
    const id = `${subjectId}-gen-u${unit.unit}-s${idx + 1}`;

    if (idx % 2 === 0) {
      return {
        id,
        year,
        level: isAL ? (unit.level || "AS") : undefined,
        paper,
        topicTag: unit.name,
        subtopic,
        sourceType: "generated",
        type: "mcq",
        prompt: `[Practice Drill · ${subtopic}] Which statement best reflects an exam-standard key point for "${subtopic}" in ${unit.name}?`,
        options: [
          `Controlling variables and citing ${subtopic.toLowerCase()} mechanisms`,
          "Ignoring units and state symbols in final answers",
          "Assuming correlation proves causation without controls",
          "Rounding intermediate steps to 1 significant figure"
        ],
        answer: 0,
        markScheme: `[1] Identify ${subtopic} principle accurately; [1] include units/conditions where required.`
      };
    }

    const leadKeyword = (subtopic.toLowerCase().match(/[a-z0-9]+/) || ["concept"])[0];
    return {
      id,
      year,
      level: isAL ? (unit.level || "AS") : undefined,
      paper,
      topicTag: unit.name,
      subtopic,
      sourceType: "generated",
      type: "short",
      prompt: `[Structured Drill · ${subtopic}] State two exam-ready points a candidate should include when answering on "${subtopic}".`,
      keywords: [leadKeyword, "unit", "explain", "define"],
      markScheme: `[1] Accurate definition/rule for ${subtopic}; [1] relevant example, equation, or condition.`
    };
  }

  function generatePackQuestions(subjectId, countPerSubtopic = 2) {
    const id = normId(subjectId);
    const isAL = id.endsWith("-al");
    const units = window.MA_SYLLABUS_DETAIL?.[id] || (window.MA_SYLLABUS?.[id] || []).map((u) => ({ ...u, subtopics: [u.name] }));
    const out = [];
    units.forEach((unit) => {
      const subs = unit.subtopics?.length ? unit.subtopics : [unit.name];
      subs.forEach((sub, sIdx) => {
        for (let k = 0; k < countPerSubtopic; k++) {
          out.push(buildSubtopicQuestion(id, unit, sub, sIdx * countPerSubtopic + k, isAL));
        }
      });
    });
    return out;
  }

  function applyToHub(subjectId, countPerSubtopic = 2) {
    const id = normId(subjectId);
    if (!window.MA?.mergeSubject) return [];
    const questions = generatePackQuestions(id, countPerSubtopic);
    const existing = window.MA.hubState?.subjects?.[id]?.questions || [];
    const byId = new Map(existing.filter((q) => q?.id).map((q) => [q.id, q]));
    questions.forEach((q) => byId.set(q.id, { ...(byId.get(q.id) || {}), ...q }));
    window.MA.mergeSubject({ id, questions: [...byId.values()] });
    return questions;
  }

  function exportJsonPack(subjectId, questions = []) {
    const id = normId(subjectId);
    const syllabus = window.MA_SYLLABUS_DETAIL?.[id] || window.MA_SYLLABUS?.[id] || [];
    return JSON.stringify({ id, syllabus, questions }, null, 2);
  }

  return { generatePackQuestions, applyToHub, exportJsonPack };
})();
