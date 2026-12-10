/* ==========================================================================
   EC2204 Business Economics 1 — Interactive Study Studio
   Tailored strictly to Dr. Brendan McElroy's Winter 2026 Exam Format:
     • View 1 (ec-hub): Exam Front Page Map, 2 Pillars & Mastery Overview
     • View 2 (ec-mcq): Concept & Applied MCQ Lab (40 Qs: Scenarios + Checks)
     • View 3 (ec-short): Section A Short Q & Calc Lab (14 Interactive Calcs
                          with trap detection + 11 Official Short Answers)
     • View 4 (ec-essays): Section B 45-Min Essay Studio (5 Core Tutorials +
                           8 Official Practice Essays, SVG Diagrams & Timers)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ec2204-mastery-state-v1";

  function cloneDefault() {
    return {
      xp: 0,
      mcqSolved: [],
      calcSolved: [],
      shortMastered: [],
      essayMastered: [],
      shortPlans: {},
      shortRecall: {},
      essayPlans: {},
      essayRecall: {}
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const p = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...p,
        shortPlans: p.shortPlans && typeof p.shortPlans === "object" ? p.shortPlans : {},
        shortRecall: p.shortRecall && typeof p.shortRecall === "object" ? p.shortRecall : {},
        essayPlans: p.essayPlans && typeof p.essayPlans === "object" ? p.essayPlans : {},
        essayRecall: p.essayRecall && typeof p.essayRecall === "object" ? p.essayRecall : {}
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  let progress = loadProgress();

  const state = {
    // View 2: MCQs
    mcqStyle: "all", // 'all' | 'scenario' | 'definition'
    mcqTopic: "all",
    mcqShuffled: false,
    mcqOrder: [],
    mcqIdx: 0,
    mcqSessionPicks: {},

    // View 3: Section A (Short Q & Calc Lab)
    shortMode: "calc", // 'calc' | 'written'
    calcTopic: "all",
    calcIdx: 0,
    calcState: {}, // { [id]: { vals:{}, results:{}, checked:false, stepsShown:0, showFull:false } }
    writtenId: "ec-sq-pestle",
    writtenAnswerOpen: {},

    // Section A 22-Min Timer
    secATimerSecs: 22 * 60,
    secATimerRunning: false,
    secATimerHandle: null,

    // View 4: Section B (45-Min Essay Studio)
    essayGroup: "tutorial", // 'tutorial' | 'practice' | 'all'
    essayId: "ec-essay-t1-butter",
    essayAnswerOpen: {},

    // Section B 45-Min Timer
    secBTimerSecs: 45 * 60,
    secBTimerRunning: false,
    secBTimerHandle: null
  };

  function core() {
    return window.STUDIO_CORE;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
    if (core()?.updateHeaderStats) core().updateHeaderStats();
  }

  function awardXP(amount, reason) {
    progress.xp += amount;
    if (amount > 0 && core()?.showToast) core().showToast(`+${amount} XP`);
    if (reason && core()?.announce) core().announce(reason);
    saveProgress();
  }

  /* ------------------------------------------------------------------------
     Accessible Tablist Keyboard Helper (Modern Web Guidance: tabs)
     Adds roving ArrowLeft/ArrowRight/Home/End fallback when focusgroup isn't
     natively supported, and scrolls selected tab into view cleanly.
     ------------------------------------------------------------------------ */
  function enhanceTablist(tablistEl, onSelect) {
    if (!tablistEl) return;
    const tabs = [...tablistEl.querySelectorAll('button[role="tab"]')];
    const hasNativeFocusgroup = Object.hasOwn(HTMLElement.prototype, "focusGroup");

    tabs.forEach((tab) => {
      const selected = tab.getAttribute("aria-selected") === "true";
      tab.toggleAttribute("focusgroupstart", selected);
      if (!hasNativeFocusgroup) {
        tab.tabIndex = selected ? 0 : -1;
      }
      tab.addEventListener("click", () => {
        tab.scrollIntoView({ block: "nearest", inline: "nearest", container: "nearest" });
        onSelect(tab);
      });
    });

    if (!hasNativeFocusgroup) {
      tablistEl.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        const idx = tabs.indexOf(document.activeElement);
        if (idx < 0 || tabs.length === 0) return;
        event.preventDefault();
        const nextIdx =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : (idx + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length;
        const target = tabs[nextIdx];
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "nearest", inline: "nearest", container: "nearest" });
        onSelect(target);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dual Exam Countdown Timers (22-Min Section A & 45-Min Section B)
     ------------------------------------------------------------------------ */
  function formatTime(totalSecs) {
    const clamped = Math.max(0, totalSecs);
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function makeTimerController(which) {
    const isA = which === "A";
    const defaultMins = isA ? 22 : 45;
    const lowThresh = isA ? 3 * 60 : 5 * 60;
    const readoutId = isA ? "ec-timer-a-readout" : "ec-timer-b-readout";
    const toggleId = isA ? "ec-timer-a-toggle" : "ec-timer-b-toggle";
    const secsKey = isA ? "secATimerSecs" : "secBTimerSecs";
    const runKey = isA ? "secATimerRunning" : "secBTimerRunning";
    const handleKey = isA ? "secATimerHandle" : "secBTimerHandle";

    function updateDisplay() {
      const secs = state[secsKey];
      const running = state[runKey];
      const el = document.getElementById(readoutId);
      if (el) {
        el.textContent = formatTime(secs);
        el.classList.toggle("is-low", secs > 0 && secs <= lowThresh);
        el.classList.toggle("is-done", secs === 0);
      }
      const btn = document.getElementById(toggleId);
      if (btn) {
        btn.textContent = running
          ? "Pause"
          : secs < defaultMins * 60 && secs > 0
            ? "Resume"
            : `Start ${defaultMins}m`;
      }
    }

    function stop() {
      if (state[handleKey]) {
        window.clearInterval(state[handleKey]);
        state[handleKey] = null;
      }
      state[runKey] = false;
      updateDisplay();
    }

    function toggle() {
      if (state[runKey]) {
        stop();
        return;
      }
      if (state[secsKey] <= 0) state[secsKey] = defaultMins * 60;
      state[runKey] = true;
      updateDisplay();
      state[handleKey] = window.setInterval(() => {
        if (state[secsKey] > 0) {
          state[secsKey] -= 1;
          updateDisplay();
          if (state[secsKey] === 0) {
            stop();
            const label = isA ? "22 minutes up! Wrap up your Section A short question." : "45 minutes up! Wrap up your Section B essay.";
            if (core()?.showToast) core().showToast(label);
            if (core()?.announce) core().announce(label);
          }
        } else {
          stop();
        }
      }, 1000);
    }

    function reset() {
      stop();
      state[secsKey] = defaultMins * 60;
      updateDisplay();
    }

    return { updateDisplay, stop, toggle, reset };
  }

  const timerA = makeTimerController("A");
  const timerB = makeTimerController("B");

  /* ------------------------------------------------------------------------
     Numeric Input Parsing & Trap-Aware Checker
     ------------------------------------------------------------------------ */
  function parseNumeric(raw, spec) {
    if (raw == null) return NaN;
    let s = String(raw).trim().toLowerCase();
    if (!s) return NaN;
    let mult = 1;
    const expectsMillions = String(spec.suffix || "").toLowerCase() === "m";
    if (!expectsMillions && /\d\s*m(illion)?\b/.test(s)) mult = 1e6;
    else if (!expectsMillions && /\d\s*k\b/.test(s)) mult = 1e3;

    s = s.replace(/\u2212/g, "-");
    const isParenNeg = /^\s*\([^)]+\)\s*$/.test(s);
    s = s.replace(/[€£$,%\s]/g, "").replace(/[a-z/()]+/g, "");
    const num = parseFloat(s);
    if (!Number.isFinite(num)) return NaN;
    const val = num * mult;
    return isParenNeg && val > 0 ? -val : val;
  }

  function evaluateNumeric(raw, spec) {
    const val = parseNumeric(raw, spec);
    if (!Number.isFinite(val)) {
      return { status: "invalid", msg: "Please enter a valid number (decimals and minus signs allowed)." };
    }
    const targets = Array.isArray(spec.acceptValues) ? [spec.answer, ...spec.acceptValues] : [spec.answer];
    for (const t of targets) {
      const tol = Math.max(spec.tolerance || 0.05, Math.abs(t) * 0.005);
      if (Math.abs(val - t) <= tol) {
        return { status: "exact", msg: "Spot on!" };
      }
    }
    if (Array.isArray(spec.traps)) {
      for (const tr of spec.traps) {
        if (Math.abs(val - tr.value) <= (tr.tol || 0.05)) {
          return { status: "trap", msg: tr.msg };
        }
      }
    }
    if (spec.answer !== 0 && Math.abs(val + spec.answer) <= Math.max(spec.tolerance || 0.05, Math.abs(spec.answer) * 0.01)) {
      return { status: "sign", msg: "Check the sign (+ vs −) — your magnitude matches!" };
    }
    if (spec.answer !== 0 && Math.abs(val - spec.answer) / Math.abs(spec.answer) <= 0.06) {
      return { status: "close", msg: "Very close! Check rounding or intermediate steps below." };
    }
    return { status: "wrong", msg: "Not quite — try revealing Step 1 below to check your setup." };
  }

  function getCalcState(id) {
    if (!state.calcState[id]) {
      state.calcState[id] = {
        vals: {},
        results: {},
        checked: false,
        stepsShown: 0,
        showFull: false
      };
    }
    return state.calcState[id];
  }

  /* ------------------------------------------------------------------------
     Cross-View Navigation Helpers
     ------------------------------------------------------------------------ */
  function openShortItem(itemId) {
    const calcs = window.EC2204_CALC_PROBLEMS || [];
    const cIdx = calcs.findIndex((p) => p.id === itemId);
    if (cIdx >= 0) {
      state.shortMode = "calc";
      state.calcTopic = "all";
      state.calcIdx = cIdx;
      core()?.navigate("ec-short");
      return;
    }
    const written = window.EC2204_SHORT_WRITTEN || [];
    const wMatch = written.find((q) => q.id === itemId);
    if (wMatch) {
      state.shortMode = "written";
      state.writtenId = wMatch.id;
      core()?.navigate("ec-short");
    }
  }

  function openEssay(essayId) {
    const all = window.EC2204_ESSAYS || [];
    const match = all.find((e) => e.id === essayId);
    if (match) {
      state.essayId = match.id;
      if (state.essayGroup !== "all" && state.essayGroup !== match.group) {
        state.essayGroup = match.group;
      }
    }
    core()?.navigate("ec-essays");
  }

  /* ------------------------------------------------------------------------
     VIEW 1: EC2204 HUB / HOME
     ------------------------------------------------------------------------ */
  function renderEcHub() {
    const container = document.getElementById("view-ec-hub");
    if (!container) return;

    const mcqs = window.EC2204_MCQS || [];
    const calcs = window.EC2204_CALC_PROBLEMS || [];
    const shorts = window.EC2204_SHORT_WRITTEN || [];
    const essays = window.EC2204_ESSAYS || [];

    const mcqDone = mcqs.filter((m) => progress.mcqSolved.includes(m.id)).length;
    const calcDone = calcs.filter((c) => progress.calcSolved.includes(c.id)).length;
    const shortDone = shorts.filter((s) => progress.shortMastered.includes(s.id)).length;
    const essayDone = essays.filter((e) => progress.essayMastered.includes(e.id)).length;

    const totalDone = mcqDone + calcDone + shortDone + essayDone;
    const totalAll = mcqs.length + calcs.length + shorts.length + essays.length;
    const overallPct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;

    const scenarioCount = mcqs.filter((m) => m.kind === "scenario").length;
    const checkCount = mcqs.filter((m) => m.kind === "definition").length;
    const tutCount = essays.filter((e) => e.group === "tutorial").length;
    const pracCount = essays.filter((e) => e.group === "practice").length;

    container.innerHTML = `
      <div class="hub-hero">
        <div>
          <h1 id="main-heading" class="page-title" tabindex="-1">EC2204 Study Studio</h1>
          <p class="page-sub">Business Economics 1 (Dr. McElroy) &middot; 90 mins &middot; Section A: 2 of 3 Short Qs (50m) + Section B: 1 of 2 Essays (50m) &middot; Click any dotted term for a definition.</p>
        </div>

        <div class="hub-progress-summary">
          <div class="hub-progress-meta">
            <span>Overall mastery</span>
            <span class="mono">${totalDone} / ${totalAll} items</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
      </div>

      <div class="fe-exam-strip">
        <div class="fe-exam-strip-item">
          <span class="fe-strip-label">Winter 2026 Front Page</span>
          <strong>90 mins &middot; 2/3 Short Qs (50m) + 1/2 Essays (50m) &middot; Calc OK</strong>
        </div>
        <div class="fe-exam-strip-item">
          <span class="fe-strip-label">Lecturer Exam Advice</span>
          <strong>Skip old past papers &mdash; drill this term&rsquo;s 10 sets, tutorials &amp; readings</strong>
        </div>
        <div class="fe-exam-strip-item">
          <span class="fe-strip-label">Key Exam Watch-Outs</span>
          <strong>Original-base Elasticity (no midpoint!) &middot; Borrowing/Lending skipped</strong>
        </div>
      </div>

      <div class="ec-pillars-strip">
        <div class="ec-pillar-box">
          <span class="pill-tag is-accent">Pillar I &middot; Constrained Optimisation</span>
          <p>Allocating scarce resources: PESTLE &amp; NPV &middot; Smith/Hayek &amp; Price Signals &middot; Demand &amp; Supply &middot; MU &amp; Elasticity &middot; Costs &amp; MR=MC &middot; Surplus &middot; Market Structure &amp; Porter&rsquo;s Five Forces.</p>
        </div>
        <div class="ec-pillar-box">
          <span class="pill-tag is-warm">Pillar II &middot; Creation of New Wealth</span>
          <p>Relaxing constraints: Absolute &amp; Comparative Advantage (PPF &amp; ToT) &middot; Smith, Marshall &amp; Schumpeter Creative Destruction &middot; Oslo Manual &middot; Lisa Cook Institutions &middot; Innovation Value Chain.</p>
        </div>
      </div>

      <div class="ec-hub-three-col">
        <button type="button" class="topic-card ec-feature-card" data-nav="ec-mcq">
          <span class="topic-num">01 &middot; Active Recall &amp; Diagnostics</span>
          <h2>Concept &amp; Applied MCQs</h2>
          <p>Sharpen fast classification and economic intuition across all 10 topics with <strong>${scenarioCount} Applied Scenarios</strong> and <strong>${checkCount} Quick &amp; Vevox Checks</strong>.</p>
          <div class="fe-card-pills">
            <span class="pill-tag is-accent">${scenarioCount} Scenarios</span>
            <span class="pill-tag">${checkCount} Checks</span>
          </div>
          <div class="topic-foot">
            <span>${mcqDone} / ${mcqs.length} mastered</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card ec-feature-card" data-nav="ec-short">
          <span class="topic-num">02 &middot; Section A (50 Marks &middot; ~22m each)</span>
          <h2>Short Q &amp; Calculation Lab</h2>
          <p>Solve all <strong>${calcs.length} Official Calculations</strong> interactively (NPV, Coffee Eq., Original-Base PED, MR=MC, CS/PS, Trade PPF) + <strong>${shorts.length} Official Short Answers</strong> with 22-min timer.</p>
          <div class="fe-card-pills">
            <span class="pill-tag is-accent">${calcs.length} Interactive Calcs</span>
            <span class="pill-tag is-warm">${shorts.length} Short Answers</span>
          </div>
          <div class="topic-foot">
            <span>${calcDone + shortDone} / ${calcs.length + shorts.length} ready</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card ec-feature-card" data-nav="ec-essays">
          <span class="topic-num">03 &middot; Section B (50 Marks &middot; 45 mins)</span>
          <h2>45-Min Essay Studio</h2>
          <p>Direct-to-exam 1H1 essays with 45-min pacing bars, hand-drawable SVG diagrams &amp; critical evaluation for all <strong>${tutCount} Tutorials</strong> + <strong>${pracCount} Practice Essays</strong>.</p>
          <div class="fe-card-pills">
            <span class="pill-tag is-accent">${tutCount} Tutorials</span>
            <span class="pill-tag">${pracCount} Practice Essays</span>
          </div>
          <div class="topic-foot">
            <span>${essayDone} / ${essays.length} exam-ready</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>
      </div>

      <div class="hub-secondary-row">
        <button type="button" class="secondary-banner" id="ec-hub-jump-calc">
          <div>
            <h3>Most Common Exam Trap: Original-Base Elasticity &amp; NPV</h3>
            <p>Jump straight into the interactive Nightclub PED solver (catches accidental midpoint formula!) &amp; Coyle UK NPV.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>

        <button type="button" class="secondary-banner" id="ec-hub-notes-btn">
          <div>
            <h3>EC2204 Formula Sheet, Key Thinkers &amp; 9 Exam Diagrams</h3>
            <p>Every exam equation, Smith/Hayek/Schumpeter/IVC/Lisa Cook citations, and hand-drawable graphs in one modal.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    `;

    document.getElementById("ec-hub-jump-calc")?.addEventListener("click", () => {
      openShortItem("ec-calc-nightclub");
    });

    document.getElementById("ec-hub-notes-btn")?.addEventListener("click", () => {
      core()?.openCheatSheet("formulas");
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 2: CONCEPT & APPLIED MCQ LAB
     ------------------------------------------------------------------------ */
  function ensureMcqOrder() {
    const all = window.EC2204_MCQS || [];
    if (state.mcqOrder.length !== all.length) {
      state.mcqOrder = all.map((q) => q.id);
    }
  }

  function getFilteredMcqs() {
    ensureMcqOrder();
    const byId = new Map((window.EC2204_MCQS || []).map((q) => [q.id, q]));
    return state.mcqOrder
      .map((id) => byId.get(id))
      .filter((q) => {
        if (!q) return false;
        if (state.mcqStyle !== "all" && q.kind !== state.mcqStyle) return false;
        if (state.mcqTopic !== "all" && q.topic !== state.mcqTopic) return false;
        return true;
      });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderEcMcq() {
    const container = document.getElementById("view-ec-mcq");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("ec2204", t);
    const allMcqs = window.EC2204_MCQS || [];
    const topics = window.EC2204_MCQ_TOPICS || [];
    const list = getFilteredMcqs();

    if (state.mcqIdx >= list.length) state.mcqIdx = 0;
    const q = list[state.mcqIdx];

    const totalMastered = allMcqs.filter((m) => progress.mcqSolved.includes(m.id)).length;
    const scenarioTotal = allMcqs.filter((m) => m.kind === "scenario").length;
    const defTotal = allMcqs.filter((m) => m.kind === "definition").length;
    const answeredInView = list.filter((item) => state.mcqSessionPicks[item.id] !== undefined);
    const correctInView = answeredInView.filter((item) => state.mcqSessionPicks[item.id] === item.answer).length;

    const styleTabs = [
      { id: "all", label: `All Questions (${allMcqs.length})` },
      { id: "scenario", label: `Applied Scenarios (${scenarioTotal})` },
      { id: "definition", label: `Quick & Vevox Checks (${defTotal})` }
    ];

    const styleTabsHtml = styleTabs
      .map(
        (t) => `
          <button
            type="button"
            role="tab"
            class="fe-underline-tab"
            data-ec-style="${t.id}"
            aria-selected="${String(state.mcqStyle === t.id)}"
          >${esc(t.label)}</button>`
      )
      .join("");

    const topicPillsHtml = topics
      .map((tp) => {
        const count = allMcqs.filter((m) => {
          if (state.mcqStyle !== "all" && m.kind !== state.mcqStyle) return false;
          return tp.id === "all" || m.topic === tp.id;
        }).length;
        return `
          <button
            type="button"
            class="case-pill${state.mcqTopic === tp.id ? " is-active" : ""}"
            data-ec-topic="${tp.id}"
            ${count === 0 ? "disabled" : ""}
          >
            <span>${esc(tp.label)}</span>
            <span class="mono" style="opacity:0.7; font-size:0.78em;">${count}</span>
          </button>`;
      })
      .join("");

    let cardHtml = "";
    if (!q) {
      cardHtml = `
        <div class="surface-card" style="text-align:center; padding:2.2rem 1.5rem;">
          <p style="margin:0 0 1rem; color:var(--ink-muted);">No questions match this filter combination.</p>
          <button type="button" class="btn btn-primary btn-sm" data-ec-mcq-action="clear-filters">Show all questions</button>
        </div>`;
    } else {
      const pick = state.mcqSessionPicks[q.id];
      const revealed = pick !== undefined;
      const isCorrect = revealed && pick === q.answer;
      const isMastered = progress.mcqSolved.includes(q.id);
      const letters = ["A", "B", "C", "D"];

      const selectOptsHtml = list
        .map((item, i) => {
          const mark = progress.mcqSolved.includes(item.id) ? "✓ " : "";
          const tag = item.kind === "scenario" ? "[Scenario] " : "[Check] ";
          return `<option value="${i}" ${i === state.mcqIdx ? "selected" : ""}>${i + 1}. ${mark}${tag}${esc(item.title)}</option>`;
        })
        .join("");

      const scenarioHtml = q.scenario
        ? `
          <div class="fe-scenario-box">
            <div class="fe-scenario-eyebrow">Applied Business Economics Scenario</div>
            <p class="fe-scenario-text">${link(q.scenario)}</p>
          </div>`
        : "";

      const optionsHtml = q.options
        .map((opt, oi) => {
          let cls = "choice-btn fe-mcq-opt";
          let icon = "";
          if (revealed) {
            if (oi === q.answer) {
              cls += " is-correct";
              icon = "&#10003;";
            } else if (oi === pick) {
              cls += " is-wrong";
              icon = "&times;";
            }
          }
          return `
            <button type="button" class="${cls}" data-ec-opt="${oi}" ${revealed ? "disabled" : ""}>
              <span class="choice-title">
                <span class="fe-opt-inner">
                  <span class="fe-opt-letter">${letters[oi]}</span>
                  <span>${esc(opt)}</span>
                </span>
                <span aria-hidden="true">${icon}</span>
              </span>
            </button>`;
        })
        .join("");

      const feedbackHtml = revealed
        ? `
          <div class="fe-mcq-feedback ${isCorrect ? "is-good" : "is-review"}" aria-live="polite">
            <div class="fe-fb-head">
              <span class="fe-fb-status">${isCorrect ? "&#10003; Spot on!" : "&times; Review the economic logic"}</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Correct: Option ${letters[q.answer]}</span>
            </div>
            <p class="fe-fb-body">${link(q.explanation)}</p>
            ${q.trap ? `<div class="fe-trap-note"><strong>Exam Tip / Watch-out:</strong> ${link(q.trap)}</div>` : ""}
            <div class="fe-fb-actions">
              ${
                state.mcqIdx + 1 < list.length
                  ? `<button type="button" class="btn btn-primary btn-sm" data-ec-mcq-action="next">Next question &rarr;</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-ec-mcq-action="restart-set">Restart this set</button>`
              }
              <button type="button" class="btn btn-ghost btn-sm" data-ec-mcq-action="retry-one">Try again</button>
              ${q.relatedShortId ? `<button type="button" class="text-btn" data-ec-jump-short="${esc(q.relatedShortId)}">Practice in Section A &rarr;</button>` : ""}
              ${q.relatedEssayId ? `<button type="button" class="text-btn" data-ec-jump-essay="${esc(q.relatedEssayId)}">See 45-Min Essay &rarr;</button>` : ""}
            </div>
          </div>`
        : "";

      cardHtml = `
        <article class="surface-card ac-problem-card">
          <div class="ac-card-nav">
            <button type="button" class="subtle-btn btn-sm" data-ec-mcq-action="prev" ${state.mcqIdx === 0 ? "disabled" : ""} aria-label="Previous question">&larr; Prev</button>
            <div class="ac-jumper-wrap">
              <label for="ec-mcq-jumper" class="visually-hidden">Jump to EC2204 MCQ</label>
              <select id="ec-mcq-jumper" data-ec-mcq-jumper class="ac-jumper-select">${selectOptsHtml}</select>
              <span class="mono ac-counter-badge">${state.mcqIdx + 1} / ${list.length}</span>
            </div>
            <button type="button" class="subtle-btn btn-sm" data-ec-mcq-action="next" ${state.mcqIdx >= list.length - 1 ? "disabled" : ""} aria-label="Next question">Next &rarr;</button>
          </div>

          <div class="ac-problem-meta">
            <span class="pill-tag ${q.kind === "scenario" ? "is-warm" : "is-accent"}">
              ${q.kind === "scenario" ? "Applied Scenario" : "Quick / Vevox Check"}
            </span>
            <span class="pill-tag">${esc(q.topicLabel)}</span>
            <span class="pill-tag">${esc(q.examLink)}</span>
            ${isMastered ? `<span class="pill-tag is-accent">&#10003; Mastered</span>` : ""}
          </div>

          <h2 class="ac-problem-title">${esc(q.title)}</h2>
          ${scenarioHtml}
          <p class="fe-mcq-stem">${link(q.q)}</p>

          <div class="option-stack">${optionsHtml}</div>
          ${feedbackHtml}
        </article>`;
    }

    container.innerHTML = `
      <div class="ac-studio-wrap">
        <div class="page-head" style="margin-bottom:1.05rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-ec-mcq" class="page-title" tabindex="-1">Concept &amp; Applied MCQ Lab</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">
              ${totalMastered} / ${allMcqs.length} mastered &middot; Session ${correctInView}/${answeredInView.length}
            </span>
          </div>
          <p class="page-sub">Fast active recall across Pillar I &amp; Pillar II: PESTLE, NPV, Smith &amp; Hayek, Elasticity, Costs, Market Structure, Trade, and IVC.</p>
        </div>

        <div class="fe-mcq-controls">
          <div class="fe-underline-tablist" id="ec-mcq-tablist" focusgroup="tablist nomemory" role="tablist" aria-label="Question style filter">
            ${styleTabsHtml}
          </div>
          <div class="fe-mcq-util-btns">
            <button type="button" class="subtle-btn btn-sm" data-ec-mcq-action="shuffle" aria-pressed="${String(state.mcqShuffled)}">
              ${state.mcqShuffled ? "Shuffled &#10003;" : "Shuffle"}
            </button>
            ${answeredInView.length > 0 ? `<button type="button" class="text-btn" data-ec-mcq-action="restart-set">Clear session</button>` : ""}
          </div>
        </div>

        <div class="case-pills ac-filter-pills" role="region" aria-label="Filter by EC2204 topic" style="margin-bottom:1.05rem;">
          ${topicPillsHtml}
        </div>

        ${cardHtml}
      </div>
    `;

    enhanceTablist(document.getElementById("ec-mcq-tablist"), (tab) => {
      state.mcqStyle = tab.dataset.ecStyle;
      state.mcqIdx = 0;
      renderEcMcq();
    });

    container.querySelectorAll("[data-ec-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mcqTopic = btn.dataset.ecTopic;
        state.mcqIdx = 0;
        renderEcMcq();
      });
    });

    const jumper = container.querySelector("[data-ec-mcq-jumper]");
    if (jumper) {
      jumper.addEventListener("change", () => {
        state.mcqIdx = Number(jumper.value);
        renderEcMcq();
      });
    }

    container.querySelectorAll("[data-ec-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!q) return;
        const oi = Number(btn.dataset.ecOpt);
        state.mcqSessionPicks[q.id] = oi;
        if (oi === q.answer) {
          if (!progress.mcqSolved.includes(q.id)) {
            progress.mcqSolved.push(q.id);
            awardXP(q.kind === "scenario" ? 20 : 15, "Correct!");
          } else {
            saveProgress();
            core()?.announce("Correct answer.");
          }
        } else {
          core()?.announce("Review the explanation below.");
        }
        renderEcMcq();
      });
    });

    container.querySelectorAll("[data-ec-jump-short]").forEach((btn) => {
      btn.addEventListener("click", () => openShortItem(btn.dataset.ecJumpShort));
    });
    container.querySelectorAll("[data-ec-jump-essay]").forEach((btn) => {
      btn.addEventListener("click", () => openEssay(btn.dataset.ecJumpEssay));
    });

    container.querySelectorAll("[data-ec-mcq-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.ecMcqAction;
        if (act === "prev" && state.mcqIdx > 0) {
          state.mcqIdx -= 1;
          renderEcMcq();
        } else if (act === "next" && state.mcqIdx < list.length - 1) {
          state.mcqIdx += 1;
          renderEcMcq();
        } else if (act === "retry-one" && q) {
          delete state.mcqSessionPicks[q.id];
          renderEcMcq();
        } else if (act === "restart-set") {
          list.forEach((item) => delete state.mcqSessionPicks[item.id]);
          state.mcqIdx = 0;
          renderEcMcq();
        } else if (act === "shuffle") {
          const allIds = (window.EC2204_MCQS || []).map((m) => m.id);
          if (state.mcqShuffled) {
            state.mcqShuffled = false;
            state.mcqOrder = allIds;
          } else {
            state.mcqShuffled = true;
            state.mcqOrder = shuffleArray(allIds);
          }
          state.mcqIdx = 0;
          renderEcMcq();
        } else if (act === "clear-filters") {
          state.mcqStyle = "all";
          state.mcqTopic = "all";
          state.mcqIdx = 0;
          renderEcMcq();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: SECTION A — SHORT QUESTION & CALCULATION LAB (~22 MINS EACH)
     ------------------------------------------------------------------------ */
  const CALC_TOPICS = [
    { id: "all", label: "All Calcs" },
    { id: "npv", label: "NPV & SWM" },
    { id: "ds", label: "Equilibrium" },
    { id: "consumer", label: "MU & Elasticity" },
    { id: "sellers", label: "Costs & MR=MC" },
    { id: "welfare", label: "CS & PS" },
    { id: "trade", label: "Trade PPF" },
    { id: "structure", label: "Monopoly" },
    { id: "innovation", label: "Automation" }
  ];

  function renderEcShort() {
    const container = document.getElementById("view-ec-short");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("ec2204", t);
    const allCalcs = window.EC2204_CALC_PROBLEMS || [];
    const allWritten = window.EC2204_SHORT_WRITTEN || [];

    const calcDoneCount = allCalcs.filter((c) => progress.calcSolved.includes(c.id)).length;
    const writtenDoneCount = allWritten.filter((w) => progress.shortMastered.includes(w.id)).length;

    const modeTabsHtml = [
      { id: "calc", label: `Calculation Lab (${calcDoneCount}/${allCalcs.length})` },
      { id: "written", label: `Applied Short Answers (${writtenDoneCount}/${allWritten.length})` }
    ]
      .map(
        (t) => `
          <button
            type="button"
            role="tab"
            class="fe-underline-tab"
            data-ec-short-mode="${t.id}"
            aria-selected="${String(state.shortMode === t.id)}"
          >${esc(t.label)}</button>`
      )
      .join("");

    const timerHtml = `
      <div class="fe-timer-pill" aria-label="Optional 22-minute Section A short question timer">
        <span class="fe-timer-label">Sec A Timer</span>
        <span id="ec-timer-a-readout" class="mono fe-timer-readout${state.secATimerSecs <= 3 * 60 && state.secATimerSecs > 0 ? " is-low" : ""}${state.secATimerSecs === 0 ? " is-done" : ""}">${formatTime(state.secATimerSecs)}</span>
        <button type="button" class="subtle-btn btn-sm" id="ec-timer-a-toggle">
          ${state.secATimerRunning ? "Pause" : state.secATimerSecs < 22 * 60 && state.secATimerSecs > 0 ? "Resume" : "Start 22m"}
        </button>
        <button type="button" class="text-btn" id="ec-timer-a-reset" aria-label="Reset 22-minute timer">Reset</button>
      </div>`;

    let bodyHtml = "";

    if (state.shortMode === "calc") {
      const list = state.calcTopic === "all"
        ? allCalcs
        : allCalcs.filter((c) => c.topic === state.calcTopic);
      if (state.calcIdx >= list.length) state.calcIdx = 0;
      const p = list[state.calcIdx];

      const topicPillsHtml = CALC_TOPICS.map((tp) => {
        const cnt = tp.id === "all" ? allCalcs.length : allCalcs.filter((c) => c.topic === tp.id).length;
        return `
          <button
            type="button"
            class="case-pill${state.calcTopic === tp.id ? " is-active" : ""}"
            data-ec-calc-topic="${tp.id}"
          >
            <span>${esc(tp.label)}</span>
            <span class="mono" style="opacity:0.7; font-size:0.78em;">${cnt}</span>
          </button>`;
      }).join("");

      if (p) {
        const ps = getCalcState(p.id);
        const isSolved = progress.calcSolved.includes(p.id);

        const selectOptsHtml = list
          .map((item, i) => {
            const mark = progress.calcSolved.includes(item.id) ? "✓ " : "";
            return `<option value="${i}" ${i === state.calcIdx ? "selected" : ""}>${i + 1}. ${mark}${esc(item.shortLabel)}</option>`;
          })
          .join("");

        const fieldsHtml = p.inputs
          .map((inp) => {
            const val = ps.vals[inp.id] ?? "";
            const res = ps.results[inp.id];
            const isBad = res && res.status !== "exact";
            const isGood = res && res.status === "exact";
            const fieldId = `ec-in-${p.id}-${inp.id}`;
            const hintId = `${fieldId}-hint`;
            const errId = `${fieldId}-status`;
            const describedBy = res ? `${hintId} ${errId}` : hintId;

            return `
              <div class="ec-calc-field">
                <label for="${fieldId}" class="ac-field-label">${esc(inp.label)}</label>
                <span id="${hintId}" class="ec-field-hint">${esc(inp.hint)}</span>
                <div class="ec-input-row">
                  ${inp.prefix ? `<span class="ec-affix is-prefix mono" aria-hidden="true">${esc(inp.prefix)}</span>` : ""}
                  <input
                    type="text"
                    inputmode="decimal"
                    id="${fieldId}"
                    class="ec-num-input${isGood ? " is-valid" : ""}${isBad ? " is-invalid" : ""}"
                    data-ec-calc-input="${esc(inp.id)}"
                    value="${esc(val)}"
                    placeholder="Enter number…"
                    autocomplete="off"
                    aria-invalid="${isBad ? "true" : "false"}"
                    aria-describedby="${describedBy}"
                  >
                  ${inp.suffix ? `<span class="ec-affix is-suffix mono" aria-hidden="true">${esc(inp.suffix)}</span>` : ""}
                </div>
                ${
                  res
                    ? `<div id="${errId}" class="ec-field-msg is-${esc(res.status)}">
                         <span aria-hidden="true">${isGood ? "&#10003;" : res.status === "trap" ? "&#9888;" : "&times;"}</span>
                         <span>${esc(res.msg)}</span>
                       </div>`
                    : ""
                }
              </div>`;
          })
          .join("");

        const stepsCount = ps.showFull ? p.steps.length : ps.stepsShown;
        const stepsHtml = stepsCount > 0
          ? `
            <div class="ec-steps-box" aria-live="polite">
              <div class="ec-steps-head">
                <span class="pill-tag is-accent">Worked Solution (${stepsCount} / ${p.steps.length})</span>
              </div>
              <ol class="ec-steps-list">
                ${p.steps
                  .slice(0, stepsCount)
                  .map(
                    (st) => `
                      <li>
                        <strong>${esc(st.title)}</strong>
                        <div class="mono ec-step-math">${esc(st.math)}</div>
                      </li>`
                  )
                  .join("")}
              </ol>
            </div>`
          : "";

        const diagHtml = ps.showFull && p.diagramKey && window.EC2204_DIAGRAMS?.[p.diagramKey]
          ? window.EC2204_DIAGRAMS[p.diagramKey]
          : "";

        const writtenPartsHtml = ps.showFull && Array.isArray(p.writtenParts) && p.writtenParts.length
          ? `
            <div class="fe-exam-paper">
              <div class="fe-exam-paper-banner">
                <span class="fe-paper-eyebrow">Written Reasoning &amp; Recommendation (Required for Full 25 Marks)</span>
                <span class="fe-paper-sub">Remember Dr. McElroy&rsquo;s rule: full marks require both accurate workings AND clear economic interpretation.</span>
              </div>
              ${p.writtenParts
                .map(
                  (wp) => `
                    <section class="fe-ans-section">
                      <div class="fe-ans-section-head"><h3>${esc(wp.heading)}</h3></div>
                      <p class="fe-ans-p">${link(wp.text)}</p>
                    </section>`
                )
                .join("")}
              <section class="fe-ans-section">
                <div class="fe-trap-note"><strong>Core Exam Takeaway:</strong> ${link(p.insight)}</div>
              </section>
            </div>`
          : "";

        bodyHtml = `
          <div class="case-pills ac-filter-pills" role="region" aria-label="Filter calculation problems" style="margin-bottom:1.05rem;">
            ${topicPillsHtml}
          </div>

          <article class="surface-card ac-problem-card">
            <div class="ac-card-nav">
              <button type="button" class="subtle-btn btn-sm" data-ec-calc-nav="prev" ${state.calcIdx === 0 ? "disabled" : ""}>&larr; Prev</button>
              <div class="ac-jumper-wrap">
                <label for="ec-calc-jumper" class="visually-hidden">Jump to calculation problem</label>
                <select id="ec-calc-jumper" data-ec-calc-jumper class="ac-jumper-select">${selectOptsHtml}</select>
                <span class="mono ac-counter-badge">${state.calcIdx + 1} / ${list.length}</span>
              </div>
              <button type="button" class="subtle-btn btn-sm" data-ec-calc-nav="next" ${state.calcIdx >= list.length - 1 ? "disabled" : ""}>Next &rarr;</button>
            </div>

            <div class="ac-problem-meta">
              <span class="pill-tag is-accent">${esc(p.sourceBadge)}</span>
              <span class="pill-tag">${esc(p.topicLabel)}</span>
              ${isSolved ? `<span class="pill-tag is-accent">&#10003; Solved</span>` : ""}
            </div>

            <h2 class="ac-problem-title">${esc(p.title)}</h2>
            <div class="fe-scenario-box">
              <div class="fe-scenario-eyebrow">Official Problem Prompt &middot; Non-Programmable Calculator Allowed</div>
              <p class="fe-scenario-text">${link(p.prompt)}</p>
            </div>

            <form id="ec-calc-form" class="ec-calc-form" novalidate>
              <div class="ec-calc-fields">${fieldsHtml}</div>

              <div class="ec-calc-actions">
                <button type="submit" class="btn btn-primary">Check My Answers</button>
                <button type="button" class="btn btn-ghost btn-sm" data-ec-calc-act="next-step" ${stepsCount >= p.steps.length ? "disabled" : ""}>
                  ${stepsCount >= p.steps.length ? "All Steps Shown" : stepsCount === 0 ? "Show Step 1" : `Show Step ${stepsCount + 1} / ${p.steps.length}`}
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-ec-calc-act="toggle-full">
                  ${ps.showFull ? "Hide Full Solution &amp; Written Parts" : "Reveal Full Solution &amp; Written Parts"}
                </button>
                <button type="button" class="text-btn" data-ec-calc-act="open-formulas">Formula Sheet</button>
              </div>
            </form>

            ${stepsHtml}
            ${diagHtml}
            ${writtenPartsHtml}
          </article>`;
      }
    } else {
      // Tab 2: Applied Short-Answer Questions (11 Official Questions)
      let activeIdx = allWritten.findIndex((q) => q.id === state.writtenId);
      if (activeIdx < 0) {
        activeIdx = 0;
        state.writtenId = allWritten[0]?.id;
      }
      const sq = allWritten[activeIdx];
      if (sq) {
        const isMastered = progress.shortMastered.includes(sq.id);
        const answerOpen = Boolean(state.writtenAnswerOpen[sq.id]);
        const checkedSet = new Set(progress.shortRecall[sq.id] || []);
        const savedPlan = progress.shortPlans[sq.id] || "";

        const pillsHtml = allWritten
          .map((item) => {
            const done = progress.shortMastered.includes(item.id);
            return `
              <button
                type="button"
                class="case-pill${item.id === sq.id ? " is-active" : ""}"
                data-ec-sq-pick="${esc(item.id)}"
              >
                ${done ? `<span aria-hidden="true" style="color:var(--accent); font-weight:700;">&#10003;</span>` : ""}
                <span>${esc(item.shortLabel)}</span>
              </button>`;
          })
          .join("");

        const partsHtml = sq.questionParts
          .map(
            (pt) => `
              <div class="fe-q-part">
                <div class="fe-q-part-head">
                  <span class="fe-q-part-label">${esc(pt.label)}</span>
                  <span class="mono fe-q-part-meta">${esc(pt.marks)} &middot; ~${pt.mins} mins</span>
                </div>
                <p class="fe-q-part-text">${esc(pt.text)}</p>
              </div>`
          )
          .join("");

        const recallHtml = sq.recallChecklist
          .map((item, idx) => {
            const checked = checkedSet.has(idx);
            const cbId = `ec-sq-rec-${sq.id}-${idx}`;
            return `
              <label class="fe-recall-item${checked ? " is-checked" : ""}" for="${cbId}">
                <input type="checkbox" id="${cbId}" data-ec-sq-recall="${idx}" ${checked ? "checked" : ""}>
                <span>${link(item)}</span>
              </label>`;
          })
          .join("");

        const diagHtml = sq.diagramKey && window.EC2204_DIAGRAMS?.[sq.diagramKey]
          ? window.EC2204_DIAGRAMS[sq.diagramKey]
          : "";

        const answerHtml = sq.answerSections
          .map((sec) => {
            const blocksHtml = sec.blocks
              .map((b) => {
                if (b.type === "bullets") {
                  return `<ul class="fe-ans-bullets">${b.items.map((it) => `<li>${link(it)}</li>`).join("")}</ul>`;
                }
                return `<p class="fe-ans-p">${link(b.text)}</p>`;
              })
              .join("");
            return `
              <section class="fe-ans-section">
                <div class="fe-ans-section-head">
                  <h3>${esc(sec.heading)}</h3>
                  <span class="mono fe-ans-time-tag">${esc(sec.meta)}</span>
                </div>
                ${blocksHtml}
              </section>`;
          })
          .join("");

        bodyHtml = `
          <div class="case-pills ac-filter-pills" role="region" aria-label="Select official short question" style="margin-bottom:1.05rem;">
            ${pillsHtml}
          </div>

          <article class="surface-card fe-tut-card">
            <div class="ac-card-nav">
              <button type="button" class="subtle-btn btn-sm" data-ec-sq-nav="prev" ${activeIdx === 0 ? "disabled" : ""}>&larr; Prev</button>
              <div class="fe-tut-meta-center">
                <span class="pill-tag is-accent">${esc(sq.sourceBadge)}</span>
                <span class="pill-tag is-warm">${esc(sq.topicLabel)}</span>
              </div>
              <button type="button" class="subtle-btn btn-sm" data-ec-sq-nav="next" ${activeIdx >= allWritten.length - 1 ? "disabled" : ""}>Next &rarr;</button>
            </div>

            <h2 class="ac-problem-title">${esc(sq.title)}</h2>
            <div class="fe-q-box">${partsHtml}</div>

            <details class="fe-accordion" ${!answerOpen ? "open" : ""}>
              <summary class="fe-acc-summary">
                <span class="fe-acc-title">Step 1: Active Recall Before Revealing (${checkedSet.size}/${sq.recallChecklist.length} recalled)</span>
              </summary>
              <div class="fe-acc-body">
                <p class="fe-recall-intro">Tick off every theoretical link, mechanism, and caveat you can recall before opening the 22-minute model answer:</p>
                <div class="fe-recall-list">${recallHtml}</div>
                <div class="fe-plan-box">
                  <label for="ec-sq-plan" class="ac-field-label">Optional 2-Minute Short-Answer Plan (auto-saved on this device)</label>
                  <textarea id="ec-sq-plan" class="fe-plan-textarea" rows="3" placeholder="Jot key definitions, graph shifts, and 1–2 evaluative caveats…">${esc(savedPlan)}</textarea>
                </div>
              </div>
            </details>

            <div class="fe-tut-action-bar">
              <button type="button" class="btn btn-primary" id="ec-sq-toggle-ans" aria-expanded="${String(answerOpen)}">
                ${answerOpen ? "Hide 22-Min Model Answer" : "Reveal 22-Min Model Short Answer"}
              </button>
              <div class="fe-tut-action-right">
                <button type="button" class="btn ${isMastered ? "btn-primary" : "btn-ghost"} btn-sm" id="ec-sq-master-btn" aria-pressed="${String(isMastered)}">
                  ${isMastered ? "&#10003; Marked Exam-Ready" : "Mark Exam-Ready (+20 XP)"}
                </button>
              </div>
            </div>

            ${
              answerOpen
                ? `
                  <div class="fe-exam-paper" aria-live="polite">
                    <div class="fe-exam-paper-banner">
                      <span class="fe-paper-eyebrow">Section A Model Short Answer (25 Marks &middot; ~22 Mins)</span>
                      <span class="fe-paper-sub">Calibrated for 2 of 3 Short Questions in 45 mins total &middot; Click dotted terms for instant refreshers.</span>
                    </div>
                    ${diagHtml ? `<div style="padding:1rem 1.35rem 0;">${diagHtml}</div>` : ""}
                    ${answerHtml}
                  </div>`
                : ""
            }

            <details class="fe-accordion">
              <summary class="fe-acc-summary"><span class="fe-acc-title">Examiner Watch-Outs for This Question</span></summary>
              <div class="fe-acc-body">
                <ul class="fe-rubric-list">${sq.examinerTips.map((t) => `<li>${link(t)}</li>`).join("")}</ul>
              </div>
            </details>
          </article>`;
      }
    }

    container.innerHTML = `
      <div class="fe-tut-wrap">
        <div class="page-head" style="margin-bottom:1.05rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-ec-short" class="page-title" tabindex="-1">Section A: Short Q &amp; Calculation Lab</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">50 Marks &middot; Attempt 2 of 3 (~22 mins each)</span>
          </div>
          <p class="page-sub">Practice every official calculation interactively (with instant trap detection) and drill all 11 official applied short answers.</p>
        </div>

        <div class="fe-mcq-controls" style="margin-bottom:0.85rem;">
          <div class="fe-underline-tablist" id="ec-short-tablist" focusgroup="tablist nomemory" role="tablist" aria-label="Section A practice mode">
            ${modeTabsHtml}
          </div>
          ${timerHtml}
        </div>

        ${bodyHtml}
      </div>
    `;

    enhanceTablist(document.getElementById("ec-short-tablist"), (tab) => {
      state.shortMode = tab.dataset.ecShortMode;
      renderEcShort();
    });

    document.getElementById("ec-timer-a-toggle")?.addEventListener("click", timerA.toggle);
    document.getElementById("ec-timer-a-reset")?.addEventListener("click", timerA.reset);

    if (state.shortMode === "calc") {
      const list = state.calcTopic === "all"
        ? allCalcs
        : allCalcs.filter((c) => c.topic === state.calcTopic);
      const p = list[state.calcIdx];

      container.querySelectorAll("[data-ec-calc-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.calcTopic = btn.dataset.ecCalcTopic;
          state.calcIdx = 0;
          renderEcShort();
        });
      });

      container.querySelectorAll("[data-ec-calc-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ecCalcNav === "prev" && state.calcIdx > 0) {
            state.calcIdx -= 1;
            renderEcShort();
          } else if (btn.dataset.ecCalcNav === "next" && state.calcIdx < list.length - 1) {
            state.calcIdx += 1;
            renderEcShort();
          }
        });
      });

      const jumper = container.querySelector("[data-ec-calc-jumper]");
      if (jumper) {
        jumper.addEventListener("change", () => {
          state.calcIdx = Number(jumper.value);
          renderEcShort();
        });
      }

      if (p) {
        const ps = getCalcState(p.id);

        container.querySelectorAll("[data-ec-calc-input]").forEach((inpEl) => {
          inpEl.addEventListener("input", () => {
            ps.vals[inpEl.dataset.ecCalcInput] = inpEl.value;
          });
        });

        const form = document.getElementById("ec-calc-form");
        if (form) {
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            let allExact = true;
            let firstBadId = null;
            p.inputs.forEach((spec) => {
              const res = evaluateNumeric(ps.vals[spec.id], spec);
              ps.results[spec.id] = res;
              if (res.status !== "exact") {
                allExact = false;
                if (!firstBadId) firstBadId = `ec-in-${p.id}-${spec.id}`;
              }
            });
            ps.checked = true;
            if (allExact) {
              ps.showFull = true;
              if (!progress.calcSolved.includes(p.id)) {
                progress.calcSolved.push(p.id);
                awardXP(25, "All calculations correct! Written interpretation unlocked.");
              } else {
                saveProgress();
                core()?.announce("All calculations correct!");
              }
            } else {
              core()?.announce("Some values need review. Check the hints beside each input.");
            }
            renderEcShort();
            if (firstBadId) {
              document.getElementById(firstBadId)?.focus();
            }
          });
        }

        container.querySelectorAll("[data-ec-calc-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const act = btn.dataset.ecCalcAct;
            if (act === "next-step") {
              ps.stepsShown = Math.min(p.steps.length, (ps.showFull ? p.steps.length : ps.stepsShown) + 1);
              renderEcShort();
            } else if (act === "toggle-full") {
              ps.showFull = !ps.showFull;
              if (ps.showFull) ps.stepsShown = p.steps.length;
              renderEcShort();
            } else if (act === "open-formulas") {
              core()?.openCheatSheet("formulas");
            }
          });
        });
      }
    } else {
      let activeIdx = allWritten.findIndex((q) => q.id === state.writtenId);
      if (activeIdx < 0) activeIdx = 0;
      const sq = allWritten[activeIdx];

      container.querySelectorAll("[data-ec-sq-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.writtenId = btn.dataset.ecSqPick;
          renderEcShort();
        });
      });

      container.querySelectorAll("[data-ec-sq-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ecSqNav === "prev" && activeIdx > 0) {
            state.writtenId = allWritten[activeIdx - 1].id;
            renderEcShort();
          } else if (btn.dataset.ecSqNav === "next" && activeIdx < allWritten.length - 1) {
            state.writtenId = allWritten[activeIdx + 1].id;
            renderEcShort();
          }
        });
      });

      if (sq) {
        container.querySelectorAll("[data-ec-sq-recall]").forEach((cb) => {
          cb.addEventListener("change", () => {
            const idx = Number(cb.dataset.ecSqRecall);
            const cur = new Set(progress.shortRecall[sq.id] || []);
            if (cb.checked) cur.add(idx);
            else cur.delete(idx);
            progress.shortRecall[sq.id] = [...cur].sort((a, b) => a - b);
            saveProgress();
            cb.closest(".fe-recall-item")?.classList.toggle("is-checked", cb.checked);
            const title = cb.closest("details")?.querySelector(".fe-acc-title");
            if (title) {
              title.textContent = `Step 1: Active Recall Before Revealing (${cur.size}/${sq.recallChecklist.length} recalled)`;
            }
          });
        });

        const planArea = document.getElementById("ec-sq-plan");
        if (planArea) {
          planArea.addEventListener("input", () => {
            progress.shortPlans[sq.id] = planArea.value;
            saveProgress();
          });
        }

        document.getElementById("ec-sq-toggle-ans")?.addEventListener("click", () => {
          state.writtenAnswerOpen[sq.id] = !state.writtenAnswerOpen[sq.id];
          renderEcShort();
        });

        document.getElementById("ec-sq-master-btn")?.addEventListener("click", () => {
          if (progress.shortMastered.includes(sq.id)) {
            progress.shortMastered = progress.shortMastered.filter((id) => id !== sq.id);
            saveProgress();
          } else {
            progress.shortMastered.push(sq.id);
            awardXP(20, "Short answer marked exam-ready!");
          }
          renderEcShort();
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 4: SECTION B — 45-MINUTE LONG ESSAY STUDIO (50 MARKS)
     ------------------------------------------------------------------------ */
  function renderEcEssays() {
    const container = document.getElementById("view-ec-essays");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("ec2204", t);
    const allEssays = window.EC2204_ESSAYS || [];
    const tutCount = allEssays.filter((e) => e.group === "tutorial").length;
    const pracCount = allEssays.filter((e) => e.group === "practice").length;

    const visibleList = state.essayGroup === "all"
      ? allEssays
      : allEssays.filter((e) => e.group === state.essayGroup);

    let activeIdx = visibleList.findIndex((e) => e.id === state.essayId);
    if (activeIdx < 0) {
      activeIdx = 0;
      state.essayId = visibleList[0]?.id;
    }
    const ess = visibleList[activeIdx];
    if (!ess) return;

    const masteredCount = allEssays.filter((e) => progress.essayMastered.includes(e.id)).length;
    const isMastered = progress.essayMastered.includes(ess.id);
    const answerOpen = Boolean(state.essayAnswerOpen[ess.id]);
    const checkedSet = new Set(progress.essayRecall[ess.id] || []);
    const savedPlan = progress.essayPlans[ess.id] || "";

    const groupTabsHtml = [
      { id: "tutorial", label: `Core Tutorial Essays (${tutCount})` },
      { id: "practice", label: `Official Practice Essays (${pracCount})` },
      { id: "all", label: `All Section B Essays (${allEssays.length})` }
    ]
      .map(
        (g) => `
          <button
            type="button"
            role="tab"
            class="fe-underline-tab"
            data-ec-essay-group="${g.id}"
            aria-selected="${String(state.essayGroup === g.id)}"
          >${esc(g.label)}</button>`
      )
      .join("");

    const pillsHtml = visibleList
      .map((item) => {
        const done = progress.essayMastered.includes(item.id);
        return `
          <button
            type="button"
            class="case-pill${item.id === ess.id ? " is-active" : ""}"
            data-ec-essay-pick="${esc(item.id)}"
          >
            ${done ? `<span aria-hidden="true" style="color:var(--accent); font-weight:700;">&#10003;</span>` : ""}
            <span>${esc(item.shortLabel)}</span>
          </button>`;
      })
      .join("");

    const promptPartsHtml = ess.questionParts
      .map(
        (pt) => `
          <div class="fe-q-part">
            <div class="fe-q-part-head">
              <span class="fe-q-part-label">${esc(pt.label)}</span>
              <span class="mono fe-q-part-meta">${esc(pt.marks)} &middot; ~${pt.mins} mins</span>
            </div>
            <p class="fe-q-part-text">${esc(pt.text)}</p>
          </div>`
      )
      .join("");

    const segmentsHtml = ess.timeBudget.segments
      .map((seg) => {
        const pct = ((seg.mins / ess.timeBudget.totalMins) * 100).toFixed(1);
        return `
          <div class="fe-time-seg is-${esc(seg.kind)}" style="flex-basis:${pct}%;" title="${esc(seg.label)}: ${seg.mins} mins">
            <span class="fe-time-seg-lbl">${esc(seg.label)}</span>
            <span class="mono fe-time-seg-min">${seg.mins}m</span>
          </div>`;
      })
      .join("");

    const recallHtml = ess.recallChecklist
      .map((item, idx) => {
        const checked = checkedSet.has(idx);
        const cbId = `ec-ess-rec-${ess.id}-${idx}`;
        return `
          <label class="fe-recall-item${checked ? " is-checked" : ""}" for="${cbId}">
            <input type="checkbox" id="${cbId}" data-ec-essay-recall="${idx}" ${checked ? "checked" : ""}>
            <span>${link(item)}</span>
          </label>`;
      })
      .join("");

    const answerHtml = ess.answerSections
      .map((sec) => {
        const diagHtml = sec.diagramKey && window.EC2204_DIAGRAMS?.[sec.diagramKey]
          ? window.EC2204_DIAGRAMS[sec.diagramKey]
          : "";
        const blocksHtml = sec.blocks
          .map((b) => {
            if (b.type === "bullets") {
              return `<ul class="fe-ans-bullets">${b.items.map((it) => `<li>${link(it)}</li>`).join("")}</ul>`;
            }
            return `<p class="fe-ans-p">${link(b.text)}</p>`;
          })
          .join("");
        return `
          <section class="fe-ans-section">
            <div class="fe-ans-section-head">
              <h3>${esc(sec.heading)}</h3>
              <span class="mono fe-ans-time-tag">${esc(sec.meta)}</span>
            </div>
            ${diagHtml}
            ${blocksHtml}
          </section>`;
      })
      .join("");

    const rubricHtml = ess.examinerRubric.map((tip) => `<li>${link(tip)}</li>`).join("");

    container.innerHTML = `
      <div class="fe-tut-wrap">
        <div class="page-head" style="margin-bottom:1.05rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-ec-essays" class="page-title" tabindex="-1">Section B: 45-Minute Essay Studio</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">${masteredCount} / ${allEssays.length} exam-ready</span>
          </div>
          <p class="page-sub">Apply economic theory, draw labelled diagrams, and critically evaluate (50 marks &middot; Attempt 1 of 2 &middot; never write an article summary).</p>
        </div>

        <div class="fe-mcq-controls" style="margin-bottom:0.85rem;">
          <div class="fe-underline-tablist" id="ec-essay-tablist" focusgroup="tablist nomemory" role="tablist" aria-label="Section B essay sets">
            ${groupTabsHtml}
          </div>
          <div class="fe-timer-pill" aria-label="Optional 45-minute Section B essay timer">
            <span class="fe-timer-label">Sec B Timer</span>
            <span id="ec-timer-b-readout" class="mono fe-timer-readout${state.secBTimerSecs <= 5 * 60 && state.secBTimerSecs > 0 ? " is-low" : ""}${state.secBTimerSecs === 0 ? " is-done" : ""}">${formatTime(state.secBTimerSecs)}</span>
            <button type="button" class="subtle-btn btn-sm" id="ec-timer-b-toggle">
              ${state.secBTimerRunning ? "Pause" : state.secBTimerSecs < 45 * 60 && state.secBTimerSecs > 0 ? "Resume" : "Start 45m"}
            </button>
            <button type="button" class="text-btn" id="ec-timer-b-reset" aria-label="Reset 45-minute timer">Reset</button>
          </div>
        </div>

        <div class="case-pills ac-filter-pills" role="region" aria-label="Select Section B essay" style="margin-bottom:1.1rem;">
          ${pillsHtml}
        </div>

        <article class="surface-card fe-tut-card">
          <div class="ac-card-nav">
            <button type="button" class="subtle-btn btn-sm" data-ec-essay-nav="prev" ${activeIdx === 0 ? "disabled" : ""}>&larr; Prev</button>
            <div class="fe-tut-meta-center">
              <span class="pill-tag is-accent">${esc(ess.sourceBadge)}</span>
              <span class="pill-tag is-warm">${esc(ess.topicBadge)}</span>
            </div>
            <button type="button" class="subtle-btn btn-sm" data-ec-essay-nav="next" ${activeIdx >= visibleList.length - 1 ? "disabled" : ""}>Next &rarr;</button>
          </div>

          <h2 class="ac-problem-title">${esc(ess.title)}</h2>
          <div class="fe-q-box">${promptPartsHtml}</div>

          <div class="fe-time-budget">
            <div class="fe-time-budget-head">
              <span><strong>45-Minute Exam Pacing</strong> &middot; ${esc(ess.timeBudget.targetWords)}</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Total: 45 mins</span>
            </div>
            <div class="fe-time-bar" role="img" aria-label="45-minute time budget breakdown">
              ${segmentsHtml}
            </div>
          </div>

          <details class="fe-accordion" ${!answerOpen ? "open" : ""}>
            <summary class="fe-acc-summary">
              <span class="fe-acc-title">Step 1: Plan Before You Peek &mdash; Active Recall (${checkedSet.size}/${ess.recallChecklist.length} recalled)</span>
            </summary>
            <div class="fe-acc-body">
              <p class="fe-recall-intro">Tick off every core theory, diagram, thinker, and evaluation point you can recall before revealing the 45-minute model answer:</p>
              <div class="fe-recall-list">${recallHtml}</div>
              <div class="fe-plan-box">
                <label for="ec-essay-plan" class="ac-field-label">Optional 4-Minute Exam Margin Plan (auto-saved on this device)</label>
                <textarea id="ec-essay-plan" class="fe-plan-textarea" rows="3" placeholder="Sketch your 3 section headings, diagram axes, key thinkers, and critical evaluation…">${esc(savedPlan)}</textarea>
              </div>
            </div>
          </details>

          <div class="fe-tut-action-bar">
            <button type="button" class="btn btn-primary" id="ec-essay-toggle-ans" aria-expanded="${String(answerOpen)}">
              ${answerOpen ? "Hide 45-Min Model Essay" : "Reveal Exam-Ready 45-Min Model Essay"}
            </button>
            <div class="fe-tut-action-right">
              <button type="button" class="btn ${isMastered ? "btn-primary" : "btn-ghost"} btn-sm" id="ec-essay-master-btn" aria-pressed="${String(isMastered)}">
                ${isMastered ? "&#10003; Marked Exam-Ready" : "Mark Exam-Ready (+30 XP)"}
              </button>
              <button type="button" class="text-btn" id="ec-essay-thinkers-btn">Thinkers &amp; Diagrams</button>
            </div>
          </div>

          ${
            answerOpen
              ? `
                <div class="fe-exam-paper" aria-live="polite">
                  <div class="fe-exam-paper-banner">
                    <span class="fe-paper-eyebrow">Section B Model Essay (1H1 Standard &middot; 50 Marks)</span>
                    <span class="fe-paper-sub">Calibrated for 41 mins of handwriting + 4-min plan &middot; Click any dotted concept for a quick definition.</span>
                  </div>
                  ${answerHtml}
                </div>`
              : ""
          }

          <details class="fe-accordion">
            <summary class="fe-acc-summary">
              <span class="fe-acc-title">Examiner&rsquo;s 1H1 Structure &amp; Marking Checklist</span>
            </summary>
            <div class="fe-acc-body">
              <ul class="fe-rubric-list">${rubricHtml}</ul>
            </div>
          </details>
        </article>
      </div>
    `;

    enhanceTablist(document.getElementById("ec-essay-tablist"), (tab) => {
      state.essayGroup = tab.dataset.ecEssayGroup;
      renderEcEssays();
    });

    document.getElementById("ec-timer-b-toggle")?.addEventListener("click", timerB.toggle);
    document.getElementById("ec-timer-b-reset")?.addEventListener("click", timerB.reset);

    container.querySelectorAll("[data-ec-essay-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.essayId = btn.dataset.ecEssayPick;
        renderEcEssays();
      });
    });

    container.querySelectorAll("[data-ec-essay-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.ecEssayNav === "prev" && activeIdx > 0) {
          state.essayId = visibleList[activeIdx - 1].id;
          renderEcEssays();
        } else if (btn.dataset.ecEssayNav === "next" && activeIdx < visibleList.length - 1) {
          state.essayId = visibleList[activeIdx + 1].id;
          renderEcEssays();
        }
      });
    });

    container.querySelectorAll("[data-ec-essay-recall]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.ecEssayRecall);
        const cur = new Set(progress.essayRecall[ess.id] || []);
        if (cb.checked) cur.add(idx);
        else cur.delete(idx);
        progress.essayRecall[ess.id] = [...cur].sort((a, b) => a - b);
        saveProgress();
        cb.closest(".fe-recall-item")?.classList.toggle("is-checked", cb.checked);
        const title = cb.closest("details")?.querySelector(".fe-acc-title");
        if (title) {
          title.textContent = `Step 1: Plan Before You Peek — Active Recall (${cur.size}/${ess.recallChecklist.length} recalled)`;
        }
      });
    });

    const planArea = document.getElementById("ec-essay-plan");
    if (planArea) {
      planArea.addEventListener("input", () => {
        progress.essayPlans[ess.id] = planArea.value;
        saveProgress();
      });
    }

    document.getElementById("ec-essay-toggle-ans")?.addEventListener("click", () => {
      state.essayAnswerOpen[ess.id] = !state.essayAnswerOpen[ess.id];
      renderEcEssays();
    });

    document.getElementById("ec-essay-master-btn")?.addEventListener("click", () => {
      if (progress.essayMastered.includes(ess.id)) {
        progress.essayMastered = progress.essayMastered.filter((id) => id !== ess.id);
        saveProgress();
      } else {
        progress.essayMastered.push(ess.id);
        awardXP(30, "Section B essay marked exam-ready!");
      }
      renderEcEssays();
    });

    document.getElementById("ec-essay-thinkers-btn")?.addEventListener("click", () => {
      core()?.openCheatSheet("thinkers");
    });
  }

  /* ------------------------------------------------------------------------
     Public Registration for Core Studio Shell
     ------------------------------------------------------------------------ */
  window.EC2204_STUDIO = {
    getXP() {
      return progress.xp;
    },
    resetProgress() {
      timerA.stop();
      timerB.stop();
      progress = cloneDefault();
      state.mcqSessionPicks = {};
      state.calcState = {};
      state.writtenAnswerOpen = {};
      state.essayAnswerOpen = {};
      state.secATimerSecs = 22 * 60;
      state.secBTimerSecs = 45 * 60;
      saveProgress();
    },
    openShortItem,
    openEssay,
    renderView(view) {
      if (view === "ec-hub") renderEcHub();
      else if (view === "ec-mcq") renderEcMcq();
      else if (view === "ec-short") renderEcShort();
      else if (view === "ec-essays") renderEcEssays();
    }
  };
})();
