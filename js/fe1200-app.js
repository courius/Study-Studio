/* ==========================================================================
   FE1200 Sustainable Food Marketing Channels — Interactive Study Studio
   Exercise 1: Knowledge MCQ Lab (18 Long Scenarios + 18 Quick Definitions)
   Exercise 2: Tutorial & Exam Answer Studio (45-Min Exam-Ready Answers,
               Time Split Bars, Optional 45-Min Timer, Active Recall & SVGs)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "fe1200-mastery-state-v1";

  const defaultProgress = {
    xp: 0,
    mcqSolved: [],
    tutMastered: [],
    plans: {},
    checkedRecall: {}
  };

  let progress = loadProgress();

  const state = {
    // Exercise 1: MCQ Lab
    mcqStyle: "all", // 'all' | 'scenario' | 'definition'
    mcqTopic: "all",
    mcqShuffled: false,
    mcqOrder: [],
    mcqIdx: 0,
    mcqSessionPicks: {}, // { [id]: chosenOptIdx }

    // Exercise 2: Tutorial & Exam Answer Studio
    tutGroup: "core", // 'core' | 'companion' | 'all'
    tutId: "tut-1a",
    tutAnswerOpen: {}, // { [tutId]: boolean }

    // Optional 45-min countdown timer (updates DOM text directly — no re-render!)
    timerSecs: 45 * 60,
    timerRunning: false,
    timerHandle: null
  };

  function core() {
    return window.STUDIO_CORE;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        plans: parsed.plans && typeof parsed.plans === "object" ? parsed.plans : {},
        checkedRecall: parsed.checkedRecall && typeof parsed.checkedRecall === "object" ? parsed.checkedRecall : {}
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return {
      xp: 0,
      mcqSolved: [],
      tutMastered: [],
      plans: {},
      checkedRecall: {}
    };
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
     45-Minute Exam Countdown Timer Helpers
     ------------------------------------------------------------------------ */
  function formatTime(totalSecs) {
    const clamped = Math.max(0, totalSecs);
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("fe-timer-readout");
    if (el) {
      el.textContent = formatTime(state.timerSecs);
      el.classList.toggle("is-low", state.timerSecs > 0 && state.timerSecs <= 5 * 60);
      el.classList.toggle("is-done", state.timerSecs === 0);
    }
    const btn = document.getElementById("fe-timer-toggle");
    if (btn) {
      btn.textContent = state.timerRunning ? "Pause" : state.timerSecs < 45 * 60 && state.timerSecs > 0 ? "Resume" : "Start 45m";
    }
  }

  function stopTimer() {
    if (state.timerHandle) {
      window.clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    state.timerRunning = false;
    updateTimerDisplay();
  }

  function toggleTimer() {
    if (state.timerRunning) {
      stopTimer();
      return;
    }
    if (state.timerSecs <= 0) state.timerSecs = 45 * 60;
    state.timerRunning = true;
    updateTimerDisplay();
    state.timerHandle = window.setInterval(() => {
      if (state.timerSecs > 0) {
        state.timerSecs -= 1;
        updateTimerDisplay();
        if (state.timerSecs === 0) {
          stopTimer();
          if (core()?.showToast) core().showToast("45 minutes up! Time to wrap up your question.");
          if (core()?.announce) core().announce("45-minute exam timer finished.");
        }
      } else {
        stopTimer();
      }
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    state.timerSecs = 45 * 60;
    updateTimerDisplay();
  }

  /* ------------------------------------------------------------------------
     MCQ Filtering & Ordering
     ------------------------------------------------------------------------ */
  function ensureMcqOrder() {
    const all = window.FE1200_MCQS || [];
    if (state.mcqOrder.length !== all.length) {
      state.mcqOrder = all.map((q) => q.id);
    }
  }

  function getFilteredMcqs() {
    ensureMcqOrder();
    const byId = new Map((window.FE1200_MCQS || []).map((q) => [q.id, q]));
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

  /* ------------------------------------------------------------------------
     VIEW 1: FE1200 HUB / HOME
     ------------------------------------------------------------------------ */
  function renderFeHub() {
    const container = document.getElementById("view-fe-hub");
    if (!container) return;

    const mcqs = window.FE1200_MCQS || [];
    const tuts = window.FE1200_TUTORIALS || [];
    const coreTuts = tuts.filter((t) => t.group === "core");
    const companionTuts = tuts.filter((t) => t.group === "companion");
    const scenarioCount = mcqs.filter((m) => m.kind === "scenario").length;
    const defCount = mcqs.filter((m) => m.kind === "definition").length;

    const mcqDone = mcqs.filter((m) => progress.mcqSolved.includes(m.id)).length;
    const tutDone = tuts.filter((t) => progress.tutMastered.includes(t.id)).length;
    const totalDone = mcqDone + tutDone;
    const totalAll = mcqs.length + tuts.length;
    const overallPct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;

    container.innerHTML = `
      <div class="hub-hero">
        <div>
          <h1 id="main-heading" class="page-title" tabindex="-1">FE1200 Study Studio</h1>
          <p class="page-sub">Sustainable Food Marketing Channels &amp; Supply Chains &middot; 90 mins (Attempt 2 of 4 &middot; 45 mins/Q) &middot; Click any dotted term for an instant definition.</p>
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
          <span class="fe-strip-label">Exam Format</span>
          <strong>1.5 Hours &middot; 2 of 4 Questions (45 mins each)</strong>
        </div>
        <div class="fe-exam-strip-item">
          <span class="fe-strip-label">Lecturer Priority</span>
          <strong>Tutorials 1&ndash;3 &amp; Store Visit = Direct Past-Paper Overlap</strong>
        </div>
        <div class="fe-exam-strip-item">
          <span class="fe-strip-label">Excluded from Exam</span>
          <strong>Inventory Management (Cycle/Safety Stock) omitted</strong>
        </div>
      </div>

      <div class="fe-hub-two-col">
        <button type="button" class="topic-card fe-feature-card" data-nav="fe-mcq">
          <span class="topic-num">01 &middot; Exercise One &middot; Knowledge Check</span>
          <h2>Knowledge MCQ Lab</h2>
          <p>Test conceptual accuracy and applied diagnosis with <strong>${scenarioCount} Long Case Scenarios</strong> (realistic Irish/UK grocery &amp; M&amp;S vignettes) and <strong>${defCount} Quick Definitions</strong> across every examined topic.</p>
          <div class="fe-card-pills">
            <span class="pill-tag is-accent">${scenarioCount} Long Scenarios</span>
            <span class="pill-tag">${defCount} Definitions</span>
            <span class="pill-tag">Filter by Topic &amp; Style</span>
          </div>
          <div class="topic-foot">
            <span>${mcqDone} / ${mcqs.length} mastered</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>

        <button type="button" class="topic-card fe-feature-card" data-nav="fe-tutorials">
          <span class="topic-num">02 &middot; Exercise Two &middot; 45-Min Exam Essays</span>
          <h2>Tutorial &amp; Exam Answer Studio</h2>
          <p>Active-recall planning, optional 45-minute countdown timer, hand-drawable SVG sketches, and <strong>direct-to-exam sample answers</strong> calibrated to the 90-minute exam for all <strong>${coreTuts.length} Core Tutorial Questions</strong> + <strong>${companionTuts.length} Past-Paper Companions</strong>.</p>
          <div class="fe-card-pills">
            <span class="pill-tag is-accent">${coreTuts.length} Core Tutorials</span>
            <span class="pill-tag">${companionTuts.length} Past Papers (2023&ndash;25)</span>
            <span class="pill-tag">45-Min Time Splits</span>
          </div>
          <div class="topic-foot">
            <span>${tutDone} / ${tuts.length} exam-ready</span>
            <span class="topic-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </button>
      </div>

      <div class="hub-secondary-row">
        <button type="button" class="secondary-banner" id="fe-hub-jump-t3">
          <div>
            <h3>Most Repeated Question: Tutorial 3 &amp; M&amp;S Case Study</h3>
            <p>Appeared in Winter 2023 Q4, 2024 Q4, AND 2025 Q4 (3/3 years!) &mdash; jump straight to the 45-min model answer.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>

        <button type="button" class="secondary-banner" id="fe-hub-notes-btn">
          <div>
            <h3>FE1200 Exam Guide, Theorists &amp; Diagrams</h3>
            <p>Exact 45-min part splits, all academic citations, Irish food examples bank, and 4 must-draw exam sketches.</p>
          </div>
          <span class="topic-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    `;

    const t3Btn = document.getElementById("fe-hub-jump-t3");
    if (t3Btn) {
      t3Btn.addEventListener("click", () => {
        openTutorial("tut-3");
      });
    }

    const notesBtn = document.getElementById("fe-hub-notes-btn");
    if (notesBtn) {
      notesBtn.addEventListener("click", () => core().openCheatSheet("format"));
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 2: EXERCISE 1 — KNOWLEDGE MCQ LAB (LONG SCENARIOS + DEFINITIONS)
     ------------------------------------------------------------------------ */
  function renderFeMcq() {
    const container = document.getElementById("view-fe-mcq");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("fe1200", t);
    const allMcqs = window.FE1200_MCQS || [];
    const topics = window.FE1200_MCQ_TOPICS || [];
    const list = getFilteredMcqs();

    if (state.mcqIdx >= list.length) state.mcqIdx = 0;
    const q = list[state.mcqIdx];

    const totalMastered = allMcqs.filter((m) => progress.mcqSolved.includes(m.id)).length;
    const scenarioTotal = allMcqs.filter((m) => m.kind === "scenario").length;
    const defTotal = allMcqs.filter((m) => m.kind === "definition").length;

    // Session stats within current filtered view
    const answeredInView = list.filter((item) => state.mcqSessionPicks[item.id] !== undefined);
    const correctInView = answeredInView.filter((item) => state.mcqSessionPicks[item.id] === item.answer).length;

    // Style tabs (All / Long Scenarios / Quick Definitions)
    const styleTabs = [
      { id: "all", label: `All Questions (${allMcqs.length})` },
      { id: "scenario", label: `Long Scenarios (${scenarioTotal})` },
      { id: "definition", label: `Quick Definitions (${defTotal})` }
    ];

    const styleTabsHtml = styleTabs
      .map(
        (t) => `
          <button
            type="button"
            role="tab"
            class="fe-underline-tab"
            data-fe-style="${t.id}"
            aria-selected="${String(state.mcqStyle === t.id)}"
          >${esc(t.label)}</button>`
      )
      .join("");

    // Topic pills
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
            data-fe-topic="${tp.id}"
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
          <button type="button" class="btn btn-primary btn-sm" data-fe-mcq-action="clear-filters">Show all questions</button>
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
          const tag = item.kind === "scenario" ? "[Scenario] " : "[Def] ";
          return `<option value="${i}" ${i === state.mcqIdx ? "selected" : ""}>${i + 1}. ${mark}${tag}${esc(item.title)}</option>`;
        })
        .join("");

      const scenarioHtml = q.scenario
        ? `
          <div class="fe-scenario-box">
            <div class="fe-scenario-eyebrow">Applied Case Scenario &middot; Read Carefully</div>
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
            <button type="button" class="${cls}" data-fe-opt="${oi}" ${revealed ? "disabled" : ""}>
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
              <span class="fe-fb-status">${isCorrect ? "&#10003; Spot on!" : "&times; Review the concept"}</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Correct: Option ${letters[q.answer]}</span>
            </div>
            <p class="fe-fb-body">${link(q.explanation)}</p>
            ${
              q.trap
                ? `<div class="fe-trap-note"><strong>Exam Tip / Watch-out:</strong> ${link(q.trap)}</div>`
                : ""
            }
            <div class="fe-fb-actions">
              ${
                state.mcqIdx + 1 < list.length
                  ? `<button type="button" class="btn btn-primary btn-sm" data-fe-mcq-action="next">Next question &rarr;</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-fe-mcq-action="restart-set">Restart this set</button>`
              }
              <button type="button" class="btn btn-ghost btn-sm" data-fe-mcq-action="retry-one">Try this one again</button>
              ${
                q.relatedTutorialId
                  ? `<button type="button" class="text-btn" data-fe-jump-tut="${esc(q.relatedTutorialId)}">See 45-min Tutorial Answer &rarr;</button>`
                  : ""
              }
            </div>
          </div>`
        : "";

      const jumperId = "fe-mcq-jumper";
      cardHtml = `
        <article class="surface-card ac-problem-card">
          <div class="ac-card-nav">
            <button type="button" class="subtle-btn btn-sm" data-fe-mcq-action="prev" ${state.mcqIdx === 0 ? "disabled" : ""} aria-label="Previous question">&larr; Prev</button>
            <div class="ac-jumper-wrap">
              <label for="${jumperId}" class="visually-hidden">Jump to MCQ</label>
              <select id="${jumperId}" data-fe-mcq-jumper class="ac-jumper-select">${selectOptsHtml}</select>
              <span class="mono ac-counter-badge">${state.mcqIdx + 1} / ${list.length}</span>
            </div>
            <button type="button" class="subtle-btn btn-sm" data-fe-mcq-action="next" ${state.mcqIdx >= list.length - 1 ? "disabled" : ""} aria-label="Next question">Next &rarr;</button>
          </div>

          <div class="ac-problem-meta">
            <span class="pill-tag ${q.kind === "scenario" ? "is-warm" : "is-accent"}">
              ${q.kind === "scenario" ? "Long Applied Scenario" : "Quick Definition"}
            </span>
            <span class="pill-tag">${esc(q.topicLabel)}</span>
            <span class="pill-tag">${esc(q.examLink)}</span>
            ${isMastered ? `<span class="pill-tag is-accent">&#10003; Mastered</span>` : ""}
          </div>

          <h2 class="ac-problem-title">${esc(q.title)}</h2>
          ${scenarioHtml}
          <p class="fe-mcq-stem">${link(q.q)}</p>

          <div class="option-stack">
            ${optionsHtml}
          </div>

          ${feedbackHtml}
        </article>`;
    }

    container.innerHTML = `
      <div class="ac-studio-wrap">
        <div class="page-head" style="margin-bottom:1.05rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-fe-mcq" class="page-title" tabindex="-1">Knowledge MCQ Lab</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">
              ${totalMastered} / ${allMcqs.length} mastered &middot; Session ${correctInView}/${answeredInView.length}
            </span>
          </div>
          <p class="page-sub">Switch between long scenario-identification questions and crisp definitions, or drill a single topic.</p>
        </div>

        <div class="fe-mcq-controls">
          <div class="fe-underline-tablist" role="tablist" aria-label="Question style filter">
            ${styleTabsHtml}
          </div>
          <div class="fe-mcq-util-btns">
            <button type="button" class="subtle-btn btn-sm" data-fe-mcq-action="shuffle" aria-pressed="${String(state.mcqShuffled)}">
              ${state.mcqShuffled ? "Shuffled &#10003;" : "Shuffle"}
            </button>
            ${
              answeredInView.length > 0
                ? `<button type="button" class="text-btn" data-fe-mcq-action="restart-set">Clear session</button>`
                : ""
            }
          </div>
        </div>

        <div class="case-pills ac-filter-pills" role="region" aria-label="Filter by FE1200 topic" style="margin-bottom:1.05rem;">
          ${topicPillsHtml}
        </div>

        ${cardHtml}
      </div>
    `;

    // Bind style tabs
    container.querySelectorAll("[data-fe-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mcqStyle = btn.dataset.feStyle;
        state.mcqIdx = 0;
        renderFeMcq();
      });
    });

    // Bind topic pills
    container.querySelectorAll("[data-fe-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mcqTopic = btn.dataset.feTopic;
        state.mcqIdx = 0;
        renderFeMcq();
      });
    });

    // Jumper select
    const jumper = container.querySelector("[data-fe-mcq-jumper]");
    if (jumper) {
      jumper.addEventListener("change", () => {
        state.mcqIdx = Number(jumper.value);
        renderFeMcq();
      });
    }

    // MCQ option clicks
    container.querySelectorAll("[data-fe-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!q) return;
        const oi = Number(btn.dataset.feOpt);
        state.mcqSessionPicks[q.id] = oi;
        if (oi === q.answer) {
          if (!progress.mcqSolved.includes(q.id)) {
            progress.mcqSolved.push(q.id);
            awardXP(q.kind === "scenario" ? 20 : 15, "Correct!");
          } else {
            saveProgress();
            if (core()?.announce) core().announce("Correct answer.");
          }
        } else if (core()?.announce) {
          core().announce("Not quite — read the explanation below.");
        }
        renderFeMcq();
      });
    });

    // Jump to matching tutorial
    container.querySelectorAll("[data-fe-jump-tut]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openTutorial(btn.dataset.feJumpTut);
      });
    });

    // Navigation & Utility actions
    container.querySelectorAll("[data-fe-mcq-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.feMcqAction;
        if (act === "prev" && state.mcqIdx > 0) {
          state.mcqIdx -= 1;
          renderFeMcq();
        } else if (act === "next" && state.mcqIdx < list.length - 1) {
          state.mcqIdx += 1;
          renderFeMcq();
        } else if (act === "retry-one" && q) {
          delete state.mcqSessionPicks[q.id];
          renderFeMcq();
        } else if (act === "restart-set") {
          list.forEach((item) => delete state.mcqSessionPicks[item.id]);
          state.mcqIdx = 0;
          renderFeMcq();
        } else if (act === "shuffle") {
          const allIds = (window.FE1200_MCQS || []).map((m) => m.id);
          if (state.mcqShuffled) {
            state.mcqShuffled = false;
            state.mcqOrder = allIds;
          } else {
            state.mcqShuffled = true;
            state.mcqOrder = shuffleArray(allIds);
          }
          state.mcqIdx = 0;
          renderFeMcq();
        } else if (act === "clear-filters") {
          state.mcqStyle = "all";
          state.mcqTopic = "all";
          state.mcqIdx = 0;
          renderFeMcq();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: EXERCISE 2 — TUTORIAL & EXAM ANSWER STUDIO (45-MIN CALIBRATED)
     ------------------------------------------------------------------------ */
  function openTutorial(tutId) {
    const all = window.FE1200_TUTORIALS || [];
    const match = all.find((t) => t.id === tutId);
    if (match) {
      state.tutId = match.id;
      if (state.tutGroup !== "all" && state.tutGroup !== match.group) {
        state.tutGroup = match.group;
      }
    }
    if (core()?.navigate) core().navigate("fe-tutorials");
  }

  function renderFeTutorials() {
    const container = document.getElementById("view-fe-tutorials");
    if (!container) return;

    const esc = core().esc;
    const link = (t) => core().linkTerms("fe1200", t);
    const allTuts = window.FE1200_TUTORIALS || [];
    const coreCount = allTuts.filter((t) => t.group === "core").length;
    const compCount = allTuts.filter((t) => t.group === "companion").length;

    const visibleList = state.tutGroup === "all"
      ? allTuts
      : allTuts.filter((t) => t.group === state.tutGroup);

    let activeIdx = visibleList.findIndex((t) => t.id === state.tutId);
    if (activeIdx < 0) {
      activeIdx = 0;
      state.tutId = visibleList[0]?.id || "tut-1a";
    }
    const tut = visibleList[activeIdx];
    if (!tut) return;

    const masteredCount = allTuts.filter((t) => progress.tutMastered.includes(t.id)).length;
    const isMastered = progress.tutMastered.includes(tut.id);
    const answerOpen = Boolean(state.tutAnswerOpen[tut.id]);
    const checkedSet = new Set(progress.checkedRecall[tut.id] || []);
    const savedPlan = progress.plans[tut.id] || "";

    // Group tabs
    const groupTabs = [
      { id: "core", label: `Core Tutorial Questions (${coreCount})` },
      { id: "companion", label: `Past Exam Companions (${compCount})` },
      { id: "all", label: `All Exam Essays (${allTuts.length})` }
    ];

    const groupTabsHtml = groupTabs
      .map(
        (g) => `
          <button
            type="button"
            role="tab"
            class="fe-underline-tab"
            data-fe-tut-group="${g.id}"
            aria-selected="${String(state.tutGroup === g.id)}"
          >${esc(g.label)}</button>`
      )
      .join("");

    // Question selector pills
    const pillsHtml = visibleList
      .map((item) => {
        const done = progress.tutMastered.includes(item.id);
        return `
          <button
            type="button"
            class="case-pill${item.id === tut.id ? " is-active" : ""}"
            data-fe-tut-pick="${esc(item.id)}"
          >
            ${done ? `<span aria-hidden="true" style="color:var(--accent); font-weight:700;">&#10003;</span>` : ""}
            <span>${esc(item.shortLabel)}</span>
          </button>`;
      })
      .join("");

    // Exam question parts
    const promptPartsHtml = tut.questionParts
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

    // 45-Minute Proportional Time Budget Bar
    const segmentsHtml = tut.timeBudget.segments
      .map((seg) => {
        const pct = ((seg.mins / tut.timeBudget.totalMins) * 100).toFixed(1);
        return `
          <div class="fe-time-seg is-${esc(seg.kind)}" style="flex-basis:${pct}%;" title="${esc(seg.label)}: ${seg.mins} mins">
            <span class="fe-time-seg-lbl">${esc(seg.label)}</span>
            <span class="mono fe-time-seg-min">${seg.mins}m</span>
          </div>`;
      })
      .join("");

    // Recall checklist items
    const recallHtml = tut.recallChecklist
      .map((item, idx) => {
        const checked = checkedSet.has(idx);
        const cbId = `fe-recall-${tut.id}-${idx}`;
        return `
          <label class="fe-recall-item${checked ? " is-checked" : ""}" for="${cbId}">
            <input type="checkbox" id="${cbId}" data-fe-recall-idx="${idx}" ${checked ? "checked" : ""}>
            <span>${link(item)}</span>
          </label>`;
      })
      .join("");

    // Direct-to-Exam Sample Answer HTML
    const answerHtml = tut.answerSections
      .map((sec) => {
        const diagHtml = sec.diagramKey && window.FE1200_DIAGRAMS?.[sec.diagramKey]
          ? window.FE1200_DIAGRAMS[sec.diagramKey]
          : "";

        const blocksHtml = sec.blocks
          .map((b) => {
            if (b.type === "bullets") {
              return `
                ${b.subhead ? `<h4 class="fe-ans-subhead">${esc(b.subhead)}</h4>` : ""}
                <ul class="fe-ans-bullets">
                  ${b.items.map((it) => `<li>${link(it)}</li>`).join("")}
                </ul>`;
            }
            return `
              ${b.subhead ? `<h4 class="fe-ans-subhead">${esc(b.subhead)}</h4>` : ""}
              <p class="fe-ans-p">${link(b.text)}</p>`;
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

    // Examiner rubric items
    const rubricHtml = tut.examinerRubric
      .map((tip) => `<li>${link(tip)}</li>`)
      .join("");

    container.innerHTML = `
      <div class="fe-tut-wrap">
        <div class="page-head" style="margin-bottom:1.05rem;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:1rem; flex-wrap:wrap;">
            <h1 id="main-heading-fe-tut" class="page-title" tabindex="-1">Tutorial &amp; Exam Answer Studio</h1>
            <span class="mono" style="font-size:0.84rem; color:var(--ink-muted);">${masteredCount} / ${allTuts.length} exam-ready</span>
          </div>
          <p class="page-sub">Direct-to-exam model answers strictly calibrated to 45 minutes per question (90-min exam, 2 of 4 questions).</p>
        </div>

        <div class="fe-mcq-controls" style="margin-bottom:0.85rem;">
          <div class="fe-underline-tablist" role="tablist" aria-label="Tutorial question sets">
            ${groupTabsHtml}
          </div>
          <div class="fe-timer-pill" aria-label="Optional 45-minute exam countdown timer">
            <span class="fe-timer-label">Exam Timer</span>
            <span id="fe-timer-readout" class="mono fe-timer-readout${state.timerSecs <= 5 * 60 && state.timerSecs > 0 ? " is-low" : ""}${state.timerSecs === 0 ? " is-done" : ""}">${formatTime(state.timerSecs)}</span>
            <button type="button" class="subtle-btn btn-sm" id="fe-timer-toggle">
              ${state.timerRunning ? "Pause" : state.timerSecs < 45 * 60 && state.timerSecs > 0 ? "Resume" : "Start 45m"}
            </button>
            <button type="button" class="text-btn" id="fe-timer-reset" aria-label="Reset 45-minute timer">Reset</button>
          </div>
        </div>

        <div class="case-pills ac-filter-pills" role="region" aria-label="Select tutorial question" style="margin-bottom:1.1rem;">
          ${pillsHtml}
        </div>

        <article class="surface-card fe-tut-card">
          <div class="ac-card-nav">
            <button type="button" class="subtle-btn btn-sm" data-fe-tut-nav="prev" ${activeIdx === 0 ? "disabled" : ""}>&larr; Prev</button>
            <div class="fe-tut-meta-center">
              <span class="pill-tag is-accent">${esc(tut.sourceBadge)}</span>
              <span class="pill-tag is-warm">${esc(tut.pastPaperBadge)}</span>
            </div>
            <button type="button" class="subtle-btn btn-sm" data-fe-tut-nav="next" ${activeIdx >= visibleList.length - 1 ? "disabled" : ""}>Next &rarr;</button>
          </div>

          <h2 class="ac-problem-title">${esc(tut.title)}</h2>

          <div class="fe-q-box">
            ${promptPartsHtml}
          </div>

          <!-- 45-Minute Exam Time Budget Bar -->
          <div class="fe-time-budget">
            <div class="fe-time-budget-head">
              <span><strong>45-Minute Exam Pacing</strong> &middot; ${esc(tut.timeBudget.targetWords)}</span>
              <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Total: 45 mins</span>
            </div>
            <div class="fe-time-bar" role="img" aria-label="45-minute time budget breakdown">
              ${segmentsHtml}
            </div>
          </div>

          <!-- Active Recall Disclosure (Native <details>, non-exclusive) -->
          <details class="fe-accordion" ${!answerOpen ? "open" : ""}>
            <summary class="fe-acc-summary">
              <span class="fe-acc-title">Step 1: Plan Before You Peek &mdash; Active Recall (${checkedSet.size}/${tut.recallChecklist.length} recalled)</span>
            </summary>
            <div class="fe-acc-body">
              <p class="fe-recall-intro">Tick off the core definitions, citations, diagrams, and examples you can recall from memory before opening the full exam answer:</p>
              <div class="fe-recall-list">
                ${recallHtml}
              </div>
              <div class="fe-plan-box">
                <label for="fe-plan-textarea" class="ac-field-label">Optional 4-Minute Exam Plan Scratchpad (auto-saved on this device)</label>
                <textarea
                  id="fe-plan-textarea"
                  class="fe-plan-textarea"
                  rows="3"
                  placeholder="Jot quick bullet headings, theorists, and food examples here just like your 4-minute exam margin plan..."
                >${esc(savedPlan)}</textarea>
              </div>
            </div>
          </details>

          <!-- Prominent Reveal / Master Action Bar -->
          <div class="fe-tut-action-bar">
            <button type="button" class="btn btn-primary" id="fe-toggle-answer-btn" aria-expanded="${String(answerOpen)}">
              ${answerOpen ? "Hide 45-Min Sample Answer" : "Reveal Exam-Ready 45-Min Sample Answer"}
            </button>

            <div class="fe-tut-action-right">
              <button type="button" class="btn ${isMastered ? "btn-primary" : "btn-ghost"} btn-sm" id="fe-mark-mastered-btn" aria-pressed="${String(isMastered)}">
                ${isMastered ? "&#10003; Marked Exam-Ready" : "Mark Exam-Ready (+30 XP)"}
              </button>
              <button type="button" class="text-btn" id="fe-open-theorists-btn">Theorists &amp; Sketches</button>
            </div>
          </div>

          <!-- Direct-to-Exam Sample Answer Sheet -->
          ${
            answerOpen
              ? `
                <div class="fe-exam-paper" aria-live="polite">
                  <div class="fe-exam-paper-banner">
                    <div>
                      <span class="fe-paper-eyebrow">Direct-to-Exam Sample Answer (1H1 Standard)</span>
                      <span class="fe-paper-sub">Calibrated to handwrite comfortably in 41 minutes after a 4-minute plan &middot; Click any dotted term for a refresher.</span>
                    </div>
                  </div>
                  ${answerHtml}
                </div>`
              : ""
          }

          <!-- Examiner's 1H1 Marking & Pacing Notes -->
          <details class="fe-accordion">
            <summary class="fe-acc-summary">
              <span class="fe-acc-title">Examiner&rsquo;s 1H1 Pacing &amp; Mark-Winning Checklist</span>
            </summary>
            <div class="fe-acc-body">
              <ul class="fe-rubric-list">
                ${rubricHtml}
              </ul>
            </div>
          </details>
        </article>
      </div>
    `;

    // Bind Group Tabs
    container.querySelectorAll("[data-fe-tut-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tutGroup = btn.dataset.feTutGroup;
        renderFeTutorials();
      });
    });

    // Bind Question Pills
    container.querySelectorAll("[data-fe-tut-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tutId = btn.dataset.feTutPick;
        renderFeTutorials();
      });
    });

    // Prev / Next tutorial nav
    container.querySelectorAll("[data-fe-tut-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.feTutNav;
        if (dir === "prev" && activeIdx > 0) {
          state.tutId = visibleList[activeIdx - 1].id;
          renderFeTutorials();
        } else if (dir === "next" && activeIdx < visibleList.length - 1) {
          state.tutId = visibleList[activeIdx + 1].id;
          renderFeTutorials();
        }
      });
    });

    // Timer controls
    const tToggle = document.getElementById("fe-timer-toggle");
    if (tToggle) tToggle.addEventListener("click", toggleTimer);
    const tReset = document.getElementById("fe-timer-reset");
    if (tReset) tReset.addEventListener("click", resetTimer);

    // Active Recall Checkboxes
    container.querySelectorAll("[data-fe-recall-idx]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.feRecallIdx);
        const cur = new Set(progress.checkedRecall[tut.id] || []);
        if (cb.checked) cur.add(idx);
        else cur.delete(idx);
        progress.checkedRecall[tut.id] = [...cur].sort((a, b) => a - b);
        saveProgress();
        // Update styling & counter without blowing away focus or textarea!
        cb.closest(".fe-recall-item")?.classList.toggle("is-checked", cb.checked);
        const summaryTitle = cb.closest("details")?.querySelector(".fe-acc-title");
        if (summaryTitle) {
          summaryTitle.textContent = `Step 1: Plan Before You Peek — Active Recall (${cur.size}/${tut.recallChecklist.length} recalled)`;
        }
      });
    });

    // Plan textarea autosave
    const planArea = document.getElementById("fe-plan-textarea");
    if (planArea) {
      planArea.addEventListener("input", () => {
        progress.plans[tut.id] = planArea.value;
        saveProgress();
      });
    }

    // Reveal / Hide Answer
    const ansBtn = document.getElementById("fe-toggle-answer-btn");
    if (ansBtn) {
      ansBtn.addEventListener("click", () => {
        state.tutAnswerOpen[tut.id] = !state.tutAnswerOpen[tut.id];
        renderFeTutorials();
      });
    }

    // Mark Exam-Ready button
    const masterBtn = document.getElementById("fe-mark-mastered-btn");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        if (progress.tutMastered.includes(tut.id)) {
          progress.tutMastered = progress.tutMastered.filter((id) => id !== tut.id);
          saveProgress();
        } else {
          progress.tutMastered.push(tut.id);
          awardXP(30, "Tutorial question marked exam-ready!");
        }
        renderFeTutorials();
      });
    }

    // Cheat sheet shortcut
    const thBtn = document.getElementById("fe-open-theorists-btn");
    if (thBtn) thBtn.addEventListener("click", () => core().openCheatSheet("frameworks"));
  }

  /* ------------------------------------------------------------------------
     Public Registration for Core Studio Shell
     ------------------------------------------------------------------------ */
  window.FE1200_STUDIO = {
    getXP() {
      return progress.xp;
    },
    resetProgress() {
      stopTimer();
      progress = cloneDefault();
      state.mcqSessionPicks = {};
      state.tutAnswerOpen = {};
      state.timerSecs = 45 * 60;
      saveProgress();
    },
    openTutorial,
    renderView(view) {
      if (view === "fe-hub") renderFeHub();
      else if (view === "fe-mcq") renderFeMcq();
      else if (view === "fe-tutorials") renderFeTutorials();
    }
  };
})();
