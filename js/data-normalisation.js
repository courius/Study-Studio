/* ==========================================================================
   WORLD 2 DATA: Normalisation Forge (UNF -> 1NF -> 2NF -> 3NF)
   Includes the repeatable exam recipe for every normal form, actual live
   transformed tables after EACH step (1NF, 2NF, 3NF), clear short feedback,
   and realistic 45-minute exam model answers.
   ========================================================================== */

window.IS2206_NORM = {
  // Always-the-same repeatable solution recipe shown at each step
  recipes: {
    1: {
      title: "Standard 1NF Solution (Always the Same)",
      steps: [
        "Find any repeating group (blank cells underneath or '+' columns) or multi-valued cells (lists separated by commas).",
        "Fix by either flattening blank rows OR pulling the repeating columns into a new table along with a copy of the original Primary Key.",
        "Assign a Primary Key (usually a Composite Primary Key) so every row is uniquely identified and every cell holds one atomic value."
      ]
    },
    2: {
      title: "Standard 2NF Solution (Always the Same)",
      steps: [
        "Only inspect tables with a Composite Primary Key (any table with a single-column PK is already in 2NF!).",
        "Check each non-key attribute: does it need ALL parts of the composite key, or only ONE part?",
        "Take every attribute that depends on only ONE part of the PK, create a new table with that key part as its PK, and remove the moved attributes from the old table."
      ]
    },
    3: {
      title: "Standard 3NF Solution (Always the Same)",
      steps: [
        "Look at all non-key attributes inside each 2NF table: does one non-key column determine another non-key column (PK -> A -> B)?",
        "Take the dependent attribute (B) and its determinant (A), and create a new table where A is the Primary Key.",
        "Keep A in the original table as a Foreign Key (FK) so the two tables stay linked."
      ]
    }
  },

  datasets: [
    {
      id: "norm-emp-proj",
      tag: "Lecturer Walkthrough",
      difficulty: "Classic Starter",
      title: "IT Consultancy Employee-Project Sheet",
      source: "221026.pdf Slides 2–17 (Helen's Spreadsheet)",
      context: "Helen tracks projects and employees in one spreadsheet. Notice blank repeating cells under PROJNUM and Mary's wrong €40 rate for Grade B.",
      columns: ["PROJNUM", "PNAME", "EMPNO", "ENAME", "RATE", "HOURLY"],
      sampleRows: [
        ["1023", "BLARNEY TOURIST WEBSITE", "11", "VINCENT ROURKE", "A", "€60"],
        ["", "", "12", "PAULA JAMES", "B", "€50"],
        ["", "", "16", "CHARLES KELLY", "C", "€40"],
        ["1056", "PROPERTY SALES APP", "11", "VINCENT ROURKE", "A", "€60"],
        ["", "", "17", "MARY WILLIAMS", "B", "€50"]
      ],
      step1: {
        instruction: "Mark the repeating columns per PROJNUM, then pick the Composite Primary Key for the flattened 1NF table.",
        repeatingCols: ["EMPNO", "ENAME", "RATE", "HOURLY"],
        pkCols: ["PROJNUM", "EMPNO"],
        hint: "Under each project (1023, 1056), employee details repeat. Once flattened, PROJNUM + EMPNO together identify every row.",
        explanation: "We fill in the blank PROJNUM and PNAME cells ('flattening') so every cell has one value, and set Composite Primary Key (PROJNUM, EMPNO).",
        actionSummary: "Action taken: Flattened blank repeating rows into one atomic 1NF table with Composite PK (PROJNUM, EMPNO).",
        resultTables: [
          {
            name: "PROJECT_STAFF_1NF",
            cols: ["PROJNUM (PK)", "PNAME", "EMPNO (PK)", "ENAME", "RATE", "HOURLY"],
            rows: [
              ["1023", "BLARNEY TOURIST WEBSITE", "11", "VINCENT ROURKE", "A", "€60"],
              ["1023", "BLARNEY TOURIST WEBSITE", "12", "PAULA JAMES", "B", "€50"],
              ["1023", "BLARNEY TOURIST WEBSITE", "16", "CHARLES KELLY", "C", "€40"],
              ["1056", "PROPERTY SALES APP", "11", "VINCENT ROURKE", "A", "€60"],
              ["1056", "PROPERTY SALES APP", "17", "MARY WILLIAMS", "B", "€50"]
            ]
          }
        ]
      },
      step2: {
        instruction: "Our Composite PK is (PROJNUM, EMPNO). Pick which key part each non-key attribute depends on.",
        pkChoices: [
          { id: "PROJNUM", label: "PROJNUM only (Partial)" },
          { id: "EMPNO", label: "EMPNO only (Partial)" },
          { id: "FULL", label: "Both keys (Full)" }
        ],
        attributes: [
          { name: "PNAME", answer: "PROJNUM", why: "Project name only needs PROJNUM—EMPNO is irrelevant." },
          { name: "ENAME", answer: "EMPNO", why: "Employee name only needs EMPNO—PROJNUM is irrelevant." },
          { name: "RATE", answer: "EMPNO", why: "Pay grade (A/B/C) belongs to the employee (EMPNO)." },
          { name: "HOURLY", answer: "EMPNO", why: "Moves with EMPNO in 2NF (we separate RATE -> HOURLY in 3NF)." }
        ],
        explanation: "We pull PNAME out into a new PROJECT table (PK: PROJNUM) and pull ENAME, RATE, HOURLY into a new EMPLOYEE table (PK: EMPNO), leaving the link table EMPLOYEE_PROJECT(PROJNUM, EMPNO).",
        actionSummary: "Action taken: Removed partial dependencies by creating PROJECT and EMPLOYEE tables, leaving junction table EMPLOYEE_PROJECT.",
        resultTables: [
          {
            name: "PROJECT (2NF)",
            cols: ["PROJNUM (PK)", "PNAME"],
            rows: [
              ["1023", "BLARNEY TOURIST WEBSITE"],
              ["1056", "PROPERTY SALES APP"]
            ]
          },
          {
            name: "EMPLOYEE_PROJECT (2NF)",
            cols: ["PROJNUM (PK/FK)", "EMPNO (PK/FK)"],
            rows: [
              ["1023", "11"], ["1023", "12"], ["1023", "16"], ["1056", "11"], ["1056", "17"]
            ]
          },
          {
            name: "EMPLOYEE (2NF)",
            cols: ["EMPNO (PK)", "ENAME", "RATE", "HOURLY"],
            rows: [
              ["11", "VINCENT ROURKE", "A", "€60"],
              ["12", "PAULA JAMES", "B", "€50"],
              ["16", "CHARLES KELLY", "C", "€40"],
              ["17", "MARY WILLIAMS", "B", "€50"]
            ]
          }
        ]
      },
      step3: {
        instruction: "Look inside EMPLOYEE(EMPNO [PK], ENAME, RATE, HOURLY). Which non-key attribute determines another non-key attribute?",
        tablePreview: "EMPLOYEE( EMPNO [PK], ENAME, RATE, HOURLY )",
        options: [
          {
            id: "rate-hourly",
            label: "RATE -> HOURLY (HOURLY depends on non-key RATE)",
            correct: true,
            feedback: "Correct. Take RATE and HOURLY out into a new RATEINFO(RATE [PK], HOURLY) table, and keep RATE as a Foreign Key in EMPLOYEE."
          },
          {
            id: "ename-rate",
            label: "ENAME -> RATE",
            correct: false,
            feedback: "Employee names do not decide pay grades. Look at RATE (A=€60, B=€50, C=€40) and HOURLY."
          },
          {
            id: "none",
            label: "No transitive dependencies exist",
            correct: false,
            feedback: "Look at RATE and HOURLY: knowing RATE tells you HOURLY without needing EMPNO."
          }
        ],
        actionSummary: "Action taken: Extracted transitive dependency RATE -> HOURLY into new table RATEINFO, keeping RATE as FK in EMPLOYEE.",
        resultTables: [
          {
            name: "EMPLOYEE (3NF)",
            cols: ["EMPNO (PK)", "ENAME", "RATE (FK)"],
            rows: [
              ["11", "VINCENT ROURKE", "A"],
              ["12", "PAULA JAMES", "B"],
              ["16", "CHARLES KELLY", "C"],
              ["17", "MARY WILLIAMS", "B"]
            ]
          },
          {
            name: "RATEINFO (3NF)",
            cols: ["RATE (PK)", "HOURLY"],
            rows: [
              ["A", "€60"],
              ["B", "€50"],
              ["C", "€40"]
            ]
          }
        ]
      },
      finalRelations: [
        { name: "PROJECT", attrs: [{ n: "PROJNUM", k: "PK" }, { n: "PNAME" }] },
        { name: "EMPLOYEE_PROJECT", attrs: [{ n: "PROJNUM", k: "PK/FK" }, { n: "EMPNO", k: "PK/FK" }] },
        { name: "EMPLOYEE", attrs: [{ n: "EMPNO", k: "PK" }, { n: "ENAME" }, { n: "RATE", k: "FK" }] },
        { name: "RATEINFO", attrs: [{ n: "RATE", k: "PK" }, { n: "HOURLY" }] }
      ],
      relationships: [
        "PROJECT (1:1) —< (0:M) EMPLOYEE_PROJECT",
        "EMPLOYEE (1:1) —< (0:M) EMPLOYEE_PROJECT",
        "RATEINFO (1:1) —< (0:M) EMPLOYEE"
      ],
      examCommentary: [
        "1NF: Removed repeating groups by flattening missing cells and defining Composite Primary Key (PROJNUM, EMPNO).",
        "2NF: Removed partial dependencies—extracted PROJECT(PROJNUM, PNAME) and EMPLOYEE(EMPNO, ENAME, RATE, HOURLY), leaving junction table EMPLOYEE_PROJECT.",
        "3NF: Removed transitive dependency RATE -> HOURLY into RATEINFO(RATE, HOURLY), keeping RATE as FK in EMPLOYEE to eliminate update anomalies."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (45-Minute Model Answer)",
        timeBudget: "45 min (~5m Intro · ~10m 1NF · ~12m 2NF · ~10m 3NF · ~8m ERD & Anomalies)",
        blocks: [
          {
            heading: "1. Purpose of Normalisation (~4 mins)",
            type: "para",
            text: "Normalisation decomposes unnormalised data into well-structured relations that minimise redundancy and eliminate insertion, deletion, modification, and accessing anomalies while preserving Lossless-Join and Dependency Preservation."
          },
          {
            heading: "2. UNF to 1NF — Removing Repeating Groups (~10 mins)",
            type: "bullets",
            items: [
              "Rule: Every row/column intersection must contain one atomic value with no repeating groups.",
              "Application: Helen's spreadsheet leaves PROJNUM and PNAME blank for extra employees on the same project. Flattening the table fills these values in; since PROJNUM alone is no longer unique, we assign Composite Primary Key (PROJNUM, EMPNO).",
              "1NF Relation: PROJECT_STAFF(PROJNUM [PK], EMPNO [PK], PNAME, ENAME, RATE, HOURLY)."
            ]
          },
          {
            heading: "3. 1NF to 2NF — Removing Partial Dependencies (~12 mins)",
            type: "bullets",
            items: [
              "Rule: A 1NF table with a composite key must have every non-key attribute fully dependent on the ENTIRE primary key.",
              "Application: PNAME depends only on PROJNUM (duplicating project names risks typos like 'BLANEY'). ENAME, RATE, and HOURLY depend only on EMPNO. Each partial group is moved to its own table with its determinant as PK.",
              "2NF Relations: PROJECT(PROJNUM [PK], PNAME); EMPLOYEE(EMPNO [PK], ENAME, RATE, HOURLY); EMPLOYEE_PROJECT(PROJNUM [PK/FK], EMPNO [PK/FK])."
            ]
          },
          {
            heading: "4. 2NF to 3NF — Removing Transitive Dependencies (~11 mins)",
            type: "bullets",
            items: [
              "Rule: No non-key attribute may depend on another non-key attribute (PK -> A -> B).",
              "Application: In EMPLOYEE, EMPNO -> RATE and RATE -> HOURLY. Storing HOURLY repeatedly risks wrong wages (e.g. Grade B entered as €40 instead of €50). Move RATE and HOURLY to RATEINFO and keep RATE as FK in EMPLOYEE.",
              "Final 3NF Relations: PROJECT(PROJNUM [PK], PNAME); EMPLOYEE_PROJECT(PROJNUM [PK/FK], EMPNO [PK/FK]); EMPLOYEE(EMPNO [PK], ENAME, RATE [FK]); RATEINFO(RATE [PK], HOURLY)."
            ]
          },
          {
            heading: "5. Final ERD Cardinalities & Benefits (~8 mins)",
            type: "bullets",
            items: [
              "PROJECT (1:1) —< (0:M) EMPLOYEE_PROJECT >— (1:1) EMPLOYEE; RATEINFO (1:1) —< (0:M) EMPLOYEE.",
              "Anomalies eliminated: You can now insert a new pay rate or project before assigning staff (no insertion anomaly), update a project name in one place (no modification anomaly), and remove an assignment without losing project/employee details (no deletion anomaly)."
            ]
          }
        ]
      }
    },

    {
      id: "norm-2024-actor",
      tag: "Exam 2024/25 Q3",
      difficulty: "Exact Dr. Kiely Exam",
      title: "Actor & Film Dataset (+ Notation)",
      source: "IS2206 Winter 2024/25 Question 3 (50%)",
      context: "The '+' symbol marks attributes that repeat multiple times for a single ACTOR_ID. Normalise to 3NF, visualise each step, and comment on each rule.",
      columns: ["ACTOR_ID", "ACTOR_FNAME", "ACTOR_LNAME", "DOB", "NATIONALITY", "AWARDS", "+ FILMID", "+ TITLE", "+ STUDIO_NO", "+ STUDIO_NAME", "+ DIRECTORID", "+ DIRECTOR_FNAME", "+ DIRECTOR_LNAME", "+ GENRE", "+ BOXOFFICE_AMOUNT"],
      sampleRows: [
        ["A101", "Cillian", "Murphy", "25/05/76", "Irish", "Oscar", "F01", "Oppenheimer", "S10", "Universal", "D01", "Christopher", "Nolan", "Biography", "$976M"],
        ["", "", "", "", "", "", "F02", "Inception", "S20", "Warner Bros", "D01", "Christopher", "Nolan", "Sci-Fi", "$839M"],
        ["A204", "Saoirse", "Ronan", "12/04/94", "Irish", "Golden Globe", "F03", "Lady Bird", "S30", "A24", "D02", "Greta", "Gerwig", "Drama", "$79M"]
      ],
      step1: {
        instruction: "Select all '+' repeating columns to pull into a second table with ACTOR_ID, then choose the Composite PK for that new table.",
        repeatingCols: ["+ FILMID", "+ TITLE", "+ STUDIO_NO", "+ STUDIO_NAME", "+ DIRECTORID", "+ DIRECTOR_FNAME", "+ DIRECTOR_LNAME", "+ GENRE", "+ BOXOFFICE_AMOUNT"],
        pkCols: ["ACTOR_ID", "+ FILMID"],
        hint: "Every '+' attribute repeats per actor. Split them out into ACTOR_FILM with Composite PK (ACTOR_ID, FILMID).",
        explanation: "Pulling out the '+' columns gives ACTOR (single PK: ACTOR_ID, so already in 2NF!) and ACTOR_FILM with Composite PK (ACTOR_ID, FILMID). Note in your exam that if an actor has multiple awards, AWARDS could also become its own table.",
        actionSummary: "Action taken: Split '+' repeating group into ACTOR_FILM alongside a copy of ACTOR_ID.",
        resultTables: [
          {
            name: "ACTOR (1NF & already 2NF)",
            cols: ["ACTOR_ID (PK)", "ACTOR_FNAME", "ACTOR_LNAME", "DOB", "NATIONALITY", "AWARDS"],
            rows: [
              ["A101", "Cillian", "Murphy", "25/05/76", "Irish", "Oscar"],
              ["A204", "Saoirse", "Ronan", "12/04/94", "Irish", "Golden Globe"]
            ]
          },
          {
            name: "ACTOR_FILM (1NF)",
            cols: ["ACTOR_ID (PK)", "FILMID (PK)", "TITLE", "STUDIO_NO", "STUDIO_NAME", "DIRECTORID", "DIR_FNAME", "DIR_LNAME", "GENRE", "BOXOFFICE"],
            rows: [
              ["A101", "F01", "Oppenheimer", "S10", "Universal", "D01", "Christopher", "Nolan", "Biography", "$976M"],
              ["A101", "F02", "Inception", "S20", "Warner Bros", "D01", "Christopher", "Nolan", "Sci-Fi", "$839M"],
              ["A204", "F03", "Lady Bird", "S30", "A24", "D02", "Greta", "Gerwig", "Drama", "$79M"]
            ]
          }
        ]
      },
      step2: {
        instruction: "ACTOR already has a single PK (so it is 2NF). Now check ACTOR_FILM's Composite PK (ACTOR_ID, FILMID).",
        pkChoices: [
          { id: "ACTOR_ID", label: "ACTOR_ID only" },
          { id: "FILMID", label: "FILMID only (Partial)" },
          { id: "FULL", label: "Both keys (Full)" }
        ],
        attributes: [
          { name: "TITLE", answer: "FILMID", why: "Film title depends only on FILMID, not the actor." },
          { name: "STUDIO_NO & STUDIO_NAME", answer: "FILMID", why: "Studio details depend on FILMID only." },
          { name: "DIRECTORID, FNAME, LNAME", answer: "FILMID", why: "Director details belong to the film (FILMID)." },
          { name: "GENRE & BOXOFFICE_AMOUNT", answer: "FILMID", why: "Genre and box office total depend solely on FILMID." }
        ],
        explanation: "All film columns depend ONLY on FILMID! Moving them into a new FILM table leaves a clean junction table ACTOR_FILM(ACTOR_ID, FILMID) resolving the M:N relationship.",
        actionSummary: "Action taken: Extracted all partial film attributes into a new FILM table (PK: FILMID), leaving junction table ACTOR_FILM.",
        resultTables: [
          {
            name: "ACTOR_FILM (2NF Junction)",
            cols: ["ACTOR_ID (PK/FK)", "FILMID (PK/FK)"],
            rows: [["A101", "F01"], ["A101", "F02"], ["A204", "F03"]]
          },
          {
            name: "FILM (2NF)",
            cols: ["FILMID (PK)", "TITLE", "STUDIO_NO", "STUDIO_NAME", "DIRECTORID", "DIR_FNAME", "DIR_LNAME", "GENRE", "BOXOFFICE"],
            rows: [
              ["F01", "Oppenheimer", "S10", "Universal", "D01", "Christopher", "Nolan", "Biography", "$976M"],
              ["F02", "Inception", "S20", "Warner Bros", "D01", "Christopher", "Nolan", "Sci-Fi", "$839M"],
              ["F03", "Lady Bird", "S30", "A24", "D02", "Greta", "Gerwig", "Drama", "$79M"]
            ]
          }
        ]
      },
      step3: {
        instruction: "Inspect FILM(FILMID [PK], TITLE, STUDIO_NO, STUDIO_NAME, DIRECTORID, DIRECTOR_FNAME, DIRECTOR_LNAME, GENRE, BOXOFFICE_AMOUNT). Spot ALL transitive dependencies.",
        tablePreview: "FILM( FILMID [PK], TITLE, STUDIO_NO, STUDIO_NAME, DIRECTORID, DIRECTOR_FNAME, DIRECTOR_LNAME, GENRE, BOXOFFICE_AMOUNT )",
        options: [
          {
            id: "studio-and-dir",
            label: "TWO transitive dependencies: STUDIO_NO -> STUDIO_NAME AND DIRECTORID -> DIRECTOR_FNAME, DIRECTOR_LNAME",
            correct: true,
            feedback: "Correct. Pull STUDIO_NO + STUDIO_NAME into STUDIO, pull DIRECTORID + names into DIRECTOR, and keep STUDIO_NO and DIRECTORID as Foreign Keys inside FILM."
          },
          {
            id: "studio-only",
            label: "Only STUDIO_NO -> STUDIO_NAME",
            correct: false,
            feedback: "Look right next to Studio: DIRECTORID also determines DIRECTOR_FNAME and DIRECTOR_LNAME (Christopher Nolan repeats across F01 and F02)."
          },
          {
            id: "genre-only",
            label: "GENRE -> BOXOFFICE_AMOUNT",
            correct: false,
            feedback: "Different Sci-Fi films earn different amounts. Look for embedded IDs: STUDIO_NO and DIRECTORID."
          }
        ],
        actionSummary: "Action taken: Created STUDIO and DIRECTOR tables for the two transitive dependencies; kept STUDIO_NO and DIRECTORID as FKs in FILM.",
        resultTables: [
          {
            name: "FILM (3NF)",
            cols: ["FILMID (PK)", "TITLE", "GENRE", "BOXOFFICE", "STUDIO_NO (FK)", "DIRECTORID (FK)"],
            rows: [
              ["F01", "Oppenheimer", "Biography", "$976M", "S10", "D01"],
              ["F02", "Inception", "Sci-Fi", "$839M", "S20", "D01"],
              ["F03", "Lady Bird", "Drama", "$79M", "S30", "D02"]
            ]
          },
          {
            name: "STUDIO (3NF)",
            cols: ["STUDIO_NO (PK)", "STUDIO_NAME"],
            rows: [["S10", "Universal"], ["S20", "Warner Bros"], ["S30", "A24"]]
          },
          {
            name: "DIRECTOR (3NF)",
            cols: ["DIRECTORID (PK)", "DIRECTOR_FNAME", "DIRECTOR_LNAME"],
            rows: [["D01", "Christopher", "Nolan"], ["D02", "Greta", "Gerwig"]]
          }
        ]
      },
      finalRelations: [
        { name: "ACTOR", attrs: [{ n: "ACTOR_ID", k: "PK" }, { n: "ACTOR_FNAME" }, { n: "ACTOR_LNAME" }, { n: "DOB" }, { n: "NATIONALITY" }, { n: "AWARDS" }] },
        { name: "ACTOR_FILM", attrs: [{ n: "ACTOR_ID", k: "PK/FK" }, { n: "FILMID", k: "PK/FK" }] },
        { name: "FILM", attrs: [{ n: "FILMID", k: "PK" }, { n: "TITLE" }, { n: "GENRE" }, { n: "BOXOFFICE_AMOUNT" }, { n: "STUDIO_NO", k: "FK" }, { n: "DIRECTORID", k: "FK" }] },
        { name: "STUDIO", attrs: [{ n: "STUDIO_NO", k: "PK" }, { n: "STUDIO_NAME" }] },
        { name: "DIRECTOR", attrs: [{ n: "DIRECTORID", k: "PK" }, { n: "DIRECTOR_FNAME" }, { n: "DIRECTOR_LNAME" }] }
      ],
      relationships: [
        "ACTOR (1:1) —< (0:M) ACTOR_FILM >— (1:1) FILM",
        "STUDIO (1:1) —< (0:M) FILM",
        "DIRECTOR (1:1) —< (0:M) FILM"
      ],
      examCommentary: [
        "1NF: Pulled '+' repeating film fields into ACTOR_FILM with Composite PK (ACTOR_ID, FILMID). Noted that AWARDS could become its own table if multiple awards are listed.",
        "2NF: ACTOR has a single PK (already 2NF). In ACTOR_FILM, every film attribute depends only on FILMID -> created FILM table, leaving junction ACTOR_FILM.",
        "3NF: Removed TWO transitive dependencies inside FILM: STUDIO_NO -> STUDIO_NAME (new STUDIO table) and DIRECTORID -> DIRECTOR_FNAME, DIRECTOR_LNAME (new DIRECTOR table)."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (Winter 2024/25 Q3 · 45 Mins)",
        timeBudget: "45 min (~4m Intro · ~10m 1NF · ~11m 2NF · ~12m 3NF · ~8m Visual ERD)",
        blocks: [
          {
            heading: "1. Introduction (~4 mins)",
            type: "para",
            text: "Normalisation restructures the unnormalised Actor–Film dataset to 3rd Normal Form (3NF) to remove data duplication and prevent insertion, deletion, and modification anomalies while maintaining Lossless-Join and Dependency Preservation."
          },
          {
            heading: "2. UNF to 1NF — Removing Repeating Groups (~10 mins)",
            type: "bullets",
            items: [
              "Rule: Each cell must hold a single atomic value with no repeating groups.",
              "Application: All attributes marked with '+' repeat for a single ACTOR_ID. We pull the '+' repeating group into a separate table alongside a copy of ACTOR_ID and set Composite Primary Key (ACTOR_ID, FILMID). Note: If an actor can win multiple awards, AWARDS should also be extracted to an ACTOR_AWARD table for strict atomicity.",
              "ACTOR(ACTOR_ID [PK], ACTOR_FNAME, ACTOR_LNAME, DOB, NATIONALITY, AWARDS)",
              "ACTOR_FILM(ACTOR_ID [PK], FILMID [PK], TITLE, STUDIO_NO, STUDIO_NAME, DIRECTORID, DIRECTOR_LNAME, DIRECTOR_FNAME, GENRE, BOXOFFICE_AMOUNT)"
            ]
          },
          {
            heading: "3. 1NF to 2NF — Removing Partial Dependencies (~11 mins)",
            type: "bullets",
            items: [
              "Rule: Every non-key attribute must depend on the ENTIRE primary key (only tables with composite keys can violate 2NF).",
              "Application: ACTOR has a single PK (ACTOR_ID), so it is already in 2NF. In ACTOR_FILM (composite PK: ACTOR_ID, FILMID), all film attributes depend ONLY on FILMID, not ACTOR_ID. We extract them into a new FILM table, leaving an associative junction table resolving the M:N Actor–Film link.",
              "ACTOR(ACTOR_ID [PK], ACTOR_FNAME, ACTOR_LNAME, DOB, NATIONALITY, AWARDS)",
              "ACTOR_FILM(ACTOR_ID [PK/FK], FILMID [PK/FK])",
              "FILM(FILMID [PK], TITLE, STUDIO_NO, STUDIO_NAME, DIRECTORID, DIRECTOR_LNAME, DIRECTOR_FNAME, GENRE, BOXOFFICE_AMOUNT)"
            ]
          },
          {
            heading: "4. 2NF to 3NF — Removing Transitive Dependencies (~12 mins)",
            type: "bullets",
            items: [
              "Rule: No non-key attribute may depend on another non-key attribute (PK -> A -> B).",
              "Application: Inside FILM, two transitive dependencies exist: (1) FILMID -> STUDIO_NO -> STUDIO_NAME, and (2) FILMID -> DIRECTORID -> DIRECTOR_FNAME, DIRECTOR_LNAME. We extract STUDIO and DIRECTOR into their own tables and keep STUDIO_NO and DIRECTORID as Foreign Keys in FILM.",
              "Final 3NF Tables: ACTOR(ACTOR_ID [PK], ...) · ACTOR_FILM(ACTOR_ID [PK/FK], FILMID [PK/FK]) · FILM(FILMID [PK], TITLE, GENRE, BOXOFFICE_AMOUNT, STUDIO_NO [FK], DIRECTORID [FK]) · STUDIO(STUDIO_NO [PK], STUDIO_NAME) · DIRECTOR(DIRECTORID [PK], DIRECTOR_FNAME, DIRECTOR_LNAME)."
            ]
          },
          {
            heading: "5. ERD Visualisation & Cardinalities (~8 mins)",
            type: "bullets",
            items: [
              "Draw 5 entity boxes with underlined PKs and labelled FKs connected by Crow's Foot lines: ACTOR (1:1) —< (0:M) ACTOR_FILM >— (1:1) FILM; STUDIO (1:1) —< (0:M) FILM; DIRECTOR (1:1) —< (0:M) FILM.",
              "Assumption noted: Each film has one primary director and one studio (if co-directors or multiple genres exist, resolve with additional junction tables)."
            ]
          }
        ]
      }
    },

    {
      id: "norm-vet-clinic",
      tag: "Lecturer Practice Slide",
      difficulty: "Past Practice",
      title: "Veterinary Clinic Appointments",
      source: "221026.pdf Slide 19 & 231026 Lecture 1 Slide 8",
      context: "A veterinary clinic spreadsheet tracks pets, appointments, and procedures. Arnold (101) has 3 visits underneath blank pet cells, and Check-Up (PROC_ID 12) repeats with cost 60.",
      columns: ["PETID", "PNAME", "PET_TYPE", "BREED", "PET_AGE", "OWNER", "APP_DATE", "PROC_ID", "PROCEDURE", "COST"],
      sampleRows: [
        ["101", "ARNOLD", "DOG", "LABRADOR", "8 MTHS", "JSMITH", "13/01/2015", "1", "RABIES VACC.", "125"],
        ["", "", "", "", "", "", "05/06/2015", "12", "CHECK-UP", "60"],
        ["", "", "", "", "", "", "14/09/2015", "6", "PARVO VACC.", "80"],
        ["542", "SYLVIO", "CAT", "PERSIAN", "2 YRS", "AMURRAY", "21/05/2015", "12", "CHECK-UP", "60"],
        ["", "", "", "", "", "", "06/10/2015", "10", "CAT FLU VACC.", "55"],
        ["512", "CHUCK", "BIRD", "PARAKEET", "2 YRS", "AKENNY", "30/07/2015", "12", "CHECK-UP", "60"]
      ],
      step1: {
        instruction: "Select the repeating appointment columns per PETID, then choose the Composite PK for the appointment table.",
        repeatingCols: ["APP_DATE", "PROC_ID", "PROCEDURE", "COST"],
        pkCols: ["PETID", "APP_DATE", "PROC_ID"],
        hint: "Each pet has multiple appointments (APP_DATE, PROC_ID, PROCEDURE, COST). Composite PK is (PETID, APP_DATE, PROC_ID).",
        explanation: "Pulling out the repeating appointment columns gives PET(PETID [PK], ...) and APPOINTMENT(PETID [PK], APP_DATE [PK], PROC_ID [PK], PROCEDURE, COST).",
        actionSummary: "Action taken: Split repeating visit columns into APPOINTMENT with Composite PK (PETID, APP_DATE, PROC_ID).",
        resultTables: [
          {
            name: "PET (1NF & 2NF)",
            cols: ["PETID (PK)", "PNAME", "PET_TYPE", "BREED", "PET_AGE", "OWNER"],
            rows: [
              ["101", "ARNOLD", "DOG", "LABRADOR", "8 MTHS", "JSMITH"],
              ["542", "SYLVIO", "CAT", "PERSIAN", "2 YRS", "AMURRAY"],
              ["512", "CHUCK", "BIRD", "PARAKEET", "2 YRS", "AKENNY"]
            ]
          },
          {
            name: "APPOINTMENT (1NF)",
            cols: ["PETID (PK)", "APP_DATE (PK)", "PROC_ID (PK)", "PROCEDURE", "COST"],
            rows: [
              ["101", "13/01/2015", "1", "RABIES VACC.", "125"],
              ["101", "05/06/2015", "12", "CHECK-UP", "60"],
              ["542", "21/05/2015", "12", "CHECK-UP", "60"],
              ["512", "30/07/2015", "12", "CHECK-UP", "60"]
            ]
          }
        ]
      },
      step2: {
        instruction: "Check partial dependencies on (PETID, APP_DATE, PROC_ID).",
        pkChoices: [
          { id: "PETID", label: "PETID only (Partial)" },
          { id: "PROC_ID", label: "PROC_ID only (Partial)" },
          { id: "FULL", label: "All 3 keys (Full)" }
        ],
        attributes: [
          { name: "PNAME, PET_TYPE, BREED, PET_AGE, OWNER", answer: "PETID", why: "Pet profile fields depend only on PETID." },
          { name: "PROCEDURE", answer: "PROC_ID", why: "PROC_ID 12 is always 'CHECK-UP'—depends only on PROC_ID." },
          { name: "COST", answer: "PROC_ID", why: "Standard fee (60) depends only on PROC_ID." }
        ],
        explanation: "Pull PROCEDURE and COST into a new PROCEDURE table (PK: PROC_ID), leaving APPOINTMENT(PETID, APP_DATE, PROC_ID).",
        actionSummary: "Action taken: Extracted PROCEDURE(PROC_ID, PROCEDURE, COST) to stop repeating procedure names and prices.",
        resultTables: [
          {
            name: "APPOINTMENT (2NF)",
            cols: ["PETID (PK/FK)", "APP_DATE (PK)", "PROC_ID (PK/FK)"],
            rows: [["101", "13/01/2015", "1"], ["101", "05/06/2015", "12"], ["542", "21/05/2015", "12"], ["512", "30/07/2015", "12"]]
          },
          {
            name: "PROCEDURE (2NF & 3NF)",
            cols: ["PROC_ID (PK)", "PROCEDURE", "COST"],
            rows: [["1", "RABIES VACC.", "125"], ["6", "PARVO VACC.", "80"], ["10", "CAT FLU VACC.", "55"], ["12", "CHECK-UP", "60"]]
          }
        ]
      },
      step3: {
        instruction: "Look inside PET(PETID [PK], PNAME, PET_TYPE, BREED, PET_AGE, OWNER) for a transitive dependency.",
        tablePreview: "PET( PETID [PK], PNAME, PET_TYPE, BREED, PET_AGE, OWNER )",
        options: [
          {
            id: "breed-type",
            label: "BREED -> PET_TYPE (Labrador is always Dog, Persian is always Cat)",
            correct: true,
            feedback: "Correct. Create BREED_INFO(BREED [PK], PET_TYPE) and keep BREED as a Foreign Key in PET."
          },
          {
            id: "age-owner",
            label: "PET_AGE -> OWNER",
            correct: false,
            feedback: "Both Sylvio and Chuck are 2 YRS old with different owners."
          },
          {
            id: "pname-breed",
            label: "PNAME -> BREED",
            correct: false,
            feedback: "A pet's name does not determine its breed."
          }
        ],
        actionSummary: "Action taken: Extracted BREED -> PET_TYPE into BREED_INFO, keeping BREED as FK in PET.",
        resultTables: [
          {
            name: "PET (3NF)",
            cols: ["PETID (PK)", "PNAME", "PET_AGE", "OWNER", "BREED (FK)"],
            rows: [["101", "ARNOLD", "8 MTHS", "JSMITH", "LABRADOR"], ["542", "SYLVIO", "2 YRS", "AMURRAY", "PERSIAN"], ["512", "CHUCK", "2 YRS", "AKENNY", "PARAKEET"]]
          },
          {
            name: "BREED_INFO (3NF)",
            cols: ["BREED (PK)", "PET_TYPE"],
            rows: [["LABRADOR", "DOG"], ["PERSIAN", "CAT"], ["PARAKEET", "BIRD"]]
          }
        ]
      },
      finalRelations: [
        { name: "PET", attrs: [{ n: "PETID", k: "PK" }, { n: "PNAME" }, { n: "PET_AGE (or DOB)" }, { n: "OWNER" }, { n: "BREED", k: "FK" }] },
        { name: "BREED_INFO", attrs: [{ n: "BREED", k: "PK" }, { n: "PET_TYPE" }] },
        { name: "APPOINTMENT", attrs: [{ n: "PETID", k: "PK/FK" }, { n: "APP_DATE", k: "PK" }, { n: "PROC_ID", k: "PK/FK" }] },
        { name: "PROCEDURE", attrs: [{ n: "PROC_ID", k: "PK" }, { n: "PROCEDURE" }, { n: "COST" }] }
      ],
      relationships: [
        "BREED_INFO (1:1) —< (0:M) PET",
        "PET (1:1) —< (0:M) APPOINTMENT",
        "PROCEDURE (1:1) —< (0:M) APPOINTMENT"
      ],
      examCommentary: [
        "1NF: Separated repeating appointments into APPOINTMENT with Composite PK (PETID, APP_DATE, PROC_ID).",
        "2NF: Removed partial dependencies on PROC_ID into PROCEDURE(PROC_ID, PROCEDURE, COST).",
        "3NF: Removed transitive dependency BREED -> PET_TYPE into BREED_INFO. Extra exam point: PET_AGE changes over time (DOB is better) and OWNER can become an entity if contact details are stored."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (45-Minute Model Answer)",
        timeBudget: "45 min · Step-by-step tables + rule commentary",
        blocks: [
          {
            heading: "1. UNF to 1NF (~12 mins)",
            type: "bullets",
            items: [
              "Rule: Eliminate repeating groups so every cell holds one atomic value.",
              "Action: Extract repeating visit rows (APP_DATE, PROC_ID, PROCEDURE, COST) with a copy of PETID.",
              "PET(PETID [PK], PNAME, PET_TYPE, BREED, PET_AGE, OWNER) · APPOINTMENT(PETID [PK], APP_DATE [PK], PROC_ID [PK], PROCEDURE, COST)."
            ]
          },
          {
            heading: "2. 1NF to 2NF (~12 mins)",
            type: "bullets",
            items: [
              "Rule: Remove partial dependencies on composite primary keys.",
              "Action: PET has a single PK (already 2NF). In APPOINTMENT, PROCEDURE and COST depend ONLY on PROC_ID -> create PROCEDURE table.",
              "APPOINTMENT(PETID [PK/FK], APP_DATE [PK], PROC_ID [PK/FK]) · PROCEDURE(PROC_ID [PK], PROCEDURE, COST)."
            ]
          },
          {
            heading: "3. 2NF to 3NF (~12 mins)",
            type: "bullets",
            items: [
              "Rule: Remove transitive dependencies (non-key -> non-key).",
              "Action: In PET, BREED -> PET_TYPE (e.g. Labrador is always a Dog). Extract BREED_INFO(BREED [PK], PET_TYPE) and keep BREED as FK in PET.",
              "Extra design note: Replace PET_AGE with DOB so it does not go stale, and split OWNER into an OWNER table if phone/address data is later required."
            ]
          },
          {
            heading: "4. Final 3NF ERD (~9 mins)",
            type: "bullets",
            items: [
              "BREED_INFO (1:1) —< (0:M) PET (1:1) —< (0:M) APPOINTMENT >— (1:1) PROCEDURE."
            ]
          }
        ]
      }
    },

    {
      id: "norm-student-mod",
      tag: "Lecturer Walkthrough",
      difficulty: "Quick Drill",
      title: "UCC Student Module Results",
      source: "151026.pdf Slides 11–16",
      context: "Jane Smith (12488) and Denis Scanlan (12455) both take IS2206 'DATABASES FOR FUN' (5 credits), duplicating module info on every row.",
      columns: ["ID", "FNAME", "LNAME", "DOB", "PROG", "MODULE", "MNAME", "CREDITS", "RESULT"],
      sampleRows: [
        ["12488", "JANE", "SMITH", "010103", "BSCI", "IS2206", "DATABASES FOR FUN", "5", "95"],
        ["", "", "", "", "", "IS2204", "DIAGRAMS AND STUFF", "5", "73"],
        ["", "", "", "", "", "AC2206", "MONEY!!", "5", "100"],
        ["12455", "DENIS", "SCANLAN", "201103", "BSCI", "IS2206", "DATABASES FOR FUN", "5", "95"],
        ["", "", "", "", "", "IS2217", "PLACEMENT PREP", "5", "68"]
      ],
      step1: {
        instruction: "Mark the repeating module columns per Student ID, and select the Composite PK for the repeating table.",
        repeatingCols: ["MODULE", "MNAME", "CREDITS", "RESULT"],
        pkCols: ["ID", "MODULE"],
        hint: "Each student takes multiple modules (MODULE, MNAME, CREDITS, RESULT). Composite PK is (ID, MODULE).",
        explanation: "Splitting out the repeating modules creates STUDENT(ID [PK], ...) and ENROLMENT(ID [PK], MODULE [PK], MNAME, CREDITS, RESULT).",
        actionSummary: "Action taken: Split repeating module columns into ENROLMENT alongside Student ID.",
        resultTables: [
          {
            name: "STUDENT (1NF & 2NF)",
            cols: ["ID (PK)", "FNAME", "LNAME", "DOB", "PROG"],
            rows: [["12488", "JANE", "SMITH", "010103", "BSCI"], ["12455", "DENIS", "SCANLAN", "201103", "BSCI"]]
          },
          {
            name: "ENROLMENT (1NF)",
            cols: ["ID (PK)", "MODULE (PK)", "MNAME", "CREDITS", "RESULT"],
            rows: [
              ["12488", "IS2206", "DATABASES FOR FUN", "5", "95"],
              ["12488", "IS2204", "DIAGRAMS AND STUFF", "5", "73"],
              ["12455", "IS2206", "DATABASES FOR FUN", "5", "95"]
            ]
          }
        ]
      },
      step2: {
        instruction: "STUDENT has a single PK (already 2NF). Check ENROLMENT's Composite PK (ID, MODULE).",
        pkChoices: [
          { id: "ID", label: "ID only" },
          { id: "MODULE", label: "MODULE only (Partial)" },
          { id: "FULL", label: "Both ID + MODULE (Full)" }
        ],
        attributes: [
          { name: "MNAME", answer: "MODULE", why: "Module name depends only on MODULE code." },
          { name: "CREDITS", answer: "MODULE", why: "Credits depend only on MODULE code." },
          { name: "RESULT", answer: "FULL", why: "A grade needs BOTH which student (ID) AND which MODULE." }
        ],
        explanation: "Move MNAME and CREDITS into a new MODULE table (PK: MODULE). RESULT stays in STUDENT_MODULE because it needs both keys!",
        actionSummary: "Action taken: Created MODULE(MODULE, MNAME, CREDITS); kept RESULT inside STUDENT_MODULE.",
        resultTables: [
          {
            name: "STUDENT_MODULE (2NF)",
            cols: ["ID (PK/FK)", "MODULE (PK/FK)", "RESULT"],
            rows: [["12488", "IS2206", "95"], ["12488", "IS2204", "73"], ["12455", "IS2206", "95"]]
          },
          {
            name: "MODULE (2NF)",
            cols: ["MODULE (PK)", "MNAME", "CREDITS"],
            rows: [["IS2206", "DATABASES FOR FUN", "5"], ["IS2204", "DIAGRAMS AND STUFF", "5"]]
          }
        ]
      },
      step3: {
        instruction: "Check STUDENT, MODULE, and STUDENT_MODULE for transitive dependencies.",
        tablePreview: "STUDENT(ID, FNAME, LNAME, DOB, PROG) | MODULE(MODULE, MNAME, CREDITS) | STUDENT_MODULE(ID, MODULE, RESULT)",
        options: [
          {
            id: "already-3nf",
            label: "None — every non-key attribute depends directly on its PK (already 3NF!)",
            correct: true,
            feedback: "Correct. Sometimes 2NF has zero transitive dependencies—just explicitly verify and state why each table passes 3NF."
          },
          {
            id: "dob-prog",
            label: "DOB -> PROG",
            correct: false,
            feedback: "Date of birth does not determine a student's degree programme."
          },
          {
            id: "credits-result",
            label: "CREDITS -> RESULT",
            correct: false,
            feedback: "A module's credits do not determine a student's exam result."
          }
        ],
        actionSummary: "Action taken: Verified zero non-key -> non-key links across all 3 tables — no further split needed.",
        resultTables: [
          {
            name: "STUDENT (3NF)",
            cols: ["ID (PK)", "FNAME", "LNAME", "DOB", "PROG"],
            rows: [["12488", "JANE", "SMITH", "010103", "BSCI"], ["12455", "DENIS", "SCANLAN", "201103", "BSCI"]]
          },
          {
            name: "STUDENT_MODULE (3NF)",
            cols: ["ID (PK/FK)", "MODULE (PK/FK)", "RESULT"],
            rows: [["12488", "IS2206", "95"], ["12488", "IS2204", "73"], ["12455", "IS2206", "95"]]
          },
          {
            name: "MODULE (3NF)",
            cols: ["MODULE (PK)", "MNAME", "CREDITS"],
            rows: [["IS2206", "DATABASES FOR FUN", "5"], ["IS2204", "DIAGRAMS AND STUFF", "5"]]
          }
        ]
      },
      finalRelations: [
        { name: "STUDENT", attrs: [{ n: "ID", k: "PK" }, { n: "FNAME" }, { n: "LNAME" }, { n: "DOB" }, { n: "PROG" }] },
        { name: "STUDENT_MODULE", attrs: [{ n: "ID", k: "PK/FK" }, { n: "MODULE", k: "PK/FK" }, { n: "RESULT" }] },
        { name: "MODULE", attrs: [{ n: "MODULE", k: "PK" }, { n: "MNAME" }, { n: "CREDITS" }] }
      ],
      relationships: [
        "STUDENT (1:1) —< (0:M) STUDENT_MODULE",
        "MODULE (1:1) —< (0:M) STUDENT_MODULE"
      ],
      examCommentary: [
        "1NF: Pulled repeating module enrolments out of STUDENT with Composite PK (ID, MODULE).",
        "2NF: Pulled partial dependencies MNAME and CREDITS into MODULE; kept RESULT in STUDENT_MODULE because it fully depends on (ID, MODULE).",
        "3NF: Confirmed no transitive dependencies remain across all 3 tables."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (45-Minute Model Answer)",
        timeBudget: "45 min · Concise walkthrough with tables",
        blocks: [
          {
            heading: "1. 1NF (~12 mins)",
            type: "bullets",
            items: [
              "Split repeating module attributes from STUDENT: STUDENT(ID [PK], FNAME, LNAME, DOB, PROG) and STUDENT_MODULE(ID [PK], MODULE [PK], MNAME, CREDITS, RESULT)."
            ]
          },
          {
            heading: "2. 2NF (~15 mins)",
            type: "bullets",
            items: [
              "STUDENT has a single PK (already 2NF). In STUDENT_MODULE, MNAME and CREDITS depend only on MODULE -> extract MODULE(MODULE [PK], MNAME, CREDITS), leaving STUDENT_MODULE(ID [PK/FK], MODULE [PK/FK], RESULT)."
            ]
          },
          {
            heading: "3. 3NF & ERD (~15 mins)",
            type: "bullets",
            items: [
              "Checked all three tables for non-key -> non-key dependencies: none exist, so the schema is already in 3NF.",
              "ERD: STUDENT (1:1) —< (0:M) STUDENT_MODULE >— (1:1) MODULE (note: if students can repeat a module across years, add YEAR to STUDENT_MODULE's composite key!)."
            ]
          }
        ]
      }
    },

    {
      id: "norm-ireticket-new",
      tag: "Unseen Exam Sim",
      difficulty: "Fresh + Notation",
      title: "IreTicket.ie Concert Bookings (Unseen)",
      source: "Unseen '+' dataset based on 061026/081026 IreTicket case",
      context: "The '+' symbol marks concert line items that repeat for a single BOOKING_ID. Notice Aoife Byrne (C44) appears on two bookings and Marquee Docklands repeats.",
      columns: ["BOOKING_ID", "BOOKING_DATE", "CUST_ID", "CUST_NAME", "CUST_EMAIL", "+ CONCERT_ID", "+ CONCERT_TITLE", "+ CONCERT_DATE", "+ VENUE_ID", "+ VENUE_NAME", "+ COUNTY", "+ QTY", "+ UNIT_PRICE"],
      sampleRows: [
        ["BK901", "12/11/26", "C44", "Aoife Byrne", "aoife@ucc.ie", "CON10", "Live at the Marquee", "18/06/27", "V01", "Marquee Docklands", "Cork", "2", "€65"],
        ["", "", "", "", "", "CON22", "Indiependance", "02/08/27", "V09", "Deer Farm", "Cork", "4", "€90"],
        ["BK902", "13/11/26", "C44", "Aoife Byrne", "aoife@ucc.ie", "CON10", "Live at the Marquee", "18/06/27", "V01", "Marquee Docklands", "Cork", "1", "€65"]
      ],
      step1: {
        instruction: "Select all '+' repeating columns to split out, and choose the Composite PK of the repeating line-item table.",
        repeatingCols: ["+ CONCERT_ID", "+ CONCERT_TITLE", "+ CONCERT_DATE", "+ VENUE_ID", "+ VENUE_NAME", "+ COUNTY", "+ QTY", "+ UNIT_PRICE"],
        pkCols: ["BOOKING_ID", "+ CONCERT_ID"],
        hint: "Pull out all '+' concert columns into BOOKING_LINE with Composite PK (BOOKING_ID, CONCERT_ID).",
        explanation: "Splitting out '+' columns leaves BOOKING(BOOKING_ID [PK], ...) and creates BOOKING_LINE(BOOKING_ID [PK], CONCERT_ID [PK], ...).",
        actionSummary: "Action taken: Pulled '+' repeating concert items into BOOKING_LINE with Composite PK (BOOKING_ID, CONCERT_ID).",
        resultTables: [
          {
            name: "BOOKING (1NF & 2NF)",
            cols: ["BOOKING_ID (PK)", "BOOKING_DATE", "CUST_ID", "CUST_NAME", "CUST_EMAIL"],
            rows: [
              ["BK901", "12/11/26", "C44", "Aoife Byrne", "aoife@ucc.ie"],
              ["BK902", "13/11/26", "C44", "Aoife Byrne", "aoife@ucc.ie"]
            ]
          },
          {
            name: "BOOKING_LINE (1NF)",
            cols: ["BOOKING_ID (PK)", "CONCERT_ID (PK)", "CONCERT_TITLE", "DATE", "VENUE_ID", "VENUE_NAME", "COUNTY", "QTY", "UNIT_PRICE"],
            rows: [
              ["BK901", "CON10", "Live at the Marquee", "18/06/27", "V01", "Marquee Docklands", "Cork", "2", "€65"],
              ["BK901", "CON22", "Indiependance", "02/08/27", "V09", "Deer Farm", "Cork", "4", "€90"],
              ["BK902", "CON10", "Live at the Marquee", "18/06/27", "V01", "Marquee Docklands", "Cork", "1", "€65"]
            ]
          }
        ]
      },
      step2: {
        instruction: "Check BOOKING_LINE's Composite PK (BOOKING_ID, CONCERT_ID).",
        pkChoices: [
          { id: "BOOKING_ID", label: "BOOKING_ID only" },
          { id: "CONCERT_ID", label: "CONCERT_ID only (Partial)" },
          { id: "FULL", label: "Both keys (Full)" }
        ],
        attributes: [
          { name: "CONCERT_TITLE & CONCERT_DATE", answer: "CONCERT_ID", why: "Concert details depend only on CONCERT_ID." },
          { name: "VENUE_ID, VENUE_NAME, COUNTY", answer: "CONCERT_ID", why: "Where a concert happens depends on CONCERT_ID (we split VENUE in 3NF)." },
          { name: "UNIT_PRICE", answer: "CONCERT_ID", why: "Standard ticket price belongs to CONCERT_ID." },
          { name: "QTY", answer: "FULL", why: "How many tickets were bought needs BOTH BOOKING_ID and CONCERT_ID." }
        ],
        explanation: "Pull all CONCERT_ID-only columns into a new CONCERT table, leaving BOOKING_LINE(BOOKING_ID, CONCERT_ID, QTY).",
        actionSummary: "Action taken: Extracted CONCERT table; kept QTY inside BOOKING_LINE.",
        resultTables: [
          {
            name: "BOOKING_LINE (2NF & 3NF)",
            cols: ["BOOKING_ID (PK/FK)", "CONCERT_ID (PK/FK)", "QTY"],
            rows: [["BK901", "CON10", "2"], ["BK901", "CON22", "4"], ["BK902", "CON10", "1"]]
          },
          {
            name: "CONCERT (2NF)",
            cols: ["CONCERT_ID (PK)", "CONCERT_TITLE", "CONCERT_DATE", "UNIT_PRICE", "VENUE_ID", "VENUE_NAME", "COUNTY"],
            rows: [
              ["CON10", "Live at the Marquee", "18/06/27", "€65", "V01", "Marquee Docklands", "Cork"],
              ["CON22", "Indiependance", "02/08/27", "€90", "V09", "Deer Farm", "Cork"]
            ]
          }
        ]
      },
      step3: {
        instruction: "Check BOTH BOOKING and CONCERT for transitive dependencies.",
        tablePreview: "BOOKING(BOOKING_ID, BOOKING_DATE, CUST_ID, CUST_NAME, CUST_EMAIL) | CONCERT(CONCERT_ID, TITLE, DATE, UNIT_PRICE, VENUE_ID, VENUE_NAME, COUNTY)",
        options: [
          {
            id: "both-trans",
            label: "TWO transitive dependencies: CUST_ID -> CUST_NAME, CUST_EMAIL (in BOOKING) AND VENUE_ID -> VENUE_NAME, COUNTY (in CONCERT)",
            correct: true,
            feedback: "Correct. Create CUSTOMER(CUST_ID [PK], ...) and VENUE(VENUE_ID [PK], ...), keeping CUST_ID as FK in BOOKING and VENUE_ID as FK in CONCERT."
          },
          {
            id: "venue-only",
            label: "Only VENUE_ID -> VENUE_NAME, COUNTY",
            correct: false,
            feedback: "Check BOOKING too—Aoife Byrne's name and email repeat on BK901 and BK902 via CUST_ID."
          },
          {
            id: "cust-only",
            label: "Only CUST_ID -> CUST_NAME, CUST_EMAIL",
            correct: false,
            feedback: "Check CONCERT too—VENUE_ID determines VENUE_NAME and COUNTY."
          }
        ],
        actionSummary: "Action taken: Extracted CUSTOMER and VENUE tables, leaving CUST_ID (FK) in BOOKING and VENUE_ID (FK) in CONCERT.",
        resultTables: [
          {
            name: "CUSTOMER (3NF)",
            cols: ["CUST_ID (PK)", "CUST_NAME", "CUST_EMAIL"],
            rows: [["C44", "Aoife Byrne", "aoife@ucc.ie"]]
          },
          {
            name: "BOOKING (3NF)",
            cols: ["BOOKING_ID (PK)", "BOOKING_DATE", "CUST_ID (FK)"],
            rows: [["BK901", "12/11/26", "C44"], ["BK902", "13/11/26", "C44"]]
          },
          {
            name: "CONCERT (3NF)",
            cols: ["CONCERT_ID (PK)", "CONCERT_TITLE", "DATE", "UNIT_PRICE", "VENUE_ID (FK)"],
            rows: [["CON10", "Live at the Marquee", "18/06/27", "€65", "V01"], ["CON22", "Indiependance", "02/08/27", "€90", "V09"]]
          },
          {
            name: "VENUE (3NF)",
            cols: ["VENUE_ID (PK)", "VENUE_NAME", "COUNTY"],
            rows: [["V01", "Marquee Docklands", "Cork"], ["V09", "Deer Farm", "Cork"]]
          }
        ]
      },
      finalRelations: [
        { name: "CUSTOMER", attrs: [{ n: "CUST_ID", k: "PK" }, { n: "CUST_NAME" }, { n: "CUST_EMAIL" }] },
        { name: "BOOKING", attrs: [{ n: "BOOKING_ID", k: "PK" }, { n: "BOOKING_DATE" }, { n: "CUST_ID", k: "FK" }] },
        { name: "BOOKING_LINE", attrs: [{ n: "BOOKING_ID", k: "PK/FK" }, { n: "CONCERT_ID", k: "PK/FK" }, { n: "QTY" }] },
        { name: "CONCERT", attrs: [{ n: "CONCERT_ID", k: "PK" }, { n: "CONCERT_TITLE" }, { n: "CONCERT_DATE" }, { n: "UNIT_PRICE" }, { n: "VENUE_ID", k: "FK" }] },
        { name: "VENUE", attrs: [{ n: "VENUE_ID", k: "PK" }, { n: "VENUE_NAME" }, { n: "COUNTY" }] }
      ],
      relationships: [
        "CUSTOMER (1:1) —< (0:M) BOOKING",
        "BOOKING (1:1) —< (1:M) BOOKING_LINE >— (1:1) CONCERT",
        "VENUE (1:1) —< (0:M) CONCERT"
      ],
      examCommentary: [
        "1NF: Pulled '+' concert items into BOOKING_LINE with Composite PK (BOOKING_ID, CONCERT_ID).",
        "2NF: Moved partial CONCERT_ID attributes into CONCERT; kept QTY in BOOKING_LINE.",
        "3NF: Removed two transitive dependencies—CUSTOMER (via CUST_ID) and VENUE (via VENUE_ID)."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (45-Minute Model Answer)",
        timeBudget: "45 min · Full 1NF–3NF workings + ERD",
        blocks: [
          {
            heading: "1. UNF to 1NF (~10 mins)",
            type: "bullets",
            items: [
              "Extract '+' repeating concert items with BOOKING_ID: BOOKING(BOOKING_ID [PK], BOOKING_DATE, CUST_ID, CUST_NAME, CUST_EMAIL) and BOOKING_LINE(BOOKING_ID [PK], CONCERT_ID [PK], CONCERT_TITLE, CONCERT_DATE, VENUE_ID, VENUE_NAME, COUNTY, QTY, UNIT_PRICE)."
            ]
          },
          {
            heading: "2. 1NF to 2NF (~12 mins)",
            type: "bullets",
            items: [
              "BOOKING has single PK (already 2NF). In BOOKING_LINE, everything except QTY depends ONLY on CONCERT_ID -> create CONCERT(CONCERT_ID [PK], CONCERT_TITLE, CONCERT_DATE, UNIT_PRICE, VENUE_ID, VENUE_NAME, COUNTY) and leave BOOKING_LINE(BOOKING_ID [PK/FK], CONCERT_ID [PK/FK], QTY)."
            ]
          },
          {
            heading: "3. 2NF to 3NF (~13 mins)",
            type: "bullets",
            items: [
              "In BOOKING: CUST_ID -> CUST_NAME, CUST_EMAIL -> extract CUSTOMER(CUST_ID [PK], CUST_NAME, CUST_EMAIL), keep CUST_ID (FK) in BOOKING.",
              "In CONCERT: VENUE_ID -> VENUE_NAME, COUNTY -> extract VENUE(VENUE_ID [PK], VENUE_NAME, COUNTY), keep VENUE_ID (FK) in CONCERT."
            ]
          },
          {
            heading: "4. ERD Relationships (~10 mins)",
            type: "bullets",
            items: [
              "CUSTOMER (1:1) —< (0:M) BOOKING (1:1) —< (1:M) BOOKING_LINE >— (1:1) CONCERT >— (1:1) VENUE."
            ]
          }
        ]
      }
    },

    {
      id: "norm-2023-football",
      tag: "Exam 2023/24 Q3",
      difficulty: "Multi-Valued Challenge",
      title: "Coach Robert's Football Roster",
      source: "IS2206 Winter 2023/24 Question 3 (Table 1)",
      context: "Phone and Position_Title hold comma-separated lists in a single cell, and Genny Gorges repeats across Game 2 and Game 3. Shooting_Skill can only be L, R, or RL.",
      columns: ["PlayerID", "Name", "Phone (multi!)", "School", "DOB", "Shooting_Skill", "Position_Title (multi!)", "GameID", "Opponent", "GameDate", "FinalScore", "GameResult", "MatchStats"],
      sampleRows: [
        ["1", "Terry Wilson", "Home 01-454..., Mob 086...", "Dublin", "11/4/07", "R", "Goalkeeper", "1", "England", "10/10/23", "4-2", "W", "3 / 50% / 60%"],
        ["2", "Genny Gorges", "90-021367 parent", "Galway", "9/4/07", "R", "Defender, Striker, MidFielder", "2", "Portugal", "15/11/23", "2-3", "L", "- / 40% / 60%"],
        ["2", "Genny Gorges", "90-021367 parent", "Galway", "9/4/07", "R", "Defender, Striker, MidFielder", "3", "Brazil", "20/07/23", "1-1", "D", "- / 75% / 70%"]
      ],
      step1: {
        instruction: "Mark the multi-valued columns breaking 1NF atomicity, then choose the Composite PK for match appearances.",
        repeatingCols: ["Phone (multi!)", "Position_Title (multi!)"],
        pkCols: ["PlayerID", "GameID"],
        hint: "Phone and Position_Title cram multiple values into one cell. Meanwhile (PlayerID, GameID) uniquely identifies a player's appearance in a match.",
        explanation: "Pull multi-valued Phone numbers into PLAYER_PHONE and multi-valued Positions into PLAYER_POSITION; use Composite PK (PlayerID, GameID) for match rows.",
        actionSummary: "Action taken: Split multi-valued Phone and Position lists into atomic tables; set Composite PK (PlayerID, GameID).",
        resultTables: [
          {
            name: "PLAYER_PHONE (1NF)",
            cols: ["PlayerID (PK)", "PhoneNumber (PK)", "PhoneType"],
            rows: [["1", "01-454-9809", "Home"], ["1", "086-2229809", "Mobile"], ["2", "90-021367", "Parent"]]
          },
          {
            name: "MATCH_ROSTER (1NF)",
            cols: ["PlayerID (PK)", "GameID (PK)", "Name", "School", "DOB", "Skill", "Opponent", "Date", "Score", "Result", "Stats"],
            rows: [
              ["1", "1", "Terry Wilson", "Dublin", "11/4/07", "R", "England", "10/10/23", "4-2", "W", "3 / 50% / 60%"],
              ["2", "2", "Genny Gorges", "Galway", "9/4/07", "R", "Portugal", "15/11/23", "2-3", "L", "- / 40% / 60%"],
              ["2", "3", "Genny Gorges", "Galway", "9/4/07", "R", "Brazil", "20/07/23", "1-1", "D", "- / 75% / 70%"]
            ]
          }
        ]
      },
      step2: {
        instruction: "Check partial dependencies on MATCH_ROSTER's Composite PK (PlayerID, GameID).",
        pkChoices: [
          { id: "PlayerID", label: "PlayerID only (Partial)" },
          { id: "GameID", label: "GameID only (Partial)" },
          { id: "FULL", label: "Both keys (Full)" }
        ],
        attributes: [
          { name: "Name, School, DOB, Shooting_Skill", answer: "PlayerID", why: "Player profile belongs only to PlayerID." },
          { name: "Opponent, GameDate, FinalScore, GameResult", answer: "GameID", why: "Match info belongs only to GameID." },
          { name: "Save, Positioning, Awareness, Tackle, Shoot, Goal", answer: "FULL", why: "Match stats depend on BOTH PlayerID and GameID." }
        ],
        explanation: "Pull player fields into PLAYER, pull match fields into GAME, and leave match stats inside PERFORMANCE(PlayerID, GameID, ...).",
        actionSummary: "Action taken: Split MATCH_ROSTER into PLAYER, GAME, and PERFORMANCE.",
        resultTables: [
          {
            name: "PLAYER (2NF)",
            cols: ["PlayerID (PK)", "Name", "School", "DOB", "Shooting_Skill"],
            rows: [["1", "Terry Wilson", "Dublin", "11/4/07", "R"], ["2", "Genny Gorges", "Galway", "9/4/07", "R"]]
          },
          {
            name: "GAME (2NF)",
            cols: ["GameID (PK)", "Opponent", "GameDate", "FinalScore", "GameResult"],
            rows: [["1", "England", "10/10/23", "4-2", "W"], ["2", "Portugal", "15/11/23", "2-3", "L"], ["3", "Brazil", "20/07/23", "1-1", "D"]]
          },
          {
            name: "PERFORMANCE (2NF)",
            cols: ["PlayerID (PK/FK)", "GameID (PK/FK)", "Save", "Pos%", "Aware%"],
            rows: [["1", "1", "3", "50%", "60%"], ["2", "2", "-", "40%", "60%"], ["2", "3", "-", "75%", "70%"]]
          }
        ]
      },
      step3: {
        instruction: "Check 3NF, M:N resolution, and domain constraints ({L, R, RL}).",
        tablePreview: "PLAYER(PlayerID, Name, School, DOB, Shooting_Skill) | POSITION <-> PLAYER (M:N) | GAME(GameID, Opponent, GameDate, FinalScore, GameResult)",
        options: [
          {
            id: "pos-junc-domain",
            label: "Resolve Player <-> Position M:N via PLAYER_POSITION + POSITION tables, enforce Shooting_Skill ∈ {L, R, RL}, and note zero remaining transitive links.",
            correct: true,
            feedback: "Correct. This eliminates all M:N relationships, enforces the domain constraint, and completes a clean 6-table 3NF schema."
          },
          {
            id: "merge-all",
            label: "Put Positions back as a comma list in PLAYER",
            correct: false,
            feedback: "Comma-separated lists violate 1NF atomicity."
          },
          {
            id: "drop-gameid",
            label: "Use GameResult (W/L/D) as the primary key of GAME",
            correct: false,
            feedback: "GameResult repeats across many matches—it is not unique."
          }
        ],
        actionSummary: "Action taken: Resolved Position M:N into PLAYER_POSITION + POSITION and enforced Shooting_Skill domain {L, R, RL}.",
        resultTables: [
          {
            name: "POSITION (3NF)",
            cols: ["PositionID (PK)", "PositionTitle"],
            rows: [["P1", "Goalkeeper"], ["P2", "Defender"], ["P3", "Striker"], ["P4", "MidFielder"]]
          },
          {
            name: "PLAYER_POSITION (3NF)",
            cols: ["PlayerID (PK/FK)", "PositionID (PK/FK)"],
            rows: [["1", "P1"], ["2", "P2"], ["2", "P3"], ["2", "P4"]]
          }
        ]
      },
      finalRelations: [
        { name: "PLAYER", attrs: [{ n: "PlayerID", k: "PK" }, { n: "FName / LName" }, { n: "School" }, { n: "DOB" }, { n: "Shooting_Skill (L/R/RL)" }] },
        { name: "PLAYER_PHONE", attrs: [{ n: "PlayerID", k: "PK/FK" }, { n: "PhoneNumber", k: "PK" }, { n: "PhoneType" }] },
        { name: "PLAYER_POSITION", attrs: [{ n: "PlayerID", k: "PK/FK" }, { n: "PositionID", k: "PK/FK" }] },
        { name: "POSITION", attrs: [{ n: "PositionID", k: "PK" }, { n: "PositionTitle" }] },
        { name: "GAME", attrs: [{ n: "GameID", k: "PK" }, { n: "Opponent" }, { n: "GameDate" }, { n: "FinalScore" }, { n: "GameResult" }] },
        { name: "PERFORMANCE", attrs: [{ n: "PlayerID", k: "PK/FK" }, { n: "GameID", k: "PK/FK" }, { n: "Saves / Pos% / Aware%" }, { n: "Tackles / Shots / Goals" }] }
      ],
      relationships: [
        "PLAYER (1:1) —< (1:M) PLAYER_PHONE",
        "PLAYER (1:1) —< (1:M) PLAYER_POSITION >— (1:1) POSITION",
        "PLAYER (1:1) —< (0:M) PERFORMANCE >— (1:1) GAME"
      ],
      examCommentary: [
        "1NF: Split multi-valued Phone and Position lists into separate atomic tables (and split Name into FName/LName).",
        "2NF: Split composite (PlayerID, GameID) table into PLAYER, GAME, and PERFORMANCE.",
        "3NF: Resolved M:N Position link via PLAYER_POSITION + POSITION, verified no transitive dependencies, and enforced domain check Shooting_Skill ∈ {L, R, RL}."
      ],
      sampleAnswer: {
        label: "Practical Normalisation Format (Winter 2023/24 Q3 · 45 Mins)",
        timeBudget: "45 min · 1NF–3NF steps + Crow's Foot ERD",
        blocks: [
          {
            heading: "1. UNF to 1NF (~12 mins)",
            type: "bullets",
            items: [
              "Removed multi-valued cells: extracted PLAYER_PHONE(PlayerID [PK/FK], PhoneNumber [PK], PhoneType) and split multi-valued Positions; split composite Name into FName and LName.",
              "Established Composite PK (PlayerID, GameID) for per-match stats."
            ]
          },
          {
            heading: "2. 1NF to 2NF (~12 mins)",
            type: "bullets",
            items: [
              "Player attributes depend only on PlayerID -> PLAYER(PlayerID [PK], FName, LName, School, DOB, Shooting_Skill).",
              "Match attributes depend only on GameID -> GAME(GameID [PK], Opponent, GameDate, FinalScore, GameResult).",
              "Performance metrics depend fully on both -> PERFORMANCE(PlayerID [PK/FK], GameID [PK/FK], Save, Positioning, Awareness, Tackle, Shoot, Goal)."
            ]
          },
          {
            heading: "3. 2NF to 3NF & Constraints (~12 mins)",
            type: "bullets",
            items: [
              "Resolved Player–Position M:N via POSITION(PositionID [PK], PositionTitle) and PLAYER_POSITION(PlayerID [PK/FK], PositionID [PK/FK]).",
              "Enforced domain constraint Shooting_Skill ∈ {L, R, RL} (and noted GameResult is derivable from FinalScore)."
            ]
          },
          {
            heading: "4. ERD Cardinalities (~9 mins)",
            type: "bullets",
            items: [
              "PLAYER (1:1) —< (1:M) PLAYER_PHONE; PLAYER (1:1) —< (1:M) PLAYER_POSITION >— (1:1) POSITION; PLAYER (1:1) —< (0:M) PERFORMANCE >— (1:1) GAME."
            ]
          }
        ]
      }
    }
  ],

  advancedChallenges: [
    {
      id: "adv-bcnf",
      badge: "BCNF",
      title: "Boyce-Codd Normal Form: Overlapping Candidate Keys (231026 L1 p.2)",
      prompt: "CLIENT_INTERVIEW(Client_id, Interview_date, Interview_time, Emp_no, Location_id) is in 3NF, with overlapping keys (Client_id, Interview_date) and (Emp_no, Interview_date). However, (Emp_no, Interview_date) -> Location_id is a determinant that is NOT a candidate key for the whole table. How do we reach BCNF?",
      options: [
        { text: "Split out the violating rule into STAFF_ROOM(Emp_no, Interview_date, Location_id) and INTERVIEW(Client_id, Interview_date, Interview_time, Emp_no)", correct: true, exp: "BCNF rule: every determinant must be a candidate key." },
        { text: "Merge everything back into one flat table", correct: false, exp: "That breaks 1NF, 2NF, and 3NF." },
        { text: "Delete Interview_date", correct: false, exp: "Deleting a key attribute breaks the Lossless-Join property." }
      ]
    },
    {
      id: "adv-4nf",
      badge: "4NF",
      title: "Fourth Normal Form: Multi-Valued Dependencies (231026 L1 p.3–5)",
      prompt: "In AUTHOR_BOOK_SUBJECT(AUTHOR_ID, BOOK_ID, SUBJECT), book B1 repeats every Subject for every Author (4 redundant rows for 2 authors × 2 subjects). How do we fix this for 4NF?",
      options: [
        { text: "Split the two independent multi-valued dependencies into AUTHOR_BOOK(Author_id, Book_id) and BOOK_SUBJECT(Book_id, Subject)", correct: true, exp: "4NF removes independent multi-valued dependencies." },
        { text: "Add a surrogate integer ID column", correct: false, exp: "An extra ID does not remove the repeated combinations." },
        { text: "Leave it as one table because it is already 3NF", correct: false, exp: "3NF misses independent multi-valued dependencies inside all-key tables." }
      ]
    },
    {
      id: "adv-5nf",
      badge: "5NF",
      title: "Fifth Normal Form: Lossless-Join Dependency (231026 L1 p.6–7)",
      prompt: "MODULE_DEPT_STUDENT(MODULE, DEPT, STUDENT) cannot be split into just 2 tables without creating fake ('spurious') rows when rejoined. What is the 5NF fix?",
      options: [
        { text: "Split into THREE tables: (dept, module), (dept, student), and (module, student)", correct: true, exp: "5NF removes join dependencies so natural join produces zero spurious rows." },
        { text: "Split into only (dept, module) and (module, student)", correct: false, exp: "Missing the (dept, student) link causes information loss on join." },
        { text: "Convert the table to a NoSQL document", correct: false, exp: "5NF is a relational lossless-join decomposition rule." }
      ]
    },
    {
      id: "adv-erd-flaws",
      badge: "ERD Flaw Hunter",
      title: "Spot the Design Flaws (221026 Slide 20 Buggy E-Commerce ERD)",
      prompt: "On Dr. Kiely's buggy ERD slide: CUSTOMER has 'phone_numbers (Home, Mob, Work)' and no PK; ORDER has customer_id VARCHAR(36) while CUSTOMER has INT; shipping_address is INT(50); carrier is VARCHAR(0); WAREHOUSE <-> PRODUCT is M:N. What fixes all of them?",
      options: [
        { text: "Split multi-valued phones (1NF), mark PKs on every table, match FK/PK types (INT -> INT), fix valid domains (VARCHAR), and resolve M:N via associative tables", correct: true, exp: "Matches Logical Design Step 2.1 (131026 p.7) and Entity/Referential Integrity rules." },
        { text: "Only change VARCHAR(0) to VARCHAR(50)", correct: false, exp: "M:N links, multi-valued cells, and mismatched FK types still break relational design." },
        { text: "Leave JSON and M:N links because SQL ignores data types", correct: false, exp: "Relational DBMSs strictly enforce domains, Entity Integrity, and Referential Integrity." }
      ]
    }
  ]
};
