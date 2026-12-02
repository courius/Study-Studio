/* ==========================================================================
   IS2206 Clickable Keyword & Concept Glossary
   Plain-English 1–2 sentence definitions + short exam tips grounded in all
   30 course PDFs (Dr. Gaye Kiely). Clicking any highlighted term opens a
   clean floating popover card.
   ========================================================================== */

window.IS2206_GLOSSARY = {
  // Transaction Management
  "serial schedule": {
    term: "Serial Schedule",
    topic: "Transactions",
    def: "Runs one full transaction from start to finish before the next one begins, with no overlap.",
    tip: "Safe and simple, but far too slow when many users are online together."
  },
  "non-serial schedule": {
    term: "Non-Serial Schedule",
    topic: "Transactions",
    def: "Interleaves (overlaps) individual read and write steps from multiple transactions so they feel simultaneous.",
    tip: "Fast for multi-user systems, but risky unless paired with concurrency control."
  },
  "serialisable": {
    term: "Serialisable Schedule",
    topic: "Transactions",
    def: "A non-serial (interleaved) schedule that guarantees the exact same final database result as running transactions one-by-one.",
    tip: "The goal of concurrency control: fast AND safe."
  },
  "serialisability": {
    term: "Serialisability",
    topic: "Transactions",
    def: "The property ensuring interleaved transactions do not interfere with each other and match some serial order.",
    tip: "Conflict only happens when two transactions touch the same item and at least one writes."
  },
  "optimistic": {
    term: "Optimistic Concurrency Control",
    topic: "Transactions",
    def: "A reactive approach that assumes conflicts are rare. Transactions read and edit without locks, then get checked right before saving.",
    tip: "Use when reads dominate (e.g. 95%+) and write conflicts are very unlikely."
  },
  "pessimistic": {
    term: "Pessimistic Concurrency Control",
    topic: "Transactions",
    def: "A proactive approach that assumes conflicts will happen and blocks unsafe actions before they occur (via locking or timestamping).",
    tip: "Use when data safety matters more than speed, or write contention is significant."
  },
  "two-phase locking": {
    term: "Two-Phase Locking (2PL)",
    topic: "Transactions",
    def: "A locking rule with two phases: a Growing phase (acquire all needed locks, unlock none) followed by a Shrinking phase (release locks, acquire none).",
    tip: "Guarantees serialisability, but Loose 2PL still risks cascading rollbacks."
  },
  "loose 2pl": {
    term: "Loose 2PL",
    topic: "Transactions",
    def: "Releases locks as soon as a transaction finishes using an item—even before the transaction commits.",
    tip: "Avoid in critical systems: if the transaction fails later, other transactions that used its data must roll back too."
  },
  "strict 2pl": {
    term: "Strict 2PL",
    topic: "Transactions",
    def: "Holds all WRITE locks until the transaction commits or aborts, while releasing READ locks as soon as they are no longer needed.",
    tip: "Stops cascading rollbacks while staying relatively fast for read-heavy workloads."
  },
  "rigorous 2pl": {
    term: "Rigorous 2PL",
    topic: "Transactions",
    def: "Holds EVERY lock (both read and write locks) until the transaction completely commits or aborts.",
    tip: "Safest 2PL option—pick this when safety is strictly prioritised over speed."
  },
  "shared lock": {
    term: "Shared (Read) Lock",
    topic: "Transactions",
    def: "Allows multiple transactions to read the same data item at the same time, but blocks any transaction from writing to it.",
    tip: "Two reads on the same item never conflict."
  },
  "exclusive lock": {
    term: "Exclusive (Write) Lock",
    topic: "Transactions",
    def: "Gives one transaction sole access to read and modify a data item; all other transactions must wait.",
    tip: "Required whenever a transaction inserts, updates, or deletes data."
  },
  "cascading rollback": {
    term: "Cascading Rollback",
    topic: "Transactions",
    def: "A chain reaction where Transaction A fails and rolls back, forcing Transactions B and C (which read A's uncommitted data) to roll back too.",
    tip: "Prevented by Strict 2PL or Rigorous 2PL."
  },
  "timestamping": {
    term: "Timestamping",
    topic: "Transactions",
    def: "Gives each transaction a unique start time and resolves conflicts by age: a transaction can only touch an item if the last update came from an older transaction.",
    tip: "No deadlocks and fast, but vulnerable to recovery issues and repeated restarts."
  },
  "granularity": {
    term: "Lock Granularity",
    topic: "Transactions",
    def: "The size of the database object being locked—from coarse (whole database or table) down to fine (single row/record or field).",
    tip: "Fine (row) granularity allows more concurrent users; coarse locks cascade down and block others."
  },
  "intention locks": {
    term: "Intention Locks",
    topic: "Transactions",
    def: "Lightweight flags placed on higher levels (like a table) to signal that a smaller object inside (like a row) is locked.",
    tip: "Saves overhead when a DBMS uses mixed-granularity locking."
  },
  "deadlock": {
    term: "Deadlock",
    topic: "Transactions",
    def: "A stalemate where two or more transactions freeze indefinitely because each holds a lock the other is waiting for.",
    tip: "Handled via Timeouts, Prevention (Wait-Die / Wound-Wait), or Detection (Wait-For Graph)."
  },
  "wait-die": {
    term: "Wait-Die (Deadlock Prevention)",
    topic: "Transactions",
    def: "Uses timestamps to stop deadlocks: an older transaction can wait for a younger one, but a younger transaction requesting an older one's lock aborts ('dies') and restarts with the same timestamp.",
    tip: "Non-preemptive—older transactions never kill younger ones."
  },
  "wound-wait": {
    term: "Wound-Wait (Deadlock Prevention)",
    topic: "Transactions",
    def: "Uses timestamps to stop deadlocks: an older transaction forces a younger holder to abort ('wounds' it), while a younger transaction waits patiently for an older one.",
    tip: "Preemptive—fewer restarts overall than Wait-Die."
  },
  "wait-for graph": {
    term: "Wait-For Graph (WFG)",
    topic: "Transactions",
    def: "A directed graph where each transaction is a node and an arrow Ti -> Tj means Ti is waiting for a lock held by Tj.",
    tip: "A deadlock exists if and only if the graph contains a cycle."
  },
  "lost update": {
    term: "Lost Update Problem",
    topic: "Transactions",
    def: "Two transactions read the same value and both update it, causing the second write to silently overwrite the first user's change.",
    tip: "Classic slide example: £100 balance, T2 adds £100, T1 subtracts £10 -> ends at £90 instead of £190."
  },
  "uncommitted dependency": {
    term: "Uncommitted Dependency (Dirty Read)",
    topic: "Transactions",
    def: "One transaction reads intermediate changes made by another transaction that later fails and rolls back.",
    tip: "Prevented by blocking reads until the writing transaction commits or aborts."
  },
  "inconsistent analysis": {
    term: "Inconsistent Analysis",
    topic: "Transactions",
    def: "A transaction calculating a summary reads some values before another transaction updates them and other values after, producing a wrong total.",
    tip: "Slide example: summing accounts x, y, z while £10 moves from x to z gives £185 instead of £175."
  },
  "incremental backup": {
    term: "Incremental Backup",
    topic: "Recovery",
    def: "Backs up only the data that changed since the last backup, rather than copying the entire database every time.",
    tip: "Best choice when full backups are expensive or network/operation costs must be minimised."
  },
  "transaction log": {
    term: "Transaction Log File",
    topic: "Recovery",
    def: "A sequential record of every transaction's ID, operations, affected items, and before/after values (images).",
    tip: "Used to Undo corrupt transactions or Redo committed work after a crash."
  },
  "checkpointing": {
    term: "Checkpointing",
    topic: "Recovery",
    def: "Periodically synchronises memory (buffer) and disk in 3 steps: commit log records to disk, write modified buffer blocks to disk, and record the checkpoint.",
    tip: "Shortens crash recovery because the DBMS only replays logs after the latest checkpoint."
  },
  "redo": {
    term: "Redo (Rollforward)",
    topic: "Recovery",
    def: "Re-applies a committed transaction from the log file if the system crashes after commit but before changes reached the hard disk.",
    tip: "Protects Durability (the 'D' in ACID)."
  },
  "undo": {
    term: "Undo (Rollback)",
    topic: "Recovery",
    def: "Reverses incomplete or corrupting changes using the log's 'before images' to restore the database to its last consistent state.",
    tip: "Protects Atomicity ('all or nothing') when a crash happens before commit."
  },
  "acid": {
    term: "ACID Properties",
    topic: "Transactions",
    def: "Atomicity (all or nothing), Consistency (valid state to valid state), Isolation (incomplete work hidden), Durability (committed work survives crashes).",
    tip: "Standard guarantee of relational databases (contrast with BASE in NoSQL)."
  },

  // Normalisation
  "1nf": {
    term: "First Normal Form (1NF)",
    topic: "Normalisation",
    def: "A table has no repeating groups and every single cell contains only one atomic value.",
    tip: "Fix by flattening blanks or splitting repeating ('+') columns into a separate table."
  },
  "2nf": {
    term: "Second Normal Form (2NF)",
    topic: "Normalisation",
    def: "In 1NF, and every non-key attribute depends on the ENTIRE primary key—no partial dependencies.",
    tip: "Only check tables with a Composite Primary Key; single-column PK tables are automatically in 2NF."
  },
  "3nf": {
    term: "Third Normal Form (3NF)",
    topic: "Normalisation",
    def: "In 2NF, and no non-key attribute depends on another non-key attribute—no transitive dependencies.",
    tip: "Spot A (PK) -> B (non-key) -> C (non-key), pull (B, C) into a new table, keep B as a Foreign Key."
  },
  "composite primary key": {
    term: "Composite Primary Key",
    topic: "Normalisation",
    def: "A primary key built from two or more columns combined because no single column uniquely identifies every row.",
    tip: "Common in junction/associative tables like (PROJNUM, EMPNO) or (ACTOR_ID, FILMID)."
  },
  "partial dependency": {
    term: "Partial Dependency",
    topic: "Normalisation",
    def: "When a non-key column only needs PART of a composite primary key to be identified (violates 2NF).",
    tip: "Example: in (PROJNUM, EMPNO, PNAME), PNAME depends only on PROJNUM."
  },
  "transitive dependency": {
    term: "Transitive Dependency",
    topic: "Normalisation",
    def: "When a non-key column depends on another non-key column rather than directly on the primary key (violates 3NF).",
    tip: "Example: EMPNO -> RATE -> HOURLY, or FILMID -> STUDIO_NO -> STUDIO_NAME."
  },
  "lossless-join": {
    term: "Lossless-Join Property",
    topic: "Normalisation",
    def: "Guarantees that joining your normalised smaller tables back together recreates the exact original rows with no missing or fake ('spurious') records.",
    tip: "Always mention alongside Dependency Preservation in normalisation explanations."
  },
  "dependency preservation": {
    term: "Dependency Preservation",
    topic: "Normalisation",
    def: "Ensures every business rule/functional dependency from the original table can still be enforced inside the smaller normalised tables.",
    tip: "One of the two core goals of good decomposition."
  },
  "bcnf": {
    term: "Boyce-Codd Normal Form (BCNF)",
    topic: "Normalisation",
    def: "A stricter version of 3NF where every determinant must be a candidate key.",
    tip: "Rarely violated—only happens when two composite candidate keys overlap."
  },
  "4nf": {
    term: "Fourth Normal Form (4NF)",
    topic: "Normalisation",
    def: "In 3NF/BCNF and contains no independent multi-valued dependencies.",
    tip: "Slide example: Author–Book–Subject split into Author–Book and Book–Subject."
  },
  "5nf": {
    term: "Fifth Normal Form (5NF)",
    topic: "Normalisation",
    def: "Contains no join dependency—cannot be split further without causing spurious tuples on natural join.",
    tip: "Slide example: Module–Dept–Student split into three 2-column tables."
  },

  // Data Models
  "single-level storage": {
    term: "Single-Level Storage Model",
    topic: "Data Models",
    def: "An OODBMS feature that keeps objects in almost the exact same format in memory and on disk, avoiding heavy translation code.",
    tip: "Major OODBMS selling point—powered by Pointer Swizzling."
  },
  "two-level storage": {
    term: "Two-Level Storage Model",
    topic: "Data Models",
    def: "How traditional RDBMSs work: objects live in one format in app memory and flat tables on disk, requiring constant SQL translation.",
    tip: "Causes the ~30% Impedance Mismatch overhead."
  },
  "pointer swizzling": {
    term: "Pointer Swizzling",
    topic: "Data Models",
    def: "An OODBMS technique that converts stored Object Identifiers (OIDs) into fast virtual memory pointers when objects load into RAM, and swizzles them back when saved.",
    tip: "High-value keyword for 2025 Q1(a) Architecture comparisons!"
  },
  "oid": {
    term: "Object Identifier (OID)",
    topic: "Data Models",
    def: "A unique, permanent, system-assigned ID (e.g. OID0001) given to every object in an OODBMS, independent of its data values.",
    tip: "Allows direct object navigation and M:M links without junction tables."
  },
  "impedance mismatch": {
    term: "Impedance Mismatch",
    topic: "Data Models",
    def: "The friction of converting between object-oriented programming code (Java/C++) and flat SQL relational tables.",
    tip: "Slides estimate up to 30% of programming effort and code space goes into this conversion."
  },
  "semantic overloading": {
    term: "Semantic Overloading",
    topic: "Data Models",
    def: "An RDBMS weakness: the relational model has only one construct (the table/relation) to represent both entities AND relationships.",
    tip: "Good contrast point when critiquing RDBMS limitations."
  },
  "udt": {
    term: "User-Defined Type (UDT)",
    topic: "Data Models",
    def: "Custom data types created by developers (bundling fields and methods, like TermAddress or a GIS polygon) in OODBMS and ORDBMS.",
    tip: "Extends relational tables in ORDBMS so they can store complex objects."
  },
  "versioning": {
    term: "OODBMS Versioning",
    topic: "Data Models",
    def: "Tracks evolving versions of objects automatically so references always point to the right version: Transient (bug fixing), Working (QA), and Released (customers).",
    tip: "Starred selling point in your notes—vital for CAD, software, and historic GIS layers."
  },
  "base": {
    term: "BASE (NoSQL)",
    topic: "Data Models",
    def: "Basic Availability, Soft-State, Eventual Consistency—a distributed model prioritising uptime and horizontal scale over instant strict consistency.",
    tip: "Directly contrast with ACID in RDBMS vs NoSQL comparisons."
  },
  "encapsulation": {
    term: "Encapsulation",
    topic: "Data Models",
    def: "Bundling an object's data (attributes) and behaviour (methods) together inside one unit while hiding internal implementation.",
    tip: "Key OO strength—though in OODBMS, query optimisation can compromise encapsulation."
  }
};
