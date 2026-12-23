window.MA_STAGE_BOOKS = (() => {
  const NURSERY_TO_G7 = [
    { id: "eng-reader", stage: "N-G7", grades: "Nursery–Grade 7", title: "English Reading & Grammar", code: "1123 / Prep", track: "core" },
    { id: "urd-reader", stage: "N-G7", grades: "Nursery–Grade 7", title: "Urdu Adab & Comprehension", code: "3247 / Prep", track: "core" },
    { id: "math-prep", stage: "N-G7", grades: "Nursery–Grade 7", title: "Mathematics Workbook", code: "0096 / 0862", track: "math" },
    { id: "sci-prep", stage: "N-G7", grades: "Nursery–Grade 7", title: "General Science (Bio/Chem/Phys)", code: "0893 / Prep", track: "bio" },
    { id: "cs-prep", stage: "N-G7", grades: "Grade 1–7", title: "Computing & Digital Literacy", code: "0082 / 0860", track: "cs" },
    { id: "sst-prep", stage: "N-G7", grades: "Grade 1–7", title: "Social Studies, History & Civics", code: "0839 / PK", track: "econ" },
    { id: "isl-prep", stage: "N-G7", grades: "Grade 1–7", title: "Islamiyat & Ethics Reader", code: "2058 / Prep", track: "core" },
    { id: "money-prep", stage: "N-G7", grades: "Grade 3–7", title: "Money, Enterprise & Market Basics", code: "Acc/Bus/Econ Intro", track: "bus" }
  ];

  const EXAM_BOOKS = [
    // O-Level (Cambridge Pakistan + IBCC compulsory)
    { id: "cs-ol", stage: "OL", grades: "O-Level", title: "Computer Science", code: "2210", track: "cs" },
    { id: "bio-ol", stage: "OL", grades: "O-Level", title: "Biology", code: "5090", track: "bio" },
    { id: "chem-ol", stage: "OL", grades: "O-Level", title: "Chemistry", code: "5070", track: "chem" },
    { id: "math-ol", stage: "OL", grades: "O-Level", title: "Mathematics D", code: "4024", track: "math" },
    { id: "phys-ol", stage: "OL", grades: "O-Level", title: "Physics", code: "5054", track: "phys" },
    { id: "acc-ol", stage: "OL", grades: "O-Level", title: "Accounting", code: "7707", track: "acc" },
    { id: "bus-ol", stage: "OL", grades: "O-Level", title: "Business Studies", code: "7115", track: "bus" },
    { id: "econ-ol", stage: "OL", grades: "O-Level", title: "Economics", code: "2281", track: "econ" },
    { id: "eng-ol", stage: "OL", grades: "O-Level (PK)", title: "English Language", code: "1123", track: "core" },
    { id: "urd-ol", stage: "OL", grades: "O-Level (PK)", title: "Urdu", code: "3247", track: "core" },
    { id: "isl-ol", stage: "OL", grades: "O-Level (PK)", title: "Islamiyat", code: "2058", track: "core" },
    { id: "pst-ol", stage: "OL", grades: "O-Level (PK)", title: "Pakistan Studies", code: "2059", track: "core" },

    // AS & A-Level
    { id: "cs-al", stage: "AL", grades: "AS/A-Level", title: "Computer Science", code: "9618", track: "cs" },
    { id: "bio-al", stage: "AL", grades: "AS/A-Level", title: "Biology", code: "9700", track: "bio" },
    { id: "chem-al", stage: "AL", grades: "AS/A-Level", title: "Chemistry", code: "9701", track: "chem" },
    { id: "math-al", stage: "AL", grades: "AS/A-Level", title: "Mathematics", code: "9709", track: "math" },
    { id: "phys-al", stage: "AL", grades: "AS/A-Level", title: "Physics", code: "9702", track: "phys" },
    { id: "acc-al", stage: "AL", grades: "AS/A-Level", title: "Accounting", code: "9706", track: "acc" },
    { id: "bus-al", stage: "AL", grades: "AS/A-Level", title: "Business", code: "9609", track: "bus" },
    { id: "econ-al", stage: "AL", grades: "AS/A-Level", title: "Economics", code: "9708", track: "econ" }
  ];

  function getShelf(stage = "ALL") {
    const all = [...NURSERY_TO_G7, ...EXAM_BOOKS];
    if (stage === "ALL") return all;
    return all.filter((b) => b.stage === stage);
  }

  return { NURSERY_TO_G7, EXAM_BOOKS, getShelf };
})();
