window.MA_TEXTBOOKS = Object.assign(window.MA_TEXTBOOKS || {}, {
  "bio-ol": [
    {
      unit: 1,
      level: "O-Level",
      title: "Cells, Microscopy & Transport",
      summary: "Fallback core entry; full chapters load from ./textbooks/bio-ol.json.",
      objectives: ["Convert units for M = I / A", "Explain osmosis via water potential"],
      sections: [{ heading: "Microscopy", body: "Match units before calculating magnification.", formulaOrRule: "M = I / A" }],
      workedExamples: [{ problem: "I = 36 mm, M = 12000", steps: "36000 / 12000", answer: "3.0 um" }],
      keyTerms: ["Magnification", "Water potential"],
      examTraps: ["State water potential gradient clearly."],
      checkYourself: [{ q: "SI/microscopy unit check?", a: "1 mm = 1000 um." }]
    }
  ]
});
