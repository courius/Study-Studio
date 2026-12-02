/* ==========================================================================
   BONUS ARENA DATA: Full-Module Exam Boss Rush + Dr. Kiely Cheat Sheet
   Synthesises ALL 30 course PDFs including early lectures (File-Based vs DB,
   3-Tier Architecture, DBMS Components, SQL DDL/DML/DCL, Keys, Integrity,
   Design Lifecycle Steps 1-9) + Q1/Q2/Q3 exam topics.
   ========================================================================== */

window.IS2206_BOSS = {
  questions: [
    {
      topic: "Transaction Mgmt",
      q: "In Dr. Kiely's Transaction Management Design Decisions tree, what two traits describe a SERIAL schedule vs a NON-SERIAL schedule?",
      options: [
        "Serial = Slow, safe; Non-Serial = Fast, volatile",
        "Serial = Fast, volatile; Non-Serial = Slow, safe",
        "Serial = Reactive; Non-Serial = Proactive",
        "Serial = Optimistic; Non-Serial = Pessimistic"
      ],
      answer: 0,
      why: "101126.pdf Slide 9: Serial ('Slow, safe.'), Non-Serial ('Fast, volatile.'), and Serialisable ('Safe and relatively fast')."
    },
    {
      topic: "Transaction Mgmt",
      q: "What is the EXACT difference between Strict 2PL and Rigorous 2PL?",
      options: [
        "Strict 2PL holds NO write locks until commit; Rigorous 2PL releases write locks early",
        "Strict 2PL holds WRITE locks until commit (releasing read locks early); Rigorous 2PL holds ALL locks (read & write) until commit",
        "Strict 2PL uses timestamps only; Rigorous 2PL uses wait-for graphs",
        "Strict 2PL allows cascading rollbacks; Rigorous 2PL is identical to Loose 2PL"
      ],
      answer: 1,
      why: "031126.pdf Slides 15–17: Both prevent cascading rollbacks; Strict releases read locks when no longer needed, Rigorous holds EVERY lock until commit."
    },
    {
      topic: "Transaction Mgmt",
      q: "A system crashes AFTER a transaction committed, but BEFORE its modified buffer blocks were written to secondary disk. What must the Recovery Manager do?",
      options: [
        "Undo (Rollback) the transaction",
        "Redo (Rollforward) the transaction using the transaction log",
        "Delete the database and recreate the schema",
        "Switch to Loose 2PL"
      ],
      answer: 1,
      why: "101126.pdf Slide 7: Committed before disk write -> REDO (rollforward) to preserve Durability (ACID)! Crashed BEFORE commit -> UNDO (rollback)."
    },
    {
      topic: "Transaction Mgmt",
      q: "What are the THREE steps performed during Checkpointing (101126.pdf Slide 7)?",
      options: [
        "Lock DB -> Copy full backup -> Drop old logs",
        "Commit log records to disk -> Commit modified buffer blocks to disk -> Record the checkpoint",
        "Read -> Validate -> Commit/Rollback",
        "Growing phase -> Shrinking phase -> Abort"
      ],
      answer: 1,
      why: "Memorise this trio for your Q1 Recovery section: (1) commit log records to disk, (2) commit modified blocks of the buffer to disk, (3) record the checkpoint!"
    },
    {
      topic: "Transaction Mgmt",
      q: "When two transactions T1 and T2 BOTH only READ the same data item X, or READ/WRITE DIFFERENT items X and Y, what do the Serialisability rules say?",
      options: [
        "They always deadlock and must be aborted",
        "They do NOT conflict — their execution order is unimportant",
        "They require Rigorous 2PL whole-DB locks",
        "They cause the Inconsistent Analysis problem"
      ],
      answer: 1,
      why: "291026.pdf Slide 17: Conflict ONLY occurs when two transactions access the SAME item and AT LEAST ONE of them WRITES it!"
    },
    {
      topic: "Normalisation",
      q: "When can a Partial Dependency (2NF violation) exist in a relation?",
      options: [
        "In any table with more than 3 columns",
        "ONLY when the relation has a Composite (multi-attribute) Primary Key",
        "Only when a table has Foreign Keys",
        "Only when a table has NULL values"
      ],
      answer: 1,
      why: "151026.pdf Slide 15 & IS2206.pdf p.16: A 1NF table with a single-attribute PK is AUTOMATICALLY in 2NF because there is no proper subset of the PK!"
    },
    {
      topic: "Normalisation",
      q: "In Winter 2024/25 Q3 (Actor & Film dataset), why are STUDIO_NO -> STUDIO_NAME and DIRECTORID -> DIRECTOR_FNAME, DIRECTOR_LNAME moved out in 3NF?",
      options: [
        "They are repeating '+' groups (1NF violation)",
        "They are partial dependencies on (ACTOR_ID, FILMID) (2NF violation)",
        "They are Transitive Dependencies inside FILM (non-key attributes depending on other non-key attributes!)",
        "They violate 5NF join dependencies"
      ],
      answer: 2,
      why: "In 2NF, FILM has single PK FILMID. Because FILMID -> STUDIO_NO -> STUDIO_NAME (and same for DIRECTORID), those are Transitive Dependencies removed in 3NF!"
    },
    {
      topic: "Normalisation",
      q: "What are the TWO crucial mathematical properties every good normalisation decomposition must preserve (151026.pdf Slide 5)?",
      options: [
        "Atomicity and Durability",
        "Lossless-Join property and Dependency Preservation property",
        "Pointer Swizzling and Encapsulation",
        "Wait-Die and Wound-Wait"
      ],
      answer: 1,
      why: "Lossless-Join lets you reconstruct any original row from smaller tables without spurious tuples; Dependency Preservation lets you enforce original constraints on the smaller tables."
    },
    {
      topic: "Normalisation",
      q: "What four anomalies does normalisation aim to eliminate (151026.pdf Slide 1)?",
      options: [
        "Lost update, dirty read, deadlock, starvation",
        "Insertion, Deletion, Modification, and Accessing anomalies",
        "Impedance mismatch, semantic overloading, BLOBs, recursion",
        "Fire, media failure, human error, crime"
      ],
      answer: 1,
      why: "151026.pdf Slide 1: Insertion, Deletion, Modification, and Accessing anomalies — great exam keywords!"
    },
    {
      topic: "Data Models",
      q: "Approximately what percentage of programming effort and code space is estimated to be spent converting between 3GL application objects and SQL tables (Impedance Mismatch)?",
      options: [
        "About 5%",
        "About 30%",
        "About 70.4%",
        "About 95%"
      ],
      answer: 1,
      why: "171126.pdf Slide 3 & IS2206.pdf p.25: Estimated that as much as 30% of programming effort and code space is expended on impedance mismatch conversion!"
    },
    {
      topic: "Data Models",
      q: "What is 'Pointer Swizzling' in an OODBMS (191126.pdf Slides 9–13)?",
      options: [
        "Encrypting passwords inside the Data Dictionary",
        "Clever management converting OIDs/disk references into in-memory virtual pointers to give the illusion of a Single-Level Storage Model",
        "Resolving M:N relationships using a junction table",
        "Sorting SQL rows in descending order"
      ],
      answer: 1,
      why: "OODBMS uses Pointer Swizzling + OIDs to give a Single-Level Storage Model with matching object representations in memory and on disk."
    },
    {
      topic: "Data Models",
      q: "Which quadrant of Dr. Kiely's Data Complexity vs Query Complexity matrix (241126.pdf Slide 4) holds the Object-Relational DBMS (ORDBMS)?",
      options: [
        "Simple Data + Non-set-based Query",
        "Simple Data + Set-based Query",
        "Complex Data + Non-set-based Query",
        "Complex Data + Set-based Query"
      ],
      answer: 3,
      why: "Top-right quadrant! ORDBMS combines Complex Data/Complex Links with Set-based SQL querying."
    },
    {
      topic: "Data Models",
      q: "In Itasca's OODBMS Versioning model (191126.pdf p.14 & your notes p.26), which 3 version types exist?",
      options: [
        "Alpha, Beta, Gold",
        "Transient (bug fixing), Working (QA/testing), Released (for customers)",
        "Serial, Serialisable, Non-Serial",
        "External, Conceptual, Internal"
      ],
      answer: 1,
      why: "Transient, Working, and Released versions — marked as a red 'selling point' in your handwritten notes!"
    },
    {
      topic: "Foundations & Architecture",
      q: "What is the primary goal achieved by the Three-Tier Database Architecture (External, Conceptual, Internal — 170926.pdf Slide 5)?",
      options: [
        "Data Independence — DBA can change physical/internal or conceptual structures without affecting user views",
        "Horizontal cloud sharding",
        "Eliminating the need for SQL",
        "Preventing deadlocks automatically"
      ],
      answer: 0,
      why: "170926.pdf Slide 5 (all caps!): 'THIS ARCHITECTURE ACHIEVES DATA INDEPENDENCE!' — also tested in Winter 2022/23 Q1(b)!"
    },
    {
      topic: "Foundations & Architecture",
      q: "Why does Dr. Kiely describe the Relational Model as a THREE-DIMENSIONAL model (240926.pdf Slide 6 & your notes p.7)?",
      options: [
        "Length, Width, and Depth of 3D CAD drawings",
        "1D = Rows (tuples), 2D = Columns (attributes), 3D = Relationships between tables!",
        "External, Conceptual, and Internal schemas",
        "DDL, DML, and DCL"
      ],
      answer: 1,
      why: "Remember the MCQ callout in your notes (IS2206.pdf p.7)! Rows (1D), Columns (2D), and Relationships (3D) make the Relational model powerful."
    },
    {
      topic: "Foundations & Architecture",
      q: "Which statement correctly distinguishes Entity Integrity from Referential Integrity (061026.pdf Slide 6)?",
      options: [
        "Entity Integrity: no attribute of a Primary Key can be NULL. Referential Integrity: a Foreign Key must match an existing candidate key in its home relation OR be wholly NULL.",
        "Entity Integrity applies to Foreign Keys; Referential Integrity applies to Primary Keys.",
        "Both mean no column anywhere in the database can ever be NULL.",
        "Entity Integrity is only for OODBMS; Referential Integrity is only for NoSQL."
      ],
      answer: 0,
      why: "Exact Connolly & Begg definitions from 061026.pdf Slide 6 — remember NULL means absence of a value, NOT zero or spaces!"
    },
    {
      topic: "Foundations & Architecture",
      q: "In the DBMS Components diagram (220926.pdf Slide 7 & Winter 2025/26 Q3), which component compiles CREATE TABLE statements and updates the System Catalog?",
      options: [
        "DML Preprocessor",
        "DDL Compiler (working with the Dictionary Manager & System Catalog)",
        "Buffer Manager only",
        "Optimistic Validator"
      ],
      answer: 1,
      why: "Creating a new table is a DDL (Data Definition Language) statement -> handled by the DDL Compiler -> Dictionary Manager / Authorisation & Integrity -> File/Buffer Manager -> DB & System Catalog!"
    },
    {
      topic: "Exam Strategy",
      q: "According to Dr. Kiely's Proposed Format (121126.pdf Slide 5 & your notes p.23 & p.28), how should you write your Q1 Transaction Management answer?",
      options: [
        "One unbroken 5-page narrative essay with no headings",
        "Report format: Introduction -> Scheduling -> Concurrency Control -> Recovery -> Conclusion (headings, bullet points, recommendations + context evidence + clarifying questions/gaps + optional diagrams)",
        "Write only SQL CREATE TABLE statements",
        "List definitions without mentioning the case scenario"
      ],
      answer: 1,
      why: "Your handwritten note says it loud and clear: 'DON'T write essay. Best: Headings, bullet points, short statements, recommendations, evidence, KEYWORDS are important!'"
    }
  ],

  cheatSheet: {
    format: `
      <div class="card-subtle" style="margin-bottom:14px;">
        <h2 style="font-size:1.05rem; margin-bottom:6px;">8th December 2026 &middot; 90 Minutes &middot; 60% Weighting</h2>
        <ul style="margin:0; padding-left:18px; display:grid; gap:5px;">
          <li><strong>Q1 is MANDATORY (50%)</strong> &mdash; ~45 minutes. Heavily hinted: <strong>Transaction Management Strategy</strong> (like Winter 2022/23 Q3!).</li>
          <li><strong>Choose Q2 OR Q3 (50%)</strong> &mdash; ~45 minutes. Hinted pair: <strong>Normalisation</strong> (practical 1NF &rarr; 2NF &rarr; 3NF + ERD/commentary) and <strong>Data Models</strong> (Compare RDM / OODM / ORDM / NoSQL + recommend with context).</li>
        </ul>
      </div>
      <h2 style="font-size:1rem; margin:14px 0 8px;">Dr. Kiely&rsquo;s Proposed Report Format (121126.pdf Slide 5)</h2>
      <ol style="margin:0 0 14px; padding-left:20px; display:grid; gap:6px;">
        <li><strong>Introduction:</strong> Short paragraph summarising the context/constraints + listing the sections you will cover.</li>
        <li><strong>Scheduling Section:</strong> Define schedule &rarr; Serial vs Non-Serial vs Serialisable &rarr; recommend best match with context evidence.</li>
        <li><strong>Concurrency Control Section:</strong> Define CC &amp; why it matters (Lost Update, Uncommitted Dependency, Inconsistent Analysis) &rarr; Optimistic vs Pessimistic &rarr; Locking (Loose/Strict/Rigorous 2PL, Granularity, Deadlock Handling) vs Timestamping &rarr; justify with evidence!</li>
        <li><strong>Recovery Section:</strong> Define recovery &amp; failure causes &rarr; Backups (Complete vs Incremental), Transaction Log (ID, ops, items, before/after images), Checkpointing (3 steps), Redo vs Undo.</li>
        <li><strong>Conclusion:</strong> Reiterate joined-up recommendations + <strong>acknowledge gaps in knowledge / questions you&rsquo;d ask the client</strong>!</li>
        <li><strong>Style Tip:</strong> Use <strong>headings, subheadings, bullet points, bold KEYWORDS</strong>, and optional clean diagrams (like the decision tree or small tables).</li>
      </ol>
    `,
    tm: `
      <h2 style="font-size:1rem; margin-bottom:10px;">Transaction Management Decision Quick-Map</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Transaction Management Decision Guide">
        <table class="data-table">
          <caption>Context Clue &rarr; Optimal Strategy Mapping</caption>
          <thead>
            <tr>
              <th scope="col">Decision Node</th>
              <th scope="col">Options</th>
              <th scope="col">When to Pick It (Context Evidence)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1. Schedule</th>
              <td><strong>Serial</strong> vs <strong>Non-Serial (Serialisable)</strong></td>
              <td>Serial = single-user / zero concurrency (<em>Slow, safe</em>). Non-Serial Serialisable = multi-user (e.g. 350&ndash;500+ users) (<em>Safe &amp; relatively fast</em>).</td>
            </tr>
            <tr>
              <th scope="row">2. CC Approach</th>
              <td><strong>Optimistic (Reactive)</strong> vs <strong>Pessimistic (Proactive)</strong></td>
              <td>Optimistic = rare conflicts, very high READ (e.g. 95%+), speed #1 (Read &rarr; Validate &rarr; Commit/Rollback). Pessimistic = substantial conflict risk or safety &gt; speed.</td>
            </tr>
            <tr>
              <th scope="row">3. Pessimistic Tool</th>
              <td><strong>Locking (2PL)</strong> vs <strong>Timestamping</strong></td>
              <td>Locking = safer for recovery (avoid timestamping as primary CC due to recovery/restart issues; pair timestamps with locking for Deadlock Prevention!).</td>
            </tr>
            <tr>
              <th scope="row">4. 2PL Strictness</th>
              <td><strong>Loose</strong> / <strong>Strict</strong> / <strong>Rigorous</strong></td>
              <td>NEVER Loose (cascading rollbacks!). <strong>Strict 2PL</strong> = hold WRITE locks till commit, free READ locks early (great for high-READ + safety). <strong>Rigorous 2PL</strong> = hold ALL locks till commit (max safety when safety &gt; speed).</td>
            </tr>
            <tr>
              <th scope="row">5. Granularity &amp; Deadlocks</th>
              <td>DB / Table / <strong>Record</strong> / Field + Wait-Die / Wound-Wait / WFG</td>
              <td>Fine (Record/Row) + Intention Locks keeps concurrency high. Handle deadlocks via Timeouts, Prevention (Wait-Die / Wound-Wait via timestamps), or Detection (Wait-For Graph cycle).</td>
            </tr>
            <tr>
              <th scope="row">6. Recovery</th>
              <td>Logs + Checkpoints + Incremental/Complete Backups</td>
              <td>Expensive backup / comm costs &rarr; <strong>Incremental + Periodic Full Backups</strong> + balanced Checkpointing. Crash after commit = <strong>Redo</strong>; before commit = <strong>Undo</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    norm: `
      <h2 style="font-size:1rem; margin-bottom:10px;">Normalisation Checklist (1NF &rarr; 5NF)</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Normalisation Rules Table">
        <table class="data-table">
          <caption>Rules to Demonstrate &amp; Comment On in Exams</caption>
          <thead>
            <tr>
              <th scope="col">Normal Form</th>
              <th scope="col">Core Rule</th>
              <th scope="col">Action &amp; Exam Gotchas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">UNF &rarr; 1NF</th>
              <td>Remove repeating groups; every cell holds 1 atomic value.</td>
              <td>Either flatten blanks OR split repeating (<code>+</code>) attributes into a new table with a copy of the original PK. Identify PK / Composite PK!</td>
            </tr>
            <tr>
              <th scope="row">1NF &rarr; 2NF</th>
              <td>Remove Partial Dependencies (must be fully functionally dependent on WHOLE PK).</td>
              <td><strong>Only check tables with a Composite PK!</strong> Single-column PK tables are already 2NF. Move partial attrs + their determinant key part to a new table.</td>
            </tr>
            <tr>
              <th scope="row">2NF &rarr; 3NF</th>
              <td>Remove Transitive Dependencies (<code>PK &rarr; B &rarr; C</code>, non-key &rarr; non-key).</td>
              <td>Move dependent non-key(s) + determinant into a new table; keep determinant as <strong>FK</strong> in original table. (e.g., <code>RATE &rarr; HOURLY</code>, <code>STUDIO_NO &rarr; STUDIO_NAME</code>).</td>
            </tr>
            <tr>
              <th scope="row">BCNF</th>
              <td>Every determinant must be a candidate key.</td>
              <td>Rare; occurs with overlapping composite candidate keys (e.g., Client Interview slide).</td>
            </tr>
            <tr>
              <th scope="row">4NF / 5NF</th>
              <td>4NF: No multi-valued dependencies. 5NF: No join dependency (lossless-join).</td>
              <td>4NF = Author-Book-Subject split; 5NF = Module-Dept-Student 3-way lossless split. Always mention Lossless-Join &amp; Dependency Preservation!</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    models: `
      <h2 style="font-size:1rem; margin-bottom:10px;">Master Data Models Comparison (RDM vs OODM vs ORDM vs NoSQL)</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Master Data Models Comparison">
        <table class="data-table">
          <caption>Based on 241126.pdf Slides 9&ndash;15 &amp; Your Notes p.24&ndash;27</caption>
          <thead>
            <tr>
              <th scope="col">Criterion</th>
              <th scope="col">Relational (RDM)</th>
              <th scope="col">Object-Oriented (OODM)</th>
              <th scope="col">Object-Relational (ORDM)</th>
              <th scope="col">NoSQL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Basic Concept</th>
              <td>Tables (rows &amp; columns)</td>
              <td>Objects (attributes + methods)</td>
              <td>Tables + UDTs &amp; OO features</td>
              <td>Document, Key-Value, Graph, Wide-Column</td>
            </tr>
            <tr>
              <th scope="row">Data Types</th>
              <td>Simple (text, num, date; BLOBs limited)</td>
              <td>Complex (CAD, GIS, audio/video, UDTs)</td>
              <td>Both Simple &amp; Complex (UDTs)</td>
              <td>Structured, semi-structured, unstructured</td>
            </tr>
            <tr>
              <th scope="row">Storage / Arch</th>
              <td>Two-Level (30% Impedance Mismatch)</td>
              <td><strong>Single-Level (Pointer Swizzling + OID)</strong></td>
              <td>Extended RDBMS Object Server</td>
              <td>Distributed clusters, horizontal scaling</td>
            </tr>
            <tr>
              <th scope="row">Relationships</th>
              <td>PK &amp; FK (resolve M:M via junction)</td>
              <td><strong>OID Reference Attributes (direct M:M!)</strong></td>
              <td>PK/FK + REF/OID references</td>
              <td>Embedded docs, refs, graph edges</td>
            </tr>
            <tr>
              <th scope="row">Versioning</th>
              <td>Not native (manual workarounds)</td>
              <td><strong>Native: Transient, Working, Released</strong></td>
              <td>Limited / DBMS-dependent</td>
              <td>App-level / document revisioning</td>
            </tr>
            <tr>
              <th scope="row">Transactions &amp; Integrity</th>
              <td>Strong ACID, Constraints, Views, Security</td>
              <td>Long-duration txns; Weak Views/Security</td>
              <td>Strong ACID, Views, Integrity; No long txns</td>
              <td>Often BASE (Eventual Consistency)</td>
            </tr>
            <tr>
              <th scope="row">Best Suited For</th>
              <td>Banking, payroll, ERP (70.4% rank!)</td>
              <td>CAD/CAM, CASE, ESA Mars Rockets, Networks</td>
              <td>3D E-Commerce, GIS + SQL records, OIS</td>
              <td>IoT, Social, Real-time Analytics, Blogs, Fraud</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  }
};
