/* ==========================================================================
   AC2206 Investment Appraisal — Centered Interactive Problem Studio
   Minimal, calm, high-interaction solver: solve in the center, check your
   answer, reveal Step-by-Step (with visual timelines + formulas) or jump
   straight to Get Final Result + 1–2 sentence plain-English Financial Insight.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ac2206-mastery-state-v1";

  const defaultProgress = {
    xp: 0,
    solved: [], // problem IDs across tvm, rules, cb
    mcqBest: 0,
    sqBest: 0
  };

  let progress = loadProgress();

  const SECTION_META = {
    tvm: {
      viewId: "view-ac-tvm",
      title: "Valuation & Time Value of Money",
      sub: "Part IA & IB · Solve the problem below, or reveal Step-by-Step workings (with timelines) or the Final Result + insight.",
      filters: [
        { id: "all", label: "All" },
        { id: "valuation", label: "Valuation Principle" },
        { id: "tvm", label: "Single PV / FV" },
        { id: "streams", label: "Streams" },
        { id: "perpetuities", label: "Perpetuities" },
        { id: "annuities", label: "Annuities" },
        { id: "growing", label: "Growing CFs" }
      ]
    },
    rules: {
      viewId: "view-ac-rules",
      title: "NPV, Payback & Decision Rules",
      sub: "Part II · Calculate NPV, Payback, and Discounted Payback, compare mutually exclusive projects, and see why NPV always wins.",
      filters: [
        { id: "all", label: "All" },
        { id: "npv", label: "NPV" },
        { id: "payback", label: "Payback & Disc. Payback" },
        { id: "mutually-exclusive", label: "Mutually Exclusive" },
        { id: "traps", label: "IRR Traps & Comparison" }
      ]
    },
    cb: {
      viewId: "view-ac-cb",
      title: "Capital Budgeting & Incremental Cash Flows",
      sub: "Part III · Conceptual focus per Exam Prep Sheet & class notes (no heavy tables — master what counts as incremental vs excluded).",
      filters: [
        { id: "all", label: "All" },
        { id: "process", label: "3 Stages" },
        { id: "incremental", label: "Incremental vs Sunk" },
        { id: "fcf", label: "FCF, Tax Shield & NWC" }
      ]
    }
  };

  const state = {
    // Per-section filter + current problem index
    filter: { tvm: "all", rules: "all", cb: "all" },
    idx: { tvm: 0, rules: 0, cb: 0 },
    // Per-problem interactive state keyed by problem.id
    // { rawInput, decisionPick, choicePick, checkStatus: null|'correct'|'close'|'wrong'|'need-decision',
    //   stepsShown: 0, showFinal: false, showTimelineHint: false }
    pState: {},
    // Exam Mix state
    mixTab: "mcq", // 'mcq' | 'sq'
    mixIdx: { mcq: 0, sq: 0 },
    mixScore: { mcq: 0, sq: 0 },
    mixPick: { mcq: null, sq: null },
    mixHint: { mcq: false, sq: false },
    mixDone: { mcq: false, sq: false }
  };

  function core() {
    return window.STUDIO_CORE;
  }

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
    if (core()?.updateHeaderStats) core().updateHeaderStats();
  }

  function awardXP(amount, reason) {
    progress.xp += amount;
    if (amount > 0 && core()?.showToast) core().showToast(`+${amount} XP`);
    if (reason && core()?.announce) core().announce(reason);
    saveProgress();
  }

  function markSolved(problemId, xpAmount) {
    if (!progress.solved.includes(problemId)) {
      progress.solved.push(problemId);
      awardXP(xpAmount, "Problem solved!");
    } else {
      saveProgress();
    }
  }

  function getProblemState(id) {
    if (!state.pState[id]) {
      state.pState[id] = {
        rawInput: "",
        decisionPick: null,
        choicePick: null,
        checkStatus: null,
        stepsShown: 0,
        showFinal: false,
        showTimelineHint: false
      };
    }
    return state.pState[id];
  }

  function getFilteredList(section) {
    const all = window.AC2206_DATA?.[section] || [];
    const f = state.filter[section] || "all";
    return f === "all" ? all : all.filter((p) => p.cat === f);
  }

  function parseNumericInput(raw, inputSpec) {
    if (raw == null) return NaN;
    let s = String(raw).trim().toLowerCase();
    if (!s) return NaN;
    // Detect M / k multipliers before stripping letters
    let mult = 1;
    const expectsMillions = String(inputSpec.suffix || "").toLowerCase() === "m";
    if (!expectsMillions && /\d\s*m(illion)?\b/.test(s)) mult = 1e6;
    else if (!expectsMillions && /\d\s*k\b/.test(s)) mult = 1e3;
    else if (expectsMillions && /\d\s*m(illion)?\b/.test(s)) mult = 1;

    // Normalize unicode minus and accounting parentheses e.g. (3800) -> -3800
    s = s.replace(/\u2212/g, "-");
    const isParenNeg = /^\s*\([^)]+\)\s*$/.test(s);
    s = s.replace(/[$€£,\s%]/g, "").replace(/[a-z/()]+/g, "");
    const num = parseFloat(s);
    if (!Number.isFinite(num)) return NaN;
    const val = num * mult;
    return isParenNeg && val > 0 ? -val : val;
  }

  function checkNumericValue(userVal, inputSpec) {
    if (!Number.isFinite(userVal)) return "invalid";
    const targets = Array.isArray(inputSpec.acceptValues) && inputSpec.acceptValues.length
      ? [inputSpec.answer, ...inputSpec.acceptValues]
      : [inputSpec.answer];

    for (const t of targets) {
      const tol = Math.max(inputSpec.tolerance || 0.5, Math.abs(t) * 0.005);
      if (Math.abs(userVal - t) <= tol) return "exact";
    }
    // Check close (within 5% or sign flip)
    const primary = inputSpec.answer;
    if (Math.abs(userVal + primary) <= Math.max(inputSpec.tolerance || 0.5, Math.abs(primary) * 0.01) && primary !== 0) {
      return "sign";
    }
    if (primary !== 0 && Math.abs(userVal - primary) / Math.abs(primary) <= 0.05) {
      return "close";
    }
    return "wrong";
  }

  /* ------------------------------------------------------------------------
     Visual Cash-Flow Timeline Renderer (Notebook Style)
     ------------------------------------------------------------------------ */
  function renderTimelineHtml(tl) {
    if (!tl || !Array.isArray(tl.ticks)) return "";
    const esc = core().esc;
    return `
      <div class="ac-timeline-box">
        <div class="ac-timeline-head">
          <span class="pill-tag">Timeline &middot; ${esc(tl.unit || "Period")}</span>
        </div>
        <div class="ac-timeline-track" role="region" aria-label="Cash-flow timeline">
          ${tl.ticks
            .map((tk) => {
              const cls = tk.kind === "out"
                ? "is-out"
                : tk.kind === "in"
                  ? "is-in"
                  : tk.kind === "target"
                    ? "is-target"
                    : tk.kind === "ellipsis"
                      ? "is-ellipsis"
                      : "is-zero";
              return `
                <div class="ac-tick ${cls}">
                  <div class="ac-tick-t">${esc(tk.t)}</div>
                  <div class="ac-tick-dot" aria-hidden="true"></div>
                  <div class="ac-tick-cf">${esc(tk.cf)}</div>
                  ${tk.sub ? `<div class="ac-tick-sub">${esc(tk.sub)}</div>` : ""}
                </div>`;
            })
            .join("")}
        </div>
        ${tl.note ? `<div class="ac-timeline-note">${core().linkTerms("ac2206", tl.note)}</div>` : ""}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     HOME / HUB VIEW (Minimal, Calm — Same Structural Rhythm as IS2206)
     ------------------------------------------------------------------------ */
  function renderAcHub() {
    const container = document.getElementById("view-ac-hub");
    if (!container) return;
    const data = window.AC2206_DATA;
    const tvmCount = data.tvm.length;
    const rulesCount = data.rules.length;
    const cbCount = data.cb.length;
    const totalAll = tvmCount + rulesCount + cbCount;

    const tvmDone = data.tvm.filter((p) => progress.solved.includes(p.id)).length;
    const rulesDone = data.rules.filter((p) => progress.solved.includes(p.id)).length;
    const cbDone = data.cb.filter((p) => progress.solved.includes(p.id)).length;
    const totalDone = tvmDone + rulesDone + cbDone;
    const overallPct = Math.round((totalDone / totalAll) * 100);

    container.innerHTML = `
      <div class="hub-hero">
        <div>
          <h1 id="main-heading" class="page-title" tabindex="-1">AC2206 Study Studio</h1>
          <p class="page-sub">Investment Appraisal &middot; 90 mins, 2 compulsory questions (50 marks each) &middot; Click any dotted concept for a quick definition.</p>
        </div>

        <div class="hub-progress-summary">
          <div class="hub-progress-meta">
            <span>Problems solved</span>
            <span class="mono">${totalDone} / ${totalAll}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
      </div>

      <div class="hub-grid">
        <button type="button" class="topic-card" data-nav="ac-tvm">
          <span class="topic-num">01 &middot; Part IA &amp; IB</span>
          <h2>Valuation &amp; TVM</h2>
          <p>Valuation Principle, PV &amp; FV, cash-flow streams, annuities, perpetuities, growing cash flows, and timing traps.</p>
          <div class="topic-foot">
            <span>${tvmDone} / ${tvmCount} solved</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card" data-nav="ac-rules">
          <span class="topic-num">02 &middot; Part II</span>
          <h2>NPV &amp; Payback</h2>
          <p>NPV calculations, Payback &amp; Discounted Payback, mutually exclusive projects, and why NPV wins over Payback &amp; IRR.</p>
          <div class="topic-foot">
            <span>${rulesDone} / ${rulesCount} solved</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card" data-nav="ac-cb">
          <span class="topic-num">03 &middot; Part III</span>
          <h2>Capital Budgeting</h2>
          <p>Conceptual focus: 3 project stages, incremental cash flows, depreciation tax shield, NWC sign rule &amp; sunk costs.</p>
          <div class="topic-foot">
            <span>${cbDone} / ${cbCount} solved</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>
      </div>

      <div class="hub-secondary-row">
        <button type="button" class="secondary-banner" data-nav="ac-mix">
          <div>
            <h3>Exam Mix (Sample MCQ &amp; Slide Quizzes)</h3>
            <p>15 Official Sample MCQs (Best: ${progress.mcqBest}/${data.mcq.length}) &middot; 8 Slide Quiz Checks</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>

        <button type="button" class="secondary-banner" id="ac-hub-formulas-btn">
          <div>
            <h3>AC2206 Formula Sheet &amp; Exam Notes</h3>
            <p>Every exam formula, symbol key, timing traps &amp; decision-rule comparison.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    `;

    const fBtn = document.getElementById("ac-hub-formulas-btn");
    if (fBtn) fBtn.addEventListener("click", () => core().openCheatSheet("formulas"));
  }

  /* ------------------------------------------------------------------------
     CENTERED INTERACTIVE PROBLEM STUDIO (tvm / rules / cb)
     ------------------------------------------------------------------------ */
  function renderProblemStudio(section) {
    const meta = SECTION_META[section];
    const container = document.getElementById(meta.viewId);
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("ac2206", t);

    const list = getFilteredList(section);
    if (state.idx[section] >= list.length) state.idx[section] = 0;
    const curIdx = state.idx[section];
    const p = list[curIdx];
    const ps = getProblemState(p.id);
    const isSolved = progress.solved.includes(p.id);

    const allInSection = window.AC2206_DATA[section] || [];
    const solvedInSection = allInSection.filter((item) => progress.solved.includes(item.id)).length;

    // Total steps = (timeline ? 1 : 0) + p.steps.length
    const hasTimeline = Boolean(p.timeline);
    const totalSteps = (hasTimeline ? 1 : 0) + p.steps.length;
    const allStepsVisible = ps.stepsShown >= totalSteps;

    // Filter pills HTML
    const filtersHtml = meta.filters
      .map((f) => {
        const count = f.id === "all"
          ? allInSection.length
          : allInSection.filter((item) => item.cat === f.id).length;
        return `
          <button type="button" class="case-pill${state.filter[section] === f.id ? " is-active" : ""}" data-ac-filter="${f.id}">
            <span>${esc(f.label)}</span>
            <span class="mono" style="opacity:0.7; font-size:0.78em;">${count}</span>
          </button>`;
      })
      .join("");

    // Jumper <select> options
    const selectOptsHtml = list
      .map((item, i) => {
        const doneMark = progress.solved.includes(item.id) ? "✓ " : "";
        return `<option value="${i}" ${i === curIdx ? "selected" : ""}>${i + 1}. ${doneMark}${esc(item.title)}</option>`;
      })
      .join("");

    // Interactive solve box (Numerical OR Multiple Choice)
    let solveAreaHtml = "";
    if (p.input) {
      const inp = p.input;
      const decisionHtml = inp.decisionOptions
        ? `
          <div class="ac-decision-row">
            <span class="ac-field-label">${esc(inp.decisionPrompt || "Your decision:")}</span>
            <div class="ac-decision-pills" role="group" aria-label="${esc(inp.decisionPrompt || "Decision")}">
              ${inp.decisionOptions
                .map((opt, di) => {
                  let cls = "ac-dec-pill";
                  if (ps.decisionPick === di) {
                    if (ps.checkStatus === "correct") cls += " is-correct";
                    else if (ps.checkStatus === "need-decision" && di !== inp.correctDecision) cls += " is-wrong";
                    else cls += " is-selected";
                  }
                  return `<button type="button" class="${cls}" data-ac-dec="${di}" aria-pressed="${ps.decisionPick === di}">${esc(opt)}</button>`;
                })
                .join("")}
            </div>
          </div>`
        : "";

      let checkFbHtml = "";
      if (ps.checkStatus === "correct") {
        checkFbHtml = `
          <div class="feedback-box fb-good" style="margin-top:0.9rem;">
            <div class="feedback-head"><span aria-hidden="true">&#10003;</span><span>Spot on!</span></div>
            <div>Your answer matches the exam solution. Review the insight below or open the step-by-step to double-check your layout.</div>
          </div>`;
      } else if (ps.checkStatus === "need-decision") {
        checkFbHtml = `
          <div class="feedback-box fb-warn" style="margin-top:0.9rem;">
            <div class="feedback-head"><span aria-hidden="true">!</span><span>Number is right &mdash; check your decision</span></div>
            <div>Your calculation is correct! Now pick the right financial decision above to complete the question.</div>
          </div>`;
      } else if (ps.checkStatus === "sign") {
        checkFbHtml = `
          <div class="feedback-box fb-warn" style="margin-top:0.9rem;">
            <div class="feedback-head"><span aria-hidden="true">!</span><span>Check the plus/minus sign</span></div>
            <div>The magnitude is right, but check whether Benefits &minus; Costs is positive or negative!</div>
          </div>`;
      } else if (ps.checkStatus === "close") {
        checkFbHtml = `
          <div class="feedback-box fb-warn" style="margin-top:0.9rem;">
            <div class="feedback-head"><span aria-hidden="true">!</span><span>Very close!</span></div>
            <div>Check intermediate rounding or count the periods on the timeline again. ${link(inp.nudge || "")}</div>
          </div>`;
      } else if (ps.checkStatus === "wrong") {
        checkFbHtml = `
          <div class="feedback-box fb-bad" style="margin-top:0.9rem;">
            <div class="feedback-head"><span aria-hidden="true">&times;</span><span>Not quite yet</span></div>
            <div>${link(inp.nudge || "Check your timeline and formula, or click Show Step-by-Step to walk through it.")}</div>
          </div>`;
      }

      const inputId = `ac-${section}-num-input`;
      solveAreaHtml = `
        <form class="ac-answer-zone" data-ac-form novalidate>
          <label for="${inputId}" class="ac-field-label">${esc(inp.label)}</label>
          <div class="ac-num-row">
            <div class="ac-num-input-wrap">
              ${inp.prefix ? `<span class="ac-affix" aria-hidden="true">${esc(inp.prefix)}</span>` : ""}
              <input
                id="${inputId}"
                data-ac-input
                type="text"
                inputmode="decimal"
                autocomplete="off"
                class="ac-num-input"
                placeholder="${esc(inp.placeholder || "Enter your answer")}"
                value="${esc(ps.rawInput)}"
              >
              ${inp.suffix ? `<span class="ac-affix ac-affix-end" aria-hidden="true">${esc(inp.suffix)}</span>` : ""}
            </div>
            <button type="submit" class="btn btn-primary">Check Answer</button>
          </div>
          ${decisionHtml}
          ${checkFbHtml}
        </form>`;
    } else if (p.choices) {
      solveAreaHtml = `
        <div class="ac-answer-zone">
          <div class="ac-field-label" style="margin-bottom:0.55rem;">Choose the best answer:</div>
          <div class="option-stack">
            ${p.choices
              .map((ch, ci) => {
                let cls = "choice-btn";
                let icon = "";
                if (ps.choicePick !== null) {
                  if (ch.correct && (ps.choicePick === ci || ps.showFinal)) {
                    cls += " is-correct";
                    icon = "&#10003;";
                  } else if (ps.choicePick === ci && !ch.correct) {
                    cls += " is-wrong";
                    icon = "&times;";
                  }
                } else if (ps.showFinal && ch.correct) {
                  cls += " is-correct";
                  icon = "&#10003;";
                }
                return `
                  <button type="button" class="${cls}" data-ac-choice="${ci}">
                    <span class="choice-title"><span>${esc(ch.text)}</span><span aria-hidden="true">${icon}</span></span>
                  </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }

    // Step-by-step disclosure panel (progressive!)
    let stepsPanelHtml = "";
    if (ps.stepsShown > 0) {
      const renderedSteps = [];
      let stepCounter = 0;

      if (hasTimeline && ps.stepsShown >= 1) {
        stepCounter = 1;
        renderedSteps.push(`
          <div class="ac-step-item">
            <div class="ac-step-label">Step 1 &middot; Draw the Cash-Flow Timeline</div>
            ${renderTimelineHtml(p.timeline)}
          </div>`);
      }

      const algCount = ps.stepsShown - (hasTimeline ? 1 : 0);
      for (let i = 0; i < Math.min(algCount, p.steps.length); i++) {
        const st = p.steps[i];
        const dispNum = stepCounter + i + 1;
        renderedSteps.push(`
          <div class="ac-step-item">
            <div class="ac-step-label">Step ${dispNum} &middot; ${esc(st.title.replace(/^\d+\.\s*/, ""))}</div>
            ${st.formulaHtml ? `<div class="ac-formula-strip">${st.formulaHtml}</div>` : ""}
            ${st.workHtml ? `<div class="ac-step-work">${st.workHtml}</div>` : ""}
            ${st.note ? `<div class="ac-step-note">${link(st.note)}</div>` : ""}
          </div>`);
      }

      stepsPanelHtml = `
        <div class="ac-steps-panel" aria-live="polite">
          <div class="ac-steps-head">
            <span>Step-by-Step Workings (${Math.min(ps.stepsShown, totalSteps)} / ${totalSteps})</span>
            ${
              !allStepsVisible
                ? `<div style="display:flex; gap:0.5rem; align-items:center;">
                     <button type="button" class="btn btn-primary btn-sm" data-ac-action="next-step">Next Step &rarr;</button>
                     <button type="button" class="text-btn" data-ac-action="all-steps">Show all</button>
                   </div>`
                : `<button type="button" class="text-btn" data-ac-action="hide-steps">Hide steps</button>`
            }
          </div>
          <div class="ac-steps-list">${renderedSteps.join("")}</div>
        </div>`;
    }

    // Final Result + 1–2 Sentence Insight Card
    let finalCardHtml = "";
    if (ps.showFinal || allStepsVisible) {
      finalCardHtml = `
        <div class="ac-result-card" aria-live="polite">
          <div class="ac-result-top">
            <div>
              <span class="ac-result-eyebrow">Final Result</span>
              <div class="ac-result-value">${esc(p.finalResult.value)}</div>
            </div>
            ${p.finalResult.decision ? `<span class="pill-tag is-accent ac-result-badge">${esc(p.finalResult.decision)}</span>` : ""}
          </div>
          <div class="ac-insight-box">
            <span class="ac-insight-label">Insight &middot; What this means</span>
            <p>${link(p.insight)}</p>
          </div>
          ${
            ps.stepsShown === 0
              ? `<div style="margin-top:0.8rem;">
                   <button type="button" class="text-btn" data-ac-action="all-steps">View step-by-step workings &rarr;</button>
                 </div>`
              : ""
          }
        </div>`;
    }

    const jumperId = `ac-${section}-jumper`;
    container.innerHTML = `
      <div class="ac-studio-wrap">
        <div class="page-head" style="margin-bottom:1.15rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-${section}" class="page-title" tabindex="-1">${esc(meta.title)}</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">${solvedInSection} / ${allInSection.length} solved</span>
          </div>
          <p class="page-sub">${esc(meta.sub)}</p>
        </div>

        <div class="case-pills ac-filter-pills" role="region" aria-label="Filter subtopic" style="margin-bottom:1rem;">
          ${filtersHtml}
        </div>

        <article class="surface-card ac-problem-card">
          <div class="ac-card-nav">
            <button type="button" class="subtle-btn btn-sm" data-ac-action="prev" ${curIdx === 0 ? "disabled" : ""} aria-label="Previous problem">&larr; Prev</button>
            <div class="ac-jumper-wrap">
              <label for="${jumperId}" class="visually-hidden">Jump to problem</label>
              <select id="${jumperId}" data-ac-jumper class="ac-jumper-select">${selectOptsHtml}</select>
              <span class="mono ac-counter-badge">${curIdx + 1} / ${list.length}</span>
            </div>
            <button type="button" class="subtle-btn btn-sm" data-ac-action="next" ${curIdx >= list.length - 1 ? "disabled" : ""} aria-label="Next problem">Next &rarr;</button>
          </div>

          <div class="ac-problem-meta">
            <span class="pill-tag">${esc(p.badge)}</span>
            ${p.priority ? `<span class="pill-tag is-accent">Slide Priority</span>` : ""}
            ${isSolved ? `<span class="pill-tag is-accent">&#10003; Solved</span>` : ""}
          </div>

          <h2 class="ac-problem-title">${esc(p.title)}</h2>
          <p class="ac-problem-prompt">${link(p.prompt)}</p>

          ${solveAreaHtml}

          <div class="ac-action-row">
            <div class="ac-action-primary-group">
              <button type="button" class="btn btn-ghost btn-sm" data-ac-action="step">
                ${ps.stepsShown === 0 ? "Show Step-by-Step" : allStepsVisible ? "Hide Steps" : `Next Step (${ps.stepsShown + 1}/${totalSteps})`}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-ac-action="final">
                ${ps.showFinal || allStepsVisible ? "Final Result Shown" : "Get Final Result"}
              </button>
            </div>
            <div class="ac-action-secondary-group">
              ${
                ps.rawInput || ps.choicePick !== null || ps.stepsShown > 0 || ps.showFinal
                  ? `<button type="button" class="text-btn" data-ac-action="clear">Try again</button>`
                  : ""
              }
              <button type="button" class="text-btn" data-ac-action="formulas">Formulas</button>
            </div>
          </div>

          ${stepsPanelHtml}
          ${finalCardHtml}
        </article>
      </div>
    `;

    // Bind filter pills (scoped strictly to container!)
    container.querySelectorAll("[data-ac-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter[section] = btn.dataset.acFilter;
        state.idx[section] = 0;
        renderProblemStudio(section);
      });
    });

    // Jumper select (scoped to container!)
    const jumper = container.querySelector("[data-ac-jumper]");
    if (jumper) {
      jumper.addEventListener("change", () => {
        state.idx[section] = Number(jumper.value);
        renderProblemStudio(section);
      });
    }

    // Scoped button actions
    container.querySelectorAll("[data-ac-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.acAction;
        if (act === "prev" && state.idx[section] > 0) {
          state.idx[section] -= 1;
          renderProblemStudio(section);
        } else if (act === "next" && state.idx[section] < list.length - 1) {
          state.idx[section] += 1;
          renderProblemStudio(section);
        } else if (act === "step") {
          if (allStepsVisible) ps.stepsShown = 0;
          else ps.stepsShown = Math.min(totalSteps, ps.stepsShown + 1);
          renderProblemStudio(section);
        } else if (act === "next-step") {
          ps.stepsShown = Math.min(totalSteps, ps.stepsShown + 1);
          renderProblemStudio(section);
        } else if (act === "all-steps") {
          ps.stepsShown = totalSteps;
          renderProblemStudio(section);
        } else if (act === "hide-steps") {
          ps.stepsShown = 0;
          renderProblemStudio(section);
        } else if (act === "final") {
          ps.showFinal = true;
          renderProblemStudio(section);
        } else if (act === "clear") {
          state.pState[p.id] = {
            rawInput: "",
            decisionPick: null,
            choicePick: null,
            checkStatus: null,
            stepsShown: 0,
            showFinal: false,
            showTimelineHint: false
          };
          renderProblemStudio(section);
        } else if (act === "formulas") {
          core().openCheatSheet("formulas");
        }
      });
    });

    // Numerical form (scoped strictly to container!)
    const form = container.querySelector("[data-ac-form]");
    const numInput = container.querySelector("[data-ac-input]");
    if (numInput) {
      numInput.addEventListener("input", () => {
        ps.rawInput = numInput.value;
      });
    }
    container.querySelectorAll("[data-ac-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ps.decisionPick = Number(btn.dataset.acDec);
        if (ps.checkStatus === "need-decision" && ps.decisionPick === p.input.correctDecision) {
          ps.checkStatus = "correct";
          ps.showFinal = true;
          markSolved(p.id, 25);
        }
        renderProblemStudio(section);
      });
    });
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (numInput) ps.rawInput = numInput.value;
        const parsed = parseNumericInput(ps.rawInput, p.input);
        const match = checkNumericValue(parsed, p.input);
        if (match === "exact") {
          const needsDec = Array.isArray(p.input.decisionOptions);
          if (needsDec && ps.decisionPick !== p.input.correctDecision) {
            ps.checkStatus = "need-decision";
          } else {
            ps.checkStatus = "correct";
            ps.showFinal = true;
            markSolved(p.id, 25);
          }
        } else if (match === "sign") {
          ps.checkStatus = "sign";
        } else if (match === "close") {
          ps.checkStatus = "close";
        } else {
          ps.checkStatus = "wrong";
        }
        renderProblemStudio(section);
      });
    }

    // Multiple-choice conceptual problems
    container.querySelectorAll("[data-ac-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ci = Number(btn.dataset.acChoice);
        ps.choicePick = ci;
        if (p.choices[ci].correct) {
          ps.showFinal = true;
          markSolved(p.id, 20);
        }
        renderProblemStudio(section);
      });
    });
  }

  /* ------------------------------------------------------------------------
     EXAM MIX (15 Official Sample MCQs + 8 Slide Chapter Quizzes)
     ------------------------------------------------------------------------ */
  function renderAcMix() {
    const container = document.getElementById("view-ac-mix");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("ac2206", t);
    const tab = state.mixTab;
    const qs = tab === "mcq" ? window.AC2206_DATA.mcq : window.AC2206_DATA.slideQuizzes;
    const idx = state.mixIdx[tab];
    const score = state.mixScore[tab];
    const pick = state.mixPick[tab];
    const done = state.mixDone[tab];

    const tabsHtml = `
      <div class="view-toolbar" style="margin-bottom:1.35rem;">
        <div class="submode-bar" role="tablist" aria-label="Exam Mix Mode">
          <button type="button" role="tab" class="submode-tab" data-mix-tab="mcq" aria-selected="${tab === "mcq"}">
            Official Sample MCQ (${window.AC2206_DATA.mcq.length})
          </button>
          <button type="button" role="tab" class="submode-tab" data-mix-tab="sq" aria-selected="${tab === "sq"}">
            Slide Chapter Quizzes (${window.AC2206_DATA.slideQuizzes.length})
          </button>
        </div>
        <button type="button" class="text-btn" id="ac-mix-formulas-btn">Formula Sheet</button>
      </div>`;

    let bodyHtml = "";
    if (done) {
      const pct = Math.round((score / qs.length) * 100);
      const band = pct >= 70 ? "First-Class Honours (1H1)" : pct >= 60 ? "2H1" : pct >= 50 ? "2H2" : "Keep practising";
      bodyHtml = `
        <div class="surface-card" style="text-align:center; padding:2.5rem 1.75rem;">
          <span class="pill-tag is-accent" style="margin-bottom:0.75rem;">${esc(band)}</span>
          <h2 class="page-title" style="margin-bottom:0.45rem;">${score} / ${qs.length} (${pct}%)</h2>
          <p style="color:var(--ink-muted); margin:0 auto 1.5rem; max-width:46ch;">${
            tab === "mcq"
              ? "All 15 questions directly from Dr. Wang's official Sample MCQ Practice Test."
              : "Covers Intro, Chapter 3, Chapter 8, and Part III conceptual exam checks."
          }</p>
          <div style="display:flex; justify-content:center; gap:0.75rem;">
            <button type="button" class="btn btn-primary" id="ac-mix-restart">Practise again</button>
            <button type="button" class="btn btn-ghost" data-nav="ac-hub">Home</button>
          </div>
        </div>`;
    } else {
      const q = qs[idx];
      const pct = Math.round((idx / qs.length) * 100);
      const revealed = pick !== null;

      bodyHtml = `
        <div class="surface-card">
          <div class="step-counter" style="margin-bottom:0.65rem;">
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
              <span class="pill-tag">${esc(q.source)}</span>
              <span class="pill-tag is-accent">${esc(q.topic)}</span>
            </div>
            <span class="mono">${idx + 1} / ${qs.length} &middot; Score ${score}</span>
          </div>
          <div class="progress-track" style="margin-bottom:1.35rem;"><div class="progress-fill" style="width:${pct}%"></div></div>

          <h2 style="font-size:1.12rem; margin-bottom:1.1rem; line-height:1.45;">${link(q.q)}</h2>

          <div class="option-stack">
            ${q.options
              .map((opt, oi) => {
                let cls = "choice-btn";
                let icon = "";
                if (revealed) {
                  if (oi === q.answer) { cls += " is-correct"; icon = "&#10003;"; }
                  else if (oi === pick) { cls += " is-wrong"; icon = "&times;"; }
                }
                return `
                  <button type="button" class="${cls}" data-mix-opt="${oi}" ${revealed ? "disabled" : ""}>
                    <span class="choice-title"><span>${esc(opt)}</span><span aria-hidden="true">${icon}</span></span>
                  </button>`;
              })
              .join("")}
          </div>

          ${
            !revealed
              ? `<div class="ac-action-row" style="margin-top:1.1rem;">
                   <button type="button" class="btn btn-ghost btn-sm" id="ac-mix-hint-btn">${state.mixHint[tab] ? "Hide Formula Hint" : "Show Formula Hint"}</button>
                   <button type="button" class="btn btn-ghost btn-sm" id="ac-mix-reveal-btn">Get Final Result</button>
                 </div>
                 ${
                   state.mixHint[tab]
                     ? `<div class="ac-formula-strip" style="margin-top:0.85rem;">${esc(q.formula)}</div>`
                     : ""
                 }`
              : `<div class="ac-result-card" style="margin-top:1.15rem;">
                   <div class="ac-result-top">
                     <div>
                       <span class="ac-result-eyebrow">${pick === q.answer ? "Correct" : pick === -1 ? "Answer Revealed" : "Review Solution"}</span>
                       <div class="ac-formula-strip" style="margin-top:0.4rem;">${esc(q.formula)}</div>
                     </div>
                   </div>
                   <div class="ac-insight-box" style="margin-top:0.75rem;">
                     <span class="ac-insight-label">Insight &middot; What this means</span>
                     <p>${link(q.insight)}</p>
                   </div>
                   <div style="margin-top:0.9rem;">
                     <button type="button" class="btn btn-primary btn-sm" id="ac-mix-next">${idx + 1 < qs.length ? "Next question &rarr;" : "Finish &rarr;"}</button>
                   </div>
                 </div>`
          }
        </div>`;
    }

    container.innerHTML = `
      <div class="focus-column">
        <div class="page-head" style="margin-bottom:1.1rem;">
          <h1 id="main-heading" class="page-title" tabindex="-1">Exam Mix</h1>
          <p class="page-sub">Rapid numerical &amp; conceptual drills with formula workings and concise exam insights.</p>
        </div>
        ${tabsHtml}
        ${bodyHtml}
      </div>
    `;

    container.querySelectorAll("[data-mix-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mixTab = btn.dataset.mixTab;
        renderAcMix();
      });
    });

    const fBtn = document.getElementById("ac-mix-formulas-btn");
    if (fBtn) fBtn.addEventListener("click", () => core().openCheatSheet("formulas"));

    container.querySelectorAll("[data-mix-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oi = Number(btn.dataset.mixOpt);
        state.mixPick[tab] = oi;
        if (oi === qs[idx].answer) {
          state.mixScore[tab] += 1;
          awardXP(15, "Correct");
        }
        renderAcMix();
      });
    });

    const hintBtn = document.getElementById("ac-mix-hint-btn");
    if (hintBtn) hintBtn.addEventListener("click", () => { state.mixHint[tab] = !state.mixHint[tab]; renderAcMix(); });

    const revealBtn = document.getElementById("ac-mix-reveal-btn");
    if (revealBtn) revealBtn.addEventListener("click", () => { state.mixPick[tab] = -1; renderAcMix(); });

    const nextBtn = document.getElementById("ac-mix-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (idx + 1 < qs.length) {
          state.mixIdx[tab] += 1;
          state.mixPick[tab] = null;
          state.mixHint[tab] = false;
        } else {
          state.mixDone[tab] = true;
          if (tab === "mcq" && state.mixScore.mcq > progress.mcqBest) { progress.mcqBest = state.mixScore.mcq; saveProgress(); }
          if (tab === "sq" && state.mixScore.sq > progress.sqBest) { progress.sqBest = state.mixScore.sq; saveProgress(); }
        }
        renderAcMix();
      });
    }

    const restartBtn = document.getElementById("ac-mix-restart");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        state.mixIdx[tab] = 0;
        state.mixScore[tab] = 0;
        state.mixPick[tab] = null;
        state.mixHint[tab] = false;
        state.mixDone[tab] = false;
        renderAcMix();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Public Registration for Core Studio Shell
     ------------------------------------------------------------------------ */
  window.AC2206_STUDIO = {
    getXP() {
      return progress.xp;
    },
    resetProgress() {
      progress = { ...defaultProgress };
      state.pState = {};
      state.mixIdx = { mcq: 0, sq: 0 };
      state.mixScore = { mcq: 0, sq: 0 };
      state.mixPick = { mcq: null, sq: null };
      state.mixHint = { mcq: false, sq: false };
      state.mixDone = { mcq: false, sq: false };
      saveProgress();
    },
    renderView(view) {
      if (view === "ac-hub") renderAcHub();
      else if (view === "ac-tvm") renderProblemStudio("tvm");
      else if (view === "ac-rules") renderProblemStudio("rules");
      else if (view === "ac-cb") renderProblemStudio("cb");
      else if (view === "ac-mix") renderAcMix();
    }
  };
})();
