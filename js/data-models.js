/* ==========================================================================
   WORLD 3 DATA: Data Models Arena (RDM, OODM, ORDM, NoSQL & DB-Engines)
   Bulleted Benefits & Drawbacks for every model pick + 45-minute sample
   exam answers (Report format for recommendations, Discuss essay for Q1a).
   ========================================================================== */

window.IS2206_MODELS = {
  quadrants: [
    {
      id: "RDM",
      title: "Relational DBMS (RDM)",
      pos: "Set-based Query · Simple Data",
      desc: "Tables (rows & columns), atomic values, PK/FK links, SQL & ACID."
    },
    {
      id: "ORDM",
      title: "Object-Relational DBMS (ORDM)",
      pos: "Set-based Query · Complex Data",
      desc: "Relational tables extended with UDTs, REF/OID, and complex objects + SQL."
    },
    {
      id: "FBS",
      title: "Network / Flat File (1st Gen)",
      pos: "Non-set-based Query · Simple Data",
      desc: "Legacy 1950s–60s record pointers. Superseded by RDBMS."
    },
    {
      id: "OODM",
      title: "Object-Oriented DBMS (OODM)",
      pos: "Non-set-based Query · Complex Data",
      desc: "Persistent objects, OIDs, Single-Level Storage, native Versioning & long txns."
    }
  ],

  scenarios: [
    {
      id: "dm-cork-gis",
      tag: "Exam 2025/26 Q1(b)",
      title: "Cork City Historic Maps Archaeology Website",
      source: "IS2206 Winter 2025/26 Q1(b) & 121126.pdf Slide 13 (webgis.archaeology.ie)",
      brief: "A new archaeology website will display historic maps of Cork City layered on top of the current city layout. It stores large spatial and temporal survey/satellite imagery, searches features by shape, colour, or texture, and links structured monument records.",
      clues: [
        "Spatial & temporal map layers (GIS)",
        "Large satellite & survey imagery",
        "Layered historic versions over current map",
        "Structured monument metadata & SQL search"
      ],
      bestModels: ["ORDM", "OODM"],
      modelFeedback: {
        ORDM: {
          verdict: "optimal",
          summary: "Best fit: ORDBMS (with Spatial/GIS extensions) sits in the Complex Data + Set-based Query quadrant.",
          pros: [
            "Stores complex spatial map polygons and raster imagery via User-Defined Types (UDTs)",
            "Preserves SQL querying, ACID integrity, and relational tables for monument records",
            "Supports both PK/FK links and REF/OID object references"
          ],
          cons: [
            "Higher complexity and licensing cost than pure RDBMS",
            "SQL queries become more complex with spatial extensions"
          ]
        },
        OODM: {
          verdict: "acceptable",
          summary: "Strong alternative: OODBMS handles complex GIS objects and layered historic versions natively.",
          pros: [
            "Native Versioning manages historic Cork map layers cleanly",
            "Single-Level Storage & OIDs handle complex spatial graphs without impedance mismatch",
            "Supports custom pattern-recognition methods inside objects"
          ],
          cons: [
            "Weak support for ad-hoc SQL queries, Views, and Security",
            "Lack of universal standards and fewer experienced developers"
          ]
        },
        RDM: {
          verdict: "wrong",
          summary: "Weak fit alone: pure RDBMS is built for simple text, numbers, and dates.",
          pros: [
            "Great for simple monument catalogue tables and SQL reporting"
          ],
          cons: [
            "Poor support for spatial/temporal GIS imagery (even with basic BLOBs)",
            "Limited fixed operations—cannot natively search by shape or texture",
            "No built-in versioning for historic map layers"
          ]
        },
        NoSQL: {
          verdict: "wrong",
          summary: "Not ideal as the sole database, though a specialised Spatial DBMS can supplement it.",
          pros: [
            "Flexible schemas and easy horizontal web scaling"
          ],
          cons: [
            "Weaker built-in referential integrity for historical monument records",
            "Generic NoSQL lacks unified GIS layering + SQL reporting"
          ]
        }
      },
      sellingPointsPrompt: "Pick the TWO strongest exam justifications to include:",
      sellingPoints: [
        { id: "sp1", text: "Supports complex spatial/temporal GIS data and User-Defined Types (UDTs) beyond simple text/numbers", correct: true },
        { id: "sp2", text: "Manages layered map history/objects while retaining strong SQL querying & monument integrity (ORDBMS) or native Versioning (OODBMS)", correct: true },
        { id: "sp3", text: "Eliminates the need for any database recovery or backups", correct: false },
        { id: "sp4", text: "Forces strict horizontal homogeneity so every map becomes plain text", correct: false }
      ],
      examTakeaway: "Winter 2025/26 Q1(b) echoed Dr. Kiely's GIS slide (121126 p.13, webgis.archaeology.ie). Recommend ORDBMS (with Spatial/GIS) or OODBMS, clearly showing why pure RDBMS falls short.",
      sampleAnswer: {
        label: "Report / Recommendation Format (15–20 min Q1b or expanded 45 min)",
        timeBudget: "Focused structured recommendation with headings & bullets",
        blocks: [
          {
            heading: "1. Recommendation & Context",
            type: "para",
            text: "For the Cork City archaeology website layering historic maps over the current city layout, I recommend an Object-Relational Database Management System (ORDBMS) with Spatial/GIS extensions (such as PostgreSQL/PostGIS or Oracle Spatial). An Object-Oriented DBMS (OODBMS) is a viable secondary alternative, whereas a pure Relational DBMS (RDBMS) is unsuitable on its own."
          },
          {
            heading: "2. Why ORDBMS Fits This Context",
            type: "bullets",
            items: [
              "Complex Spatial & Temporal Data: Geographic Information Systems (GIS) store very large survey and satellite map layers and support pattern searches by shape, colour, or texture. ORDBMS supports User-Defined Types (UDTs) and custom spatial methods to model these layers directly.",
              "Set-Based Queries + Structured Records: Alongside map graphics, an archaeology portal needs reliable SQL search across structured historical records (dates, monuments, excavation notes). On the Data vs Query Complexity matrix, this sits squarely in Complex Data + Set-based Query (ORDBMS).",
              "Integrity, Security & Industry Knowledge: ORDBMS retains strong ACID compliance, referential integrity, Views, and security—while preserving widely available SQL developer skills."
            ]
          },
          {
            heading: "3. Trade-Offs & Alternative Considered",
            type: "bullets",
            items: [
              "ORDBMS drawbacks: Higher cost and complexity, and SQL syntax becomes noticeably heavier.",
              "Why not pure RDBMS: Limited to simple homogeneous tables (text, numbers, dates), fixed operations, and clumsy BLOB handling with no native geospatial intelligence.",
              "Why OODBMS is secondary: Although OODBMS offers native Versioning (ideal for historic map timelines) and Single-Level Storage, it suffers from a lack of universal standards, limited Views/Security, and weaker ad-hoc query support for public web searches."
            ]
          },
          {
            heading: "4. Summary",
            type: "para",
            text: "Overall, an ORDBMS with Spatial extensions gives the archaeology website the exact blend of complex GIS map-layering capability and dependable relational querying."
          }
        ]
      }
    },

    {
      id: "dm-esa-rocket",
      tag: "Lecturer Slide Example",
      title: "ESA Mars Mission Rocket Trajectory System",
      source: "171126.pdf Slide 4 & 121126.pdf Slide 8 (CAD)",
      brief: "You work for the European Space Agency calculating rocket trajectories and evolving spacecraft CAD blueprints. Designs are massive, evolve constantly with strict version control, and require continuous long-lived calculation transactions over hours or days.",
      clues: [
        "Continuous long-lived transactions (hours/days)",
        "Complex evolving CAD engineering objects",
        "Strict Version Control (Transient / Working / Released)",
        "Heavy OO simulation code (avoids 30% Impedance Mismatch)"
      ],
      bestModels: ["OODM"],
      modelFeedback: {
        OODM: {
          verdict: "optimal",
          summary: "Best fit: OODBMS is purpose-built for complex CAD/engineering objects and long-duration transactions.",
          pros: [
            "Supports Long-Duration Transactions (continuous trajectory runs over hours/days)",
            "Single-Level Storage & Pointer Swizzling remove the ~30% Impedance Mismatch",
            "Built-in Versioning (Transient, Working, Released) and Schema Evolution for evolving designs",
            "Fast navigational access across complex part hierarchies via OIDs"
          ],
          cons: [
            "Lack of universal data model and industry standards",
            "Query optimisation compromises encapsulation",
            "Limited support for Views and Security compared to RDBMS"
          ]
        },
        ORDM: {
          verdict: "acceptable",
          summary: "Partial fit: handles complex UDTs, but falls short on long engineering transactions.",
          pros: [
            "Supports User-Defined Types and complex objects inside tables",
            "Strong ACID integrity and SQL querying"
          ],
          cons: [
            "No support for Advanced / Long-Duration Transaction models (241126 Slide 11)",
            "Only limited support for Schema Evolution"
          ]
        },
        RDM: {
          verdict: "wrong",
          summary: "Poor fit: Dr. Kiely used this exact ESA Mars example (171126 p.4) to show RDBMS limits.",
          pros: [
            "Strong standards and ACID for short administrative records"
          ],
          cons: [
            "Built for short-lived transactions, not multi-hour trajectory calculations",
            "~30% Impedance Mismatch converting OO simulation code to flat SQL tables",
            "Rigid schema changes and poor navigational/recursive access"
          ]
        },
        NoSQL: {
          verdict: "wrong",
          summary: "Wrong fit: built for distributed web-scale feeds, not precision CAD engineering graphs.",
          pros: [
            "Flexible schemas and horizontal scaling"
          ],
          cons: [
            "No native OO engineering versioning or long-lived checkout configurations",
            "BASE eventual consistency is unsafe for rocket trajectory precision"
          ]
        }
      },
      sellingPointsPrompt: "Select the TWO strongest OODBMS selling points:",
      sellingPoints: [
        { id: "sp1", text: "Single-Level Storage with Pointer Swizzling & OIDs—removes the ~30% Impedance Mismatch", correct: true },
        { id: "sp2", text: "Native Versioning (Transient, Working, Released) + Long-Duration Transactions & Schema Evolution", correct: true },
        { id: "sp3", text: "Horizontal and vertical homogeneity forcing atomic values per cell", correct: false },
        { id: "sp4", text: "Universal SQL query standard with vast DBA experience", correct: false }
      ],
      examTakeaway: "Always list BOTH OODBMS strengths (Single-Level Storage, Versioning, Long Transactions) AND its weaknesses (no universal standards, limited Views/Security, encapsulation broken during query optimisation).",
      sampleAnswer: {
        label: "Report Format (45-Minute Model Answer)",
        timeBudget: "45 min · Headings, bullets, intro + summary",
        blocks: [
          {
            heading: "1. Introduction (~5 mins)",
            type: "para",
            text: "This report evaluates database models for the European Space Agency's Mars rocket trajectory and CAD engineering system. Because spacecraft designs are large, evolve continuously, require cooperative version control, and run long-lived trajectory calculations, an Object-Oriented DBMS (OODBMS) is recommended."
          },
          {
            heading: "2. Why Traditional RDBMS Fails Here (~10 mins)",
            type: "bullets",
            items: [
              "Short-lived transactions: RDBMS concurrency protocols assume brief millisecond transactions, not multi-hour engineering calculations.",
              "Impedance Mismatch: Converting complex OO physics and CAD models to flat SQL tables consumes up to ~30% of programming effort and code space.",
              "Poor real-world mapping & rigid schemas: Normalising a spacecraft into dozens of flat tables slows navigational access and makes schema evolution difficult."
            ]
          },
          {
            heading: "3. Benefits of OODBMS (~15 mins)",
            type: "bullets",
            items: [
              "Single-Level Storage & Pointer Swizzling: Objects keep a matching representation in memory and on disk using permanent system-assigned Object Identifiers (OIDs), removing translation overhead.",
              "Native Versioning: Supports Transient (bug fixing), Working (QA/testing), and Released (production) versions plus Configurations so references always point to the right spacecraft build.",
              "Long-Duration Transactions & Schema Evolution: Supports cooperative engineering updates over hours/days and lets complex designs evolve smoothly.",
              "Direct Relationships: Stores 1:1, 1:M, and M:M object references directly via OIDs without artificial junction tables."
            ]
          },
          {
            heading: "4. Risks & Drawbacks to Manage (~10 mins)",
            type: "bullets",
            items: [
              "Lack of universal standards and smaller pool of experienced OODBMS developers.",
              "Query optimisation can compromise Encapsulation, and object-level locking may affect concurrency.",
              "Limited native support for Views and Security—requiring careful application-level access controls."
            ]
          },
          {
            heading: "5. Conclusion (~5 mins)",
            type: "para",
            text: "For complex, evolving CAD engineering and long-duration trajectory calculations, OODBMS is the clear optimal model (with an RDBMS kept only for separate administrative/HR tasks)."
          }
        ]
      }
    },

    {
      id: "dm-retail-bank",
      tag: "Exam 2025/26 Counter-Case",
      title: "National Retail Bank Ledger & Payroll",
      source: "241126.pdf Slide 15 & Winter 2025/26 Q1(a)",
      brief: "A retail bank processes millions of structured account transfers, payroll runs, and regulatory audits. Data is simple text, numbers, and dates, requiring strict ACID compliance, strong Views/Security, and universal SQL standards.",
      clues: [
        "Simple structured data (text, numbers, dates)",
        "Strict ACID & PK/FK referential integrity",
        "Ad-hoc SQL auditing, Views & Security",
        "Shows why OODBs are NOT best for every system"
      ],
      bestModels: ["RDM"],
      modelFeedback: {
        RDM: {
          verdict: "optimal",
          summary: "Best fit: RDBMS dominates (~70.4% DB-Engines share) for structured transactional business systems.",
          pros: [
            "Strict ACID transactions and PK/FK referential integrity",
            "Mature SQL standard for ad-hoc financial reporting and audits",
            "Strong native support for Security, Integrity Constraints, and user Views",
            "Minimises redundancy via 3NF normalisation"
          ],
          cons: [
            "Not designed for complex multimedia/3D objects",
            "Schema changes require planned migrations"
          ]
        },
        ORDM: {
          verdict: "acceptable",
          summary: "Defensible: modern Oracle/PostgreSQL are technically ORDBMSs, though pure relational features do the work.",
          pros: [
            "Retains full SQL, ACID, Security, and Views"
          ],
          cons: [
            "Adds OO complexity that simple banking tables do not need"
          ]
        },
        OODM: {
          verdict: "wrong",
          summary: "Poor fit: unnecessary complexity and weaker financial governance features.",
          pros: [
            "Good for complex objects (not needed here)"
          ],
          cons: [
            "Limited native support for Views and Security (241126 Slide 11)",
            "Lack of universal standards and weaker ad-hoc auditing"
          ]
        },
        NoSQL: {
          verdict: "wrong",
          summary: "Unsafe for core bank balances where immediate ACID consistency is legally required.",
          pros: [
            "Easy horizontal scaling across cloud nodes"
          ],
          cons: [
            "BASE eventual consistency risks temporary conflicting balances",
            "Integrity often relies on application code instead of DB constraints"
          ]
        }
      },
      sellingPointsPrompt: "Pick the TWO strongest reasons RDBMS wins here:",
      sellingPoints: [
        { id: "sp1", text: "Strict ACID transactions, PK/FK referential integrity, mature SQL, and strong Security & Views", correct: true },
        { id: "sp2", text: "Simple structured data fits normalised tables cleanly without OODBMS's lack of standards or complexity", correct: true },
        { id: "sp3", text: "Pointer swizzling removes all need for SQL", correct: false },
        { id: "sp4", text: "BASE eventual consistency allows faster conflicting account balances", correct: false }
      ],
      examTakeaway: "Use Banking/Payroll as your go-to real-world counter-example when disagreeing with 'OODBs are superior for ALL systems'!",
      sampleAnswer: {
        label: "Report Format (45-Minute Model Answer)",
        timeBudget: "45 min · Headings, bullets, intro + summary",
        blocks: [
          {
            heading: "1. Introduction (~5 mins)",
            type: "para",
            text: "This report recommends a Relational Database Management System (RDBMS) for a national retail bank's core ledger, payroll, and compliance systems. Because banking relies on simple structured records, strict ACID reliability, and rigorous auditing, RDBMS remains the industry gold standard (holding 70.4% of DB-Engines rankings)."
          },
          {
            heading: "2. Why RDBMS Is Optimal (~15 mins)",
            type: "bullets",
            items: [
              "Simple Structured Data: Accounts, transactions, and payroll consist of atomic text, numbers, and dates that map cleanly into 3NF tables.",
              "ACID & Referential Integrity: Primary keys, foreign keys, and constraints guarantee Entity and Referential Integrity, while strict ACID prevents lost or partial money transfers.",
              "Mature SQL & Views: Standardised ANSI/ISO SQL enables complex ad-hoc compliance reports, and external Views enforce strict role-based Security."
            ]
          },
          {
            heading: "3. Why Alternatives Fall Short (~15 mins)",
            type: "bullets",
            items: [
              "OODBMS: Adds unneeded complexity, lacks universal standards, and offers limited native support for Views and Security.",
              "NoSQL: Eventual consistency (BASE) and application-level integrity checks are unsuitable for regulated core financial ledgers (though NoSQL can sit alongside RDBMS for fraud graphs or mobile logs).",
              "RDBMS limitations acknowledged: Vertically oriented scaling and less suited to complex multimedia—neither of which hinders core ledger operations."
            ]
          },
          {
            heading: "4. Conclusion (~5 mins)",
            type: "para",
            text: "RDBMS (e.g. Oracle, PostgreSQL, or SQL Server) provides the exact balance of integrity, security, standards, and auditing required by retail banking."
          }
        ]
      }
    },

    {
      id: "dm-3d-fashion",
      tag: "Lecturer Slide Example",
      title: "VirtualOutfits 3D Dynamic E-Commerce Store",
      source: "121126.pdf Slide 14 & 241126.pdf Slides 4–8",
      brief: "An established clothing retailer wants to add interactive 3D garment renderings (simulating movement, fabric, and lighting) while keeping its existing SQL order tables, inventory, and relational developer team.",
      clues: [
        "3D multimedia garment objects",
        "Existing SQL orders & inventory tables",
        "Must preserve relational staff skills",
        "Complex Data + Set-based Queries = ORDBMS"
      ],
      bestModels: ["ORDM"],
      modelFeedback: {
        ORDM: {
          verdict: "optimal",
          summary: "Best fit: ORDBMS bridges complex 3D/multimedia objects with existing SQL tables and staff skills.",
          pros: [
            "Adds User-Defined Types (UDTs), encapsulation, and complex objects right inside tables",
            "Preserves existing relational investments, SQL queries, and team experience",
            "Central server reuse and sharing of custom types boosts productivity",
            "Maintains strong ACID integrity for customer orders and inventory"
          ],
          cons: [
            "Increased complexity and software costs",
            "SQL becomes much more complex",
            "Relational purists dislike losing simplicity; OO purists still find it partial"
          ]
        },
        OODM: {
          verdict: "acceptable",
          summary: "Partial fit: strong for 3D rendering objects, but forces rebuilding existing SQL order systems.",
          pros: [
            "Native 3D object modelling and fast memory traversal"
          ],
          cons: [
            "Throws away existing relational SQL expertise and reporting tools",
            "Weaker Views and Security for e-commerce accounts"
          ]
        },
        RDM: {
          verdict: "wrong",
          summary: "Too limited for interactive 3D garment physics and custom multimedia operations.",
          pros: [
            "Handles standard orders and inventory cleanly"
          ],
          cons: [
            "Fixed operations cannot manipulate 3D fabrics, lighting, or movement",
            "Basic BLOBs lack semantic awareness"
          ]
        },
        NoSQL: {
          verdict: "wrong",
          summary: "Useful as a sidekick for user browsing preferences, but doesn't replace ACID order/inventory SQL.",
          pros: [
            "Flexible storage for visitor preference profiles"
          ],
          cons: [
            "Lacks relational SQL order joins and strict inventory constraints on its own"
          ]
        }
      },
      sellingPointsPrompt: "Pick TWO exact ORDBMS advantages from 241126 Slide 7:",
      sellingPoints: [
        { id: "sp1", text: "Preserves the significant body of relational knowledge, SQL, and experience while handling complex objects", correct: true },
        { id: "sp2", text: "Server-side reuse and sharing of User-Defined Types boosts developer and end-user productivity", correct: true },
        { id: "sp3", text: "Makes SQL simpler and cuts all database costs", correct: false },
        { id: "sp4", text: "Includes full support for multi-day engineering transactions", correct: false }
      ],
      examTakeaway: "Always mention ORDBMS's trade-offs too (241126 p.8): complexity, higher cost, extremely complex SQL, and resistance from both relational and OO purists.",
      sampleAnswer: {
        label: "Report Format (45-Minute Model Answer)",
        timeBudget: "45 min · Headings, bullets, intro + summary",
        blocks: [
          {
            heading: "1. Introduction (~5 mins)",
            type: "para",
            text: "VirtualOutfits combines traditional e-commerce orders and inventory with interactive 3D garment rendering (fabric, lighting, and movement). This report recommends an Object-Relational DBMS (ORDBMS) to support complex multimedia objects without discarding existing relational systems."
          },
          {
            heading: "2. Why ORDBMS Fits (~15 mins)",
            type: "bullets",
            items: [
              "Complex Data + Set-Based Queries: Sits directly in the top-right quadrant of Dr. Kiely's complexity matrix.",
              "User-Defined Types (UDTs): Extends standard tables with custom garment types, methods, inheritance, and REF/OID references.",
              "Preserves Investment: Keeps existing SQL order tables, ACID checkout integrity, and the development team's relational expertise intact.",
              "Reuse & Sharing: Centralising custom types on the database server increases developer productivity."
            ]
          },
          {
            heading: "3. Drawbacks & Alternatives (~15 mins)",
            type: "bullets",
            items: [
              "ORDBMS drawbacks: Higher costs, added complexity, extremely complex extended SQL, and debate over losing relational purity.",
              "Why not pure RDBMS: Limited fixed operations and basic BLOBs cannot natively handle interactive 3D rendering.",
              "Why not pure OODBMS: Would force a costly rewrite of SQL order/inventory systems and lacks universal standards and strong Views/Security."
            ]
          },
          {
            heading: "4. Conclusion (~5 mins)",
            type: "para",
            text: "An ORDBMS delivers the most practical evolution path for VirtualOutfits—optionally paired with a lightweight NoSQL store if high-volume session preferences grow rapidly."
          }
        ]
      }
    },

    {
      id: "dm-iot-social",
      tag: "Modern NoSQL Case",
      title: "Global Smart-Grid IoT & Social Stream",
      source: "241126.pdf Slides 13–18 (NoSQL & Polyglot Persistence)",
      brief: "A cloud-native app ingests millions of changing IoT sensor payloads per second, stores unstructured user chat/posts, scales horizontally across server clusters, and prioritises uptime over instant global consistency.",
      clues: [
        "Millions of unstructured IoT & chat events",
        "Horizontal scaling across clusters",
        "Flexible / changing schemas",
        "Uptime & scale -> BASE (Eventual Consistency)"
      ],
      bestModels: ["NoSQL"],
      modelFeedback: {
        NoSQL: {
          verdict: "optimal",
          summary: "Best fit: NoSQL ('Not Only SQL') is built for cloud-scale, flexible-schema, high-volume workloads.",
          pros: [
            "Horizontally scalable across commodity servers with easy replication",
            "Flexible / schema-less design handles evolving IoT and unstructured posts",
            "High write throughput using BASE (Basic Availability, Soft-State, Eventual Consistency)",
            "Specialised engines fit each job (Wide-Column for IoT/chat, Document for posts)"
          ],
          cons: [
            "Weaker built-in referential integrity (relies on application-level validation)",
            "Eventual consistency is unsuitable for strict financial billing (pair with RDBMS!)",
            "Deliberate data duplication to speed up queries"
          ]
        },
        RDM: {
          verdict: "wrong",
          summary: "Poor fit for raw IoT streams, though ideal alongside NoSQL for customer billing.",
          pros: [
            "Strong ACID integrity for structured customer accounts and invoices"
          ],
          cons: [
            "Rigid predefined schemas struggle with changing IoT payloads",
            "Traditionally scales vertically, hitting limits at web-scale ingestion"
          ]
        },
        OODM: {
          verdict: "wrong",
          summary: "Built for deep OO engineering models, not distributed high-volume cloud streams.",
          pros: [
            "Handles complex objects well"
          ],
          cons: [
            "Low/moderate horizontal scalability",
            "Lack of cloud-native replication standards"
          ]
        },
        ORDM: {
          verdict: "wrong",
          summary: "Still schema-anchored and heavier than distributed NoSQL stores for raw sensor streams.",
          pros: [
            "Strong SQL analytics and ACID"
          ],
          cons: [
            "Less flexible and harder to scale horizontally for millions of semi-structured events/sec"
          ]
        }
      },
      sellingPointsPrompt: "Pick TWO accurate NoSQL traits from 241126 Slides 13–15:",
      sellingPoints: [
        { id: "sp1", text: "Non-relational, horizontally scalable, schema-flexible, often following BASE (Eventual Consistency)", correct: true },
        { id: "sp2", text: "Commonly used TOGETHER with an RDBMS (NoSQL for IoT/streams + RDBMS for ACID billing)", correct: true },
        { id: "sp3", text: "Eliminates all duplication using strict 3NF normalisation", correct: false },
        { id: "sp4", text: "Enforces strict SQL foreign keys natively everywhere", correct: false }
      ],
      examTakeaway: "Slide 13 explicitly states: 'NoSQL and relational databases are commonly used together to support a single application.' Highlighting this hybrid approach scores great marks!",
      sampleAnswer: {
        label: "Report Format (45-Minute Model Answer)",
        timeBudget: "45 min · Headings, bullets, intro + summary",
        blocks: [
          {
            heading: "1. Introduction (~5 mins)",
            type: "para",
            text: "This report recommends a NoSQL architecture (paired with an RDBMS for customer billing) for a cloud-native smart-grid IoT and social streaming platform handling millions of rapidly changing, semi-structured events per second."
          },
          {
            heading: "2. Benefits of NoSQL Here (~15 mins)",
            type: "bullets",
            items: [
              "Horizontal Scalability: Designed to distribute massive data volumes and replication effortlessly across server clusters.",
              "Flexible Schema: Handles structured, semi-structured, and unstructured payloads without expensive schema migrations.",
              "BASE Availability: Prioritises Basic Availability, Soft-State, and Eventual Consistency so sensor ingestion never stalls.",
              "Purpose-Built Subtypes: Wide-Column stores (e.g. Cassandra) excel at IoT readings and chat histories, while Document stores (e.g. MongoDB) handle varied social posts."
            ]
          },
          {
            heading: "3. Trade-Offs & Hybrid RDBMS Pairing (~15 mins)",
            type: "bullets",
            items: [
              "Drawbacks: NoSQL often duplicates data deliberately for query speed, uses database-specific APIs rather than standard SQL, and relies on application-level validation instead of strict referential integrity.",
              "Hybrid Architecture: As noted in lectures, NoSQL and RDBMS commonly work together—keep customer accounts and energy billing in an ACID RDBMS while routing high-volume IoT and chat streams to NoSQL."
            ]
          },
          {
            heading: "4. Conclusion (~5 mins)",
            type: "para",
            text: "Using NoSQL (Wide-Column / Document) for high-velocity streams alongside an RDBMS for financial billing delivers web-scale speed without sacrificing billing accuracy."
          }
        ]
      }
    }
  ],

  debate2025: {
    statement: "“For all information systems, Object Oriented Databases (OODBs) are the superior choice for data storage when compared to Relational Databases (RDBs).”",
    verdictQuestion: "Step 1: What stance should you take on Winter 2025/26 Q1(a)?",
    verdictOptions: [
      { id: "disagree", label: "DISAGREE — Neither model is superior for ALL systems; the best choice depends on the context.", correct: true, exp: "Correct! OODBs win for complex data, CAD/GIS, versioning, and long transactions; RDBs dominate structured business systems (70.4% market rank)." },
      { id: "agree", label: "AGREE — OODBs have replaced RDBs across all modern organisations.", correct: false, exp: "Incorrect—RDBMS still commands 70.4% of DB-Engines rankings because OODBs lack universal standards, Views, and Security." }
    ],
    pillars: [
      {
        criterion: "1. Data Types",
        prompt: "Compare RDB vs OODB on Data Types:",
        options: [
          { text: "RDB handles simple atomic types (text, numbers, dates; rigid homogeneity). OODB handles complex data (images, audio, video, 3D, maps) and custom User-Defined Types (UDTs) with methods.", correct: true, exp: "Correct—cite simple vs complex data and the TermAddress UDT example." },
          { text: "RDB stores 3D CAD meshes natively while OODB only stores plain text and numbers.", correct: false, exp: "Swapped—OODB handles complex multimedia/CAD types; RDB handles simple atomic columns." }
        ]
      },
      {
        criterion: "2. Architecture (Storage Model & Access)",
        prompt: "Compare RDB vs OODB Architecture:",
        options: [
          { text: "RDB uses a Two-Level Storage Model (memory objects vs disk tables), causing ~30% Impedance Mismatch. OODB gives a Single-Level Storage illusion using Pointer Swizzling, permanent OIDs, and direct M:M references.", correct: true, exp: "Correct—Two-Level vs Single-Level Storage, Pointer Swizzling, OIDs, and 30% Impedance Mismatch are key marks." },
          { text: "RDB uses Pointer Swizzling while OODB translates every object into SQL foreign keys.", correct: false, exp: "Swapped—Pointer Swizzling and OIDs are OODBMS's signature architectural feature." }
        ]
      },
      {
        criterion: "3. Versioning",
        prompt: "Compare RDB vs OODB Versioning:",
        options: [
          { text: "RDB has no native built-in object versioning (requires manual history tables). OODB provides native Versioning—Transient (bug fixing), Working (QA), and Released (customers)—plus Configurations.", correct: true, exp: "Correct—Itasca's 3 version types + Configurations are a core OODBMS selling point." },
          { text: "RDB manages Transient/Working/Released versions automatically while OODB overwrites objects.", correct: false, exp: "Swapped—native versioning is a key OODBMS strength." }
        ]
      }
    ],
    sampleAnswer: {
      label: "Discuss Format (Short-Essay Paragraphs · Winter 2025/26 Q1a)",
      timeBudget: "35 Marks (~30–35 min · 5 concise paragraphs, ~460 words)",
      blocks: [
        {
          heading: "Paragraph 1 — Thesis Statement (~4 mins)",
          type: "para",
          text: "I disagree with the statement that Object-Oriented Databases (OODBs) are superior to Relational Databases (RDBs) for all information systems. Database selection is always context-dependent. While OODBs excel in complex engineering and multimedia applications, RDBs remain the dominant technology (holding over 70% of DB-Engines rankings) for traditional structured business systems such as banking, payroll, and inventory."
        },
        {
          heading: "Paragraph 2 — Data Types (~8 mins)",
          type: "para",
          text: "The two models differ sharply in the data types they support. RDBs store simple, atomic values—such as text, numbers, and dates—within rigid horizontally and vertically homogeneous tables. While many RDBs offer Binary Large Objects (BLOBs), they lack custom operations for complex media. In contrast, OODBs natively store complex data (audio, video, 3D CAD designs, and GIS maps) and allow extensible User-Defined Types (UDTs) that encapsulate both attributes and methods—making OODBs superior for CAD/CAM or multimedia publishing, while RDBs stay simpler and cleaner for tabular financial records."
        },
        {
          heading: "Paragraph 3 — Architecture (~10 mins)",
          type: "para",
          text: "Architecturally, traditional RDBs rely on a Two-Level Storage Model: application programs manipulate objects in memory while the DBMS stores flat tables on disk. Translating between the two creates an Impedance Mismatch estimated to consume up to 30% of programming effort and code space, alongside semantic overloading and clumsy recursive queries. OODBs overcome this with the illusion of a Single-Level Storage Model powered by Pointer Swizzling and system-assigned Object Identifiers (OIDs), allowing fast navigational access and direct M:M relationships without junction tables. However, RDBs counter with universal SQL standards, strong ACID integrity, Views, and mature Security—areas where OODBs suffer from limited support, lack of standards, and query optimisation that compromises encapsulation."
        },
        {
          heading: "Paragraph 4 — Versioning (~7 mins)",
          type: "para",
          text: "Versioning is one of OODBMS's strongest selling points. Engineering and software systems evolve continuously and cannot simply overwrite old designs. OODBs natively manage object versions—such as Transient (bug fixing), Working (QA testing), and Released (production) versions grouped into Configurations—ensuring references always point to the correct build (similar to GitHub or CAD design history). RDBs provide no native object versioning and require developers to build manual audit tables, though this is rarely a limitation for short-lived banking or retail transactions."
        },
        {
          heading: "Paragraph 5 — Conclusion (~4 mins)",
          type: "para",
          text: "In conclusion, OODBs are superior for specialised domains like ESA rocket trajectory calculations, CAD/CAM, and CASE tools, whereas RDBs remain superior for structured enterprise systems needing ACID, Views, Security, and SQL reporting. For organisations needing both worlds, Object-Relational DBMSs (ORDBMSs) or hybrid RDB + NoSQL architectures often provide the best compromise."
        }
      ]
    }
  },

  sorterItems: [
    { text: "Single-Level Storage Model & Pointer Swizzling", bucket: "OODM", why: "OODBMS avoids Two-Level memory-to-disk translation via Pointer Swizzling (191126 p.9–10)." },
    { text: "Two-Level Storage Model & ~30% Impedance Mismatch", bucket: "RDM", why: "Weakness of RDBMS when embedded in OO languages like Java/C++ (171126 p.3)." },
    { text: "Transient, Working, and Released Versions", bucket: "OODM", why: "Itasca's 3 OODBMS version types for evolving designs (191126 p.14)." },
    { text: "Semantic Overloading (only one construct: the relation)", bucket: "RDM", why: "RDBMS weakness from 171126 Slide 2." },
    { text: "Preserves relational knowledge while adding UDTs & REF types", bucket: "ORDM", why: "Core advantage of Object-Relational DBMS (241126 p.7 & p.9)." },
    { text: "BASE (Basic Availability, Soft-State, Eventual Consistency)", bucket: "NoSQL", why: "Trade-off made by many distributed NoSQL engines instead of ACID (241126 p.14)." },
    { text: "Query optimisation compromises encapsulation", bucket: "OODM", why: "Key disadvantage of OODBMS (241126 p.2)." },
    { text: "SQL becomes extremely complex; neither relational nor OO purists fully happy", bucket: "ORDM", why: "Key disadvantage of ORDBMS (241126 p.8)." },
    { text: "Horizontal scaling across clusters + schema-free flexibility", bucket: "NoSQL", why: "Core strength of cloud-driven NoSQL databases (241126 p.14–15)." },
    { text: "Horizontal & vertical homogeneity; atomic values per cell", bucket: "RDM", why: "Core rule (and complex-data limit) of the Relational Model (171126 p.2)." },
    { text: "Direct M:M relationships via OID reference sets (no junction table)", bucket: "OODM", why: "Key OODBMS selling point (IS2206 p.26 & 191126 p.22)." },
    { text: "Strong ACID + SQL + Views + Security, plus complex objects via UDTs", bucket: "ORDM", why: "Comparison table strength of ORDBMS over OODBMS (241126 p.10–11)." },
    { text: "Deliberately duplicates data (denormalises) for fast queries", bucket: "NoSQL", why: "Explicit contrast in Dr. Kiely's RDB vs NoSQL summary table (241126 p.15)." },
    { text: "Dominates ~70.4% DB-Engines share; ideal for Banking, Payroll, Accounting", bucket: "RDM", why: "Nov 2026 DB-Engines slide (241126 p.15 & p.18)." }
  ],

  dbEnginesMatch: [
    { useCase: "Traditional enterprise applications (banking, ERP, student records)", category: "Relational DBMS (70.4%)" },
    { useCase: "Store blog posts & flexible JSON content", category: "Document stores (10.9%)" },
    { useCase: "Track live game scores at ultra-low latency", category: "Key-value stores (4.9%)" },
    { useCase: "Indexing, ranking, and instant autocomplete", category: "Search engines (3.9%)" },
    { useCase: "Netflix algorithm: 'You watched X, so you will like Y, Z'", category: "Vector DBMS (2.8%)" },
    { useCase: "Capturing IoT sensor readings & massive chat histories", category: "Wide column stores (2.3%)" },
    { useCase: "Detect a hidden fraud ring, shell companies, or recommendation graph", category: "Graph DBMS (1.6%)" },
    { useCase: "Track high-frequency stock trades & solar power output", category: "Time Series DBMS (1.2%)" },
    { useCase: "'This is my location — where is the closest coffee shop?'", category: "Spatial DBMS (0.5%)" },
    { useCase: "Analyse huge historic voting patterns / analytics fast", category: "Columnar (0.4%)" },
    { useCase: "Pharma trials linking genes, diseases, proteins, and clinical trials", category: "RDF stores (0.3%)" }
  ]
};
