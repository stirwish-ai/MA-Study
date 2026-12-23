window.MA_TEXTBOOKS = Object.assign(window.MA_TEXTBOOKS || {}, {
  // --- A-Level / AS Tracks ---
  "bio-al": [
    {
      unit: 1,
      title: "Cell Structure, Membranes & Transport",
      summary: "Quantitative microscopy, ultrastructure differences, and thermodynamic water potential (Ψ = Ψs + Ψp) govern cell exchange.",
      keyTerms: ["Resolution vs magnification", "Fluid mosaic model", "Facilitated diffusion", "Bulk transport"],
      workedExample: "If solute potential is -650 kPa and pressure potential is 0 kPa, Ψ = -650 kPa; water enters from a less negative cell.",
      examTrap: "State both organelle structure and function—never rely on vague phrases like 'controls the cell'."
    },
    {
      unit: 2,
      title: "Biological Molecules, Enzymes & Nucleic Acids",
      summary: "Monomer condensation builds proteins and nucleic acids; Vmax and Km describe enzyme affinity and competitive vs non-competitive inhibition.",
      keyTerms: ["Glycosidic/peptide bonds", "Vmax & Km", "Semi-conservative replication", "Transcription & translation"],
      workedExample: "Competitive inhibitors raise apparent Km without changing Vmax; non-competitive inhibitors lower Vmax.",
      examTrap: "Distinguish DNA polymerase (5' to 3' synthesis) from helicase (unwinding hydrogen bonds)."
    },
    {
      unit: 3,
      title: "Energetics, Genetics & Homeostasis",
      summary: "Chemiosmosis drives oxidative phosphorylation; Hardy-Weinberg models allele stability; kidneys and nerves maintain water/ion balance.",
      keyTerms: ["ATP synthase", "Epistasis", "Osmoregulation", "Action potential"],
      workedExample: "Check assumptions (no mutation, selection, migration, or drift) before applying p² + 2pq + q² = 1.",
      examTrap: "In chi-squared tests, compare against the critical value at (n - 1) degrees of freedom, not raw totals."
    }
  ],
  "chem-al": [
    {
      unit: 1,
      title: "Atomic Structure, Bonding & Energetics",
      summary: "Ionisation energies reveal shell structure; VSEPR predicts molecular geometry; Hess's law links enthalpy of formation and combustion.",
      keyTerms: ["Successive IE", "Hybridisation", "Enthalpy cycle", "Lattice energy"],
      workedExample: "Sum enthalpy changes along the route that matches arrows; reverse the sign if moving opposite to a given ΔH arrow.",
      examTrap: "Always include sign and units (kJ mol⁻¹) and specify standard states (298 K, 100 kPa)."
    },
    {
      unit: 2,
      title: "Equilibria, Kinetics & Periodicity",
      summary: "Kc and Kp respond only to temperature; Arrhenius behaviour links activation energy to rate; Period 3 oxides shift from basic to acidic.",
      keyTerms: ["Kc / Kp", "Order of reaction", "Buffer action", "Transition metal ligands"],
      workedExample: "Write expressions with products over reactants raised to stoichiometric coefficients; omit pure solids/liquids in Kp.",
      examTrap: "A catalyst lowers activation energy—it does not shift equilibrium position or ΔH."
    },
    {
      unit: 3,
      title: "Organic Mechanisms & Spectroscopy",
      summary: "Nucleophilic substitution, electrophilic addition, and carbonyl condensation are tracked via curly arrows, isomers, and IR/NMR peaks.",
      keyTerms: ["SN1 vs SN2", "Optical isomerism", "Infrared absorption", "Mass spectrometry"],
      workedExample: "Chiral centres require four different groups attached to the same sp³ carbon; enantiomers rotate plane-polarised light oppositely.",
      examTrap: "Match functional groups using wavenumber ranges and bond types rather than guessing from formula alone."
    }
  ],
  "math-al": [
    {
      unit: 1,
      title: "Quadratics, Functions & Coordinate Geometry",
      summary: "Discriminants (b² - 4ac) classify roots; inverse functions require one-to-one domains; circles use (x - a)² + (y - b)² = r².",
      keyTerms: ["Discriminant", "Composite & inverse f⁻¹", "Circle tangent", "Logarithmic linearisation"],
      workedExample: "For f(x) = (x - 2)² + 1 with x >= 2, f⁻¹(x) = 2 + sqrt(x - 1) after swapping x and y.",
      examTrap: "Always state the domain restriction on f⁻¹(x) when the original function is restricted."
    },
    {
      unit: 2,
      title: "Trigonometry, Vectors & Calculus",
      summary: "Radian arc/sector formulas, compound identities, product/chain/quotient rules, integration by substitution, and differential equations.",
      keyTerms: ["Radian measure", "Implicit differentiation", "Definite integral", "Separable ODEs"],
      workedExample: "Differentiate y = x² e^(3x) with the product rule: dy/dx = 2x e^(3x) + 3x² e^(3x).",
      examTrap: "Include + c on indefinite integrals and check exact radian intervals for general trig solutions."
    },
    {
      unit: 3,
      title: "Mechanics & Probability Distributions",
      summary: "Projectile components, Newton's second law on inclines, binomial/Poisson approximations, and normal z-scores.",
      keyTerms: ["Projectile trajectory", "Friction limiting case", "Normal standardisation", "Hypothesis testing"],
      workedExample: "Resolve weight into mg cos θ (normal) and mg sin θ (down slope) before writing F = ma.",
      examTrap: "Apply continuity corrections (+0.5 / -0.5) when approximating discrete binomial counts with a normal curve."
    }
  ],
  "phys-al": [
    {
      unit: 1,
      title: "Kinematics, Dynamics & Materials",
      summary: "Vector resolution, conservation of linear momentum, Young modulus (E = stress/strain), and elastic vs plastic deformation.",
      keyTerms: ["Impulse", "Young modulus", "Terminal velocity", "Hooke's law"],
      workedExample: "Area under a force-extension graph for an elastic wire equals work done = ½Fx.",
      examTrap: "Convert extension from mm to m and cross-sectional area from mm² to m² before computing E."
    },
    {
      unit: 2,
      title: "Waves, Electricity & Quantum",
      summary: "Superposition, diffraction gratings (d sin θ = nλ), Kirchhoff's laws, potential dividers, photoelectric threshold, and de Broglie wavelength.",
      keyTerms: ["Diffraction grating", "Internal resistance", "Work function", "Wave-particle duality"],
      workedExample: "Terminal pd V = E - Ir; plotting V against I gives y-intercept E and gradient -r.",
      examTrap: "Photon energy hf must exceed work function Φ for emission; intensity controls rate, not max KE."
    },
    {
      unit: 3,
      title: "Fields, Thermal & Nuclear Physics",
      summary: "Gravitational/electric potentials, capacitors in RC decay, ideal gas kinetic theory, SHM, and exponential radioactive decay.",
      keyTerms: ["Equipotential", "RC time constant", "Boltzmann/RMS speed", "Binding energy"],
      workedExample: "After n half-lives, remaining nuclei = N₀ / 2ⁿ; use λ = ln(2) / t½ for activity calculations.",
      examTrap: "Keep signs straight for attractive gravitational potential (negative) versus repulsive like-charge potential."
    }
  ],
  "cs-al": [
    {
      unit: 1,
      title: "Architecture, OS & Networking",
      summary: "Fetch-execute cycle, pipelining, virtual memory, scheduling algorithms, TCP/IP layers, and DNS/SSL security.",
      keyTerms: ["Pipelining", "Paging & segmentation", "Subnetting", "Public key infrastructure"],
      workedExample: "Calculate usable hosts per subnet from 2^h - 2, accounting for network and broadcast addresses.",
      examTrap: "Explain trade-offs with concrete bottlenecks (thrashing, packet loss, latency) rather than buzzwords."
    },
    {
      unit: 2,
      title: "Algorithms, ADTs & Databases",
      summary: "Recursion, Big-O complexity, stacks/queues/linked lists/trees, normalisation (1NF–3NF), and SQL joins.",
      keyTerms: ["Base case & stack frame", "Binary search tree", "3NF normalisation", "ACID transactions"],
      workedExample: "Remove transitive dependencies (non-key attributes depending on other non-key attributes) to reach 3NF.",
      examTrap: "Always identify the termination condition before tracing recursive call depth."
    }
  ],
  "bus-al": [
    {
      unit: 1,
      title: "Strategy, Operations & HRM",
      summary: "Corporate objectives, SWOT/PESTLE, capacity utilisation, lean/JIT, organisational structure, and leadership evaluation.",
      keyTerms: ["Strategic drift", "Critical path analysis", "Delegation & span", "Change management"],
      workedExample: "Float time = LFT - EST - duration; activities with zero float form the critical path.",
      examTrap: "Two-sided evaluation must weigh short-run cost against long-run brand/stakeholder impact in context."
    },
    {
      unit: 2,
      title: "Finance, Investment & Globalisation",
      summary: "Investment appraisal (ARR, payback, NPV), budgets/variances, exchange-rate risk, and multinational entry strategies.",
      keyTerms: ["Net Present Value", "Favourable/adverse variance", "Hedging", "Transfer pricing"],
      workedExample: "Discount future cash flows using (1 + r)^(-t) before summing against initial outlay to find NPV.",
      examTrap: "Favourable variance is not automatically good if quality or customer retention drops."
    }
  ],
  "acc-al": [
    {
      unit: 1,
      title: "Financial Reporting & Partnerships",
      summary: "IAS/IFRS adjustments, manufacturing accounts, partnership appropriations/goodwill, and limited company equity.",
      keyTerms: ["IAS 2 / IAS 16", "Appropriation account", "Bonus/rights issues", "Cash flow statement"],
      workedExample: "Separating prime cost, factory overheads, and WIP gives accurate production cost transferred to finished goods.",
      examTrap: "Check whether goodwill is retained on the statement of financial position or written off to capital accounts."
    },
    {
      unit: 2,
      title: "Costing, Budgeting & Decision Making",
      summary: "Absorption vs marginal costing, limiting-factor allocation, standard costing variances, and CVP break-even.",
      keyTerms: ["Contribution per unit", "Limiting factor", "Flexible budget", "Mix & yield variance"],
      workedExample: "Rank products by contribution per scarce resource (e.g., per machine hour) before allocating capacity.",
      examTrap: "Fixed overhead absorption only affects inventory valuation and profit reconciliation—not cash flow."
    }
  ],
  "econ-al": [
    {
      unit: 1,
      title: "Microeconomics & Market Structures",
      summary: "Utility/indifference curves, costs/revenues, allocative vs productive efficiency, contestability, and externalities.",
      keyTerms: ["MC = MR", "Deadweight loss", "X-inefficiency", "Price discrimination"],
      workedExample: "Third-degree price discrimination requires separate markets, different elasticities, and no resale arbitrage.",
      examTrap: "Distinguish normal profit (included in AC) from supernormal profit (AR > AC)."
    },
    {
      unit: 2,
      title: "Macroeconomics & Global Policy",
      summary: "AD/AS equilibrium, multiplier effects, Phillips curve trade-offs, monetary transmission, and balance-of-payments adjustment.",
      keyTerms: ["Multiplier k = 1/(1-MPC)", "Liquidity trap", "Terms of trade", "Marshall-Lerner"],
      workedExample: "With MPC = 0.8, a 10M injection yields k = 5, raising equilibrium income by up to 50M.",
      examTrap: "State time lags and external shocks when evaluating central-bank interest-rate decisions."
    }
  ],

  // --- Lower Secondary (LS), Primary (PRI), Early Years (EY) ---
  "ls-hum": [
    {
      unit: 1,
      title: "Maps, Climate & Settlements",
      summary: "Grid references, relief contours, climate graphs, and urban/rural land-use patterns.",
      keyTerms: ["4/6-figure grid", "Precipitation vs temp", "Urbanisation", "Sustainability"],
      workedExample: "Read eastings before northings; compare rainfall peaks alongside temperature curves.",
      examTrap: "Support map descriptions with named features or scale values."
    }
  ],
  "pri-sci": [
    {
      unit: 1,
      title: "Living Things, Matter & Forces",
      summary: "Habitats, life cycles, states of matter, circuits, and pushes/pulls in everyday investigation.",
      keyTerms: ["Habitat", "Evaporation", "Complete circuit", "Fair test"],
      workedExample: "Change only one variable at a time (e.g., soil type) while keeping water and light equal.",
      examTrap: "Name the measurement tool and unit for every observation."
    }
  ],
  "ey-found": [
    {
      unit: 1,
      title: "Foundations: Shapes, Sounds & Routines",
      summary: "Early counting, pattern recognition, phonics blending, and sensory observation.",
      keyTerms: ["Pattern", "Count & match", "Initial sound", "Senses"],
      workedExample: "Group 3 red blocks and 2 blue blocks, then count all 5 together.",
      examTrap: "Keep prompts short and visual; reinforce one concept per round."
    }
  ]
});
