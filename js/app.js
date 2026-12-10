/* ==========================================================================
   IS2206 Study Studio — Calm Interactive Engine
   Features: Clickable keyword definition popovers, bulleted pros/cons,
   repeatable 1NF–3NF recipes + live step tables, and 45-min sample answers.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "is2206-mastery-state-v1";
  const THEME_KEY = "is2206-color-scheme";
  const MODULE_KEY = "study-studio-active-module";

  const MODULES = {
    is2206: {
      code: "IS2206",
      defaultView: "hub",
      defaultNotesTab: "format",
      notesTitle: "IS2206 Exam Notes",
      footerText: "IS2206 · UCC Database Design & Development · Based on your slides, notes & past papers",
      nav: [
        { id: "hub", label: "Home" },
        { id: "tm", label: "Transactions" },
        { id: "norm", label: "Normalisation" },
        { id: "models", label: "Data Models" },
        { id: "boss", label: "Quick Quiz" }
      ],
      notesTabs: [
        { id: "format", label: "Exam Format" },
        { id: "tm", label: "Transactions" },
        { id: "norm", label: "1NF–5NF" },
        { id: "models", label: "Data Models" }
      ]
    },
    ac2206: {
      code: "AC2206",
      defaultView: "ac-hub",
      defaultNotesTab: "formulas",
      notesTitle: "AC2206 Exam Notes & Formulas",
      footerText: "AC2206 · UCC Investment Appraisal · Based on your slides, notes, practice sheet & prep guide",
      nav: [
        { id: "ac-hub", label: "Home" },
        { id: "ac-tvm", label: "Valuation & TVM" },
        { id: "ac-rules", label: "NPV & Payback" },
        { id: "ac-cb", label: "Capital Budgeting" },
        { id: "ac-mix", label: "Exam Mix" }
      ],
      notesTabs: [
        { id: "formulas", label: "All Exam Formulas" },
        { id: "format", label: "Exam Format" },
        { id: "rules", label: "Decision Rules" },
        { id: "traps", label: "Timing Traps" }
      ]
    },
    fe1200: {
      code: "FE1200",
      defaultView: "fe-hub",
      defaultNotesTab: "format",
      notesTitle: "FE1200 Exam Guide & Frameworks",
      footerText: "FE1200 · UCC Sustainable Food Marketing Channels & Supply Chains · Based on your slides, tutorials, notes & 2023–25 past papers",
      nav: [
        { id: "fe-hub", label: "Home" },
        { id: "fe-mcq", label: "Knowledge MCQs" },
        { id: "fe-tutorials", label: "Tutorial Answers" }
      ],
      notesTabs: [
        { id: "format", label: "Exam Format & Pacing" },
        { id: "frameworks", label: "Theorists & Formulas" },
        { id: "examples", label: "Irish/UK Examples" },
        { id: "diagrams", label: "Exam Diagrams" }
      ]
    },
    ec2204: {
      code: "EC2204",
      defaultView: "ec-hub",
      defaultNotesTab: "format",
      notesTitle: "EC2204 Exam Guide & Formulas",
      footerText: "EC2204 · UCC Business Economics 1 (Dr. McElroy) · Based on Winter 2026 slides, notes, 10 official sets, tutorials & readings",
      nav: [
        { id: "ec-hub", label: "Home" },
        { id: "ec-mcq", label: "MCQs" },
        { id: "ec-short", label: "Short Qs & Calcs" },
        { id: "ec-essays", label: "45-Min Essays" }
      ],
      notesTabs: [
        { id: "format", label: "Exam Format & Pillars" },
        { id: "formulas", label: "Formulas & Rules" },
        { id: "thinkers", label: "Thinkers & Readings" },
        { id: "diagrams", label: "9 Exam Diagrams" }
      ]
    }
  };

  let activeModule = loadActiveModule();

  function loadActiveModule() {
    try {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash === "ac2206" || hash === "is2206" || hash === "fe1200" || hash === "ec2204") return hash;
      const saved = localStorage.getItem(MODULE_KEY);
      if (saved === "ac2206" || saved === "fe1200" || saved === "ec2204") return saved;
      return "is2206";
    } catch (e) {
      return "is2206";
    }
  }

  const defaultProgress = {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    tmDone: [],
    tmAnomDone: [],
    tmDrillDone: [],
    normDone: [],
    normAdvDone: [],
    modelDone: [],
    debateDone: false,
    blitzBest: 0,
    enginesDone: false,
    bossBest: 0
  };

  let progress = loadProgress();

  const ui = {
    view: "hub",
    // Transactions
    tmTab: "cases",
    tmCaseIdx: 0,
    tmFoundClues: {},
    tmStepIdx: 0,
    tmVisitedNodes: ["schedule_q"],
    tmWarnNodes: [],
    tmFeedback: null,
    tmCompletedCase: false,
    tmAnswerFmt: "report", // 'report' | 'discuss'
    anomIdx: 0,
    anomStep: 0,
    anomAnswered: {},
    drillAnswered: {},
    // Normalisation
    normTab: "forge",
    normCaseIdx: 0,
    normStep: 1,
    normPickedRep: new Set(),
    normPickedPk: new Set(),
    normStep1Msg: null,
    normStep2Picks: {},
    normStep2Checked: false,
    normStep3Pick: null,
    normAdvAnswered: {},
    // Data Models
    modelTab: "architect",
    modelCaseIdx: 0,
    modelPick: null,
    modelSpPicks: new Set(),
    modelSpChecked: false,
    debateVerdict: null,
    debatePillars: {},
    blitzIdx: 0,
    blitzScore: 0,
    blitzFeedback: null,
    blitzDone: false,
    enginesPicks: {},
    enginesChecked: false,
    // Quick Quiz
    bossIdx: 0,
    bossScore: 0,
    bossChoice: null,
    bossFinished: false,
    // Notes modal tab
    csTab: "format"
  };

  const SHORT_TM_LABELS = {
    "tm-2022-q3": "2022/23 Q3 · 500 Users",
    "tm-it-consultancy": "IT Consultancy (Class)",
    "tm-airdublin": "AirDublin 70/30",
    "tm-read-catalogue": "Heritage Archive",
    "tm-single-pos": "Single-Clerk POS"
  };

  const SHORT_NORM_LABELS = {
    "norm-emp-proj": "Employee–Project",
    "norm-2024-actor": "2024/25 Actor–Film (+)",
    "norm-vet-clinic": "Vet Clinic",
    "norm-student-mod": "Student Modules",
    "norm-ireticket-new": "IreTicket (+) Sim",
    "norm-2023-football": "2023/24 Football"
  };

  const SHORT_MODEL_LABELS = {
    "dm-cork-gis": "Cork Maps (2025 Q1b)",
    "dm-esa-rocket": "ESA Mars Rockets",
    "dm-retail-bank": "Retail Bank",
    "dm-3d-fashion": "3D Virtual Outfits",
    "dm-iot-social": "IoT & Social Stream"
  };

  const STEP_LABELS = {
    schedule: "Schedule",
    cc_approach: "Approach",
    pess_mech: "Lock vs Timestamp",
    lock_2pl: "2PL Protocol",
    gran_deadlock: "Granularity & Deadlock",
    combo_q: "Lock + Timestamp",
    opt_phases: "Optimistic Flow",
    recovery: "Recovery"
  };

  /* ------------------------------------------------------------------------
     Glossary Auto-Linker & Native Popover
     ------------------------------------------------------------------------ */
  const GLOSSARY_ALIASES = {
    "2pl": "two-phase locking",
    "wfg": "wait-for graph",
    "oids": "oid",
    "object identifiers": "oid",
    "object identifier": "oid",
    "udts": "udt",
    "user-defined types": "udt",
    "user-defined type": "udt",
    "dirty reads": "uncommitted dependency",
    "dirty read": "uncommitted dependency",
    "lost updates": "lost update",
    "uncommitted dependencies": "uncommitted dependency",
    "cascading rollbacks": "cascading rollback",
    "incremental backups": "incremental backup",
    "transaction logs": "transaction log",
    "transaction log file": "transaction log",
    "composite pk": "composite primary key",
    "partial dependencies": "partial dependency",
    "transitive dependencies": "transitive dependency",
    "shared read locks": "shared lock",
    "shared (read) locks": "shared lock",
    "exclusive write locks": "exclusive lock",
    "exclusive (write) locks": "exclusive lock",
    "rollforward": "redo",
    "rollback": "undo"
  };

  const glossaryRegexCache = {};

  function getGlossaryStore(modId) {
    if (modId === "ac2206") {
      return {
        glossary: window.AC2206_GLOSSARY || {},
        aliases: window.AC2206_GLOSSARY_ALIASES || {}
      };
    }
    if (modId === "fe1200") {
      return {
        glossary: window.FE1200_GLOSSARY || {},
        aliases: window.FE1200_GLOSSARY_ALIASES || {}
      };
    }
    if (modId === "ec2204") {
      return {
        glossary: window.EC2204_GLOSSARY || {},
        aliases: window.EC2204_GLOSSARY_ALIASES || {}
      };
    }
    return {
      glossary: window.IS2206_GLOSSARY || {},
      aliases: GLOSSARY_ALIASES
    };
  }

  function getGlossaryEntry(rawKey, modId) {
    const primaryMod = modId || activeModule;
    const searchOrder = [primaryMod, ...["is2206", "ac2206", "fe1200", "ec2204"].filter((m) => m !== primaryMod)];
    const norm = String(rawKey || "").trim().toLowerCase();

    for (const m of searchOrder) {
      const { glossary: g, aliases } = getGlossaryStore(m);
      if (g[norm]) return g[norm];
      if (aliases[norm] && g[aliases[norm]]) return g[aliases[norm]];
      const keys = Object.keys(g).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        if (norm.includes(k)) return g[k];
      }
    }
    return null;
  }

  function buildGlossaryRegex(modId) {
    if (glossaryRegexCache[modId]) return glossaryRegexCache[modId];
    const { glossary: g, aliases } = getGlossaryStore(modId);
    const minLen = modId === "ac2206" || modId === "ec2204" ? 2 : 3;
    const allKeys = [...Object.keys(g), ...Object.keys(aliases)]
      .filter((k) => k.length >= minLen)
      .sort((a, b) => b.length - a.length)
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (allKeys.length === 0) return null;
    try {
      glossaryRegexCache[modId] = new RegExp(`(?<!\\p{L})(${allKeys.join("|")})(?!\\p{L})`, "giu");
    } catch (e) {
      glossaryRegexCache[modId] = new RegExp(`\\b(${allKeys.join("|")})\\b`, "gi");
    }
    return glossaryRegexCache[modId];
  }

  // Safely escape text and auto-link first occurrence of each glossary concept
  function linkTermsFor(modId, text) {
    const escaped = esc(text);
    const rx = buildGlossaryRegex(modId);
    if (!rx) return escaped;
    const { glossary: g, aliases } = getGlossaryStore(modId);
    const seen = new Set();
    return escaped.replace(rx, (match) => {
      const lower = match.toLowerCase();
      const canonical = aliases[lower] || lower;
      if (seen.has(canonical)) return match;
      if (!g[canonical]) return match;
      seen.add(canonical);
      return `<button type="button" class="glossary-term" data-term="${esc(canonical)}" data-term-mod="${esc(modId)}">${match}</button>`;
    });
  }

  function linkTerms(text) {
    return linkTermsFor("is2206", text);
  }

  let activeAnchorEl = null;

  function openGlossaryPopover(termKey, triggerEl, modId) {
    const entry = getGlossaryEntry(termKey, modId || triggerEl?.dataset?.termMod || activeModule);
    const pop = document.getElementById("glossary-popover");
    if (!entry || !pop) return;

    if (activeAnchorEl) activeAnchorEl.classList.remove("is-anchor");
    if (triggerEl) {
      triggerEl.classList.add("is-anchor");
      activeAnchorEl = triggerEl;
    }

    document.getElementById("gp-topic").textContent = entry.topic;
    document.getElementById("gp-term").textContent = entry.term;
    document.getElementById("gp-def").textContent = entry.def;
    document.getElementById("gp-tip").textContent = `Exam tip: ${entry.tip}`;

    if (typeof pop.showPopover === "function") {
      try {
        if (pop.matches(":popover-open")) pop.hidePopover();
        pop.showPopover();
      } catch (e) {
        pop.showPopover();
      }
    }
    announce(`${entry.term}: ${entry.def}`);
  }

  /* ------------------------------------------------------------------------
     Shared Visual Helpers (Pros/Cons, Sample Answers, Live Result Tables)
     ------------------------------------------------------------------------ */
  function renderProsCons(pros, cons) {
    const hasPros = Array.isArray(pros) && pros.length > 0;
    const hasCons = Array.isArray(cons) && cons.length > 0;
    if (!hasPros && !hasCons) return "";
    return `
      <div class="pros-cons-grid">
        ${
          hasPros
            ? `<div class="pc-col">
                 <div class="pc-title is-pro"><span aria-hidden="true">+</span> Benefits</div>
                 <ul class="pc-list">${pros.map((p) => `<li>${linkTerms(p)}</li>`).join("")}</ul>
               </div>`
            : ""
        }
        ${
          hasCons
            ? `<div class="pc-col">
                 <div class="pc-title is-con"><span aria-hidden="true">&minus;</span> Drawbacks / Trade-offs</div>
                 <ul class="pc-list">${cons.map((c) => `<li>${linkTerms(c)}</li>`).join("")}</ul>
               </div>`
            : ""
        }
      </div>`;
  }

  function renderSampleAnswerDisclosure(sampleData, options = {}) {
    if (!sampleData) return "";
    const isMulti = Boolean(sampleData.report && sampleData.discuss);
    const activeKey = isMulti ? (options.activeFmt || "report") : null;
    const ans = isMulti ? sampleData[activeKey] : sampleData.report || sampleData;
    if (!ans) return "";

    const switcherHtml = isMulti
      ? `<div class="format-switcher" role="group" aria-label="Choose exam answer format">
           <button type="button" class="format-btn${activeKey === "report" ? " is-active" : ""}" data-ans-fmt="report">Report format</button>
           <button type="button" class="format-btn${activeKey === "discuss" ? " is-active" : ""}" data-ans-fmt="discuss">Discuss (short essay)</button>
         </div>`
      : "";

    const blocksHtml = ans.blocks
      .map((b) => {
        if (b.type === "bullets") {
          return `
            <div class="exam-sheet-block">
              <h4>${esc(b.heading)}</h4>
              <ul>${b.items.map((it) => `<li>${linkTerms(it)}</li>`).join("")}</ul>
            </div>`;
        }
        return `
          <div class="exam-sheet-block">
            <h4>${esc(b.heading)}</h4>
            <p>${linkTerms(b.text)}</p>
          </div>`;
      })
      .join("");

    return `
      <details class="disclosure" ${options.open ? "open" : ""}>
        <summary>
          <span>Full 45-Minute Model Exam Answer <span class="pill-tag" style="margin-left:0.4rem;">${esc(ans.label)}</span></span>
        </summary>
        <div class="disclosure-body">
          <div class="sample-answer-head">
            <span style="font-size:0.84rem; color:var(--ink-muted);">${esc(ans.timeBudget)}</span>
            ${switcherHtml}
          </div>
          <div class="exam-sheet">${blocksHtml}</div>
        </div>
      </details>`;
  }

  function renderNormRecipe(stepNum) {
    const r = window.IS2206_NORM.recipes?.[stepNum];
    if (!r) return "";
    return `
      <div class="recipe-box">
        <div class="recipe-box-title">${esc(r.title)}</div>
        <ol class="recipe-steps">
          ${r.steps.map((s) => `<li>${linkTerms(s)}</li>`).join("")}
        </ol>
      </div>`;
  }

  function renderResultTables(actionSummary, tables) {
    if (!tables || tables.length === 0) return "";
    return `
      <div class="live-tables-block">
        <div style="font-size:0.86rem; font-weight:600; color:var(--ink);">${linkTerms(actionSummary || "Resulting tables:")}</div>
        <div class="live-tables-grid">
          ${tables
            .map(
              (tbl, ti) => `
            <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(tbl.name)}">
              <table class="data-table">
                <caption>${esc(tbl.name)}</caption>
                <thead>
                  <tr>${tbl.cols.map((col) => `<th scope="col">${esc(col)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${tbl.rows
                    .map(
                      (row) => `
                    <tr>
                      ${row
                        .map((cell, ci) =>
                          ci === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`
                        )
                        .join("")}
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Persistence & Helpers
     ------------------------------------------------------------------------ */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultProgress, ...JSON.parse(raw) } : { ...defaultProgress };
    } catch (e) {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
    updateHeaderStats();
  }

  function addUnique(arr, val) {
    if (!arr.includes(val)) arr.push(val);
  }

  function awardXP(amount, reason, isCorrect = true) {
    if (isCorrect) {
      progress.xp += amount;
      progress.streak += 1;
      if (progress.streak > progress.bestStreak) progress.bestStreak = progress.streak;
      if (amount > 0) showToast(`+${amount} XP`);
      announce(reason || `Earned ${amount} XP.`);
    } else {
      progress.streak = 0;
    }
    saveProgress();
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function announce(msg) {
    const el = document.getElementById("sr-announcer");
    if (!el) return;
    el.textContent = "";
    window.setTimeout(() => {
      el.textContent = msg;
    }, 30);
  }

  function showToast(msg) {
    const tray = document.getElementById("toast-tray");
    if (!tray) return;
    tray.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    tray.appendChild(el);
    window.setTimeout(() => el.remove(), 1800);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (dark-mode-toggle guide)
     ------------------------------------------------------------------------ */
  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch (e) {
      return null;
    }
  }

  function applySchemeMeta(scheme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = scheme || "light dark";
  }

  function toggleColorScheme() {
    const sys = getSystemScheme();
    const current = getStoredScheme() || sys;
    const target = current === "dark" ? "light" : "dark";
    try {
      if (target === sys) {
        localStorage.removeItem(THEME_KEY);
        applySchemeMeta("light dark");
        showToast(`Theme: System (${sys})`);
      } else {
        localStorage.setItem(THEME_KEY, target);
        applySchemeMeta(target);
        showToast(`Theme: ${target === "dark" ? "Dark" : "Light"}`);
      }
    } catch (e) {
      applySchemeMeta(target);
    }
  }

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) applySchemeMeta(getStoredScheme() || "light dark");
  });

  function setupScrollHideFallback() {
    if (window.CSS?.supports?.("container-type", "scroll-state")) return;
    const bar = document.getElementById("site-header");
    if (!bar) return;
    let lastY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = Math.max(0, Math.min(window.scrollY, maxScroll));
        if (y === lastY) return;
        bar.classList.toggle("is-hidden", y > lastY && y > bar.offsetHeight);
        lastY = y;
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Native <dialog> Fallbacks
     ------------------------------------------------------------------------ */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) return false;
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 350))
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialogs() {
    const dialogs = document.querySelectorAll("dialog.studio-dialog");
    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;

    dialogs.forEach((dialog) => {
      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
      });
      dialog.addEventListener("cancel", (event) => {
        if (!supportsTopLayerExit()) {
          event.preventDefault();
          closeTopLayer(dialog);
        }
      });
      if (!hasNativeClosedBy && dialog.getAttribute("closedby") === "any") {
        let pressedOutside = false;
        const isOutside = (e) => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
        dialog.addEventListener("pointerup", (e) => { if (pressedOutside && isOutside(e)) closeTopLayer(dialog); });
      }
    });
  }

  function openCheatSheet(tab) {
    const cfg = MODULES[activeModule] || MODULES.is2206;
    const validIds = cfg.notesTabs.map((t) => t.id);
    ui.csTab = tab && validIds.includes(tab) ? tab : cfg.defaultNotesTab;
    renderCheatSheetChrome();
    renderCheatSheetBody();
    const dlg = document.getElementById("cheatsheet-dialog");
    if (dlg && !dlg.open) dlg.showModal();
  }

  function renderCheatSheetChrome() {
    const cfg = MODULES[activeModule] || MODULES.is2206;
    const titleEl = document.getElementById("cheatsheet-title");
    if (titleEl) titleEl.textContent = cfg.notesTitle;
    const tabsEl = document.getElementById("cheatsheet-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = cfg.notesTabs
        .map(
          (t) =>
            `<button type="button" role="tab" class="cs-tab" data-cs-tab="${esc(t.id)}" aria-selected="${String(t.id === ui.csTab)}">${esc(t.label)}</button>`
        )
        .join("");
      tabsEl.querySelectorAll(".cs-tab").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          ui.csTab = tabBtn.dataset.csTab;
          renderCheatSheetBody();
        });
      });
    }
  }

  function renderCheatSheetBody() {
    document.querySelectorAll(".cs-tab").forEach((t) => {
      t.setAttribute("aria-selected", String(t.dataset.csTab === ui.csTab));
    });
    const body = document.getElementById("cheatsheet-body");
    if (!body) return;
    const sheetMap = activeModule === "ac2206"
      ? (window.AC2206_DATA?.cheatSheet || {})
      : activeModule === "fe1200"
        ? (window.FE1200_CHEATSHEET || {})
        : activeModule === "ec2204"
          ? (window.EC2204_CHEATSHEET || {})
          : (window.IS2206_BOSS?.cheatSheet || {});
    body.innerHTML = sheetMap[ui.csTab] || "";
  }

  /* ------------------------------------------------------------------------
     Module Switcher & Navigation
     ------------------------------------------------------------------------ */
  const VIEW_TITLES = {
    hub: "IS2206 Study Studio",
    tm: "Transactions | IS2206 Study Studio",
    norm: "Normalisation | IS2206 Study Studio",
    models: "Data Models | IS2206 Study Studio",
    boss: "Quick Quiz | IS2206 Study Studio",
    "ac-hub": "AC2206 Study Studio",
    "ac-tvm": "Valuation & TVM | AC2206 Study Studio",
    "ac-rules": "NPV & Payback | AC2206 Study Studio",
    "ac-cb": "Capital Budgeting | AC2206 Study Studio",
    "ac-mix": "Exam Mix | AC2206 Study Studio",
    "fe-hub": "FE1200 Study Studio",
    "fe-mcq": "Knowledge MCQs | FE1200 Study Studio",
    "fe-tutorials": "Tutorial Answers | FE1200 Study Studio",
    "ec-hub": "EC2204 Study Studio",
    "ec-mcq": "Concept & Applied MCQs | EC2204 Study Studio",
    "ec-short": "Section A Short Qs & Calcs | EC2204 Study Studio",
    "ec-essays": "Section B 45-Min Essays | EC2204 Study Studio"
  };

  function renderModuleChrome() {
    const cfg = MODULES[activeModule] || MODULES.is2206;
    const codeEl = document.getElementById("brand-module-code");
    if (codeEl) codeEl.textContent = cfg.code;

    const navEl = document.getElementById("primary-nav");
    if (navEl) {
      navEl.innerHTML = cfg.nav
        .map(
          (item) =>
            `<button type="button" class="nav-link" data-nav="${esc(item.id)}"${ui.view === item.id ? ' aria-current="page"' : ""}>${esc(item.label)}</button>`
        )
        .join("");
    }

    const footerEl = document.getElementById("footer-module-text");
    if (footerEl) footerEl.textContent = cfg.footerText;

    document.querySelectorAll("[data-switch-module]").forEach((btn) => {
      btn.setAttribute("aria-checked", String(btn.dataset.switchModule === activeModule));
    });

    const resetTitle = document.getElementById("reset-title");
    const resetDesc = document.getElementById("reset-desc");
    if (resetTitle) resetTitle.textContent = `Reset ${cfg.code} progress?`;
    if (resetDesc) resetDesc.textContent = `This clears your saved ${cfg.code} XP and completed problems on this device (other modules stay saved).`;

    updateHeaderStats();
  }

  function switchModule(modId, silent = false) {
    if (!MODULES[modId]) return;
    const changed = activeModule !== modId;
    activeModule = modId;
    try {
      localStorage.setItem(MODULE_KEY, modId);
    } catch (e) {}
    const cfg = MODULES[activeModule];
    renderModuleChrome();
    navigate(cfg.defaultView);
    if (changed && !silent) {
      showToast(`Switched to ${cfg.code}`);
      announce(`Switched to ${cfg.code} Study Studio.`);
    }
  }

  function navigate(view) {
    ui.view = view;
    document.title = VIEW_TITLES[view] || VIEW_TITLES.hub;
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.hidden = panel.id !== `view-${view}`;
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      if (link.dataset.nav === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateHeaderStats() {
    const xpEl = document.getElementById("header-xp");
    if (!xpEl) return;
    const xpVal = activeModule === "ac2206"
      ? (window.AC2206_STUDIO?.getXP?.() || 0)
      : activeModule === "fe1200"
        ? (window.FE1200_STUDIO?.getXP?.() || 0)
        : activeModule === "ec2204"
          ? (window.EC2204_STUDIO?.getXP?.() || 0)
          : progress.xp;
    xpEl.textContent = `${xpVal} XP`;
  }

  function renderCurrentView() {
    if (ui.view.startsWith("ac-")) {
      window.AC2206_STUDIO?.renderView(ui.view);
      return;
    }
    if (ui.view.startsWith("fe-")) {
      window.FE1200_STUDIO?.renderView(ui.view);
      return;
    }
    if (ui.view.startsWith("ec-")) {
      window.EC2204_STUDIO?.renderView(ui.view);
      return;
    }
    if (ui.view === "hub") renderHub();
    else if (ui.view === "tm") renderTM();
    else if (ui.view === "norm") renderNorm();
    else if (ui.view === "models") renderModels();
    else if (ui.view === "boss") renderBoss();
  }

  /* ------------------------------------------------------------------------
     HOME / HUB VIEW
     ------------------------------------------------------------------------ */
  function renderHub() {
    const container = document.getElementById("view-hub");
    const tmTotal = window.IS2206_TM.cases.length;
    const normTotal = window.IS2206_NORM.datasets.length;
    const modelTotal = window.IS2206_MODELS.scenarios.length;
    const bossTotal = window.IS2206_BOSS.questions.length;

    const totalDone = progress.tmDone.length + progress.normDone.length + progress.modelDone.length;
    const totalAll = tmTotal + normTotal + modelTotal;
    const overallPct = Math.round((totalDone / totalAll) * 100);

    container.innerHTML = `
      <div class="hub-hero">
        <div>
          <h1 id="main-heading" class="page-title" tabindex="-1">IS2206 Study Studio</h1>
          <p class="page-sub">Exam 8 Dec &middot; 90 mins (45 mins per question) &middot; Click any dotted keyword anywhere for a quick definition.</p>
        </div>

        <div class="hub-progress-summary">
          <div class="hub-progress-meta">
            <span>Overall progress</span>
            <span class="mono">${totalDone} / ${totalAll} cases</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
      </div>

      <div class="hub-grid">
        <button type="button" class="topic-card" data-nav="tm">
          <span class="topic-num">01 &middot; Mandatory Q1</span>
          <h2>Transaction Management</h2>
          <p>Walk Dr. Kiely&rsquo;s decision tree step by step and unlock a 45-minute sample Report or Discuss answer.</p>
          <div class="topic-foot">
            <span>${progress.tmDone.length} / ${tmTotal} cases</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card" data-nav="norm">
          <span class="topic-num">02 &middot; Q2 / Q3 Choice</span>
          <h2>Normalisation</h2>
          <p>Follow the repeatable 1NF&ndash;3NF recipe, watch tables split live after every step, and review 45-min workings.</p>
          <div class="topic-foot">
            <span>${progress.normDone.length} / ${normTotal} tables</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card" data-nav="models">
          <span class="topic-num">03 &middot; Q2 / Q3 Choice</span>
          <h2>Data Models</h2>
          <p>Compare RDM, OODM, ORDM &amp; NoSQL with clear pros/cons bullets and 45-min Report &amp; Discuss sample answers.</p>
          <div class="topic-foot">
            <span>${progress.modelDone.length} / ${modelTotal} cases</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>
      </div>

      <div class="hub-secondary-row">
        <button type="button" class="secondary-banner" data-nav="boss">
          <div>
            <h3>Quick Quiz (All Topics)</h3>
            <p>18 short questions spanning all slides &middot; Best: ${progress.bossBest}/${bossTotal}</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>

        <button type="button" class="secondary-banner" id="hub-notes-btn">
          <div>
            <h3>Dr. Kiely&rsquo;s Exam Notes</h3>
            <p>Report vs Discuss structure, 1NF&ndash;5NF rules &amp; comparison table.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    `;

    const notesBtn = document.getElementById("hub-notes-btn");
    if (notesBtn) notesBtn.addEventListener("click", () => openCheatSheet("format"));
  }

  /* ------------------------------------------------------------------------
     WORLD 1: TRANSACTIONS
     ------------------------------------------------------------------------ */
  function loadTMCase(idx) {
    ui.tmCaseIdx = idx;
    ui.tmFoundClues = {};
    ui.tmStepIdx = 0;
    ui.tmVisitedNodes = ["schedule_q"];
    ui.tmWarnNodes = [];
    ui.tmFeedback = null;
    ui.tmCompletedCase = false;
    ui.tmAnswerFmt = "report";
    renderTM();
  }

  function renderTM() {
    const container = document.getElementById("view-tm");
    const cases = window.IS2206_TM.cases;

    container.innerHTML = `
      <div class="page-head">
        <h1 id="main-heading" class="page-title" tabindex="-1">Transaction Management</h1>
        <p class="page-sub">Click clues in the brief, resolve each decision node, and read the 45-minute sample answer at the end.</p>
      </div>

      <div class="view-toolbar">
        <div class="submode-bar" role="tablist" aria-label="Transaction Modes">
          <button type="button" role="tab" class="submode-tab" data-tm-tab="cases" aria-selected="${ui.tmTab === "cases"}">
            Decision Tree (${progress.tmDone.length}/${cases.length})
          </button>
          <button type="button" role="tab" class="submode-tab" data-tm-tab="lab" aria-selected="${ui.tmTab === "lab"}">
            Anomalies &amp; Deadlocks
          </button>
        </div>
        <button type="button" class="text-btn" id="tm-ref-btn">Open quick-map</button>
      </div>

      <div id="tm-stage"></div>
    `;

    document.getElementById("tm-ref-btn").addEventListener("click", () => openCheatSheet("tm"));
    container.querySelectorAll("[data-tm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.tmTab = btn.dataset.tmTab; renderTM(); });
    });

    if (ui.tmTab === "cases") renderTMCasesStage();
    else renderTMLabStage();
  }

  function renderTMCasesStage() {
    const stage = document.getElementById("tm-stage");
    const cases = window.IS2206_TM.cases;
    const c = cases[ui.tmCaseIdx];
    const clueIds = Object.keys(c.clues);
    const foundCount = Object.keys(ui.tmFoundClues).length;
    const curStep = c.steps[ui.tmStepIdx];

    const pillsHtml = cases
      .map((item, i) => {
        const done = progress.tmDone.includes(item.id);
        return `
          <button type="button" class="case-pill${i === ui.tmCaseIdx ? " is-active" : ""}" data-tm-case="${i}">
            ${done ? '<span class="done-mark" aria-hidden="true">&#10003;</span>' : ""}
            <span>${esc(SHORT_TM_LABELS[item.id] || item.title)}</span>
          </button>`;
      })
      .join("");

    const promptHtml = c.segments
      .map((seg) => {
        if (!seg.clueId) return esc(seg.text);
        const found = Boolean(ui.tmFoundClues[seg.clueId]);
        return `<button type="button" class="clue-token${found ? " is-found" : ""}" data-clue="${seg.clueId}" aria-pressed="${found}">${esc(seg.text)}</button>`;
      })
      .join("");

    const foundNotesHtml = clueIds
      .filter((id) => ui.tmFoundClues[id])
      .map((id) => `<span class="clue-note-chip"><strong>${esc(c.clues[id].title)}:</strong> ${linkTerms(c.clues[id].signal)}</span>`)
      .join("");

    let decisionBody = "";
    if (!ui.tmCompletedCase && curStep) {
      const optsHtml = curStep.options
        .map((opt, oIdx) => {
          let cls = "choice-btn";
          let statusMark = "";
          if (ui.tmFeedback && ui.tmFeedback.optionIdx === oIdx) {
            if (opt.quality === "optimal") { cls += " is-correct"; statusMark = '<span aria-hidden="true">&#10003;</span>'; }
            else if (opt.quality === "acceptable") { cls += " is-alt"; statusMark = '<span aria-hidden="true">!</span>'; }
            else { cls += " is-wrong"; statusMark = '<span aria-hidden="true">&times;</span>'; }
          }
          return `
            <button type="button" class="${cls}" data-tm-opt="${oIdx}">
              <span class="choice-title"><span>${esc(opt.label)}</span>${statusMark}</span>
              <span class="choice-hint">${esc(opt.sub)}</span>
            </button>`;
        })
        .join("");

      let fbHtml = "";
      if (ui.tmFeedback) {
        const isGood = ui.tmFeedback.quality === "optimal";
        const isAlt = ui.tmFeedback.quality === "acceptable";
        const cls = isGood ? "fb-good" : isAlt ? "fb-warn" : "fb-bad";
        const icon = isGood ? "&#10003;" : isAlt ? "!" : "&times;";
        const title = isGood ? "Good choice" : isAlt ? "Also defensible" : "Watch out";
        const canAdvance = ui.tmFeedback.quality !== "wrong";
        fbHtml = `
          <div class="feedback-box ${cls}">
            <div class="feedback-head"><span aria-hidden="true">${icon}</span><span>${title}</span></div>
            <div>${linkTerms(ui.tmFeedback.text)}</div>
            ${renderProsCons(ui.tmFeedback.pros, ui.tmFeedback.cons)}
            ${
              canAdvance
                ? `<div style="margin-top:0.85rem;"><button type="button" class="btn btn-primary btn-sm" id="tm-next-step-btn">${
                    ui.tmStepIdx + 1 < c.steps.length ? "Next node &rarr;" : "Finish &amp; view 45-min answer &rarr;"
                  }</button></div>`
                : ""
            }
          </div>`;
      }

      decisionBody = `
        <div class="step-counter">
          <span>Step ${ui.tmStepIdx + 1} of ${c.steps.length}</span>
          <span class="pill-tag is-accent">${esc(STEP_LABELS[curStep.id] || curStep.id)}</span>
        </div>
        <h3 class="decision-question">${esc(curStep.prompt)}</h3>
        <div class="option-stack">${optsHtml}</div>
        ${fbHtml}
      `;
    } else {
      decisionBody = `
        <div class="feedback-box fb-good">
          <div class="feedback-head"><span aria-hidden="true">&#10003;</span><span>Decision tree complete</span></div>
          <div>You resolved every node for <strong>${esc(c.title)}</strong>. Read the full 45-minute model answer or click any keyword below for a quick definition.</div>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-ghost btn-sm" id="tm-replay-btn">Replay</button>
          ${
            ui.tmCaseIdx + 1 < cases.length
              ? `<button type="button" class="btn btn-primary btn-sm" id="tm-next-case-btn">Next case &rarr;</button>`
              : ""
          }
        </div>
      `;
    }

    const bp = c.reportBlueprint;
    const completedExtrasHtml = ui.tmCompletedCase
      ? `
        <div style="display:grid; gap:1rem;">
          ${renderSampleAnswerDisclosure(c.sampleAnswers, { open: true, activeFmt: ui.tmAnswerFmt })}

          <details class="disclosure">
            <summary>Quick Bullet Outline &amp; Clickable Exam Keywords</summary>
            <div class="disclosure-body">
              <div class="outline-grid">
                <div class="outline-block"><h4>Introduction</h4><p>${linkTerms(bp.intro)}</p></div>
                <div class="outline-block"><h4>Scheduling</h4><ul>${bp.scheduling.map((s) => `<li>${linkTerms(s)}</li>`).join("")}</ul></div>
                <div class="outline-block"><h4>Concurrency Control</h4><ul>${bp.concurrency.map((s) => `<li>${linkTerms(s)}</li>`).join("")}</ul></div>
                <div class="outline-block"><h4>Recovery</h4><ul>${bp.recovery.map((s) => `<li>${linkTerms(s)}</li>`).join("")}</ul></div>
                <div class="outline-block"><h4>Conclusion</h4><ul>${bp.conclusion.map((s) => `<li>${linkTerms(s)}</li>`).join("")}</ul></div>
              </div>
              <div style="margin-top:1rem; font-size:0.82rem; color:var(--ink-muted);">Click any keyword for its short definition:</div>
              <div class="keyword-row">${bp.keywords.map((k) => `<button type="button" class="kw-pill" data-term="${esc(k)}">${esc(k)}</button>`).join("")}</div>
            </div>
          </details>
        </div>`
      : "";

    stage.innerHTML = `
      <div class="case-pills" role="region" aria-label="Choose scenario">${pillsHtml}</div>

      <div class="scenario-strip">
        <div class="scenario-strip-head">
          <h2>${esc(c.title)}</h2>
          <div style="display:flex; align-items:center; gap:0.65rem;">
            <span class="pill-tag">${foundCount}/${clueIds.length} clues</span>
            ${foundCount < clueIds.length ? `<button type="button" class="text-btn" id="reveal-clues-btn">Highlight all</button>` : ""}
          </div>
        </div>
        <p class="clue-paragraph">${promptHtml}</p>
        ${foundNotesHtml ? `<div class="clue-notes-list">${foundNotesHtml}</div>` : ""}
      </div>

      <div class="tm-workspace">
        <div class="tree-panel">
          <div class="tree-panel-head">
            <span>Decision flowchart</span>
            <span>Click warm-outlined nodes or choose on the right</span>
          </div>
          <div class="tree-svg-wrap">${buildTMTreeSVG(c, curStep)}</div>
        </div>

        <div class="decision-card">${decisionBody}</div>
      </div>

      ${completedExtrasHtml}
    `;

    stage.querySelectorAll("[data-tm-case]").forEach((btn) => {
      btn.addEventListener("click", () => loadTMCase(Number(btn.dataset.tmCase)));
    });
    stage.querySelectorAll("[data-clue]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.clue;
        if (!ui.tmFoundClues[id]) {
          ui.tmFoundClues[id] = true;
          awardXP(10, `Clue decoded: ${c.clues[id].title}`);
          renderTMCasesStage();
        }
      });
    });
    const revBtn = document.getElementById("reveal-clues-btn");
    if (revBtn) {
      revBtn.addEventListener("click", () => {
        clueIds.forEach((id) => { ui.tmFoundClues[id] = true; });
        renderTMCasesStage();
      });
    }
    stage.querySelectorAll("[data-tm-opt]").forEach((btn) => {
      btn.addEventListener("click", () => handleTMChoice(Number(btn.dataset.tmOpt)));
    });
    stage.querySelectorAll("[data-svg-node]").forEach((g) => {
      g.addEventListener("click", () => {
        if (ui.tmCompletedCase || !curStep) return;
        const nodeId = g.dataset.svgNode;
        const matchIdx = curStep.options.findIndex((o) => o.treeMark && o.treeMark.includes(nodeId));
        if (matchIdx >= 0) handleTMChoice(matchIdx);
      });
    });
    stage.querySelectorAll("[data-ans-fmt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.tmAnswerFmt = btn.dataset.ansFmt;
        renderTMCasesStage();
      });
    });

    const nextStepBtn = document.getElementById("tm-next-step-btn");
    if (nextStepBtn) {
      nextStepBtn.addEventListener("click", () => {
        if (ui.tmStepIdx + 1 < c.steps.length) {
          ui.tmStepIdx += 1;
          ui.tmFeedback = null;
          renderTMCasesStage();
        } else {
          ui.tmCompletedCase = true;
          ui.tmFeedback = null;
          if (!progress.tmDone.includes(c.id)) {
            addUnique(progress.tmDone, c.id);
            awardXP(80, `Completed ${c.title}`);
          }
          renderTM();
        }
      });
    }

    const replayBtn = document.getElementById("tm-replay-btn");
    if (replayBtn) replayBtn.addEventListener("click", () => loadTMCase(ui.tmCaseIdx));
    const nextCaseBtn = document.getElementById("tm-next-case-btn");
    if (nextCaseBtn) nextCaseBtn.addEventListener("click", () => loadTMCase(ui.tmCaseIdx + 1));
  }

  function handleTMChoice(optIdx) {
    const c = window.IS2206_TM.cases[ui.tmCaseIdx];
    const step = c.steps[ui.tmStepIdx];
    if (!step) return;
    const opt = step.options[optIdx];
    if (!opt) return;

    ui.tmFeedback = {
      optionIdx: optIdx,
      quality: opt.quality,
      text: opt.feedback,
      pros: opt.pros || [],
      cons: opt.cons || []
    };
    if (opt.quality === "wrong") {
      ui.tmWarnNodes = [...(opt.treeMark || [])];
      awardXP(0, "", false);
      announce("Not optimal. " + opt.feedback);
    } else {
      ui.tmWarnNodes = [];
      (opt.treeMark || []).forEach((nid) => {
        if (!ui.tmVisitedNodes.includes(nid)) ui.tmVisitedNodes.push(nid);
      });
      awardXP(opt.quality === "optimal" ? 25 : 15, `Resolved ${step.id}`);
    }
    renderTMCasesStage();
  }

  function buildTMTreeSVG(caseObj, curStep) {
    const nodes = window.IS2206_TM.treeNodes;
    const edges = window.IS2206_TM.treeEdges;
    const visited = new Set(ui.tmVisitedNodes);
    const warns = new Set(ui.tmWarnNodes);
    const available = new Set(!ui.tmCompletedCase && curStep ? curStep.availableNodes : []);
    const activeDecision = new Set(!ui.tmCompletedCase && curStep ? curStep.highlightNodes : []);

    const edgesSvg = edges
      .map((e) => {
        let cls = "tree-edge";
        let marker = "url(#arrow-neutral)";
        if (e.dotted) cls += " edge-dotted";
        else if (visited.has(e.from) && visited.has(e.to)) { cls += " edge-active"; marker = "url(#arrow-accent)"; }
        else if (visited.has(e.from) && warns.has(e.to)) { cls += " edge-warn"; marker = "url(#arrow-err)"; }
        return `<path class="${cls}" d="${e.d}" marker-end="${marker}"></path>`;
      })
      .join("");

    const nodesSvg = nodes
      .map((n) => {
        const classes = ["tree-node-group"];
        if (n.type === "decision") classes.push("node-decision");
        if (warns.has(n.id)) classes.push("node-warn");
        else if (visited.has(n.id) && n.type !== "decision") classes.push("node-selected");
        else if (available.has(n.id) || activeDecision.has(n.id)) classes.push("node-available");
        else if (!visited.has(n.id) && ui.tmStepIdx > 0) classes.push("node-dim");

        const lineH = 14;
        const startY = n.y - ((n.label.length - 1) * lineH) / 2 + 4;
        const textLines = n.label.map((line, i) => `<tspan x="${n.x}" y="${startY + i * lineH}">${esc(line)}</tspan>`).join("");
        const noteSvg = n.note ? `<text class="tree-note-text" x="${n.noteX}" y="${n.noteY}">${esc(n.note)}</text>` : "";

        return `
          <g class="${classes.join(" ")}" data-svg-node="${n.id}">
            <circle class="tree-node-circle" cx="${n.x}" cy="${n.y}" r="${n.r}"></circle>
            <text class="tree-node-label">${textLines}</text>
            ${noteSvg}
          </g>`;
      })
      .join("");

    return `
      <svg class="tm-tree-svg" viewBox="0 0 905 450" role="img" aria-label="Transaction Management Design Decisions flowchart">
        <title>Transaction Management Design Decisions</title>
        <defs>
          <marker id="arrow-neutral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" style="fill: var(--border-strong);"></path>
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" style="fill: var(--accent);"></path>
          </marker>
          <marker id="arrow-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" style="fill: var(--err);"></path>
          </marker>
        </defs>
        ${edgesSvg}
        ${nodesSvg}
      </svg>`;
  }

  function renderTMLabStage() {
    const stage = document.getElementById("tm-stage");
    const anomalies = window.IS2206_TM.anomalies;
    const anom = anomalies[ui.anomIdx];
    const drills = window.IS2206_TM.deadlockDrills;
    const curStepObj = anom.steps[ui.anomStep];
    const ansIdx = ui.anomAnswered[anom.id];

    const anomPills = anomalies
      .map(
        (a, i) => `
        <button type="button" class="case-pill${i === ui.anomIdx ? " is-active" : ""}" data-anom-pick="${i}">
          ${progress.tmAnomDone.includes(a.id) ? '<span class="done-mark" aria-hidden="true">&#10003;</span>' : ""}
          <span>${esc(a.name)}</span>
        </button>`
      )
      .join("");

    const rowsHtml = anom.steps
      .map((s, i) => {
        const cls = i === ui.anomStep ? "timeline-row is-current" : i < ui.anomStep ? "timeline-row is-past" : "timeline-row";
        return `
          <div class="${cls}">
            <span class="mono">${esc(s.t)}</span>
            <span class="mono">${esc(s.t1)}</span>
            <span class="mono">${esc(s.t2)}</span>
            <span class="mono"><strong>${esc(s.bal)}</strong></span>
          </div>`;
      })
      .join("");

    stage.innerHTML = `
      <div class="case-pills">${anomPills}</div>

      <div class="surface-card" style="margin-bottom:1.75rem;">
        <h2 style="font-size:1.15rem; margin-bottom:0.35rem;">${esc(anom.name)}</h2>
        <p style="margin:0 0 1.25rem; color:var(--ink-muted); font-size:0.92rem; max-width:68ch;">${linkTerms(anom.summary)}</p>

        <div class="sim-layout">
          <div>
            <div class="timeline-table">
              <div class="timeline-row is-head">${anom.headers.map((h) => `<span>${esc(h)}</span>`).join("")}</div>
              ${rowsHtml}
            </div>
            <div style="display:flex; gap:0.5rem; margin-top:0.85rem; align-items:center;">
              <button type="button" class="btn btn-ghost btn-sm" id="anom-prev" ${ui.anomStep === 0 ? "disabled" : ""}>&larr; Prev</button>
              <button type="button" class="btn btn-primary btn-sm" id="anom-next" ${ui.anomStep >= anom.steps.length - 1 ? "disabled" : ""}>Next &rarr;</button>
              <button type="button" class="text-btn" id="anom-reset" style="margin-left:auto;">Reset</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div class="feedback-box ${ui.anomStep === anom.steps.length - 1 ? "fb-bad" : "fb-warn"}">
              <div class="feedback-head">${esc(curStepObj.t)}</div>
              <div>${linkTerms(curStepObj.note)}</div>
            </div>
            <div>
              <h3 style="font-size:0.95rem; margin-bottom:0.6rem;">${esc(anom.question)}</h3>
              <div class="option-stack">
                ${anom.choices
                  .map((ch, idx) => {
                    let cls = "choice-btn";
                    let icon = "";
                    if (ansIdx === idx) { cls += ch.correct ? " is-correct" : " is-wrong"; icon = ch.correct ? "&#10003;" : "&times;"; }
                    return `
                      <button type="button" class="${cls}" data-anom-choice="${idx}">
                        <span class="choice-title"><span>${esc(ch.text)}</span><span aria-hidden="true">${icon}</span></span>
                      </button>
                      ${ansIdx === idx ? `<div class="choice-note ${ch.correct ? "is-good" : "is-bad"}">${linkTerms(ch.exp)}</div>` : ""}`;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 style="font-family:var(--font-serif); font-size:1.3rem; margin-bottom:1rem;">Timestamping &amp; Deadlock Checks</h2>
      <div style="display:grid; gap:1rem;">
        ${drills
          .map((d) => {
            const picked = ui.drillAnswered[d.id];
            return `
              <div class="surface-card">
                <h3 style="font-size:1rem; margin-bottom:0.4rem;">${esc(d.title)}</h3>
                <p style="margin:0 0 1rem; font-size:0.9rem; color:var(--ink-muted); max-width:68ch;">${linkTerms(d.scenario)}</p>
                <div class="option-stack">
                  ${d.options
                    .map((opt, oi) => {
                      let cls = "choice-btn";
                      let icon = "";
                      if (picked === oi) { cls += opt.correct ? " is-correct" : " is-wrong"; icon = opt.correct ? "&#10003;" : "&times;"; }
                      return `
                        <button type="button" class="${cls}" data-drill-id="${d.id}" data-drill-opt="${oi}">
                          <span class="choice-title"><span>${esc(opt.text)}</span><span aria-hidden="true">${icon}</span></span>
                        </button>
                        ${picked === oi ? `<div class="choice-note ${opt.correct ? "is-good" : "is-bad"}">${linkTerms(opt.exp)}</div>` : ""}`;
                    })
                    .join("")}
                </div>
              </div>`;
          })
          .join("")}
      </div>
    `;

    stage.querySelectorAll("[data-anom-pick]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.anomIdx = Number(btn.dataset.anomPick); ui.anomStep = 0; renderTMLabStage(); });
    });
    document.getElementById("anom-prev").addEventListener("click", () => { if (ui.anomStep > 0) { ui.anomStep -= 1; renderTMLabStage(); } });
    document.getElementById("anom-next").addEventListener("click", () => { if (ui.anomStep < anom.steps.length - 1) { ui.anomStep += 1; renderTMLabStage(); } });
    document.getElementById("anom-reset").addEventListener("click", () => { ui.anomStep = 0; renderTMLabStage(); });

    stage.querySelectorAll("[data-anom-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.anomChoice);
        ui.anomAnswered[anom.id] = idx;
        if (anom.choices[idx].correct && !progress.tmAnomDone.includes(anom.id)) {
          addUnique(progress.tmAnomDone, anom.id);
          awardXP(30, `Completed ${anom.name}`);
        } else if (!anom.choices[idx].correct) awardXP(0, "", false);
        renderTMLabStage();
      });
    });

    stage.querySelectorAll("[data-drill-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const did = btn.dataset.drillId;
        const oi = Number(btn.dataset.drillOpt);
        const drill = drills.find((x) => x.id === did);
        ui.drillAnswered[did] = oi;
        if (drill.options[oi].correct && !progress.tmDrillDone.includes(did)) {
          addUnique(progress.tmDrillDone, did);
          awardXP(30, "Drill complete");
        } else if (!drill.options[oi].correct) awardXP(0, "", false);
        renderTMLabStage();
      });
    });
  }

  /* ------------------------------------------------------------------------
     WORLD 2: NORMALISATION (Recipes + Live Transformed Tables + 45-Min Answer)
     ------------------------------------------------------------------------ */
  function loadNormCase(idx) {
    ui.normCaseIdx = idx;
    ui.normStep = 1;
    ui.normPickedRep = new Set();
    ui.normPickedPk = new Set();
    ui.normStep1Msg = null;
    ui.normStep2Picks = {};
    ui.normStep2Checked = false;
    ui.normStep3Pick = null;
    renderNorm();
  }

  function renderNorm() {
    const container = document.getElementById("view-norm");
    const datasets = window.IS2206_NORM.datasets;

    container.innerHTML = `
      <div class="page-head">
        <h1 id="main-heading" class="page-title" tabindex="-1">Normalisation</h1>
        <p class="page-sub">Each normal form follows the exact same repeatable recipe—solve a step to watch the real tables split live.</p>
      </div>

      <div class="view-toolbar">
        <div class="submode-bar" role="tablist" aria-label="Normalisation Modes">
          <button type="button" role="tab" class="submode-tab" data-norm-tab="forge" aria-selected="${ui.normTab === "forge"}">
            1NF &rarr; 3NF Practice (${progress.normDone.length}/${datasets.length})
          </button>
          <button type="button" role="tab" class="submode-tab" data-norm-tab="advanced" aria-selected="${ui.normTab === "advanced"}">
            BCNF / 4NF / 5NF &amp; ERD Traps
          </button>
        </div>
        <button type="button" class="text-btn" id="norm-ref-btn">Rules reference</button>
      </div>

      <div id="norm-stage"></div>
    `;

    document.getElementById("norm-ref-btn").addEventListener("click", () => openCheatSheet("norm"));
    container.querySelectorAll("[data-norm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.normTab = btn.dataset.normTab; renderNorm(); });
    });

    if (ui.normTab === "forge") renderNormForgeStage();
    else renderNormAdvancedStage();
  }

  function renderNormForgeStage() {
    const stage = document.getElementById("norm-stage");
    const datasets = window.IS2206_NORM.datasets;
    const ds = datasets[ui.normCaseIdx];

    const pillsHtml = datasets
      .map((item, i) => {
        const done = progress.normDone.includes(item.id);
        return `
          <button type="button" class="case-pill${i === ui.normCaseIdx ? " is-active" : ""}" data-norm-case="${i}">
            ${done ? '<span class="done-mark" aria-hidden="true">&#10003;</span>' : ""}
            <span>${esc(SHORT_NORM_LABELS[item.id] || item.title)}</span>
          </button>`;
      })
      .join("");

    const stepChipsHtml = [
      { n: 1, label: "1. 1NF · Repeating & PK" },
      { n: 2, label: "2. 2NF · Partial" },
      { n: 3, label: "3. 3NF · Transitive" },
      { n: 4, label: "4. Schema & 45-Min Answer" }
    ]
      .map((s) => {
        const cls = s.n < ui.normStep ? "step-chip is-done" : s.n === ui.normStep ? "step-chip is-active" : "step-chip";
        return `<span class="${cls}">${s.n < ui.normStep ? "&#10003; " : ""}${s.label}</span>`;
      })
      .join("");

    const tableHtml = `
      <div class="table-wrapper" tabindex="0" role="region" aria-labelledby="norm-tbl-cap" style="margin-bottom:1.5rem;">
        <table class="data-table">
          <caption id="norm-tbl-cap">Starting Dataset: ${esc(ds.title)} &middot; ${esc(ds.source)}</caption>
          <thead>
            <tr>
              ${ds.columns
                .map((col) => {
                  const isRep = ui.normPickedRep.has(col);
                  const isPk = ui.normPickedPk.has(col);
                  const cls = isRep ? "is-selected-col" : isPk ? "is-pk-col" : "";
                  return `<th scope="col" class="${cls}">${esc(col)}${isPk ? " · PK" : ""}${isRep ? " · REP" : ""}</th>`;
                })
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${ds.sampleRows
              .map(
                (row) => `
              <tr>
                ${row
                  .map((cell, ci) => {
                    const col = ds.columns[ci];
                    const cls = [
                      ui.normPickedRep.has(col) ? "is-selected-col" : "",
                      ui.normPickedPk.has(col) ? "is-pk-col" : "",
                      cell === "" ? "is-empty-cell" : ""
                    ].filter(Boolean).join(" ");
                    if (ci === 0) return `<th scope="row" class="${cls}">${cell === "" ? "—" : esc(cell)}</th>`;
                    return `<td class="${cls}">${cell === "" ? "—" : esc(cell)}</td>`;
                  })
                  .join("")}
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

    let workHtml = "";

    if (ui.normStep === 1) {
      workHtml = `
        <div class="surface-card">
          ${renderNormRecipe(1)}
          <h2 style="font-size:1.06rem; margin-bottom:0.35rem;">Apply 1NF to ${esc(ds.title)}</h2>
          <p style="margin:0 0 1.15rem; font-size:0.9rem; color:var(--ink-muted); max-width:66ch;">${linkTerms(ds.step1.instruction)}</p>

          <div style="margin-bottom:1.1rem;">
            <strong style="font-size:0.86rem;">1A. Repeating / multi-valued columns:</strong>
            <div class="chip-pool">
              ${ds.columns.map((col) => `<button type="button" class="attr-chip${ui.normPickedRep.has(col) ? " is-picked" : ""}" data-rep-col="${esc(col)}" aria-pressed="${ui.normPickedRep.has(col)}">${esc(col)}</button>`).join("")}
            </div>
          </div>

          <div style="margin-bottom:1.25rem;">
            <strong style="font-size:0.86rem;">1B. Composite Primary Key (after flattening / splitting):</strong>
            <div class="chip-pool">
              ${ds.columns.map((col) => `<button type="button" class="attr-chip${ui.normPickedPk.has(col) ? " is-pk" : ""}" data-pk-col="${esc(col)}" aria-pressed="${ui.normPickedPk.has(col)}">${esc(col)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="check-1nf-btn">Check 1NF</button>
            <button type="button" class="btn btn-ghost btn-sm" id="hint-1nf-btn">Hint</button>
            <button type="button" class="text-btn" id="autofill-1nf-btn">Show 1NF solution &amp; table</button>
          </div>

          ${
            ui.normStep1Msg
              ? `<div class="feedback-box ${ui.normStep1Msg.type}" style="margin-top:1.15rem;">
                   <div class="feedback-head">${esc(ui.normStep1Msg.title)}</div>
                   <div>${linkTerms(ui.normStep1Msg.text)}</div>
                   ${ui.normStep1Msg.passed ? renderResultTables(ds.step1.actionSummary, ds.step1.resultTables) : ""}
                   ${ui.normStep1Msg.passed ? `<div style="margin-top:1rem;"><button type="button" class="btn btn-primary btn-sm" id="goto-2nf-btn">Continue to 2NF &rarr;</button></div>` : ""}
                 </div>`
              : ""
          }
        </div>`;
    } else if (ui.normStep === 2) {
      const attrs = ds.step2.attributes;
      const allCorrect = ui.normStep2Checked && attrs.every((a) => ui.normStep2Picks[a.name] === a.answer);

      workHtml = `
        <div class="surface-card">
          ${renderNormRecipe(2)}
          <h2 style="font-size:1.06rem; margin-bottom:0.35rem;">Apply 2NF to ${esc(ds.title)}</h2>
          <p style="margin:0 0 1.15rem; font-size:0.9rem; color:var(--ink-muted); max-width:66ch;">${linkTerms(ds.step2.instruction)}</p>

          <div style="display:grid; gap:0.65rem;">
            ${attrs
              .map((attr) => {
                const chosen = ui.normStep2Picks[attr.name];
                const isRight = chosen === attr.answer;
                return `
                  <div class="dep-row">
                    <div>
                      <strong class="mono">${esc(attr.name)}</strong>
                      ${
                        ui.normStep2Checked
                          ? `<div style="font-size:0.82rem; margin-top:0.2rem; color:${isRight ? "var(--accent)" : "var(--err)"};">${isRight ? "&#10003; " : "&times; "}${esc(attr.why)}</div>`
                          : ""
                      }
                    </div>
                    <div class="dep-pills">
                      ${ds.step2.pkChoices
                        .map((pc) => {
                          let cls = "dep-pill";
                          if (chosen === pc.id) cls += ui.normStep2Checked ? (isRight ? " is-right" : " is-wrong") : " is-chosen";
                          return `<button type="button" class="${cls}" data-dep-attr="${esc(attr.name)}" data-dep-val="${esc(pc.id)}">${esc(pc.label)}</button>`;
                        })
                        .join("")}
                    </div>
                  </div>`;
              })
              .join("")}
          </div>

          <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap; margin-top:1.25rem;">
            <button type="button" class="btn btn-primary" id="check-2nf-btn">Check 2NF</button>
            <button type="button" class="text-btn" id="autofill-2nf-btn">Show 2NF solution &amp; tables</button>
            <button type="button" class="text-btn" id="back-1nf-btn" style="margin-left:auto;">&larr; Back to 1NF</button>
          </div>

          ${
            ui.normStep2Checked
              ? `<div class="feedback-box ${allCorrect ? "fb-good" : "fb-bad"}" style="margin-top:1.15rem;">
                   <div class="feedback-head">${allCorrect ? "&#10003; 2NF complete — new tables created" : "&times; Check items marked ×"}</div>
                   <div>${allCorrect ? linkTerms(ds.step2.explanation) : "Fix the items marked × above, then check again."}</div>
                   ${allCorrect ? renderResultTables(ds.step2.actionSummary, ds.step2.resultTables) : ""}
                   ${allCorrect ? `<div style="margin-top:1rem;"><button type="button" class="btn btn-primary btn-sm" id="goto-3nf-btn">Continue to 3NF &rarr;</button></div>` : ""}
                 </div>`
              : ""
          }
        </div>`;
    } else if (ui.normStep === 3) {
      const pickedOpt = ds.step3.options.find((o) => o.id === ui.normStep3Pick);
      workHtml = `
        <div class="surface-card">
          ${renderNormRecipe(3)}
          <h2 style="font-size:1.06rem; margin-bottom:0.35rem;">Apply 3NF to ${esc(ds.title)}</h2>
          <p style="margin:0 0 1rem; font-size:0.9rem; color:var(--ink-muted); max-width:66ch;">${linkTerms(ds.step3.instruction)}</p>
          <div class="soft-box mono" style="margin-bottom:1.15rem; font-size:0.84rem;">${esc(ds.step3.tablePreview)}</div>

          <div class="option-stack">
            ${ds.step3.options
              .map((opt) => {
                let cls = "choice-btn";
                let icon = "";
                if (ui.normStep3Pick === opt.id) { cls += opt.correct ? " is-correct" : " is-wrong"; icon = opt.correct ? "&#10003;" : "&times;"; }
                return `
                  <button type="button" class="${cls}" data-nf3-opt="${esc(opt.id)}">
                    <span class="choice-title"><span>${esc(opt.label)}</span><span aria-hidden="true">${icon}</span></span>
                  </button>`;
              })
              .join("")}
          </div>

          ${
            pickedOpt
              ? `<div class="feedback-box ${pickedOpt.correct ? "fb-good" : "fb-bad"}" style="margin-top:1.15rem;">
                   <div class="feedback-head">${pickedOpt.correct ? "&#10003; 3NF achieved — final split shown below" : "&times; Look closer"}</div>
                   <div>${linkTerms(pickedOpt.feedback)}</div>
                   ${pickedOpt.correct ? renderResultTables(ds.step3.actionSummary, ds.step3.resultTables) : ""}
                   ${pickedOpt.correct ? `<div style="margin-top:1rem;"><button type="button" class="btn btn-primary btn-sm" id="goto-4nf-btn">View Final Schema &amp; 45-Min Answer &rarr;</button></div>` : ""}
                 </div>`
              : ""
          }
        </div>`;
    } else {
      workHtml = `
        <div class="surface-card" style="margin-bottom:1.15rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <h2 style="font-size:1.18rem;">Final 3NF Schema &mdash; ${esc(ds.title)}</h2>
            <div style="display:flex; gap:0.5rem;">
              <button type="button" class="btn btn-ghost btn-sm" id="replay-norm-btn">Replay</button>
              ${ui.normCaseIdx + 1 < datasets.length ? `<button type="button" class="btn btn-primary btn-sm" id="next-norm-btn">Next table &rarr;</button>` : ""}
            </div>
          </div>

          <div class="schema-grid">
            ${ds.finalRelations
              .map(
                (rel) => `
              <div class="rel-card">
                <div class="rel-card-title">${esc(rel.name)}</div>
                <ul class="rel-attr-list">
                  ${rel.attrs
                    .map((a) => {
                      const badge = a.k ? `<span class="key-badge${a.k === "FK" ? " is-fk" : ""}">${esc(a.k)}</span>` : "";
                      return `<li><span>${esc(a.n)}</span>${badge}</li>`;
                    })
                    .join("")}
                </ul>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div style="display:grid; gap:1rem;">
          ${renderSampleAnswerDisclosure(ds.sampleAnswer, { open: true })}

          <details class="disclosure">
            <summary>ERD Cardinalities &amp; Quick Commentary</summary>
            <div class="disclosure-body">
              <div class="outline-grid">
                <div class="outline-block">
                  <h4>Relationships (No M:N)</h4>
                  <ul class="mono">${ds.relationships.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
                </div>
                <div class="outline-block">
                  <h4>Step Commentary</h4>
                  <ul>${ds.examCommentary.map((c) => `<li>${linkTerms(c)}</li>`).join("")}</ul>
                </div>
              </div>
            </div>
          </details>
        </div>`;
    }

    stage.innerHTML = `
      <div class="case-pills" role="region" aria-label="Choose dataset">${pillsHtml}</div>
      <div class="step-strip">${stepChipsHtml}</div>
      ${ui.normStep < 4 ? tableHtml : ""}
      ${workHtml}
    `;

    stage.querySelectorAll("[data-norm-case]").forEach((btn) => {
      btn.addEventListener("click", () => loadNormCase(Number(btn.dataset.normCase)));
    });

    if (ui.normStep === 1) {
      stage.querySelectorAll("[data-rep-col]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const col = btn.dataset.repCol;
          if (ui.normPickedRep.has(col)) ui.normPickedRep.delete(col);
          else ui.normPickedRep.add(col);
          renderNormForgeStage();
        });
      });
      stage.querySelectorAll("[data-pk-col]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const col = btn.dataset.pkCol;
          if (ui.normPickedPk.has(col)) ui.normPickedPk.delete(col);
          else ui.normPickedPk.add(col);
          renderNormForgeStage();
        });
      });
      document.getElementById("hint-1nf-btn").addEventListener("click", () => {
        ui.normStep1Msg = { type: "fb-warn", title: "! Hint", text: ds.step1.hint, passed: false };
        renderNormForgeStage();
      });
      document.getElementById("autofill-1nf-btn").addEventListener("click", () => {
        ui.normPickedRep = new Set(ds.step1.repeatingCols);
        ui.normPickedPk = new Set(ds.step1.pkCols);
        ui.normStep1Msg = { type: "fb-good", title: "✓ 1NF solution applied", text: ds.step1.explanation, passed: true };
        renderNormForgeStage();
      });
      document.getElementById("check-1nf-btn").addEventListener("click", () => {
        const expectedRep = new Set(ds.step1.repeatingCols);
        const expectedPk = new Set(ds.step1.pkCols);
        const repOk = expectedRep.size === ui.normPickedRep.size && [...expectedRep].every((x) => ui.normPickedRep.has(x));
        const pkOk = expectedPk.size === ui.normPickedPk.size && [...expectedPk].every((x) => ui.normPickedPk.has(x));
        if (repOk && pkOk) {
          ui.normStep1Msg = { type: "fb-good", title: "✓ 1NF complete", text: ds.step1.explanation, passed: true };
          awardXP(30, "Achieved 1NF");
        } else {
          const parts = [];
          if (!repOk) parts.push(`Expected ${ds.step1.repeatingCols.length} repeating columns.`);
          if (!pkOk) parts.push(`Expected ${ds.step1.pkCols.length} primary key columns.`);
          ui.normStep1Msg = { type: "fb-bad", title: "× Adjust your selection", text: parts.join(" "), passed: false };
          awardXP(0, "", false);
        }
        renderNormForgeStage();
      });
      const go2 = document.getElementById("goto-2nf-btn");
      if (go2) go2.addEventListener("click", () => { ui.normStep = 2; renderNormForgeStage(); });
    } else if (ui.normStep === 2) {
      stage.querySelectorAll("[data-dep-attr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.normStep2Picks[btn.dataset.depAttr] = btn.dataset.depVal;
          ui.normStep2Checked = false;
          renderNormForgeStage();
        });
      });
      document.getElementById("back-1nf-btn").addEventListener("click", () => { ui.normStep = 1; renderNormForgeStage(); });
      document.getElementById("autofill-2nf-btn").addEventListener("click", () => {
        ds.step2.attributes.forEach((a) => { ui.normStep2Picks[a.name] = a.answer; });
        ui.normStep2Checked = true;
        renderNormForgeStage();
      });
      document.getElementById("check-2nf-btn").addEventListener("click", () => {
        ui.normStep2Checked = true;
        const ok = ds.step2.attributes.every((a) => ui.normStep2Picks[a.name] === a.answer);
        if (ok) awardXP(35, "Achieved 2NF");
        else awardXP(0, "", false);
        renderNormForgeStage();
      });
      const go3 = document.getElementById("goto-3nf-btn");
      if (go3) go3.addEventListener("click", () => { ui.normStep = 3; renderNormForgeStage(); });
    } else if (ui.normStep === 3) {
      stage.querySelectorAll("[data-nf3-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.normStep3Pick = btn.dataset.nf3Opt;
          const opt = ds.step3.options.find((o) => o.id === ui.normStep3Pick);
          if (opt?.correct) awardXP(35, "Achieved 3NF");
          else awardXP(0, "", false);
          renderNormForgeStage();
        });
      });
      const go4 = document.getElementById("goto-4nf-btn");
      if (go4) {
        go4.addEventListener("click", () => {
          ui.normStep = 4;
          if (!progress.normDone.includes(ds.id)) {
            addUnique(progress.normDone, ds.id);
            awardXP(50, `Completed ${ds.title}`);
          }
          renderNorm();
        });
      }
    } else {
      const repBtn = document.getElementById("replay-norm-btn");
      if (repBtn) repBtn.addEventListener("click", () => loadNormCase(ui.normCaseIdx));
      const nxtBtn = document.getElementById("next-norm-btn");
      if (nxtBtn) nxtBtn.addEventListener("click", () => loadNormCase(ui.normCaseIdx + 1));
    }
  }

  function renderNormAdvancedStage() {
    const stage = document.getElementById("norm-stage");
    const items = window.IS2206_NORM.advancedChallenges;

    stage.innerHTML = `
      <div class="focus-column" style="display:grid; gap:1.25rem;">
        ${items
          .map((ch) => {
            const picked = ui.normAdvAnswered[ch.id];
            return `
              <article class="surface-card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                  <span class="pill-tag is-accent">${esc(ch.badge)}</span>
                  ${progress.normAdvDone.includes(ch.id) ? '<span class="done-mark">&#10003; Done</span>' : ""}
                </div>
                <h3 style="font-size:1.02rem; margin-bottom:0.45rem;">${esc(ch.title)}</h3>
                <p style="margin:0 0 1rem; font-size:0.9rem; color:var(--ink-muted);">${linkTerms(ch.prompt)}</p>
                <div class="option-stack">
                  ${ch.options
                    .map((opt, idx) => {
                      let cls = "choice-btn";
                      let icon = "";
                      if (picked === idx) { cls += opt.correct ? " is-correct" : " is-wrong"; icon = opt.correct ? "&#10003;" : "&times;"; }
                      return `
                        <button type="button" class="${cls}" data-adv-id="${ch.id}" data-adv-opt="${idx}">
                          <span class="choice-title"><span>${esc(opt.text)}</span><span aria-hidden="true">${icon}</span></span>
                        </button>
                        ${picked === idx ? `<div class="choice-note ${opt.correct ? "is-good" : "is-bad"}">${linkTerms(opt.exp)}</div>` : ""}`;
                    })
                    .join("")}
                </div>
              </article>`;
          })
          .join("")}
      </div>
    `;

    stage.querySelectorAll("[data-adv-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.advId;
        const idx = Number(btn.dataset.advOpt);
        const item = items.find((x) => x.id === id);
        ui.normAdvAnswered[id] = idx;
        if (item.options[idx].correct && !progress.normAdvDone.includes(id)) {
          addUnique(progress.normAdvDone, id);
          awardXP(35, `Cleared ${item.badge}`);
        } else if (!item.options[idx].correct) awardXP(0, "", false);
        renderNormAdvancedStage();
      });
    });
  }

  /* ------------------------------------------------------------------------
     WORLD 3: DATA MODELS (Bulleted Pros/Cons + 45-Min Model Answers)
     ------------------------------------------------------------------------ */
  function loadModelCase(idx) {
    ui.modelCaseIdx = idx;
    ui.modelPick = null;
    ui.modelSpPicks = new Set();
    ui.modelSpChecked = false;
    renderModels();
  }

  function renderModels() {
    const container = document.getElementById("view-models");
    const scens = window.IS2206_MODELS.scenarios;

    container.innerHTML = `
      <div class="page-head">
        <h1 id="main-heading" class="page-title" tabindex="-1">Data Models</h1>
        <p class="page-sub">Match systems to RDM, OODM, ORDM, or NoSQL—see clear benefits &amp; drawbacks and full exam answers.</p>
      </div>

      <div class="view-toolbar">
        <div class="submode-bar" role="tablist" aria-label="Data Models Modes">
          <button type="button" role="tab" class="submode-tab" data-m-tab="architect" aria-selected="${ui.modelTab === "architect"}">
            Scenarios (${progress.modelDone.length}/${scens.length})
          </button>
          <button type="button" role="tab" class="submode-tab" data-m-tab="debate" aria-selected="${ui.modelTab === "debate"}">
            2025 Q1(a) Debate ${progress.debateDone ? "&#10003;" : ""}
          </button>
          <button type="button" role="tab" class="submode-tab" data-m-tab="blitz" aria-selected="${ui.modelTab === "blitz"}">
            Flashcard Sort
          </button>
          <button type="button" role="tab" class="submode-tab" data-m-tab="engines" aria-selected="${ui.modelTab === "engines"}">
            DB-Engines (11)
          </button>
        </div>
        <button type="button" class="text-btn" id="models-ref-btn">Comparison table</button>
      </div>

      <div id="models-stage"></div>
    `;

    document.getElementById("models-ref-btn").addEventListener("click", () => openCheatSheet("models"));
    container.querySelectorAll("[data-m-tab]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.modelTab = btn.dataset.mTab; renderModels(); });
    });

    if (ui.modelTab === "architect") renderModelArchitect();
    else if (ui.modelTab === "debate") renderModelDebate();
    else if (ui.modelTab === "blitz") renderModelBlitz();
    else renderDbEnginesMatch();
  }

  function renderModelArchitect() {
    const stage = document.getElementById("models-stage");
    const scens = window.IS2206_MODELS.scenarios;
    const sc = scens[ui.modelCaseIdx];
    const quads = window.IS2206_MODELS.quadrants;

    const pillsHtml = scens
      .map((item, i) => {
        const done = progress.modelDone.includes(item.id);
        return `
          <button type="button" class="case-pill${i === ui.modelCaseIdx ? " is-active" : ""}" data-m-case="${i}">
            ${done ? '<span class="done-mark" aria-hidden="true">&#10003;</span>' : ""}
            <span>${esc(SHORT_MODEL_LABELS[item.id] || item.title)}</span>
          </button>`;
      })
      .join("");

    const fb = ui.modelPick ? sc.modelFeedback[ui.modelPick] : null;
    const modelPassed = fb && fb.verdict !== "wrong";
    const spCorrectIds = sc.sellingPoints.filter((s) => s.correct).map((s) => s.id);
    const spPassed =
      ui.modelSpChecked &&
      spCorrectIds.length === ui.modelSpPicks.size &&
      spCorrectIds.every((id) => ui.modelSpPicks.has(id));

    stage.innerHTML = `
      <div class="case-pills" role="region" aria-label="Choose scenario">${pillsHtml}</div>

      <div class="surface-card" style="margin-bottom:1.5rem;">
        <h2 style="font-size:1.18rem; margin-bottom:0.45rem;">${esc(sc.title)}</h2>
        <p style="margin:0 0 1rem; font-size:0.95rem; color:var(--ink-muted); max-width:68ch;">${esc(sc.brief)}</p>
        <div class="keyword-row">
          ${sc.clues.map((cl) => `<span class="pill-tag">${esc(cl)}</span>`).join("")}
        </div>
      </div>

      <div class="surface-card" style="margin-bottom:1.5rem;">
        <h3 style="font-size:1rem; margin-bottom:1rem;">1. Choose the best model on Dr. Kiely&rsquo;s 2&times;2 matrix (or NoSQL)</h3>

        <div class="quadrant-wrap">
          <div class="quadrant-y">Query: Non-set &rarr; Set-based</div>
          <div class="quadrant-grid">
            ${quads
              .map((q) => {
                const isPicked = ui.modelPick === q.id;
                const isWrong = isPicked && sc.modelFeedback[q.id]?.verdict === "wrong";
                const isGood = isPicked && !isWrong;
                return `
                  <button type="button" class="quad-cell${isGood ? " is-selected" : ""}${isWrong ? " is-wrong" : ""}" data-pick-model="${q.id}" ${q.id === "FBS" ? "disabled" : ""}>
                    <div style="font-weight:600; font-size:0.96rem;">${esc(q.title)}</div>
                    <div style="font-size:0.82rem; color:var(--ink-muted);">${esc(q.pos)}</div>
                  </button>`;
              })
              .join("")}
          </div>
          <div class="quadrant-x">
            <span>Simple data</span>
            <span>Complex data</span>
          </div>
        </div>

        <button type="button" class="quad-cell${ui.modelPick === "NoSQL" ? (sc.modelFeedback.NoSQL.verdict === "wrong" ? " is-wrong" : " is-selected") : ""}" style="width:100%; margin-top:0.75rem;" data-pick-model="NoSQL">
          <div style="font-weight:600; font-size:0.96rem;">NoSQL (&ldquo;Not Only SQL&rdquo;)</div>
          <div style="font-size:0.82rem; color:var(--ink-muted);">Horizontal scale &middot; Flexible schema &middot; BASE eventual consistency</div>
        </button>

        ${
          fb
            ? `<div class="feedback-box ${fb.verdict === "optimal" ? "fb-good" : fb.verdict === "acceptable" ? "fb-warn" : "fb-bad"}" style="margin-top:1.15rem;">
                 <div class="feedback-head">${fb.verdict === "optimal" ? "&#10003; Best fit" : fb.verdict === "acceptable" ? "! Defensible alternative" : "&times; Weak fit"}</div>
                 <div>${linkTerms(fb.summary)}</div>
                 ${renderProsCons(fb.pros, fb.cons)}
               </div>`
            : ""
        }
      </div>

      ${
        modelPassed
          ? `<div class="surface-card" style="margin-bottom:1.25rem;">
               <h3 style="font-size:1rem; margin-bottom:0.85rem;">2. ${esc(sc.sellingPointsPrompt)}</h3>
               <div class="option-stack">
                 ${sc.sellingPoints
                   .map((sp) => {
                     const picked = ui.modelSpPicks.has(sp.id);
                     let cls = "choice-btn";
                     if (ui.modelSpChecked && picked) cls += sp.correct ? " is-correct" : " is-wrong";
                     else if (picked) cls += " is-alt";
                     return `
                       <button type="button" class="${cls}" data-sp-id="${sp.id}" aria-pressed="${picked}">
                         <span class="choice-title"><span>${picked ? "&#9745;" : "&#9744;"} ${esc(sp.text)}</span></span>
                       </button>`;
                   })
                   .join("")}
               </div>
               <div style="margin-top:1rem;">
                 <button type="button" class="btn btn-primary" id="check-sp-btn">Check justifications</button>
               </div>
               ${
                 ui.modelSpChecked
                   ? `<div class="feedback-box ${spPassed ? "fb-good" : "fb-bad"}" style="margin-top:1rem;">
                        <div class="feedback-head">${spPassed ? "&#10003; Solid justification" : "&times; Pick only the 2 accurate selling points"}</div>
                        <div>${linkTerms(sc.examTakeaway)}</div>
                        ${
                          spPassed && ui.modelCaseIdx + 1 < scens.length
                            ? `<div style="margin-top:0.85rem;"><button type="button" class="btn btn-primary btn-sm" id="next-model-btn">Next scenario &rarr;</button></div>`
                            : ""
                        }
                      </div>`
                   : ""
               }
             </div>
             ${spPassed ? renderSampleAnswerDisclosure(sc.sampleAnswer, { open: true }) : ""}`
          : ""
      }
    `;

    stage.querySelectorAll("[data-m-case]").forEach((btn) => {
      btn.addEventListener("click", () => loadModelCase(Number(btn.dataset.mCase)));
    });
    stage.querySelectorAll("[data-pick-model]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.dataset.pickModel;
        ui.modelPick = m;
        ui.modelSpPicks = new Set();
        ui.modelSpChecked = false;
        if (sc.modelFeedback[m]?.verdict !== "wrong") awardXP(25, `Selected ${m}`);
        else awardXP(0, "", false);
        renderModelArchitect();
      });
    });
    stage.querySelectorAll("[data-sp-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.spId;
        if (ui.modelSpPicks.has(id)) ui.modelSpPicks.delete(id);
        else ui.modelSpPicks.add(id);
        ui.modelSpChecked = false;
        renderModelArchitect();
      });
    });
    const checkSp = document.getElementById("check-sp-btn");
    if (checkSp) {
      checkSp.addEventListener("click", () => {
        ui.modelSpChecked = true;
        const ok = spCorrectIds.length === ui.modelSpPicks.size && spCorrectIds.every((id) => ui.modelSpPicks.has(id));
        if (ok && !progress.modelDone.includes(sc.id)) {
          addUnique(progress.modelDone, sc.id);
          awardXP(55, `Mastered ${sc.title}`);
        } else if (!ok) awardXP(0, "", false);
        renderModels();
      });
    }
    const nxt = document.getElementById("next-model-btn");
    if (nxt) nxt.addEventListener("click", () => loadModelCase(ui.modelCaseIdx + 1));
  }

  function renderModelDebate() {
    const stage = document.getElementById("models-stage");
    const db = window.IS2206_MODELS.debate2025;
    const vObj = db.verdictOptions.find((v) => v.id === ui.debateVerdict);
    const allOk =
      vObj?.correct &&
      db.pillars.every((p, i) => ui.debatePillars[i] !== undefined && p.options[ui.debatePillars[i]]?.correct);

    stage.innerHTML = `
      <div class="focus-column" style="display:grid; gap:1.25rem;">
        <div class="surface-card">
          <span class="pill-tag is-accent" style="margin-bottom:0.6rem;">Winter 2025/26 Q1(a) &middot; Discuss Essay (35 Marks)</span>
          <h2 style="font-family:var(--font-serif); font-size:1.25rem; margin-bottom:0.75rem;">${esc(db.statement)}</h2>
          <div class="option-stack">
            ${db.verdictOptions
              .map((v) => {
                let cls = "choice-btn";
                let icon = "";
                if (ui.debateVerdict === v.id) { cls += v.correct ? " is-correct" : " is-wrong"; icon = v.correct ? "&#10003;" : "&times;"; }
                return `
                  <button type="button" class="${cls}" data-debate-v="${v.id}">
                    <span class="choice-title"><span>${esc(v.label)}</span><span aria-hidden="true">${icon}</span></span>
                  </button>
                  ${ui.debateVerdict === v.id ? `<div class="choice-note ${v.correct ? "is-good" : "is-bad"}">${linkTerms(v.exp)}</div>` : ""}`;
              })
              .join("")}
          </div>
        </div>

        ${db.pillars
          .map((p, i) => {
            const picked = ui.debatePillars[i];
            return `
              <div class="surface-card">
                <h3 style="font-size:1rem; margin-bottom:0.75rem;">${esc(p.criterion)}</h3>
                <div class="option-stack">
                  ${p.options
                    .map((opt, oi) => {
                      let cls = "choice-btn";
                      let icon = "";
                      if (picked === oi) { cls += opt.correct ? " is-correct" : " is-wrong"; icon = opt.correct ? "&#10003;" : "&times;"; }
                      return `
                        <button type="button" class="${cls}" data-pillar="${i}" data-popt="${oi}">
                          <span class="choice-title"><span>${esc(opt.text)}</span><span aria-hidden="true">${icon}</span></span>
                        </button>
                        ${picked === oi ? `<div class="choice-note ${opt.correct ? "is-good" : "is-bad"}">${linkTerms(opt.exp)}</div>` : ""}`;
                    })
                    .join("")}
                </div>
              </div>`;
          })
          .join("")}

        ${allOk ? renderSampleAnswerDisclosure(db.sampleAnswer, { open: true }) : renderSampleAnswerDisclosure(db.sampleAnswer, { open: false })}
      </div>
    `;

    function checkDone() {
      const vOk = db.verdictOptions.find((v) => v.id === ui.debateVerdict)?.correct;
      const pOk = db.pillars.every((p, i) => ui.debatePillars[i] !== undefined && p.options[ui.debatePillars[i]]?.correct);
      if (vOk && pOk && !progress.debateDone) {
        progress.debateDone = true;
        awardXP(60, "Completed Q1(a) Debate");
      }
    }

    stage.querySelectorAll("[data-debate-v]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.debateVerdict = btn.dataset.debateV;
        if (db.verdictOptions.find((v) => v.id === ui.debateVerdict)?.correct) awardXP(20, "Thesis set");
        else awardXP(0, "", false);
        checkDone();
        renderModels();
      });
    });
    stage.querySelectorAll("[data-pillar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pi = Number(btn.dataset.pillar);
        const oi = Number(btn.dataset.popt);
        ui.debatePillars[pi] = oi;
        if (db.pillars[pi].options[oi].correct) awardXP(20, "Criterion complete");
        else awardXP(0, "", false);
        checkDone();
        renderModels();
      });
    });
  }

  function renderModelBlitz() {
    const stage = document.getElementById("models-stage");
    const items = window.IS2206_MODELS.sorterItems;

    if (ui.blitzDone) {
      stage.innerHTML = `
        <div class="focus-column surface-card" style="text-align:center; padding:2.5rem;">
          <h2 class="page-title" style="margin-bottom:0.5rem;">${ui.blitzScore} / ${items.length}</h2>
          <p style="color:var(--ink-muted); margin:0 auto 1.5rem;">All cards drawn from Dr. Kiely&rsquo;s comparison slides and your notes.</p>
          <button type="button" class="btn btn-primary" id="blitz-restart-btn">Play again</button>
        </div>`;
      document.getElementById("blitz-restart-btn").addEventListener("click", () => {
        ui.blitzIdx = 0; ui.blitzScore = 0; ui.blitzFeedback = null; ui.blitzDone = false;
        renderModelBlitz();
      });
      return;
    }

    const item = items[ui.blitzIdx];
    const pct = Math.round((ui.blitzIdx / items.length) * 100);

    stage.innerHTML = `
      <div class="focus-column surface-card">
        <div class="step-counter" style="margin-bottom:0.65rem;">
          <span>Card ${ui.blitzIdx + 1} of ${items.length}</span>
          <span class="mono">Score: ${ui.blitzScore}</span>
        </div>
        <div class="progress-track" style="margin-bottom:1.5rem;"><div class="progress-fill" style="width:${pct}%"></div></div>

        <div class="soft-box" style="text-align:center; padding:2rem 1.25rem;">
          <div style="font-size:1.15rem; font-weight:600; text-wrap:balance;">${linkTerms(item.text)}</div>
        </div>

        <div class="blitz-buckets">
          ${[
            { id: "RDM", label: "Relational (RDM)" },
            { id: "OODM", label: "Object-Oriented (OODM)" },
            { id: "ORDM", label: "Object-Relational (ORDM)" },
            { id: "NoSQL", label: "NoSQL" }
          ]
            .map((b) => `<button type="button" class="bucket-btn" data-blitz-bucket="${b.id}" ${ui.blitzFeedback ? "disabled" : ""}>${b.label}</button>`)
            .join("")}
        </div>

        ${
          ui.blitzFeedback
            ? `<div class="feedback-box ${ui.blitzFeedback.correct ? "fb-good" : "fb-bad"}" style="margin-top:1.25rem;">
                 <div class="feedback-head">${ui.blitzFeedback.correct ? "&#10003; Correct" : `&times; ${ui.blitzFeedback.expected}`}</div>
                 <div>${linkTerms(item.why)}</div>
                 <div style="margin-top:0.85rem;"><button type="button" class="btn btn-primary btn-sm" id="blitz-next-btn">${ui.blitzIdx + 1 < items.length ? "Next card &rarr;" : "See score &rarr;"}</button></div>
               </div>`
            : ""
        }
      </div>
    `;

    stage.querySelectorAll("[data-blitz-bucket]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ok = btn.dataset.blitzBucket === item.bucket;
        if (ok) { ui.blitzScore += 1; awardXP(15, "Correct bucket"); }
        else awardXP(0, "", false);
        ui.blitzFeedback = { correct: ok, expected: item.bucket };
        renderModelBlitz();
      });
    });

    const nxt = document.getElementById("blitz-next-btn");
    if (nxt) {
      nxt.addEventListener("click", () => {
        if (ui.blitzIdx + 1 < items.length) { ui.blitzIdx += 1; ui.blitzFeedback = null; renderModelBlitz(); }
        else {
          ui.blitzDone = true;
          if (ui.blitzScore > progress.blitzBest) { progress.blitzBest = ui.blitzScore; saveProgress(); }
          renderModels();
        }
      });
    }
  }

  function renderDbEnginesMatch() {
    const stage = document.getElementById("models-stage");
    const pairs = window.IS2206_MODELS.dbEnginesMatch;
    const allCats = pairs.map((p) => p.category);
    const rightCount = ui.enginesChecked ? pairs.filter((p, i) => ui.enginesPicks[i] === p.category).length : 0;

    stage.innerHTML = `
      <div class="surface-card">
        <h2 style="font-size:1.12rem; margin-bottom:0.35rem;">Nov 2026 DB-Engines Categories (241126 Slide 18)</h2>
        <p style="margin:0 0 1.25rem; font-size:0.9rem; color:var(--ink-muted);">Match each real-world example from the lecture pie chart to its database category.</p>

        <div style="display:grid; gap:0.65rem;">
          ${pairs
            .map((p, i) => {
              const val = ui.enginesPicks[i] || "";
              const ok = ui.enginesChecked && val === p.category;
              const bad = ui.enginesChecked && val !== p.category;
              return `
                <div class="dep-row" style="${ok ? "background:var(--accent-soft);" : bad ? "background:var(--err-soft);" : ""}">
                  <label for="eng-sel-${i}" style="font-size:0.9rem; font-weight:500; max-width:48ch;">${esc(p.useCase)}</label>
                  <div style="display:flex; flex-direction:column; align-items:flex-end; gap:0.2rem;">
                    <select id="eng-sel-${i}" data-eng-idx="${i}" style="min-block-size:2.2rem; padding:0.25rem 0.6rem; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); color:var(--ink); font-family:inherit; font-size:0.86rem;">
                      <option value="">Choose category&hellip;</option>
                      ${allCats.map((cat) => `<option value="${esc(cat)}" ${val === cat ? "selected" : ""}>${esc(cat)}</option>`).join("")}
                    </select>
                    ${bad ? `<span style="font-size:0.78rem; color:var(--err); font-weight:600;">${esc(p.category)}</span>` : ""}
                  </div>
                </div>`;
            })
            .join("")}
        </div>

        <div style="display:flex; gap:0.75rem; align-items:center; margin-top:1.25rem;">
          <button type="button" class="btn btn-primary" id="check-eng-btn">Check matches</button>
          <button type="button" class="text-btn" id="reset-eng-btn">Clear</button>
        </div>

        ${
          ui.enginesChecked
            ? `<div class="feedback-box ${rightCount === pairs.length ? "fb-good" : "fb-warn"}" style="margin-top:1rem;">
                 <div class="feedback-head">${rightCount} / ${pairs.length} matched</div>
                 <div>${rightCount === pairs.length ? "Every DB-Engines category matched." : "Check the highlighted answers above and try again."}</div>
               </div>`
            : ""
        }
      </div>
    `;

    stage.querySelectorAll("[data-eng-idx]").forEach((sel) => {
      sel.addEventListener("change", () => { ui.enginesPicks[Number(sel.dataset.engIdx)] = sel.value; ui.enginesChecked = false; });
    });
    document.getElementById("check-eng-btn").addEventListener("click", () => {
      ui.enginesChecked = true;
      const right = pairs.filter((p, i) => ui.enginesPicks[i] === p.category).length;
      if (right === pairs.length && !progress.enginesDone) { progress.enginesDone = true; awardXP(70, "Matched all 11 categories"); }
      renderModels();
    });
    document.getElementById("reset-eng-btn").addEventListener("click", () => { ui.enginesPicks = {}; ui.enginesChecked = false; renderDbEnginesMatch(); });
  }

  /* ------------------------------------------------------------------------
     QUICK QUIZ
     ------------------------------------------------------------------------ */
  function renderBoss() {
    const container = document.getElementById("view-boss");
    const qs = window.IS2206_BOSS.questions;

    if (ui.bossFinished) {
      const pct = Math.round((ui.bossScore / qs.length) * 100);
      const band = pct >= 70 ? "First-Class Honours (1H1)" : pct >= 60 ? "2H1" : pct >= 50 ? "2H2" : "Keep reviewing";
      container.innerHTML = `
        <div class="focus-column surface-card" style="text-align:center; padding:2.75rem 1.75rem;">
          <span class="pill-tag is-accent" style="margin-bottom:0.75rem;">${esc(band)}</span>
          <h1 id="main-heading" class="page-title" tabindex="-1" style="margin-bottom:0.5rem;">${ui.bossScore} / ${qs.length} (${pct}%)</h1>
          <p style="color:var(--ink-muted); margin:0 auto 1.5rem;">Covers Transactions, Normalisation, Data Models, DBMS architecture, and exam format.</p>
          <div style="display:flex; justify-content:center; gap:0.75rem;">
            <button type="button" class="btn btn-primary" id="boss-retry-btn">Try again</button>
            <button type="button" class="btn btn-ghost" data-nav="hub">Home</button>
          </div>
        </div>`;
      document.getElementById("boss-retry-btn").addEventListener("click", () => {
        ui.bossIdx = 0; ui.bossScore = 0; ui.bossChoice = null; ui.bossFinished = false;
        renderBoss();
      });
      return;
    }

    const q = qs[ui.bossIdx];
    const pct = Math.round((ui.bossIdx / qs.length) * 100);

    container.innerHTML = `
      <div class="focus-column">
        <div class="page-head">
          <h1 id="main-heading" class="page-title" tabindex="-1">Quick Quiz</h1>
          <p class="page-sub">18 focused questions across all 30 lecture PDFs.</p>
        </div>

        <div class="surface-card">
          <div class="step-counter" style="margin-bottom:0.65rem;">
            <span class="pill-tag">${esc(q.topic)}</span>
            <span class="mono">${ui.bossIdx + 1} / ${qs.length} &middot; Score ${ui.bossScore}</span>
          </div>
          <div class="progress-track" style="margin-bottom:1.5rem;"><div class="progress-fill" style="width:${pct}%"></div></div>

          <h2 style="font-size:1.12rem; margin-bottom:1.15rem;">${linkTerms(q.q)}</h2>

          <div class="option-stack">
            ${q.options
              .map((opt, idx) => {
                let cls = "choice-btn";
                let icon = "";
                if (ui.bossChoice !== null) {
                  if (idx === q.answer) { cls += " is-correct"; icon = "&#10003;"; }
                  else if (idx === ui.bossChoice) { cls += " is-wrong"; icon = "&times;"; }
                }
                return `
                  <button type="button" class="${cls}" data-boss-opt="${idx}" ${ui.bossChoice !== null ? "disabled" : ""}>
                    <span class="choice-title"><span>${esc(opt)}</span><span aria-hidden="true">${icon}</span></span>
                  </button>`;
              })
              .join("")}
          </div>

          ${
            ui.bossChoice !== null
              ? `<div class="feedback-box ${ui.bossChoice === q.answer ? "fb-good" : "fb-bad"}" style="margin-top:1.15rem;">
                   <div class="feedback-head">${ui.bossChoice === q.answer ? "&#10003; Correct" : "&times; Review this slide"}</div>
                   <div>${linkTerms(q.why)}</div>
                   <div style="margin-top:0.85rem;">
                     <button type="button" class="btn btn-primary btn-sm" id="boss-next-btn">${ui.bossIdx + 1 < qs.length ? "Next question &rarr;" : "Finish &rarr;"}</button>
                   </div>
                 </div>`
              : ""
          }
        </div>
      </div>
    `;

    container.querySelectorAll("[data-boss-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.bossOpt);
        ui.bossChoice = idx;
        if (idx === q.answer) { ui.bossScore += 1; awardXP(20, "Correct"); }
        else awardXP(0, "", false);
        renderBoss();
      });
    });

    const nxt = document.getElementById("boss-next-btn");
    if (nxt) {
      nxt.addEventListener("click", () => {
        if (ui.bossIdx + 1 < qs.length) { ui.bossIdx += 1; ui.bossChoice = null; renderBoss(); }
        else {
          ui.bossFinished = true;
          if (ui.bossScore > progress.bossBest) { progress.bossBest = ui.bossScore; saveProgress(); }
          renderBoss();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Module Switcher Popup Menu (Modern Web Guidance: menu + viewport-aware-dropdowns)
     ------------------------------------------------------------------------ */
  function setupModuleMenu() {
    const trigger = document.getElementById("module-trigger");
    const menuPop = document.getElementById("module-menu");
    const menuGroup = menuPop?.querySelector('[focusgroup~="menu"]');
    if (!trigger || !menuPop || !menuGroup) return;

    const getItems = () =>
      [...menuGroup.querySelectorAll("button")]
        .filter((el) => el.closest("[focusgroup]") === menuGroup && !el.disabled);

    // Invoker command fallback for browsers without commandfor/command
    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      trigger.setAttribute("popovertarget", "module-menu");
    }

    // Focusgroup keyboard & role fallback for browsers without native focusgroup
    if (!("focusGroup" in HTMLElement.prototype)) {
      menuGroup.setAttribute("role", "menu");
      menuGroup.querySelectorAll("button:not([role])").forEach((btn) => {
        btn.setAttribute("role", "menuitem");
      });
      menuGroup.addEventListener(
        "keydown",
        (event) => {
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
          const items = getItems();
          const current = items.indexOf(document.activeElement);
          if (current < 0 || items.length === 0) return;
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? items.length - 1
                : (current + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
          event.preventDefault();
          event.stopImmediatePropagation();
          items[next].focus({ preventScroll: true });
        },
        true
      );
    }

    let enterOnOpen = false;
    let pointerDownOnTrigger = false;

    function positionMenuFallback() {
      if (window.CSS?.supports?.("position-area", "block-end")) return;
      const tr = trigger.getBoundingClientRect();
      const mr = menuPop.getBoundingClientRect();
      const pad = 8;
      let top = tr.bottom + 6;
      if (top + mr.height > window.innerHeight - pad && tr.top - mr.height - 6 >= pad) {
        top = tr.top - mr.height - 6;
      }
      let left = tr.left;
      if (left + mr.width > window.innerWidth - pad) {
        left = Math.max(pad, window.innerWidth - mr.width - pad);
      }
      menuPop.style.top = `${Math.max(pad, top)}px`;
      menuPop.style.left = `${Math.max(pad, left)}px`;
    }

    trigger.addEventListener("pointerdown", () => {
      pointerDownOnTrigger = true;
    });

    trigger.addEventListener("click", () => {
      if (!pointerDownOnTrigger) enterOnOpen = true;
      pointerDownOnTrigger = false;
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (menuPop.matches(":popover-open")) {
          const items = getItems();
          if (items[0]) items[0].focus({ preventScroll: true });
        } else {
          enterOnOpen = true;
          trigger.click();
        }
      }
    });

    menuPop.addEventListener("toggle", (event) => {
      const opened = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(opened));
      if (opened) {
        positionMenuFallback();
        if (enterOnOpen) {
          enterOnOpen = false;
          const items = getItems();
          if (items[0]) items[0].focus({ preventScroll: true });
        }
      }
    });

    // Pointer hover follows focus without triggering :focus-visible ring
    menuGroup.addEventListener("pointermove", (event) => {
      const item = event.target.closest("button[data-switch-module]");
      if (item && document.activeElement !== item) {
        item.focus({ preventScroll: true });
      }
    });

    menuGroup.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (menuPop.matches(":popover-open")) menuPop.hidePopover();
        trigger.focus({ preventScroll: true });
      } else if (event.key === "Tab") {
        if (menuPop.matches(":popover-open")) menuPop.hidePopover();
      }
    });

    // Close menu when focus lands outside trigger & menu
    document.addEventListener("focusin", (event) => {
      if (!menuPop.matches(":popover-open")) return;
      if (event.target === trigger || menuPop.contains(event.target)) return;
      menuPop.hidePopover();
    });

    // Activate module radio item
    menuGroup.addEventListener("click", (event) => {
      const item = event.target.closest("[data-switch-module]");
      if (!item) return;
      const targetMod = item.dataset.switchModule;
      const fromPointer = event.detail > 0;
      getItems().forEach((b) => b.setAttribute("aria-checked", String(b === item)));
      const closeAndSwitch = () => {
        if (menuPop.matches(":popover-open")) menuPop.hidePopover();
        switchModule(targetMod);
        if (!fromPointer) trigger.focus({ preventScroll: true });
      };
      window.setTimeout(closeAndSwitch, 140);
    });
  }

  /* ------------------------------------------------------------------------
     Shared Core Bridge for AC2206 Studio
     ------------------------------------------------------------------------ */
  window.STUDIO_CORE = {
    esc,
    announce,
    showToast,
    openCheatSheet,
    openGlossaryPopover,
    linkTerms: linkTermsFor,
    updateHeaderStats,
    navigate,
    switchModule
  };

  /* ------------------------------------------------------------------------
     Boot & Global Delegation (including Clickable Glossary Terms!)
     ------------------------------------------------------------------------ */
  function init() {
    setupDialogs();
    setupScrollHideFallback();
    setupModuleMenu();

    document.body.addEventListener("click", (e) => {
      const termBtn = e.target.closest("[data-term]");
      if (termBtn) {
        e.stopPropagation();
        openGlossaryPopover(termBtn.dataset.term, termBtn, termBtn.dataset.termMod);
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) { navigate(navBtn.dataset.nav); return; }

      const closeBtn = e.target.closest("[data-close-dialog]");
      if (closeBtn) closeTopLayer(document.getElementById(closeBtn.dataset.closeDialog));
    });

    const brandHome = document.getElementById("brand-home-btn");
    if (brandHome) {
      brandHome.addEventListener("click", () => {
        navigate((MODULES[activeModule] || MODULES.is2206).defaultView);
      });
    }

    const gpClose = document.getElementById("gp-close-btn");
    if (gpClose) {
      gpClose.addEventListener("click", () => {
        const pop = document.getElementById("glossary-popover");
        if (pop && typeof pop.hidePopover === "function") pop.hidePopover();
      });
    }

    document.getElementById("theme-toggle-btn").addEventListener("click", toggleColorScheme);
    document.getElementById("open-cheatsheet-btn").addEventListener("click", () => openCheatSheet());
    document.getElementById("open-format-btn").addEventListener("click", () => openCheatSheet("format"));

    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      const dlg = document.getElementById("reset-dialog");
      if (dlg && !dlg.open) dlg.showModal();
    });

    document.getElementById("confirm-reset-btn").addEventListener("click", () => {
      if (activeModule === "ac2206") {
        window.AC2206_STUDIO?.resetProgress();
      } else if (activeModule === "fe1200") {
        window.FE1200_STUDIO?.resetProgress();
      } else if (activeModule === "ec2204") {
        window.EC2204_STUDIO?.resetProgress();
      } else {
        progress = { ...defaultProgress };
        saveProgress();
      }
      closeTopLayer(document.getElementById("reset-dialog"));
      showToast(`${(MODULES[activeModule] || MODULES.is2206).code} progress reset`);
      renderCurrentView();
    });

    switchModule(activeModule, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
