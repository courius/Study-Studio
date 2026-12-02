/* ==========================================================================
   WORLD 1 DATA: Transaction Management Strategy (Dr. Gaye Kiely Framework)
   Clear, plain-English feedback, bulleted Benefits & Drawbacks per option,
   and realistic 45-minute exam model answers (Report & Discuss formats).
   ========================================================================== */

window.IS2206_TM = {
  treeNodes: [
    { id: "schedule_q", label: ["Schedule?"], x: 64, y: 185, r: 44, type: "decision" },
    { id: "serial", label: ["Serial"], x: 188, y: 74, r: 40, type: "option", note: "Slow, safe.", noteX: 238, noteY: 56 },
    { id: "serialisable", label: ["Serialisable"], x: 206, y: 185, r: 45, type: "highlight", note: "Safe & relatively fast", noteX: 258, noteY: 162 },
    { id: "non_serial", label: ["Non-", "Serial"], x: 188, y: 292, r: 40, type: "option", note: "Fast, volatile.", noteX: 68, noteY: 326 },
    { id: "cc_q", label: ["Concurrency", "Control", "Technique?"], x: 318, y: 292, r: 49, type: "decision" },
    { id: "pessimistic", label: ["Pessimistic"], x: 436, y: 205, r: 44, type: "option", note: "Proactive", noteX: 486, noteY: 212 },
    { id: "optimistic", label: ["Optimistic"], x: 436, y: 374, r: 43, type: "option", note: "Reactive", noteX: 478, noteY: 332 },
    { id: "locking_q", label: ["Locking?"], x: 556, y: 138, r: 42, type: "decision", note: "Safe, vulnerable if applied poorly", noteX: 426, noteY: 86 },
    { id: "loose_2pl", label: ["Loose 2PL"], x: 686, y: 54, r: 39, type: "option" },
    { id: "strict_2pl", label: ["Strict 2PL"], x: 686, y: 138, r: 39, type: "option" },
    { id: "rigorous_2pl", label: ["Rigorous", "2PL"], x: 686, y: 222, r: 39, type: "option" },
    { id: "timestamping", label: ["Time", "stamping"], x: 568, y: 278, r: 42, type: "option", note: "Faster, recovery issues", noteX: 622, noteY: 304 },
    { id: "opt_rvc", label: ["Read,", "Validate,", "Commit /", "Rollback"], x: 642, y: 382, r: 52, type: "terminal" },
    { id: "commit_rb", label: ["Commit /", "Rollback"], x: 832, y: 205, r: 46, type: "terminal" }
  ],

  treeEdges: [
    { from: "schedule_q", to: "serial", d: "M 88 148 Q 112 90 148 78" },
    { from: "schedule_q", to: "serialisable", d: "M 108 185 L 161 185" },
    { from: "schedule_q", to: "non_serial", d: "M 88 222 Q 112 280 148 289" },
    { from: "non_serial", to: "cc_q", d: "M 228 292 L 269 292" },
    { from: "cc_q", to: "pessimistic", d: "M 354 257 Q 378 222 394 212" },
    { from: "cc_q", to: "optimistic", d: "M 354 328 Q 378 364 394 372" },
    { from: "pessimistic", to: "locking_q", d: "M 468 174 Q 490 146 514 140" },
    { from: "pessimistic", to: "timestamping", d: "M 469 233 Q 496 268 526 276" },
    { from: "locking_q", to: "loose_2pl", d: "M 582 104 Q 608 60 647 55" },
    { from: "locking_q", to: "strict_2pl", d: "M 598 138 L 647 138" },
    { from: "locking_q", to: "rigorous_2pl", d: "M 582 172 Q 608 216 647 221" },
    { from: "loose_2pl", to: "commit_rb", d: "M 725 56 Q 802 74 828 159" },
    { from: "strict_2pl", to: "commit_rb", d: "M 725 140 Q 780 150 798 172" },
    { from: "rigorous_2pl", to: "commit_rb", d: "M 725 220 L 786 210" },
    { from: "timestamping", to: "commit_rb", d: "M 610 278 Q 752 278 808 243" },
    { from: "optimistic", to: "opt_rvc", d: "M 479 376 L 590 381" },
    { from: "timestamping", to: "opt_rvc", d: "M 594 312 Q 610 326 620 334", dotted: true },
    { from: "opt_rvc", to: "timestamping", d: "M 594 362 Q 564 348 560 320", dotted: true }
  ],

  cases: [
    {
      id: "tm-2022-q3",
      tag: "Exam 2022/23 Q3",
      difficulty: "Core Exam Q1",
      title: "500-User Mission-Critical Enterprise App",
      source: "IS2206 Winter 2022/23 Q3 & 101126.pdf Slide 11",
      segments: [
        { text: "A new database application must support over " },
        { text: "500 concurrent users", clueId: "c1", scope: false },
        { text: ". The application data is critical to the successful operation of the entire organisation. As such, " },
        { text: "safety is prioritised over speed of access", clueId: "c2", scope: false },
        { text: ". In addition, " },
        { text: "data backup will be expensive", clueId: "c3", scope: false },
        { text: " so there is a requirement to " },
        { text: "minimise operation and communication costs", clueId: "c4", scope: false },
        { text: ". Given this context, discuss the optimal choices that can be made for a transaction management strategy (" },
        { text: "scheduling, concurrency control, and recovery", clueId: "c5", scope: true },
        { text: ") to support this application." }
      ],
      clues: {
        c1: { title: "500 Concurrent Users", signal: "Too many users for a Serial schedule -> need a Non-Serial (Serialisable) schedule." },
        c2: { title: "Safety > Speed", signal: "Needs proactive protection -> Pessimistic Locking using Rigorous 2PL (or Strict 2PL)." },
        c3: { title: "Backup is Expensive", signal: "Avoid frequent full backups -> use Incremental Backups + periodic complete backups." },
        c4: { title: "Minimise Costs", signal: "Balance checkpoint frequency and prevent costly restarts/rollbacks." },
        c5: { title: "Required Sections", signal: "Cover all 3 pillars explicitly: Scheduling, Concurrency Control, and Recovery." }
      },
      steps: [
        {
          id: "schedule",
          prompt: "How should transactions from 500 concurrent users be scheduled?",
          highlightNodes: ["schedule_q"],
          availableNodes: ["serial", "non_serial", "serialisable"],
          options: [
            {
              value: "non_serial",
              label: "Non-Serial (Serialisable) Schedule",
              sub: "Overlap operations from multiple users while keeping the final result safe.",
              quality: "optimal",
              treeMark: ["non_serial", "serialisable", "cc_q"],
              feedback: "With 500 users online at once, transactions must overlap so users are not stuck waiting in a queue.",
              pros: [
                "Supports 500+ concurrent users without severe bottlenecks",
                "Serialisability guarantees the same consistent result as running one-by-one"
              ],
              cons: [
                "Needs concurrency control to stop users overwriting each other's work"
              ]
            },
            {
              value: "serial",
              label: "Serial Schedule",
              sub: "Run one full transaction at a time with zero overlap.",
              quality: "wrong",
              treeMark: ["serial"],
              feedback: "Serial scheduling is safe, but making 499 users wait behind every single query makes an enterprise app unusable.",
              pros: [
                "Zero chance of concurrency conflicts"
              ],
              cons: [
                "Extremely slow for 500 concurrent users",
                "Causes severe queues and timeouts"
              ]
            }
          ]
        },
        {
          id: "cc_approach",
          prompt: "Data is mission-critical and safety beats speed. Which concurrency control approach fits?",
          highlightNodes: ["cc_q"],
          availableNodes: ["pessimistic", "optimistic"],
          options: [
            {
              value: "pessimistic",
              label: "Pessimistic (Proactive)",
              sub: "Assume conflicts will happen and block them before changes occur.",
              quality: "optimal",
              treeMark: ["pessimistic", "locking_q"],
              feedback: "Because safety is the top priority across 500 users, preventing conflicts upfront is far safer than fixing them after.",
              pros: [
                "Stops Lost Updates and Dirty Reads before they happen",
                "Avoids wasted work from late rollbacks under heavy load"
              ],
              cons: [
                "Slight speed overhead from managing locks or wait queues"
              ]
            },
            {
              value: "optimistic",
              label: "Optimistic (Reactive)",
              sub: "Allow lock-free edits, then check for conflicts right before saving.",
              quality: "wrong",
              treeMark: ["optimistic", "opt_rvc"],
              feedback: "Optimistic assumes conflicts are rare. With 500 users on critical data, late rollbacks happen often and drive up operation costs.",
              pros: [
                "Fast when almost everyone is only reading"
              ],
              cons: [
                "High rollback and restart rate when many users write",
                "Poor match when safety is prioritised over speed"
              ]
            }
          ]
        },
        {
          id: "pess_mech",
          prompt: "Under Pessimistic control, should we use Locking or Time Stamping as our main method?",
          highlightNodes: ["pessimistic"],
          availableNodes: ["locking_q", "timestamping"],
          options: [
            {
              value: "locking",
              label: "Locking (Two-Phase Locking)",
              sub: "Grant shared (read) and exclusive (write) locks on data items.",
              quality: "optimal",
              treeMark: ["locking_q"],
              feedback: "Locking is the safest primary method for critical data, provided we pick a strict 2PL protocol and handle deadlocks.",
              pros: [
                "Strong protection against conflicting reads and writes",
                "Cleaner recovery behaviour than timestamping"
              ],
              cons: [
                "Can cause deadlocks if not managed",
                "Unsafe if locks are released too early (Loose 2PL)"
              ]
            },
            {
              value: "timestamping",
              label: "Time Stamping (primary method)",
              sub: "Order transactions by start time and restart conflicting ones.",
              quality: "wrong",
              treeMark: ["timestamping"],
              feedback: "Timestamping avoids deadlocks, but Dr. Kiely notes it is vulnerable to recovery issues and repeated restarts.",
              pros: [
                "Deadlock-free and relatively fast"
              ],
              cons: [
                "Vulnerable to recovery issues",
                "Frequent restarts raise operation and communication costs"
              ]
            }
          ]
        },
        {
          id: "lock_2pl",
          prompt: "Which Two-Phase Locking (2PL) level fits 'safety prioritised over speed'?",
          highlightNodes: ["locking_q"],
          availableNodes: ["loose_2pl", "strict_2pl", "rigorous_2pl"],
          options: [
            {
              value: "rigorous_2pl",
              label: "Rigorous 2PL",
              sub: "Hold ALL locks (read and write) until the transaction commits or aborts.",
              quality: "optimal",
              treeMark: ["rigorous_2pl", "commit_rb"],
              feedback: "Rigorous 2PL gives maximum safety. Since the prompt puts safety ahead of speed, holding every lock until commit is the cleanest fit.",
              pros: [
                "Eliminates cascading rollbacks completely",
                "Maximum safety and strict serialisability order"
              ],
              cons: [
                "Slightly slower than Strict 2PL because read locks stay held longer"
              ]
            },
            {
              value: "strict_2pl",
              label: "Strict 2PL",
              sub: "Hold WRITE locks until commit, but release READ locks when done.",
              quality: "acceptable",
              treeMark: ["strict_2pl", "commit_rb"],
              feedback: "Strict 2PL is also a solid exam answer—it stops cascading rollbacks while letting reads move faster. Compare it against Rigorous 2PL in your answer.",
              pros: [
                "Prevents cascading rollbacks by holding write locks until commit",
                "Better read speed than Rigorous 2PL"
              ],
              cons: [
                "Slightly less conservative than Rigorous 2PL if safety is absolute"
              ]
            },
            {
              value: "loose_2pl",
              label: "Loose 2PL",
              sub: "Release locks early as soon as each step finishes using an item.",
              quality: "wrong",
              treeMark: ["loose_2pl"],
              feedback: "Releasing write locks before commit lets other users read uncommitted data. If the first transaction fails, it triggers a Cascading Rollback.",
              pros: [
                "Faster short-term lock turnover"
              ],
              cons: [
                "Causes Uncommitted Dependencies and Cascading Rollbacks",
                "Unacceptable for mission-critical organisation data"
              ]
            }
          ]
        },
        {
          id: "gran_deadlock",
          prompt: "Locking can block users or cause deadlocks. How should we set lock size and deadlock handling?",
          highlightNodes: ["rigorous_2pl", "strict_2pl"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "fine_waitdie",
              label: "Fine Granularity (Row-level) + Intention Locks + Deadlock Prevention / Detection",
              sub: "Lock individual records instead of whole tables; break deadlocks via Wait-Die/Wound-Wait or a Wait-For Graph.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Row-level locks let 500 users edit different records at once, while Wait-Die / Wound-Wait (or a Wait-For Graph) keeps deadlocks from freezing the system.",
              pros: [
                "High concurrency across 500 users (edits on Row A don't block Row B)",
                "Intention locks cut lock-checking overhead",
                "Timestamps (Wait-Die / Wound-Wait) or Wait-For Graphs resolve deadlocks cleanly"
              ],
              cons: [
                "More lock entries to track than coarse table locks"
              ]
            },
            {
              value: "coarse_timeout",
              label: "Whole-Database Locks + Short Timeouts",
              sub: "Lock the whole database per transaction and abort slow requests.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "Locking the entire database turns 500 users back into a Serial queue, and timeouts can wrongly abort healthy transactions.",
              pros: [
                "Very simple for the DBMS to administer"
              ],
              cons: [
                "Blocks all 499 other users on every write",
                "Timeouts waste resources restarting non-deadlocked transactions"
              ]
            }
          ]
        },
        {
          id: "recovery",
          prompt: "Backup is expensive and operation/communication costs must stay low. Pick the best recovery plan.",
          highlightNodes: ["commit_rb"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "inc_log_cp",
              label: "Incremental Backups + Periodic Full Backups + Transaction Log + Balanced Checkpointing",
              sub: "Back up only recent changes daily, log before/after values, and sync disk at tuned checkpoints.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Incremental backups save money and network bandwidth, while the Transaction Log and Checkpointing let the DBMS Undo or Redo any crash safely.",
              pros: [
                "Cuts backup storage and communication costs (only changed data sent)",
                "Transaction Log supports Undo (before commit) and Redo (after commit)",
                "Tuned Checkpointing balances fast recovery against low runtime cost"
              ],
              cons: [
                "Full disaster restore takes slightly longer than restoring a single full backup"
              ]
            },
            {
              value: "continuous_full",
              label: "Hourly Full Remote Backups without Checkpointing",
              sub: "Copy the entire database over the network every hour.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "Copying the entire database every hour violates the prompt's cost constraint and still loses up to an hour of committed transactions.",
              pros: [
                "Simple one-file restore"
              ],
              cons: [
                "Very high operation and communication costs",
                "Loses committed work between hourly backups without logs"
              ]
            }
          ]
        }
      ],
      reportBlueprint: {
        intro: "Mission-critical enterprise app with 500+ concurrent users; safety outweighs speed; backup, operation, and communication costs must stay low.",
        scheduling: [
          "Recommend Non-Serial (Serialisable) schedule: Serial is too slow for 500 users, while Serialisability keeps interleaved results safe."
        ],
        concurrency: [
          "Recommend Pessimistic Locking using Rigorous 2PL (holds all locks until commit; mention Strict 2PL as faster alternative).",
          "Use Fine (record-level) Granularity with Intention Locks + Deadlock Prevention (Wait-Die / Wound-Wait) or Wait-For Graph detection."
        ],
        recovery: [
          "Combine Incremental Backups + Periodic Complete Backups (cuts cost), Transaction Logs (before/after images), and tuned Checkpointing (Undo/Redo)."
        ],
        conclusion: [
          "Summarise strategy + ask client about READ:WRITE ratio, transaction duration, and acceptable downtime (RTO)."
        ],
        keywords: ["Serialisable", "Non-Serial Schedule", "Pessimistic", "Rigorous 2PL", "Strict 2PL", "Cascading Rollback", "Granularity", "Intention Locks", "Wait-Die", "Wound-Wait", "Wait-For Graph", "Incremental Backup", "Transaction Log", "Checkpointing", "Redo", "Undo", "ACID"]
      },
      sampleAnswers: {
        report: {
          label: "Report Format (Dr. Kiely's Slide 5 Style)",
          timeBudget: "45 min (~5m Intro · ~8m Scheduling · ~16m Concurrency · ~11m Recovery · ~5m Conclusion)",
          blocks: [
            {
              heading: "1. Introduction (~5 mins)",
              type: "para",
              text: "This report outlines an optimal transaction management strategy for a mission-critical enterprise database supporting over 500 concurrent users. Because the data is vital to organisation-wide operations, data safety is prioritised over speed of access, while backup, operation, and communication costs must be minimised. The strategy below addresses three areas: Scheduling, Concurrency Control, and Recovery."
            },
            {
              heading: "2. Scheduling (~8 mins)",
              type: "bullets",
              items: [
                "Definition: A transaction schedule orders the read and write operations of concurrent transactions.",
                "Options considered: A Serial schedule runs one full transaction at a time (safe, zero conflicts, but far too slow for 500+ users). A Non-Serial schedule interleaves operations for speed, but is vulnerable to conflicts if unmanaged.",
                "Recommendation: Implement a Non-Serial, Serialisable schedule. Interleaving is essential to support 500 concurrent users without severe bottlenecks, while serialisability ensures the final database state matches a safe serial execution."
              ]
            },
            {
              heading: "3. Concurrency Control (~16 mins)",
              type: "bullets",
              items: [
                "Why it matters: Unmanaged concurrent transactions cause three key anomalies—Lost Updates (one write overwrites another), Uncommitted Dependencies (reading rolled-back data), and Inconsistent Analysis (reading mid-transfer values).",
                "Approach (Pessimistic vs Optimistic): Optimistic control assumes conflicts are rare and checks only at commit time; under 500 users this risks frequent rollbacks and higher operation costs. A proactive Pessimistic approach is recommended because safety outweighs speed.",
                "Method (Locking vs Timestamping): Timestamping is faster and deadlock-free, but is vulnerable to recovery issues and repeated restarts. Locking is therefore chosen as the primary mechanism, using Shared (Read) and Exclusive (Write) locks.",
                "Protocol (Rigorous 2PL): Loose 2PL releases locks early and risks Cascading Rollbacks. Rigorous 2PL is recommended because it holds all read and write locks until commit or abort, giving maximum safety (Strict 2PL—holding only write locks until commit—is a strong secondary option if read speed later becomes a concern).",
                "Granularity & Deadlocks: Apply fine (record/row-level) granularity with Intention Locks so 500 users do not block entire tables. Because locking can cause deadlocks, pair locking with timestamp-based Deadlock Prevention (Wait-Die or Wound-Wait) or periodic Wait-For Graph (WFG) detection."
              ]
            },
            {
              heading: "4. Recovery (~11 mins)",
              type: "bullets",
              items: [
                "Why it matters: Databases face six failure sources—human error, computer crime, physical disaster, media failure, application errors, and systemic failure. A transaction is the basic ACID recovery unit.",
                "Cost-Aware Backups: Because backups are expensive and communication costs must be minimised, run periodic Complete offline backups (e.g. weekly) combined with frequent Incremental Backups (capturing only changed data) instead of costly daily full copies.",
                "Transaction Log File: Maintain a log recording each transaction ID, operations, affected items, and before/after images. If the database is corrupted, the log performs Undo (rollback); if utterly destroyed, the DBMS restores the latest backup and uses the log to Redo (rollforward) committed transactions.",
                "Checkpointing: Periodically synchronise memory and disk in three steps—commit log records to disk, write modified buffer blocks to disk, and record the checkpoint. Tune checkpoint intervals carefully to balance fast recovery against low operation costs."
              ]
            },
            {
              heading: "5. Conclusion & Knowledge Gaps (~5 mins)",
              type: "bullets",
              items: [
                "Summary: The optimal strategy combines a Serialisable Non-Serial schedule, Pessimistic Rigorous 2PL (row-level granularity with Wait-Die/Wound-Wait or WFG deadlock handling), and Incremental + Periodic Full Backups supported by Transaction Logs and tuned Checkpointing.",
                "Clarifying questions for the client: To refine this further, I would ask (1) What is the READ-to-WRITE ratio? (2) Are transactions mostly short or long-lived (needing nested sub-transactions)? (3) What is the maximum acceptable recovery downtime (RTO)?"
              ]
            }
          ]
        },
        discuss: {
          label: "Discuss Format (Short-Essay Paragraphs)",
          timeBudget: "45 min (~5 short structured paragraphs, ~480 words)",
          blocks: [
            {
              heading: "Paragraph 1 — Context & Scheduling (~8 mins)",
              type: "para",
              text: "Supporting over 500 concurrent users on mission-critical enterprise data requires balancing usability, strict safety, and low operational cost across scheduling, concurrency control, and recovery. For scheduling, a pure Serial schedule executes one transaction at a time and eliminates interference, but it would cause unacceptable queues for 500 simultaneous users. Conversely, an unmanaged Non-Serial schedule is fast yet volatile. The optimal choice is therefore a Non-Serial, Serialisable schedule, which interleaves operations to maintain throughput while guaranteeing an end result identical to a safe serial execution."
            },
            {
              heading: "Paragraph 2 — Concurrency Control Approach & Locking (~12 mins)",
              type: "para",
              text: "To preserve serialisability and prevent concurrency anomalies—specifically Lost Updates, Uncommitted Dependencies, and Inconsistent Analysis—the DBMS must enforce concurrency control. While an Optimistic (reactive) approach works well when conflicts are rare, checking only at commit time risks costly rollbacks and restarts across 500 users. Because safety is explicitly prioritised over speed, a proactive Pessimistic approach is superior. Between Timestamping and Locking, Locking is preferable as the primary mechanism because Timestamping is vulnerable to recovery issues and repeated restarts."
            },
            {
              heading: "Paragraph 3 — 2PL Strictness, Granularity & Deadlocks (~10 mins)",
              type: "para",
              text: "Within Two-Phase Locking (2PL), Loose 2PL must be avoided because releasing write locks early leads to Cascading Rollbacks if an earlier transaction aborts. Rigorous 2PL is the optimal protocol here because it holds both read and write locks until commit, delivering maximum safety (though Strict 2PL, which releases read locks early, could be considered if read performance later becomes a bottleneck). To keep 500 users productive without table-wide stalls, fine record-level granularity with Intention Locks should be applied, paired with timestamp-driven Deadlock Prevention (Wait-Die or Wound-Wait) or periodic Wait-For Graph detection."
            },
            {
              heading: "Paragraph 4 — Cost-Conscious Recovery (~10 mins)",
              type: "para",
              text: "Even with strong concurrency control, primary and secondary storage remain vulnerable to human error, crime, media failure, and physical disasters. All recovery rests on three DBMS pillars: offline backups, a Transaction Log File (storing transaction IDs, operations, and before/after images), and Checkpointing (committing log records, flushing modified buffer blocks to disk, and recording the checkpoint). Because data backup is expensive and operation and communication costs must be minimised, the organisation should pair infrequent Complete backups with regular Incremental Backups so only changed data is transferred. On failure before commit, the log performs Undo (rollback); on failure after commit but before disk write, it performs Redo (rollforward)."
            },
            {
              heading: "Paragraph 5 — Conclusion & Remaining Questions (~5 mins)",
              type: "para",
              text: "In summary, combining a Serialisable Non-Serial schedule, Pessimistic Rigorous 2PL with fine granularity and deadlock handling, and Incremental/Log/Checkpoint recovery directly satisfies the organisation's safety and cost goals. Before final deployment, confirming the exact READ-to-WRITE ratio, typical transaction length, and required recovery time would allow fine-tuning of checkpoint intervals and lock protocols."
            }
          ]
        }
      }
    },

    {
      id: "tm-it-consultancy",
      tag: "Lecturer Class Case",
      difficulty: "Exact Slide Case",
      title: "Global IT Consultancy Project Management",
      source: "051126.pdf Slide 13 & Your Handwritten Notes (IS2206.pdf p.21)",
      segments: [
        { text: "An IT Consultancy with " },
        { text: "350+ employees across global offices (Dublin, Mexico City, San Diego, Edinburgh, Sydney)", clueId: "c1", scope: false },
        { text: " is launching a relational project management database (Employee, Project, Allocation, Skill, Client). Potentially all employees are users, with " },
        { text: "moderate likelihood of concurrent users", clueId: "c2", scope: false },
        { text: ". Workload shows a " },
        { text: "high number of READ transactions and a small number of WRITE transactions", clueId: "c3", scope: false },
        { text: ". Six Technical Support staff have " },
        { text: "ADMIN status", clueId: "c4", scope: false },
        { text: ". Formulate the optimal " },
        { text: "schedule, concurrency control, locking/timestamping, and recovery strategy", clueId: "c5", scope: true },
        { text: "." }
      ],
      clues: {
        c1: { title: "350+ Global Staff (5 Time Zones)", signal: "24/7 usage across time zones -> needs Non-Serial (Serialisable) & online backups." },
        c2: { title: "Moderate Concurrency", signal: "Multiple users active at once, but contention is not extreme." },
        c3: { title: "High READ, Small WRITE", signal: "Reads never conflict with reads -> Strict 2PL frees read locks early (Optimistic also viable)." },
        c4: { title: "6 Admin Staff", signal: "Admin schema updates need exclusive locks, strict access rules, and logging." },
        c5: { title: "Class Red-Note Rule", signal: "Timestamping alone? NO. Locking + Timestamps together? YES (timestamps resolve deadlocks)." }
      },
      steps: [
        {
          id: "schedule",
          prompt: "350+ staff across 5 global time zones. Which schedule should we pick?",
          highlightNodes: ["schedule_q"],
          availableNodes: ["serial", "non_serial", "serialisable"],
          options: [
            {
              value: "non_serial",
              label: "Non-Serial (Serialisable) Schedule",
              sub: "Allow global staff to run overlapping reads and updates safely.",
              quality: "optimal",
              treeMark: ["non_serial", "serialisable", "cc_q"],
              feedback: "With 350+ global users and moderate concurrency, Non-Serial (Serialisable) keeps response times fast without risking bad data.",
              pros: [
                "Staff in Sydney do not wait behind a report running in Dublin",
                "Preserves serial-equivalent consistency"
              ],
              cons: [
                "Requires a concurrency control method"
              ]
            },
            {
              value: "serial",
              label: "Serial Schedule",
              sub: "Process one global user at a time.",
              quality: "wrong",
              treeMark: ["serial"],
              feedback: "Even with moderate concurrency, queuing global offices one-by-one is far too slow.",
              pros: [
                "No risk of conflicts"
              ],
              cons: [
                "Poor usability for 350+ employees across five offices"
              ]
            }
          ]
        },
        {
          id: "cc_approach",
          prompt: "High READs, small WRITEs, moderate concurrency. Optimistic or Pessimistic?",
          highlightNodes: ["cc_q"],
          availableNodes: ["pessimistic", "optimistic"],
          options: [
            {
              value: "pessimistic",
              label: "Pessimistic (Proactive) — leading to Strict 2PL",
              sub: "Protect project allocation writes while letting read locks release quickly.",
              quality: "optimal",
              treeMark: ["pessimistic", "locking_q"],
              feedback: "This matches Dr. Kiely's class walkthrough (where Strict 2PL was highlighted). It keeps client/project allocations safe while staying fast for readers.",
              pros: [
                "Prevents conflicting edits to project allocations and billing",
                "Shared read locks allow many staff to view records simultaneously"
              ],
              cons: [
                "Slightly more lock overhead than Optimistic"
              ]
            },
            {
              value: "optimistic",
              label: "Optimistic (Reactive)",
              sub: "Low write rate means rare conflicts; validate just before saving.",
              quality: "acceptable",
              treeMark: ["optimistic", "opt_rvc"],
              feedback: "Also defensible in an exam because writes are small and concurrency is moderate. Let's continue through Strict 2PL so you master the class solution too.",
              pros: [
                "Zero locking overhead for the large volume of READ queries"
              ],
              cons: [
                "If two managers assign the same consultant simultaneously, one loses work at commit"
              ]
            }
          ]
        },
        {
          id: "pess_mech",
          prompt: "Class Slide Question: Should Timestamping be used as the main concurrency control method?",
          highlightNodes: ["pessimistic"],
          availableNodes: ["locking_q", "timestamping"],
          options: [
            {
              value: "locking",
              label: "Use Locking (NO to Timestamping as primary CC)",
              sub: "Use shared read locks for browsing and exclusive locks for updates.",
              quality: "optimal",
              treeMark: ["locking_q"],
              feedback: "Matches your red 'NO' class note! Locking handles high-READ traffic smoothly with shared locks and avoids timestamping's recovery flaws.",
              pros: [
                "Multiple staff can read the same project simultaneously via shared locks",
                "Avoids timestamping's recovery vulnerabilities"
              ],
              cons: [
                "Must still guard against deadlocks"
              ]
            },
            {
              value: "timestamping",
              label: "Use Timestamping as primary CC",
              sub: "Restart older read queries whenever a younger write touches the table.",
              quality: "wrong",
              treeMark: ["timestamping"],
              feedback: "Remember your red 'NO' annotation on slide 13—timestamping risks recovery issues and forces long read reports to keep restarting.",
              pros: [
                "No deadlocks"
              ],
              cons: [
                "Vulnerable to recovery issues",
                "Younger writes force older read reports to roll back and restart"
              ]
            }
          ]
        },
        {
          id: "lock_2pl",
          prompt: "Highlighted in class: Loose, Strict, or Rigorous 2PL?",
          highlightNodes: ["locking_q"],
          availableNodes: ["loose_2pl", "strict_2pl", "rigorous_2pl"],
          options: [
            {
              value: "strict_2pl",
              label: "Strict 2PL",
              sub: "Hold WRITE locks until commit; release READ locks as soon as finished.",
              quality: "optimal",
              treeMark: ["strict_2pl", "commit_rb"],
              feedback: "Strict 2PL is the sweet spot for high READ / low WRITE: it stops cascading rollbacks on writes while freeing read locks early for speed.",
              pros: [
                "Prevents cascading rollbacks on all WRITE transactions",
                "Releases READ locks early—ideal for high-READ workloads"
              ],
              cons: [
                "Slightly more complex than Loose 2PL"
              ]
            },
            {
              value: "rigorous_2pl",
              label: "Rigorous 2PL",
              sub: "Hold both read and write locks until commit.",
              quality: "acceptable",
              treeMark: ["rigorous_2pl", "commit_rb"],
              feedback: "Safe, but holding read locks until commit slows down a read-heavy system more than necessary.",
              pros: [
                "Maximum safety"
              ],
              cons: [
                "Holds read locks longer than needed when reads dominate"
              ]
            },
            {
              value: "loose_2pl",
              label: "Loose 2PL",
              sub: "Release write locks before commit.",
              quality: "wrong",
              treeMark: ["loose_2pl"],
              feedback: "Releasing write locks early risks cascading rollbacks if a transaction fails.",
              pros: [
                "Frees locks fastest"
              ],
              cons: [
                "Allows dirty reads and cascading rollbacks"
              ]
            }
          ]
        },
        {
          id: "combo_q",
          prompt: "Class Slide Trick Question: Should BOTH Timestamping AND Locking be used together?",
          highlightNodes: ["strict_2pl", "timestamping"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "yes_deadlock",
              label: "YES — Locking for concurrency + Timestamps for Deadlock Prevention",
              sub: "Attach a start timestamp to each transaction so Wait-Die / Wound-Wait can resolve deadlocks.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Matches your red 'YES' note and 051126 Slide 11: Locking controls concurrency, while Timestamps decide which transaction waits or aborts if a deadlock forms.",
              pros: [
                "Combines safe Strict 2PL with clean Wait-Die / Wound-Wait deadlock prevention",
                "No frozen transactions waiting indefinitely"
              ],
              cons: [
                "Minor overhead assigning start timestamps at Begin_Transaction"
              ]
            },
            {
              value: "no_never",
              label: "NO — Locking and Timestamps can never work together",
              sub: "A DBMS can only ever use one of them.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "They don't run as two competing concurrency engines, but DBMSs routinely pair Locking with Timestamps specifically to break deadlocks.",
              pros: [],
              cons: [
                "Misses the key Wait-Die / Wound-Wait link taught on 051126 Slides 8 & 11"
              ]
            }
          ]
        },
        {
          id: "recovery",
          prompt: "Offices span Dublin to Sydney (24/7 active hours). Pick the recovery plan.",
          highlightNodes: ["commit_rb"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "global_recovery",
              label: "Online Incremental Backups + Scheduled Complete Backups + Transaction Logs + Checkpointing",
              sub: "Back up continuously without shutting down global offices; managed by the 6 Admins.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Because one office is always awake, online incremental backups, logs, and checkpoints protect 24/7 work with zero forced downtime.",
              pros: [
                "No global shutdown needed across five time zones",
                "Logs and checkpoints support rapid Undo/Redo after any crash"
              ],
              cons: [
                "Requires clear admin governance across the 6 Technical Support staff"
              ]
            },
            {
              value: "manual_friday",
              label: "Take the database offline every night at 2 AM Dublin time",
              sub: "Shut down for manual full backups with no transaction logs.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "2 AM in Dublin is peak afternoon in Sydney (1 PM) and workday in San Diego—and skipping logs loses a full day's updates on crash.",
              pros: [
                "Simple manual process"
              ],
              cons: [
                "Locks out Sydney and Americas offices during working hours",
                "High data loss risk without transaction logs"
              ]
            }
          ]
        }
      ],
      reportBlueprint: {
        intro: "Global IT consultancy (350+ staff, 5 time zones), relational PM system, moderate concurrency, high READ / low WRITE, 6 Tech Support Admins.",
        scheduling: [
          "Non-Serial (Serialisable) schedule for 24/7 global access without queues."
        ],
        concurrency: [
          "Recommend Pessimistic Locking with Strict 2PL (holds write locks till commit, releases read locks early for high-READ workload; note Optimistic as viable alternative).",
          "NO to Timestamping as primary CC, YES to pairing Timestamps with Locking for Deadlock Prevention (Wait-Die / Wound-Wait)."
        ],
        recovery: [
          "Online Incremental + Periodic Full Backups, Transaction Log, Checkpointing—managed by the 6 Admins with strict DCL permissions."
        ],
        conclusion: [
          "Summarise strategy + ask about Admin DDL maintenance windows and regional read-replicas."
        ],
        keywords: ["Serialisable", "High READ / Low WRITE", "Shared Lock", "Exclusive Lock", "Strict 2PL", "Wait-Die", "Wound-Wait", "Transaction Log", "Checkpointing", "Incremental Backup"]
      },
      sampleAnswers: {
        report: {
          label: "Report Format (45-Minute Model Answer)",
          timeBudget: "45 min · Structured headings & bullets",
          blocks: [
            {
              heading: "1. Introduction (~5 mins)",
              type: "para",
              text: "This report recommends a transaction management strategy for a global IT consultancy's new relational project management database serving 350+ staff across Dublin, Mexico City, San Diego, Edinburgh, and Sydney. Because concurrency is moderate and traffic is dominated by READ operations with relatively few WRITE operations, the strategy balances strong data accuracy with responsive global access across Scheduling, Concurrency Control, and Recovery."
            },
            {
              heading: "2. Scheduling (~8 mins)",
              type: "bullets",
              items: [
                "A Serial schedule executes one transaction at a time—safe, but unsuitable for 350+ users operating globally.",
                "Recommendation: Use a Non-Serial, Serialisable schedule so employees in multiple offices can query projects and skills concurrently while preserving serial-equivalent consistency."
              ]
            },
            {
              heading: "3. Concurrency Control (~17 mins)",
              type: "bullets",
              items: [
                "Approach: While Optimistic control is viable due to the low WRITE ratio, a proactive Pessimistic Locking approach is recommended to guarantee accurate project allocations and client billing without wasted commit-time restarts.",
                "Locking Protocol (Strict 2PL): Loose 2PL risks Cascading Rollbacks; Rigorous 2PL holds read locks longer than necessary. Strict 2PL is optimal here—it holds Exclusive Write locks until commit (preventing cascading rollbacks) while releasing Shared Read locks immediately once a read finishes, matching the high-READ workload.",
                "Role of Timestamping: Timestamping should NOT be used as the primary concurrency control method because it is vulnerable to recovery issues and restarts. However, Locking and Timestamping SHOULD be combined so transaction timestamps drive Deadlock Prevention (Wait-Die or Wound-Wait) alongside fine record-level granularity."
              ]
            },
            {
              heading: "4. Recovery (~10 mins)",
              type: "bullets",
              items: [
                "Because the five offices span global time zones, there is no single overnight quiet window for offline shutdowns.",
                "Use automated online Incremental Backups paired with periodic Complete Backups, a continuous Transaction Log File (before/after images for Undo and Redo), and regular Checkpointing.",
                "Restrict schema-level DDL writes and backup controls to the 6 Technical Support Admins via DCL access controls."
              ]
            },
            {
              heading: "5. Conclusion & Gaps (~5 mins)",
              type: "bullets",
              items: [
                "Summary: Serialisable Non-Serial scheduling + Pessimistic Strict 2PL (row-level) + Timestamp Deadlock Prevention + 24/7 Incremental/Log/Checkpoint Recovery.",
                "Questions for the client: How often do Admins run schema changes, and what is the acceptable recovery time (RTO) if an office loses connectivity?"
              ]
            }
          ]
        }
      }
    },

    {
      id: "tm-airdublin",
      tag: "Exam 2023/24 Q2",
      difficulty: "Past Paper",
      title: "AirDublin Holidays Travel Booking Platform",
      source: "IS2206 Winter 2023/24 Q2",
      segments: [
        { text: "AirDublin Holidays operates worldwide across time zones with " },
        { text: "500 users online on average", clueId: "c1", scope: false },
        { text: ". Thousands of daily transactions split into " },
        { text: "70% READ operations (checking prices, vacancies, flight status)", clueId: "c2", scope: false },
        { text: " and " },
        { text: "30% WRITE operations (booking flights, hotels, modifying bookings)", clueId: "c3", scope: false },
        { text: " across Flight, Hotel, User, Bookings detail, and Offer tables. Recommend an optimal " },
        { text: "transaction management & concurrency control approach", clueId: "c4", scope: true },
        { text: "." }
      ],
      clues: {
        c1: { title: "500 Online Users Worldwide", signal: "High global traffic -> requires Non-Serial (Serialisable) scheduling." },
        c2: { title: "70% READ Operations", signal: "Majority reads allow parallel browsing -> Strict 2PL frees shared read locks early." },
        c3: { title: "30% WRITE Operations", signal: "30% writes is high enough for double-bookings (Lost Updates) -> use Pessimistic Locking." },
        c4: { title: "5 Distinct Tables", signal: "Row-level granularity ensures booking a hotel never locks the Flight table." }
      },
      steps: [
        {
          id: "schedule",
          prompt: "500 travellers browse and book worldwide at once. Pick the schedule.",
          highlightNodes: ["schedule_q"],
          availableNodes: ["serial", "non_serial", "serialisable"],
          options: [
            {
              value: "non_serial",
              label: "Non-Serial (Serialisable) Schedule",
              sub: "Interleave browse and booking requests safely across time zones.",
              quality: "optimal",
              treeMark: ["non_serial", "serialisable", "cc_q"],
              feedback: "A worldwide booking platform with 500 concurrent users must interleave transactions while keeping bookings consistent.",
              pros: [
                "Handles thousands of daily travel queries without queuing",
                "Maintains serial-equivalent booking accuracy"
              ],
              cons: [
                "Requires concurrency control to prevent double-bookings"
              ]
            },
            {
              value: "serial",
              label: "Serial Schedule",
              sub: "One traveller searches or books at a time.",
              quality: "wrong",
              treeMark: ["serial"],
              feedback: "Serial execution would freeze 499 shoppers every time one person checks hotel rooms.",
              pros: [
                "Simple and conflict-free"
              ],
              cons: [
                "Completely unusable for live e-commerce"
              ]
            }
          ]
        },
        {
          id: "cc_approach",
          prompt: "70% READs, but 30% WRITEs on limited seats and hotel rooms. Which approach?",
          highlightNodes: ["cc_q"],
          availableNodes: ["pessimistic", "optimistic"],
          options: [
            {
              value: "pessimistic",
              label: "Pessimistic (Proactive)",
              sub: "Lock seats/rooms proactively during booking writes to stop double-bookings.",
              quality: "optimal",
              treeMark: ["pessimistic", "locking_q"],
              feedback: "30% writes across 500 users creates high conflict risk on popular flights—Pessimistic prevents Lost Updates (double-booked seats).",
              pros: [
                "Stops two customers buying the last seat (Lost Update)",
                "Prevents showing uncommitted seat availability"
              ],
              cons: [
                "Brief lock waits during peak booking surges"
              ]
            },
            {
              value: "optimistic",
              label: "Optimistic (Reactive)",
              sub: "Check seat availability only after the user submits payment.",
              quality: "wrong",
              treeMark: ["optimistic", "opt_rvc"],
              feedback: "At 30% writes, too many travellers would complete checkout forms only to get rolled back at commit.",
              pros: [
                "Fast browsing for the 70% read traffic"
              ],
              cons: [
                "Frustrating failed checkouts and high rollback rate during peak sales"
              ]
            }
          ]
        },
        {
          id: "lock_2pl",
          prompt: "Balance 70% fast browsing READs with safe 30% booking WRITEs.",
          highlightNodes: ["locking_q"],
          availableNodes: ["loose_2pl", "strict_2pl", "rigorous_2pl"],
          options: [
            {
              value: "strict_2pl",
              label: "Strict 2PL + Row-Level Granularity",
              sub: "Hold exclusive WRITE locks until commit; release shared READ locks early.",
              quality: "optimal",
              treeMark: ["strict_2pl", "commit_rb"],
              feedback: "Strict 2PL protects every booking write while letting the 70% read searches run quickly, and row locks keep different flights independent.",
              pros: [
                "No cascading rollbacks on failed payments",
                "Fast read throughput for price and flight-status searches",
                "Row locks prevent Flight updates from blocking Hotel queries"
              ],
              cons: [
                "Needs deadlock handling across multi-table packages"
              ]
            },
            {
              value: "rigorous_2pl",
              label: "Rigorous 2PL",
              sub: "Hold read and write locks until transaction end.",
              quality: "acceptable",
              treeMark: ["rigorous_2pl", "commit_rb"],
              feedback: "Very safe, though holding shared read locks until transaction end slows down the 70% browse queries more than Strict 2PL.",
              pros: [
                "Maximum isolation"
              ],
              cons: [
                "Reduces speed for read-heavy travel searches"
              ]
            },
            {
              value: "loose_2pl",
              label: "Loose 2PL",
              sub: "Release write locks before payment commits.",
              quality: "wrong",
              treeMark: ["loose_2pl"],
              feedback: "If payment fails and rolls back, other travellers saw fake availability—causing cascading rollbacks.",
              pros: [
                "Quick lock release"
              ],
              cons: [
                "Creates Uncommitted Dependencies and Cascading Rollbacks"
              ]
            }
          ]
        },
        {
          id: "recovery",
          prompt: "Package bookings touch Flight + Hotel + Bookings tables. How do we handle deadlocks and crashes?",
          highlightNodes: ["commit_rb"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "acid_wfg",
              label: "Wait-For Graph (or Wait-Die) + ACID Logs, Checkpointing & Incremental Backups",
              sub: "Detect/prevent multi-table deadlocks and ensure all-or-nothing package bookings.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Package bookings can lock Flight then Hotel (or vice versa), risking deadlocks. WFG/Wait-Die breaks deadlocks, while logs and checkpoints guarantee ACID durability.",
              pros: [
                "Resolves cross-table booking deadlocks automatically",
                "Atomicity prevents paying for a flight when the hotel step fails",
                "Online incremental backups protect 24/7 global bookings"
              ],
              cons: [
                "Periodic WFG checks use small background CPU"
              ]
            },
            {
              value: "no_log",
              label: "Skip deadlock checks and rely on users refreshing",
              sub: "Omit logs and deadlock graphs to save CPU.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "Without deadlock handling bookings hang forever, and without logs crashes leave half-completed reservations.",
              pros: [],
              cons: [
                "Breaks ACID Atomicity and Durability",
                "Leaves customers double-charged or unbooked after crashes"
              ]
            }
          ]
        }
      ],
      reportBlueprint: {
        intro: "AirDublin Holidays: 500 concurrent global users, 70% READ / 30% WRITE across 5 booking tables.",
        scheduling: ["Non-Serial (Serialisable) schedule for worldwide concurrent browsing and booking."],
        concurrency: [
          "Pessimistic Locking using Strict 2PL (stops double-booking Lost Updates while keeping 70% reads fast).",
          "Record-level granularity + Intention Locks + Wait-For Graph / Wait-Die deadlock handling."
        ],
        recovery: ["ACID Logs (Undo/Redo), Checkpointing, and online Incremental + Periodic Full Backups."],
        conclusion: ["Reiterate strategy + ask about peak holiday surge traffic and external airline API timeouts."],
        keywords: ["Serialisable", "Lost Update", "Pessimistic", "Strict 2PL", "Shared Lock", "Exclusive Lock", "Granularity", "Wait-For Graph", "ACID", "Checkpointing"]
      },
      sampleAnswers: {
        report: {
          label: "Report Format (45-Minute Model Answer)",
          timeBudget: "45 min · Structured headings & bullets",
          blocks: [
            {
              heading: "1. Introduction (~5 mins)",
              type: "para",
              text: "AirDublin Holidays serves an average of 500 concurrent users worldwide across five core tables (Flight, Hotel, User, Bookings detail, Offer), with 70% READ and 30% WRITE transactions. This report recommends a transaction management strategy that prevents double-bookings while keeping search performance fast."
            },
            {
              heading: "2. Scheduling (~8 mins)",
              type: "bullets",
              items: [
                "A Serial schedule is impractical for 500 global users because every price check would queue behind active bookings.",
                "Recommendation: Adopt a Non-Serial, Serialisable schedule so reads and writes interleave concurrently while producing serial-equivalent results."
              ]
            },
            {
              heading: "3. Concurrency Control (~17 mins)",
              type: "bullets",
              items: [
                "Why Pessimistic beats Optimistic: Although 70% of traffic is READ, 30% WRITE on finite seats and hotel vacancies represents substantial conflict risk. Optimistic control would cause failed checkouts and Lost Updates (double-booked seats) at commit time.",
                "Protocol (Strict 2PL): Recommend Pessimistic Locking with Strict 2PL. Exclusive Write locks stay held until commit (preventing Uncommitted Dependencies and Cascading Rollbacks), while Shared Read locks are released as soon as a user finishes checking prices—optimising the 70% READ workload.",
                "Granularity & Deadlocks: Use fine record-level granularity with Intention Locks so updating one flight row never locks the whole Flight or Hotel table. Use Wait-For Graph detection (or Wait-Die timestamps) to break deadlocks when package bookings lock multiple tables."
              ]
            },
            {
              heading: "4. Recovery (~10 mins)",
              type: "bullets",
              items: [
                "Enforce full ACID Atomicity so a failed hotel booking rolls back the linked flight hold.",
                "Maintain a Transaction Log File (before/after images for Undo and Redo), regular Checkpointing, and online Incremental + Periodic Full Backups suited for 24/7 global operation."
              ]
            },
            {
              heading: "5. Conclusion (~5 mins)",
              type: "bullets",
              items: [
                "Summary: Serialisable Non-Serial + Pessimistic Strict 2PL (row-level) + WFG/Wait-Die deadlock handling + Log/Checkpoint/Incremental recovery.",
                "Client follow-ups: Confirm seasonal traffic spikes above 500 users and whether external airline payment gateways require nested sub-transactions."
              ]
            }
          ]
        }
      }
    },

    {
      id: "tm-read-catalogue",
      tag: "Exam-Style Twist",
      difficulty: "Optimistic Case",
      title: "UCC Open Heritage Archive Portal",
      source: "Tests when Optimistic Concurrency IS the right branch",
      segments: [
        { text: "A public university digital heritage archive serves " },
        { text: "800 concurrent visitors browsing articles and photos (98% READ)", clueId: "c1", scope: false },
        { text: ". Only " },
        { text: "2% of transactions are WRITEs", clueId: "c2", scope: false },
        { text: ", performed by 3 curators who each edit separate historical collections. " },
        { text: "Fast browsing speed is the top priority", clueId: "c3", scope: false },
        { text: " and the " },
        { text: "risk of two curators editing the exact same record simultaneously is extremely low", clueId: "c4", scope: false },
        { text: ". Design the " },
        { text: "transaction management strategy", clueId: "c5", scope: true },
        { text: "." }
      ],
      clues: {
        c1: { title: "800 Visitors (98% READ)", signal: "Needs Non-Serial (Serialisable); heavy locking would waste resources on read-only visitors." },
        c2: { title: "2% WRITEs on Separate Collections", signal: "Transactions on different records never conflict." },
        c3: { title: "Fast Speed #1 Priority", signal: "Lock-free reading maximises browsing speed." },
        c4: { title: "Extremely Low Conflict Risk", signal: "Clear trigger for Optimistic (Reactive) concurrency control." },
        c5: { title: "Validation + Recovery", signal: "Optimistic validates before commit using timestamps; recovery backups are still essential." }
      },
      steps: [
        {
          id: "schedule",
          prompt: "800 public visitors browse at the same time. Which schedule?",
          highlightNodes: ["schedule_q"],
          availableNodes: ["serial", "non_serial", "serialisable"],
          options: [
            {
              value: "non_serial",
              label: "Non-Serial (Serialisable) Schedule",
              sub: "Let all 800 visitors read articles concurrently.",
              quality: "optimal",
              treeMark: ["non_serial", "serialisable", "cc_q"],
              feedback: "Two READ operations on the same item never conflict, so interleaving serves all 800 visitors smoothly.",
              pros: [
                "Fast parallel browsing for 800 visitors",
                "Preserves consistency when curators save edits"
              ],
              cons: [
                "Needs a lightweight check when rare writes occur"
              ]
            },
            {
              value: "serial",
              label: "Serial Schedule",
              sub: "Serve one visitor at a time.",
              quality: "wrong",
              treeMark: ["serial"],
              feedback: "Serial scheduling would cripple an 800-user public website.",
              pros: [
                "No conflicts"
              ],
              cons: [
                "Unusable wait times for public readers"
              ]
            }
          ]
        },
        {
          id: "cc_approach",
          prompt: "98% READs, 3 curators on separate collections, and speed is priority #1. Which approach?",
          highlightNodes: ["cc_q"],
          availableNodes: ["pessimistic", "optimistic"],
          options: [
            {
              value: "optimistic",
              label: "Optimistic (Reactive)",
              sub: "Access without locks; check for conflicts right before saving.",
              quality: "optimal",
              treeMark: ["optimistic", "opt_rvc"],
              feedback: "When conflict risk is genuinely tiny and speed comes first, Optimistic removes all locking overhead.",
              pros: [
                "Zero lock management overhead for 98% read traffic",
                "No deadlocks possible",
                "Maximum browsing speed"
              ],
              cons: [
                "If a rare write conflict does happen, one curator must restart"
              ]
            },
            {
              value: "pessimistic",
              label: "Pessimistic (Rigorous 2PL)",
              sub: "Lock every record read by all 800 visitors until finished.",
              quality: "wrong",
              treeMark: ["pessimistic", "locking_q", "rigorous_2pl"],
              feedback: "Heavy locking for 800 read-only visitors adds needless overhead when writes are only 2% on separate collections.",
              pros: [
                "Prevents rare conflicts upfront"
              ],
              cons: [
                "Slows down the #1 priority (fast browsing speed)",
                "Unnecessary lock-table overhead"
              ]
            }
          ]
        },
        {
          id: "opt_phases",
          prompt: "How does Optimistic control process a curator's update?",
          highlightNodes: ["optimistic", "opt_rvc"],
          availableNodes: ["opt_rvc", "timestamping"],
          options: [
            {
              value: "rvc",
              label: "Read -> Validate (via Timestamps) -> Commit or Rollback",
              sub: "Edit privately without locks; validate right before writing to disk.",
              quality: "optimal",
              treeMark: ["opt_rvc", "timestamping"],
              feedback: "In Optimistic control, transactions run lock-free during Read, then get checked via timestamps at Validation before saving.",
              pros: [
                "Fast lock-free Read phase",
                "Only writes to disk if validation passes cleanly"
              ],
              cons: [
                "Failed validation discards and restarts the transaction"
              ]
            },
            {
              value: "lock_then_validate",
              label: "Lock entire table first -> Read -> Release early",
              sub: "Acquire a coarse lock upfront.",
              quality: "wrong",
              treeMark: ["locking_q"],
              feedback: "Acquiring locks upfront is Pessimistic Locking, not Optimistic.",
              pros: [],
              cons: [
                "Contradicts lock-free Optimistic concurrency"
              ]
            }
          ]
        },
        {
          id: "recovery",
          prompt: "Even though traffic is 98% read-only, what recovery safeguards are still required?",
          highlightNodes: ["opt_rvc"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "full_recovery",
              label: "Offline Complete + Incremental Backups + Transaction Logs + Checkpointing",
              sub: "Guard irreplaceable heritage archives against fire, media failure, and human error.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Think of the 1922 Four Courts fire slide (101126 p.4): read-heavy archives still need offline backups, logs, and checkpoints.",
              pros: [
                "Protects rare records from physical disaster and hardware failure",
                "Supports Undo/Redo if a crash hits during curator updates"
              ],
              cons: [
                "Requires regular offline storage management"
              ]
            },
            {
              value: "skip_recovery",
              label: "Skip backups because almost everyone is only reading",
              sub: "No recovery plan needed.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "Disk failures, cyber-attacks, and fires destroy read-only data just as fast as write-heavy data.",
              pros: [],
              cons: [
                "Total permanent loss of historical archives on hardware or physical failure"
              ]
            }
          ]
        }
      ],
      reportBlueprint: {
        intro: "UCC Heritage Archive: 800 concurrent visitors (98% READ), 3 curators on separate collections (2% WRITE), speed #1.",
        scheduling: ["Non-Serial (Serialisable) schedule for fast concurrent public browsing."],
        concurrency: ["Optimistic (Reactive) concurrency: lock-free Read -> Timestamp Validate -> Commit/Rollback."],
        recovery: ["Offline Complete + Incremental Backups, Transaction Log, and Checkpointing (cite Four Courts fire 1922)."],
        conclusion: ["Summarise + ask whether public uploads/comments might raise WRITE load later."],
        keywords: ["Optimistic", "Serialisable", "Serialisability", "Timestamping", "Transaction Log", "Checkpointing", "Incremental Backup"]
      },
      sampleAnswers: {
        report: {
          label: "Report Format (45-Minute Model Answer)",
          timeBudget: "45 min · Structured headings & bullets",
          blocks: [
            {
              heading: "1. Introduction (~5 mins)",
              type: "para",
              text: "This report proposes a transaction management strategy for a public digital heritage archive serving 800 concurrent visitors (98% READ) and 3 curators editing disjoint collections (2% WRITE). With browsing speed as the top priority and minimal write contention, the design emphasises lightweight concurrency alongside durable recovery."
            },
            {
              heading: "2. Scheduling (~8 mins)",
              type: "bullets",
              items: [
                "A Serial schedule would block 800 readers behind one request at a time.",
                "Recommendation: Use a Non-Serial, Serialisable schedule. Under serialisability rules, concurrent READs on the same item never conflict, nor do writes on separate items."
              ]
            },
            {
              heading: "3. Concurrency Control (~17 mins)",
              type: "bullets",
              items: [
                "Recommendation: Optimistic (Reactive) Concurrency Control. Because 98% of traffic is read-only and curators edit separate collections, conflict risk is extremely low.",
                "How it works: Transactions proceed through three phases—Read (lock-free access), Validate (the Concurrency Control Manager checks timestamps just before saving), and Commit/Rollback (saves to disk if clean, or rolls back and restarts if a rare conflict occurred).",
                "Why not Pessimistic Locking: Acquiring and releasing locks for 800 readers adds unnecessary overhead and hurts browsing speed."
              ]
            },
            {
              heading: "4. Recovery (~10 mins)",
              type: "bullets",
              items: [
                "Low write traffic does not remove physical disaster, media failure, cybercrime, or human error risks (e.g. the 1922 Four Courts fire).",
                "Implement periodic Complete offline backups, regular Incremental Backups, a Transaction Log File (before/after images for Undo/Redo), and Checkpointing."
              ]
            },
            {
              heading: "5. Conclusion (~5 mins)",
              type: "bullets",
              items: [
                "Summary: Serialisable Non-Serial + Optimistic CC + full offline backup/log/checkpoint recovery.",
                "Future watch-out: Ask whether public commenting or community uploads are planned—if WRITE volume grows substantially, migrating to Pessimistic Strict 2PL will be necessary."
              ]
            }
          ]
        }
      }
    },

    {
      id: "tm-single-pos",
      tag: "Edge-Case Check",
      difficulty: "Serial Case",
      title: "Single-Terminal Local Pharmacy Audit",
      source: "Tests when a Serial Schedule IS appropriate",
      segments: [
        { text: "An independent family pharmacy runs a " },
        { text: "single local desktop terminal used by one pharmacist at a time", clueId: "c1", scope: false },
        { text: " to reconcile controlled-drug stock and end-of-day HSE prescription audits. " },
        { text: "Zero concurrent remote users exist", clueId: "c2", scope: false },
        { text: ", regulatory accuracy is mandatory, and " },
        { text: "millisecond speed is not required", clueId: "c3", scope: false },
        { text: ". Recommend the cleanest " },
        { text: "scheduling, concurrency, and recovery design", clueId: "c4", scope: true },
        { text: "." }
      ],
      clues: {
        c1: { title: "One Terminal, One User", signal: "No concurrent users -> Serial schedule causes zero queuing." },
        c2: { title: "Zero Remote Users", signal: "No overlapping transactions -> no concurrency conflicts." },
        c3: { title: "Accuracy > Speed", signal: "Exact match for Serial ('Slow, safe')." },
        c4: { title: "Recovery Still Mandatory", signal: "Power loss, disk failure, and human mistakes still require Logs, Checkpoints, and Backups." }
      },
      steps: [
        {
          id: "schedule",
          prompt: "One pharmacist on one terminal with strict regulatory accuracy. Pick the schedule.",
          highlightNodes: ["schedule_q"],
          availableNodes: ["serial", "non_serial", "serialisable"],
          options: [
            {
              value: "serial",
              label: "Serial Schedule",
              sub: "Run one full transaction at a time ('Slow, safe').",
              quality: "optimal",
              treeMark: ["serial"],
              feedback: "With only one user on one terminal, a Serial schedule is simple, completely conflict-free, and introduces no noticeable delay.",
              pros: [
                "Zero chance of concurrency anomalies or deadlocks",
                "Minimal complexity and administration cost"
              ],
              cons: [
                "Would need to switch to Non-Serial if extra terminals are added later"
              ]
            },
            {
              value: "non_serial",
              label: "Non-Serial Schedule with Locking",
              sub: "Interleave operations and add lock management.",
              quality: "wrong",
              treeMark: ["non_serial", "cc_q"],
              feedback: "Adding interleaving and lock overhead when literally one person uses one terminal creates unnecessary complexity for zero gain.",
              pros: [
                "Ready for future multi-user expansion"
              ],
              cons: [
                "Unneeded complexity and deadlock risk for a single-user setup"
              ]
            }
          ]
        },
        {
          id: "recovery",
          prompt: "Concurrency conflicts cannot occur on a Serial schedule—what recovery plan is still essential?",
          highlightNodes: ["serial"],
          availableNodes: ["commit_rb"],
          options: [
            {
              value: "full_recovery",
              label: "Transaction Log (Undo/Redo) + Checkpointing + Encrypted Offline Backups",
              sub: "Guard controlled-drug records against power cuts, drive failure, and human error.",
              quality: "optimal",
              treeMark: ["commit_rb"],
              feedback: "Serial scheduling prevents user-vs-user conflicts, NOT crashes or hardware failures. Logs, checkpoints, and encrypted backups remain essential.",
              pros: [
                "Recovers cleanly from power failure mid-audit (Undo/Redo)",
                "Protects sensitive HSE data against disk loss or theft"
              ],
              cons: [
                "Requires disciplined nightly offline backup storage"
              ]
            },
            {
              value: "none",
              label: "None — Serial schedules prevent all failures",
              sub: "Skip logs and backups.",
              quality: "wrong",
              treeMark: ["commit_rb"],
              feedback: "Concurrency control and Recovery solve completely different problems. Hardware failure or power loss still corrupts a single-user database.",
              pros: [],
              cons: [
                "Permanent loss of regulated controlled-drug records on drive failure"
              ]
            }
          ]
        }
      ],
      reportBlueprint: {
        intro: "Independent single-terminal pharmacy reconciling controlled-drug stock; 1 user at a time, strict accuracy.",
        scheduling: ["Serial Schedule ('Slow, safe')—zero concurrency eliminates conflict risk without bottlenecks."],
        concurrency: ["Not required while strictly single-user; note migration to Non-Serial + Strict/Rigorous 2PL if more tills are added."],
        recovery: ["Full ACID recovery: Transaction Log (Undo/Redo), Checkpointing, and encrypted offline Complete + Incremental Backups."],
        conclusion: ["Summarise + ask if the pharmacy plans to add a second till or online repeat prescriptions."],
        keywords: ["Serial Schedule", "ACID", "Transaction Log", "Undo", "Redo", "Checkpointing", "Incremental Backup"]
      },
      sampleAnswers: {
        report: {
          label: "Report Format (45-Minute Model Answer)",
          timeBudget: "45 min · Structured headings & bullets",
          blocks: [
            {
              heading: "1. Introduction (~5 mins)",
              type: "para",
              text: "This report recommends a transaction management strategy for an independent pharmacy running controlled-drug audits on a single local terminal with one pharmacist at a time. Because there are zero concurrent users and accuracy is legally mandatory, simplicity and robust recovery are prioritised."
            },
            {
              heading: "2. Scheduling (~10 mins)",
              type: "bullets",
              items: [
                "Recommendation: Use a Serial Schedule. Each transaction executes consecutively from start to finish with no interleaving.",
                "Justification: Although Serial is slow under multi-user loads, with a single local user there is no queuing penalty and zero risk of transaction interference."
              ]
            },
            {
              heading: "3. Concurrency Control (~10 mins)",
              type: "bullets",
              items: [
                "Because transactions run serially, complex concurrency control (Locking, Timestamping, or Optimistic validation) is unnecessary today.",
                "Scalability caveat: If the pharmacy later adds a second counter terminal or online prescription sync, it must transition to a Non-Serial (Serialisable) schedule with Pessimistic Rigorous or Strict 2PL."
              ]
            },
            {
              heading: "4. Recovery (~15 mins)",
              type: "bullets",
              items: [
                "Serial scheduling does NOT protect against power cuts, media failure, human error, or theft.",
                "Maintain a Transaction Log File (before/after images) so mid-audit crashes trigger Undo (rollback) and post-commit buffer losses trigger Redo (rollforward).",
                "Use regular Checkpointing and encrypted offline Complete + Incremental Backups (e.g. secure offsite cloud/drive) to meet HSE audit retention."
              ]
            },
            {
              heading: "5. Conclusion (~5 mins)",
              type: "bullets",
              items: [
                "Summary: Serial Schedule + full ACID Log, Checkpoint, and encrypted offline Backup recovery.",
                "Client question: Confirm whether any second terminal or remote pharmacist login is planned in the next 2–3 years."
              ]
            }
          ]
        }
      }
    }
  ],

  anomalies: [
    {
      id: "lost-update",
      name: "Lost Update Problem",
      slideRef: "291026.pdf Slides 4–5",
      summary: "T1 withdraws £10 while T2 deposits £100 into the same £100 account. Serially the final balance is £190—watch how interleaving loses T2's deposit.",
      headers: ["Time", "T1 (Withdraw £10)", "T2 (Deposit £100)", "balx"],
      steps: [
        { t: "t1", t1: "—", t2: "begin_transaction", bal: "£100", note: "T2 starts first. balx on disk is £100." },
        { t: "t2", t1: "begin_transaction", t2: "read(balx) -> 100", bal: "£100", note: "T2 reads £100. T1 begins." },
        { t: "t3", t1: "read(balx) -> 100", t2: "balx = 100 + 100", bal: "£100", note: "Problem starts: T1 also reads the old £100 before T2 writes." },
        { t: "t4", t1: "balx = 100 - 10", t2: "write(balx) -> 200", bal: "£200", note: "T2 writes £200. T1 is still subtracting £10 from the stale £100." },
        { t: "t5", t1: "write(balx) -> 90", t2: "commit", bal: "£90", note: "T1 overwrites balx with £90—T2's £100 deposit is completely lost." },
        { t: "t6", t1: "commit", t2: "—", bal: "£90 (!)", note: "Final balance is £90 instead of £190. Fix: block T1 from reading balx until T2 finishes updating (Exclusive Write Lock)." }
      ],
      question: "How does a DBMS prevent this Lost Update?",
      choices: [
        { text: "Prevent T1 from reading balx until after T2 finishes updating and commits", correct: true, exp: "Correct—an Exclusive Write Lock on balx forces T1 to wait until T2 finishes." },
        { text: "Give both T1 and T2 Shared Read Locks and let them write freely", correct: false, exp: "Shared locks only permit reading; modifying data requires an Exclusive Write Lock." },
        { text: "Run incremental backups every minute", correct: false, exp: "Backups handle crash recovery, not live concurrency conflicts." }
      ]
    },
    {
      id: "uncommitted-dep",
      name: "Uncommitted Dependency (Dirty Read)",
      slideRef: "291026.pdf Slides 6–7",
      summary: "T4 changes balx to £200 then rolls back. Meanwhile T3 reads that uncommitted £200 and subtracts £10, saving £190 instead of £90.",
      headers: ["Time", "T3 (Withdraw £10)", "T4 (Deposit £100 -> Abort)", "balx"],
      steps: [
        { t: "t1", t1: "—", t2: "begin_transaction", bal: "£100", note: "T4 starts with balx = £100." },
        { t: "t2", t1: "—", t2: "read(balx) -> 100", bal: "£100", note: "T4 reads £100." },
        { t: "t3", t1: "—", t2: "balx = 100 + 100", bal: "£100", note: "T4 computes £200." },
        { t: "t4", t1: "begin_transaction", t2: "write(balx) -> 200", bal: "£200", note: "T4 writes £200, but has NOT committed yet." },
        { t: "t5", t1: "read(balx) -> 200", t2: "...", bal: "£200", note: "Dirty Read: T3 reads T4's uncommitted £200." },
        { t: "t6", t1: "balx = 200 - 10", t2: "rollback!", bal: "£100", note: "T4 fails and rolls back to £100—but T3 already based its maths on £200." },
        { t: "t7–t8", t1: "write(balx) -> 190 & commit", t2: "—", bal: "£190 (!)", note: "Final balance is £190 instead of £90. Fix: prevent T3 from reading balx until T4 commits or aborts (Strict/Rigorous 2PL)." }
      ],
      question: "Which 2PL protocol fails to prevent Cascading Rollbacks (a variation of this problem)?",
      choices: [
        { text: "Loose 2PL (releasing write locks before commit)", correct: true, exp: "Correct—releasing write locks early lets other transactions read uncommitted changes." },
        { text: "Rigorous 2PL", correct: false, exp: "Rigorous 2PL holds all locks until commit, stopping dirty reads." },
        { text: "Strict 2PL", correct: false, exp: "Strict 2PL holds all write locks until commit, stopping dirty reads." }
      ]
    },
    {
      id: "inconsistent-analysis",
      name: "Inconsistent Analysis Problem",
      slideRef: "291026.pdf Slides 8–9",
      summary: "T6 totals accounts x (£100), y (£50), z (£25) — true total £175. Meanwhile T5 moves £10 from x to z, so T6 counts the £10 twice and gets £185.",
      headers: ["Time", "T5 (Transfer £10 x->z)", "T6 (Sum x+y+z)", "sum / x,y,z"],
      steps: [
        { t: "t1–t2", t1: "begin_transaction", t2: "begin; sum = 0", bal: "0 | 100,50,25", note: "True total across x, y, and z is £175." },
        { t: "t3–t4", t1: "read(balx); balx = 90", t2: "read(balx)=100; sum=100", bal: "100 | 100,50,25", note: "T6 reads the old balx (£100) before T5 deducts £10." },
        { t: "t5–t6", t1: "write(balx)=90; read(balz)", t2: "read(baly)=50; sum=150", bal: "150 | 90,50,25", note: "T5 writes £90 to x. T6 adds y (£50) -> sum = £150." },
        { t: "t7–t8", t1: "balz = 35; write(balz)", t2: "(waiting)", bal: "150 | 90,50,35", note: "T5 adds £10 to z, raising balz from £25 to £35." },
        { t: "t9–t11", t1: "commit", t2: "read(balz)=35; sum=185; commit", bal: "185 (!) | 90,50,35", note: "T6 reads the updated z (£35) -> total £185 (£10 too high). Fix: block T6 from reading x and z until T5 completes." }
      ],
      question: "What else is Inconsistent Analysis sometimes called in the slides?",
      choices: [
        { text: "Dirty read or unrepeatable read", correct: true, exp: "Correct—noted directly on 291026.pdf Slide 9." },
        { text: "Pointer swizzling", correct: false, exp: "Pointer swizzling is an OODBMS memory technique." },
        { text: "Transitive dependency", correct: false, exp: "Transitive dependency is a 3NF normalisation concept." }
      ]
    }
  ],

  deadlockDrills: [
    {
      id: "dl-ts",
      title: "Timestamping Age Rule (051126 Slide 4)",
      scenario: "Transaction 1 (older, 09:30:23) tries to READ Sale after Transaction 2 (younger, 09:31:23) already WROTE to Sale. What happens?",
      options: [
        { text: "Transaction 1 rolls back and restarts with a new (younger) timestamp", correct: true, exp: "Rule: a transaction can only read/write an item if the last update came from an older transaction." },
        { text: "Transaction 2 rolls back because Transaction 1 is older", correct: false, exp: "T2 already completed its write—T1 is the one breaking timestamp order." },
        { text: "Both transactions enter a deadlock", correct: false, exp: "Timestamping uses no locks, so deadlocks cannot occur." }
      ]
    },
    {
      id: "dl-waitdie",
      title: "Wait-Die vs Wound-Wait (051126 Slide 8)",
      scenario: "Older T1 (TS=10) requests a lock held by Younger T2 (TS=25). Under WOUND-WAIT, what happens?",
      options: [
        { text: "Younger T2 is aborted ('wounded') and T1 takes the lock", correct: true, exp: "In Wound-Wait, only a younger transaction waits for an older one; older preempts ('wounds') younger." },
        { text: "Older T1 waits patiently for T2", correct: false, exp: "That is Wait-Die (older waits; younger dies)." },
        { text: "Older T1 aborts and restarts", correct: false, exp: "Older T1 never aborts when requesting from a younger transaction in Wound-Wait." }
      ]
    },
    {
      id: "dl-wfg",
      title: "Wait-For Graph (051126 Slide 9)",
      scenario: "In a Wait-For Graph: T1 -> T2 -> T3 -> T1. What does the DBMS detect?",
      options: [
        { text: "A cycle -> Deadlock exists -> DBMS aborts one victim transaction to break it", correct: true, exp: "Deadlock exists if and only if the Wait-For Graph contains a cycle." },
        { text: "No deadlock because 3 transactions are involved", correct: false, exp: "Any closed loop (2 or more transactions) is a deadlock." },
        { text: "Deadlock Prevention already stopped it", correct: false, exp: "Wait-For Graphs are Deadlock Detection & Recovery, not Prevention." }
      ]
    }
  ]
};
