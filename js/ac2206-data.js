/* ==========================================================================
   AC2206 Investment Appraisal — Curated Problem Bank, Sample MCQs & Formulas
   Grounded strictly in Dr. William Senyu Wang's slides (Intro, Part 1A, 1B,
   II, III), your handwritten notes, your practice exercises notebook, the
   Sample MCQ test, and the Final Exam Prep Sheet.
   All excluded / NOT EXAM topics are deliberately omitted.
   ========================================================================== */

window.AC2206_DATA = {
  /* ========================================================================
     1. PART IA & IB — VALUATION & TIME VALUE OF MONEY (20 Problems)
     ======================================================================== */
  tvm: [
    {
      id: "ac-tvm-1",
      cat: "valuation",
      badge: "Part IA · Slide Example 3.1",
      priority: true,
      title: "Silver-for-Gold Trade (Cost-Benefit Analysis)",
      prompt: "A jewelry manufacturer has the opportunity to trade 400 ounces of silver and receive 10 ounces of gold today. Current competitive market prices are $25 per ounce for silver and $1,900 per ounce for gold. What is the net value of this trade today, and should the jeweler accept it?",
      input: {
        label: "Net value today",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 9000",
        answer: 9000,
        tolerance: 1,
        decisionPrompt: "Decision for the firm:",
        decisionOptions: ["Accept the trade", "Reject the trade"],
        correctDecision: 0,
        nudge: "Compute Benefit (10 oz gold × $1,900) minus Cost (400 oz silver × $25). Note: ignore the old-edition typo on Pearson slide 8!"
      },
      timeline: {
        unit: "Today",
        ticks: [
          { t: "0 (Today)", cf: "−$10,000 cost / +$19,000 benefit", kind: "in", sub: "Both occur today" }
        ],
        note: "Both cash equivalents happen at Date 0, so we can compare them directly using current competitive market prices."
      },
      steps: [
        {
          title: "1. Convert both sides to cash today",
          formulaHtml: `<span class="math-expr">Net Value = Benefits &minus; Costs</span>`,
          workHtml: `
            <div class="work-line">Silver given up (Cost) = 400 oz &times; $25/oz = <strong>$10,000</strong></div>
            <div class="work-line">Gold received (Benefit) = 10 oz &times; $1,900/oz = <strong>$19,000</strong></div>`
        },
        {
          title: "2. Compute Net Value & apply the Valuation Principle",
          formulaHtml: `<span class="math-expr">Net Value = $19,000 &minus; $10,000 = <strong>+$9,000</strong></span>`,
          workHtml: `<div class="work-line">Since +$9,000 &gt; 0, benefits exceed costs &rarr; <strong>Accept the trade</strong>.</div>`,
          note: "Heads-up: Pearson Slide 8 had an old typo printing 10,000 − 4,000 = 6,000; your own practice sheet correctly calculated $19,000 − $10,000 = $9,000!"
        }
      ],
      finalResult: { value: "+$9,000", decision: "Accept the trade" },
      insight: "This result means executing the trade immediately increases the firm's market value by $9,000 today, because the gold received is worth $9,000 more on the open market than the silver given up."
    },

    {
      id: "ac-tvm-2",
      cat: "valuation",
      badge: "Part IA · Example 3.1",
      priority: true,
      title: "Radio Contest Tickets (Competitive Market Prices)",
      prompt: "You won a radio contest for 4 Def Leppard tickets (face value $40 each). The station offers an alternative: 2 tickets to your favourite band's sold-out show (face value $45 each). On StubHub (a competitive market), Def Leppard tickets trade for $30 each and your favourite band's tickets trade for $50 each. How much extra net cash value do you gain by picking the higher-value option?",
      input: {
        label: "Extra value gained over the lower option",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 20",
        answer: 20,
        tolerance: 0.5,
        acceptValues: [20, 120],
        decisionPrompt: "Which prize should you take?",
        decisionOptions: ["4 Def Leppard tickets (sell & buy)", "2 Favourite Band tickets"],
        correctDecision: 0,
        nudge: "Ignore face values ($40, $45) and personal preferences — multiply each option by its StubHub competitive market price!"
      },
      timeline: {
        unit: "Today",
        ticks: [
          { t: "Option A", cf: "4 × $30 = $120", kind: "in", sub: "Def Leppard (market)" },
          { t: "Option B", cf: "2 × $50 = $100", kind: "zero", sub: "Favourite band (market)" }
        ],
        note: "Personal preferences and printed face values are irrelevant in a competitive market."
      },
      steps: [
        {
          title: "1. Value both options using competitive market prices",
          formulaHtml: `<span class="math-expr">Market Value = Quantity &times; Competitive Market Price</span>`,
          workHtml: `
            <div class="work-line">Option A (Def Leppard): 4 &times; $30 = <strong>$120</strong> (ignore $40 face value)</div>
            <div class="work-line">Option B (Favourite Band): 2 &times; $50 = <strong>$100</strong> (ignore $45 face value)</div>`
        },
        {
          title: "2. Compare & execute the higher-value choice",
          formulaHtml: `<span class="math-expr">Net Gain = $120 &minus; $100 = <strong>+$20</strong></span>`,
          workHtml: `<div class="work-line">Take the 4 Def Leppard tickets, sell them on StubHub for $120, buy 2 favourite band tickets for $100, and keep <strong>$20</strong> cash!</div>`
        }
      ],
      finalResult: { value: "+$20 extra ($120 vs $100)", decision: "Take the 4 Def Leppard tickets" },
      insight: "This result means market prices — not face values or personal taste — determine value; taking the Def Leppard tickets lets you attend your favourite band's show AND walk away $20 richer today."
    },

    {
      id: "ac-tvm-3",
      cat: "valuation",
      badge: "Part IA · Example 3.2",
      priority: true,
      title: "Oil & Copper Contract (Valuation Principle)",
      prompt: "A pre-existing contract lets your firm acquire 200 barrels of oil and 3,000 pounds of copper today for a total cost of $25,000. Current competitive market prices are $90/barrel for oil and $3.50/lb for copper. What is the net value of this opportunity today — and would your decision change if you expected oil and copper prices to crash next month?",
      input: {
        label: "Net value today",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 3500",
        answer: 3500,
        tolerance: 1,
        decisionPrompt: "Decision (even if prices may crash next month):",
        decisionOptions: ["Accept — decision does NOT change", "Reject — wait in case prices crash"],
        correctDecision: 0,
        nudge: "Total market value today = (200 × $90) + (3,000 × $3.50), then subtract the $25,000 cost."
      },
      timeline: {
        unit: "Today",
        ticks: [
          { t: "0 (Today)", cf: "−$25,000 cost", kind: "out", sub: "Contract outlay" },
          { t: "0 (Today)", cf: "+$18,000 oil + $10,500 copper", kind: "in", sub: "$28,500 total benefit" }
        ]
      },
      steps: [
        {
          title: "1. Quantify benefits at current market prices",
          formulaHtml: `<span class="math-expr">Benefits = (200 &times; $90) + (3,000 &times; $3.50)</span>`,
          workHtml: `
            <div class="work-line">Oil value = 200 &times; $90 = <strong>$18,000</strong></div>
            <div class="work-line">Copper value = 3,000 &times; $3.50 = <strong>$10,500</strong></div>
            <div class="work-line">Total market benefit today = $18,000 + $10,500 = <strong>$28,500</strong></div>`
        },
        {
          title: "2. Subtract cost & check future-price expectation",
          formulaHtml: `<span class="math-expr">Net Value = $28,500 &minus; $25,000 = <strong>+$3,500</strong></span>`,
          workHtml: `<div class="work-line">Positive (+$3,500) &rarr; <strong>Accept</strong>. Your belief about next month's prices does <strong>not</strong> change the decision because you can sell any unneeded commodities immediately at today's market prices.</div>`
        }
      ],
      finalResult: { value: "+$3,500", decision: "Accept — decision does NOT change" },
      insight: "This result means the contract adds $3,500 to firm value today regardless of future price forecasts, because competitive markets let the firm lock in that $3,500 profit immediately."
    },

    {
      id: "ac-tvm-4",
      cat: "valuation",
      badge: "Part IA · Example 3.2a",
      priority: true,
      title: "Warned Stock & Euros Offer (Negative Net Value)",
      prompt: "In exchange for $50,000 today, you are offered 2,500 shares of Warned Company stock and €10,000 today. Current market prices are $14/share for Warned stock and $1.12/€ for the exchange rate. What is the net value of this offer today, and would your decision change if you thought the euro would rise next month?",
      input: {
        label: "Net value today (include − sign if negative)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. -3800",
        answer: -3800,
        tolerance: 1,
        decisionPrompt: "Decision (even if you expect the euro to rise):",
        decisionOptions: ["Accept — wait for euro to rise", "Reject — decision does NOT change"],
        correctDecision: 1,
        nudge: "Convert both assets to USD today: (2,500 × $14) + (€10,000 × $1.12/€), then subtract $50,000."
      },
      timeline: {
        unit: "Today",
        ticks: [
          { t: "0 (Today)", cf: "−$50,000 cost", kind: "out", sub: "Cash paid" },
          { t: "0 (Today)", cf: "+$35,000 stock + $11,200 FX", kind: "in", sub: "$46,200 total value" }
        ]
      },
      steps: [
        {
          title: "1. Convert all benefits into today's USD",
          formulaHtml: `<span class="math-expr">Benefits = (2,500 &times; $14) + (&euro;10,000 &times; $1.12/&euro;)</span>`,
          workHtml: `
            <div class="work-line">Warned stock = 2,500 &times; $14 = <strong>$35,000</strong></div>
            <div class="work-line">Euros in USD = 10,000 &times; 1.12 = <strong>$11,200</strong></div>
            <div class="work-line">Total value today = $35,000 + $11,200 = <strong>$46,200</strong></div>`
        },
        {
          title: "2. Compute Net Value & evaluate",
          formulaHtml: `<span class="math-expr">Net Value = $46,200 &minus; $50,000 = <strong>&minus;$3,800</strong></span>`,
          workHtml: `<div class="work-line">Negative (&minus;$3,800) &rarr; <strong>Reject</strong>. Even if you expect the euro to rise, you can buy the exact same shares and euros directly on the market today for $46,200 instead of paying $50,000.</div>`
        }
      ],
      finalResult: { value: "−$3,800", decision: "Reject — decision does NOT change" },
      insight: "This result means taking the offer immediately destroys $3,800 of firm value today; personal optimism about next month's exchange rate never justifies overpaying relative to today's market price."
    },

    {
      id: "ac-tvm-5",
      cat: "tvm",
      badge: "Part IA · Section 3.3",
      priority: true,
      title: "1-Year Investment vs Bank Deposit (Time Value of Money)",
      prompt: "A firm can invest $100,000 today and receive $105,000 at the end of 1 year. The competitive bank interest rate is 10% per year. What is the net value of this investment in terms of cash today (present value)?",
      input: {
        label: "Net value today (PV of benefit − cost)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. -4545.45",
        answer: -4545.45,
        tolerance: 2,
        decisionPrompt: "Should the firm take this project?",
        decisionOptions: ["Accept project", "Reject project (leave in bank)"],
        correctDecision: 1,
        nudge: "Discount the $105,000 back 1 year by dividing by (1 + 0.10), then subtract the $100,000 cost today."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($100,000)", kind: "out", sub: "Cost today" },
          { t: "1", cf: "+$105,000", kind: "in", sub: "÷ 1.10 → $95,454.55" }
        ],
        note: "Rule 1: Never subtract $100,000 today from $105,000 in Year 1 without converting them to the same point in time!"
      },
      steps: [
        {
          title: "1. Discount the Year 1 benefit to today (Date 0)",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">C</span><span class="den">1 + r</span></span> = <span class="frac"><span class="num">$105,000</span><span class="den">1.10</span></span> = <strong>$95,454.55</strong></span>`,
          workHtml: `<div class="work-line">To end up with $105,000 in 1 year at 10%, you only need to deposit $95,454.55 in the bank today.</div>`
        },
        {
          title: "2. Compute Net Value today (and check via Future Value)",
          formulaHtml: `<span class="math-expr">Net Value today = $95,454.55 &minus; $100,000 = <strong>&minus;$4,545.45</strong></span>`,
          workHtml: `<div class="work-line">Check in Year 1 dollars: $105,000 &minus; ($100,000 &times; 1.10) = &minus;$5,000 (and &minus;$4,545.45 &times; 1.10 = &minus;$5,000).</div>`,
          note: "Heads-up: Pearson Slide 34 had a 10-cent typo printing -$4,545.55; the exact value is -$4,545.45."
        }
      ],
      finalResult: { value: "−$4,545.45 today", decision: "Reject project" },
      insight: "This result means the project earns less than the 10% opportunity cost at the bank, reducing firm value by $4,545.45 today (equivalent to losing $5,000 in one year)."
    },

    {
      id: "ac-tvm-6",
      cat: "tvm",
      badge: "Part IA · Example 3.3",
      priority: true,
      title: "PlayStation 3 Launch Delay (Cost of Delay)",
      prompt: "Imagine it is November 2005. Launching the PlayStation 3 immediately generates $2,000 million ($2B) in first-year revenue (treated at Date 0). A 1-year delay cuts first-year revenue by 20% to $1,600 million ($1.6B) received 1 year later. If the interest rate is 8%, what is the cost of this 1-year delay in 2005 dollars (in $ millions)?",
      input: {
        label: "Cost of delay in 2005 ($ millions)",
        prefix: "$",
        suffix: "M",
        placeholder: "e.g. 518.52 or 519",
        answer: 518.52,
        tolerance: 2,
        acceptValues: [518.52, 519, 518.5, 520],
        nudge: "First discount the delayed $1,600M back 1 year at 8% ($1,600M / 1.08), then subtract that PV from $2,000M."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0 (2005)", cf: "$2,000M", kind: "in", sub: "Immediate launch" },
          { t: "1 (2006)", cf: "$1,600M", kind: "in", sub: "÷ 1.08 → $1,481.48M" }
        ]
      },
      steps: [
        {
          title: "1. Find the Present Value of the delayed revenue in 2005",
          formulaHtml: `<span class="math-expr">PV(delayed) = <span class="frac"><span class="num">$1,600M</span><span class="den">1 + 0.08</span></span> = <strong>$1,481.48M</strong></span>`,
          workHtml: `<div class="work-line">Because the $1.6B arrives 1 year later, discounting at 8% reduces its 2005 value to $1.4815B.</div>`
        },
        {
          title: "2. Subtract from immediate-launch revenue",
          formulaHtml: `<span class="math-expr">Cost of Delay = $2,000M &minus; $1,481.48M = <strong>$518.52M</strong> (&approx; $519M)</span>`,
          workHtml: `<div class="work-line">Delay hurts twice: $400M from lost sales volume PLUS $118.52M from the time value of money!</div>`
        }
      ],
      finalResult: { value: "$518.52 million (≈ $519M)", decision: "Delay destroys $518.52M in Year-1 revenue value" },
      insight: "This result means delaying the console launch by one year is equivalent to throwing away $518.52 million in cash today — combining both lost market share ($400M) and the cost of waiting one year ($118.52M)."
    },

    {
      id: "ac-tvm-7",
      cat: "tvm",
      badge: "Part IA · Example 3.4",
      priority: true,
      title: "10-Year Savings Bond (Single Cash Flow PV)",
      prompt: "You are considering investing in a savings bond that will pay a single lump sum of $15,000 in 10 years. If the competitive market interest rate is fixed at 6% per year, what is the bond worth today?",
      input: {
        label: "Present value today",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 8375.92",
        answer: 8375.92,
        tolerance: 2,
        nudge: "Apply Rule 3 (Discounting): PV = C / (1 + r)ⁿ with C = $15,000, r = 0.06, n = 10."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target", sub: "PV today" },
          { t: "1", cf: "$0", kind: "zero" },
          { t: "...", cf: "...", kind: "ellipsis" },
          { t: "10", cf: "+$15,000", kind: "in", sub: "÷ (1.06)¹⁰" }
        ]
      },
      steps: [
        {
          title: "1. Write the Present Value formula",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">C</span><span class="den">(1 + r)<sup>n</sup></span></span></span>`,
          workHtml: `<div class="work-line">Here C = $15,000, r = 0.06, and n = 10 years.</div>`
        },
        {
          title: "2. Substitute and discount back 10 years",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">$15,000</span><span class="den">(1.06)<sup>10</sup></span></span> = <span class="frac"><span class="num">$15,000</span><span class="den">1.790848</span></span> = <strong>$8,375.92</strong></span>`,
          workHtml: `<div class="work-line">Check: investing $8,375.92 today at 6% compounded for 10 years grows to exactly $15,000.</div>`
        }
      ],
      finalResult: { value: "$8,375.92", decision: "Fair price today" },
      insight: "This result means the bond is worth only $8,375.92 today — far less than its $15,000 face payoff — because waiting 10 years at a 6% discount rate erodes nearly 44% of its value."
    },

    {
      id: "ac-tvm-8",
      cat: "tvm",
      badge: "Part IA · Class Notes p. 27",
      priority: true,
      title: "20-Year Compounding Growth (Single Cash Flow FV)",
      prompt: "From your class notes: you invest $10,000 today in an account earning 6% compound interest per year. How much will be in the account after 20 years?",
      input: {
        label: "Future value in 20 years",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 32071.35",
        answer: 32071.35,
        tolerance: 2,
        nudge: "Apply Rule 2 (Compounding): FV = C × (1 + r)ⁿ with C = $10,000, r = 0.06, n = 20."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "$10,000", kind: "out", sub: "Deposit today" },
          { t: "...", cf: "× (1.06)²⁰", kind: "ellipsis" },
          { t: "20", cf: "?", kind: "target", sub: "FV at Year 20" }
        ]
      },
      steps: [
        {
          title: "1. Write the Future Value formula",
          formulaHtml: `<span class="math-expr">FV<sub>n</sub> = C &times; (1 + r)<sup>n</sup></span>`,
          workHtml: `<div class="work-line">Here C = $10,000, r = 0.06, and n = 20 years.</div>`
        },
        {
          title: "2. Compound forward 20 years",
          formulaHtml: `<span class="math-expr">FV<sub>20</sub> = $10,000 &times; (1.06)<sup>20</sup> = $10,000 &times; 3.207135 = <strong>$32,071.35</strong></span>`,
          workHtml: `<div class="work-line">Breakdown: $10,000 principal + $12,000 simple interest (20 &times; $600) + <strong>$10,071.35</strong> interest-on-interest (compound interest)!</div>`
        }
      ],
      finalResult: { value: "$32,071.35", decision: "More than triples over 20 years" },
      insight: "This result means your $10,000 deposit more than triples to $32,071.35 in 20 years, with $10,071.35 of that growth coming purely from earning interest on previously earned interest."
    },

    {
      id: "ac-tvm-9",
      cat: "streams",
      badge: "Part IB · Example 4.1",
      priority: true,
      title: "Uncle Henry Car Loan (PV of a Cash-Flow Stream)",
      prompt: "You borrow money from Uncle Henry to buy a car and promise to pay him $5,000 in 1 year, followed by $8,000 at the end of each of the next 3 years (Years 2, 3, and 4). If his bank savings rate is 6% per year, what is the maximum amount he should lend you today?",
      input: {
        label: "Present value of repayments (max loan today)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 24890.66",
        answer: 24890.66,
        tolerance: 2,
        acceptValues: [24890.65, 24890.66, 24890.64],
        nudge: "Discount each payment separately back to Date 0 (be careful: the first $5,000 is at Year 1, NOT Year 0!) and add all 4 PVs."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target", sub: "Loan today" },
          { t: "1", cf: "$5,000", kind: "in", sub: "÷ 1.06" },
          { t: "2", cf: "$8,000", kind: "in", sub: "÷ 1.06²" },
          { t: "3", cf: "$8,000", kind: "in", sub: "÷ 1.06³" },
          { t: "4", cf: "$8,000", kind: "in", sub: "÷ 1.06⁴" }
        ],
        note: "Notes watch-out: First payment arrives at Year 1, NOT Year 0."
      },
      steps: [
        {
          title: "1. Write the PV of a Cash-Flow Stream formula",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">1+r</span></span> + <span class="frac"><span class="num">C<sub>2</sub></span><span class="den">(1+r)<sup>2</sup></span></span> + <span class="frac"><span class="num">C<sub>3</sub></span><span class="den">(1+r)<sup>3</sup></span></span> + <span class="frac"><span class="num">C<sub>4</sub></span><span class="den">(1+r)<sup>4</sup></span></span></span>`,
          workHtml: `<div class="work-line">Discount each individual cash flow back to Date 0 at r = 6%.</div>`
        },
        {
          title: "2. Discount each cash flow & sum",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">5,000</span><span class="den">1.06</span></span> + <span class="frac"><span class="num">8,000</span><span class="den">1.06<sup>2</sup></span></span> + <span class="frac"><span class="num">8,000</span><span class="den">1.06<sup>3</sup></span></span> + <span class="frac"><span class="num">8,000</span><span class="den">1.06<sup>4</sup></span></span></span>`,
          workHtml: `
            <div class="work-line">Year 1: $4,716.98 &middot; Year 2: $7,119.97 &middot; Year 3: $6,716.95 &middot; Year 4: $6,336.75</div>
            <div class="work-line">Total PV = <strong>$24,890.66</strong> (FV verification: $24,890.66 &times; 1.06<sup>4</sup> = $31,423.88)</div>`
        }
      ],
      finalResult: { value: "$24,890.66", decision: "Maximum fair loan today" },
      insight: "This result means Uncle Henry should lend you at most $24,890.66 today — even though your payments add up to $29,000 nominally, the extra $4,109.34 merely compensates him for the 6% interest he gives up over four years."
    },

    {
      id: "ac-tvm-10",
      cat: "streams",
      badge: "Part IB · Example 4.1a",
      priority: true,
      title: "Aunt's Apartment Deposit (Monthly Cash-Flow Stream)",
      prompt: "You borrow from your aunt for an apartment deposit and will repay her over 6 months: $70 in Month 1, $85 in Months 2 and 3, and $90 in Months 4, 5, and 6. Her account earns 0.5% per month. How much can she lend you today?",
      input: {
        label: "Present value today",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 500.90",
        answer: 500.90,
        tolerance: 0.5,
        acceptValues: [500.90, 500.89],
        nudge: "Change the timeline unit to Months and use r = 0.005 per month: discount each of the 6 monthly payments by (1.005)ᵗ."
      },
      timeline: {
        unit: "Month",
        ticks: [
          { t: "M0", cf: "?", kind: "target" },
          { t: "M1", cf: "$70", kind: "in", sub: "÷ 1.005" },
          { t: "M2", cf: "$85", kind: "in", sub: "÷ 1.005²" },
          { t: "M3", cf: "$85", kind: "in", sub: "÷ 1.005³" },
          { t: "M4–M6", cf: "$90 each", kind: "in", sub: "÷ 1.005⁴..⁶" }
        ],
        note: "Same PV formula — just match the period unit (Months) to the monthly rate (0.5% = 0.005)!"
      },
      steps: [
        {
          title: "1. Discount each monthly payment at r = 0.005",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">70</span><span class="den">1.005</span></span> + <span class="frac"><span class="num">85</span><span class="den">1.005<sup>2</sup></span></span> + <span class="frac"><span class="num">85</span><span class="den">1.005<sup>3</sup></span></span> + <span class="frac"><span class="num">90</span><span class="den">1.005<sup>4</sup></span></span> + <span class="frac"><span class="num">90</span><span class="den">1.005<sup>5</sup></span></span> + <span class="frac"><span class="num">90</span><span class="den">1.005<sup>6</sup></span></span></span>`,
          workHtml: `<div class="work-line">$69.65 + $84.16 + $83.74 + $88.22 + $87.78 + $87.35 = <strong>$500.90</strong></div>`
        },
        {
          title: "2. Cross-check via Month 6 Future Value",
          formulaHtml: `<span class="math-expr">FV<sub>6</sub> = $500.90 &times; (1.005)<sup>6</sup> = <strong>$516.11</strong></span>`,
          workHtml: `<div class="work-line">Matches depositing each repayment at 0.5%/month until Month 6 ($516.11).</div>`
        }
      ],
      finalResult: { value: "$500.90", decision: "Maximum loan today" },
      insight: "This result means your $510 in staggered monthly repayments is worth $500.90 in cash today at 0.5% per month, leaving your aunt financially indifferent between lending you $500.90 or keeping it in her bank account."
    },

    {
      id: "ac-tvm-11",
      cat: "streams",
      badge: "Part IB · Example 4.2",
      priority: true,
      title: "3-Deposit Savings Plan ('Most Intelligent Way')",
      prompt: "You plan to deposit $1,000 today (Date 0) and $1,000 at the end of each of the next two years (Dates 1 and 2) into an account paying 10% per year. How much will be in the bank 3 years from today (Date 3)?",
      input: {
        label: "Future value at Year 3",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 3641",
        answer: 3641,
        tolerance: 1,
        nudge: "Lecturer's preferred way: find total PV at Date 0 first ($1,000 + $1,000/1.1 + $1,000/1.1²), then compound that single PV forward 3 years (× 1.1³)!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "$1,000", kind: "in", sub: "× 1.10³ = $1,331" },
          { t: "1", cf: "$1,000", kind: "in", sub: "× 1.10² = $1,210" },
          { t: "2", cf: "$1,000", kind: "in", sub: "× 1.10¹ = $1,100" },
          { t: "3", cf: "?", kind: "target", sub: "No deposit at t = 3" }
        ],
        note: "Notice there is NO deposit at Year 3 — the Date 2 deposit still earns 1 year of interest!"
      },
      steps: [
        {
          title: "1. Lecturer's 'most intelligent way': Find total PV at Date 0",
          formulaHtml: `<span class="math-expr">PV = $1,000 + <span class="frac"><span class="num">$1,000</span><span class="den">1.10</span></span> + <span class="frac"><span class="num">$1,000</span><span class="den">1.10<sup>2</sup></span></span> = $1,000 + $909.09 + $826.45 = <strong>$2,735.54</strong></span>`,
          workHtml: `<div class="work-line">Now all three cash flows are combined at a single point in time (Date 0).</div>`
        },
        {
          title: "2. Compound total PV forward 3 years to Date 3",
          formulaHtml: `<span class="math-expr">FV<sub>3</sub> = $2,735.54 &times; (1.10)<sup>3</sup> = <strong>$3,641.00</strong></span>`,
          workHtml: `<div class="work-line">Direct check: $1,331 + $1,210 + $1,100 = <strong>$3,641</strong> ($3,000 contributed + $641 interest earned).</div>`
        }
      ],
      finalResult: { value: "$3,641.00", decision: "$641 total interest earned" },
      insight: "This result means your three $1,000 deposits ($3,000 total) will grow to $3,641 by Year 3, earning $641 in cumulative interest over the three-year window."
    },

    {
      id: "ac-tvm-12",
      cat: "perpetuities",
      badge: "Part IB · Example 4.3",
      priority: true,
      title: "Endowing a Graduation Party (Level Perpetuity)",
      prompt: "You want to endow an annual graduation party at your university costing $30,000 per year forever, with the first party taking place 1 year from today. If the university earns 8% per year on its endowment, how much must you donate today?",
      input: {
        label: "Donation required today (PV)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 375000",
        answer: 375000,
        tolerance: 1,
        nudge: "Equal cash flows forever starting at Date 1 → Level Perpetuity: PV = C / r."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target", sub: "Donation today" },
          { t: "1", cf: "$30,000", kind: "in", sub: "1st party" },
          { t: "2", cf: "$30,000", kind: "in" },
          { t: "3", cf: "$30,000", kind: "in" },
          { t: "∞", cf: "Forever", kind: "ellipsis" }
        ]
      },
      steps: [
        {
          title: "1. Check perpetuity conditions & write formula",
          formulaHtml: `<span class="math-expr">PV(Perpetuity) = <span class="frac"><span class="num">C</span><span class="den">r</span></span></span>`,
          workHtml: `<div class="work-line">Checklist: equal C ($30,000) &middot; regular annual interval &middot; lasts forever &middot; 1st payment at Date 1 &checkmark;</div>`
        },
        {
          title: "2. Substitute C = $30,000 and r = 0.08",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">$30,000</span><span class="den">0.08</span></span> = <strong>$375,000</strong></span>`,
          workHtml: `<div class="work-line">Intuition: $375,000 invested at 8% generates exactly $30,000 interest every year without ever touching the principal!</div>`
        }
      ],
      finalResult: { value: "$375,000", decision: "Donate $375,000 today" },
      insight: "This result means donating $375,000 today allows the university to withdraw $30,000 in interest every year indefinitely while leaving the $375,000 principal permanently untouched."
    },

    {
      id: "ac-tvm-13",
      cat: "perpetuities",
      badge: "Part IB · Example 4.3a",
      priority: true,
      title: "Endowing a Professorship (Solving Perpetuity for C)",
      prompt: "You donate $4,000,000 today to endow a university professorship. If the university earns 5% per year on the endowment and the first payment is made 1 year from today, how much can the endowment pay the professor each year forever?",
      input: {
        label: "Annual perpetuity payout (C)",
        prefix: "$",
        suffix: "/yr",
        placeholder: "e.g. 200000",
        answer: 200000,
        tolerance: 1,
        nudge: "Rearrange PV = C / r to solve for the annual cash flow: C = PV × r."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($4,000,000)", kind: "out", sub: "Endowment today" },
          { t: "1", cf: "C = ?", kind: "target", sub: "1st salary" },
          { t: "2", cf: "C", kind: "in" },
          { t: "∞", cf: "Forever", kind: "ellipsis" }
        ]
      },
      steps: [
        {
          title: "1. Rearrange the Perpetuity formula for C",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">C</span><span class="den">r</span></span> &nbsp;&rArr;&nbsp; C = PV &times; r</span>`,
          workHtml: `<div class="work-line">Here PV = $4,000,000 and r = 5% (0.05).</div>`
        },
        {
          title: "2. Calculate annual payout",
          formulaHtml: `<span class="math-expr">C = $4,000,000 &times; 0.05 = <strong>$200,000 per year</strong></span>`,
          workHtml: `<div class="work-line">Each year the fund earns $200,000 and pays out $200,000, keeping $4M intact forever.</div>`
        }
      ],
      finalResult: { value: "$200,000 / year", decision: "Sustainable annual payout" },
      insight: "This result means the $4 million endowment can fund a $200,000 annual salary forever without eroding its principal, provided investment returns stay at 5% and costs do not grow."
    },

    {
      id: "ac-tvm-14",
      cat: "perpetuities",
      badge: "Part IB · Practice Notebook Trap",
      priority: true,
      title: "Delayed Perpetuity (The t − 1 Timing Trap!)",
      prompt: "An investment promises to pay €50,000 per year forever, with the FIRST payment arriving at the end of Year 4 (t = 4, 5, 6, ...). If the discount rate is 5% per year, what is the present value of this perpetuity today (Date 0)?",
      input: {
        label: "Present value today (Date 0)",
        prefix: "€",
        suffix: "",
        placeholder: "e.g. 863837.60",
        answer: 863837.60,
        tolerance: 5,
        nudge: "Watch out! PV = C / r gives the value at Year 3 (ONE period before the Year 4 payment) — so discount back 3 years, NOT 4!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target", sub: "PV today" },
          { t: "3", cf: "PV₃ = €1,000,000", kind: "zero", sub: "÷ 1.05³ (NOT 4!)" },
          { t: "4", cf: "+€50,000", kind: "in", sub: "1st payment" },
          { t: "5", cf: "+€50,000", kind: "in" },
          { t: "∞", cf: "Forever", kind: "ellipsis" }
        ],
        note: "IMPORTANT (from your notebook p. 59): Exponent is 3, NOT 4 — the perpetuity formula already brings payments back 1 period to Year 3!"
      },
      steps: [
        {
          title: "1. Value the perpetuity ONE period before its first payment (at Year 3)",
          formulaHtml: `<span class="math-expr">PV<sub>3</sub> = <span class="frac"><span class="num">C</span><span class="den">r</span></span> = <span class="frac"><span class="num">&euro;50,000</span><span class="den">0.05</span></span> = <strong>&euro;1,000,000</strong> (at Year 3)</span>`,
          workHtml: `<div class="work-line">Because the first payment is at Year 4, C / r lands at <strong>Year 3</strong>.</div>`
        },
        {
          title: "2. Discount PV₃ back 3 years to Date 0",
          formulaHtml: `<span class="math-expr">PV<sub>0</sub> = <span class="frac"><span class="num">&euro;1,000,000</span><span class="den">(1.05)<sup>3</sup></span></span> = <strong>&euro;863,837.60</strong></span>`,
          workHtml: `<div class="work-line">Using exponent 4 would wrongly double-discount the Year 3–4 gap!</div>`
        }
      ],
      finalResult: { value: "€863,837.60", decision: "Discount back 3 periods from t = 3" },
      insight: "This result means delaying the start of a €1,000,000 perpetuity by three years lowers its value today to €863,837.60 — saving €136,162.40 compared to a perpetuity starting next year."
    },

    {
      id: "ac-tvm-15",
      cat: "perpetuities",
      badge: "Part IB · Practice Notebook Trap",
      priority: true,
      title: "Mixed Cash-Flow Stream + Delayed Perpetuity",
      prompt: "From your practice notebook: a project pays €10,000 at Year 1, €15,000 at Year 2, and then €20,000 per year forever starting at Year 3 (t = 3, 4, 5, ...). If the discount rate is 10%, what is the total present value today?",
      input: {
        label: "Total present value today",
        prefix: "€",
        suffix: "",
        placeholder: "e.g. 186776.86",
        answer: 186776.86,
        tolerance: 2,
        nudge: "Find PV₂ of the perpetuity (€20,000 / 0.10 = €200,000 at Year 2), add the Year 2 €15,000 cash flow (€215,000), discount back 2 years, and add €10,000 / 1.10!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target" },
          { t: "1", cf: "+€10,000", kind: "in", sub: "÷ 1.10" },
          { t: "2", cf: "+€15,000 + €200,000", kind: "in", sub: "Total €215k ÷ 1.10²" },
          { t: "3", cf: "+€20,000", kind: "in", sub: "Perp starts here" },
          { t: "∞", cf: "€20k forever", kind: "ellipsis" }
        ],
        note: "Perpetuity starts at t = 3, so C / r lands right on top of t = 2 where you can combine it with the €15,000!"
      },
      steps: [
        {
          title: "1. Value the perpetuity starting at Year 3 (lands at Year 2)",
          formulaHtml: `<span class="math-expr">PV<sub>2</sub>(Perp) = <span class="frac"><span class="num">&euro;20,000</span><span class="den">0.10</span></span> = <strong>&euro;200,000</strong> at Year 2</span>`,
          workHtml: `<div class="work-line">Combine with the €15,000 also at Year 2: €200,000 + €15,000 = <strong>€215,000</strong> at Year 2.</div>`
        },
        {
          title: "2. Discount Year 1 and Year 2 totals back to Date 0",
          formulaHtml: `<span class="math-expr">PV<sub>0</sub> = <span class="frac"><span class="num">&euro;10,000</span><span class="den">1.10</span></span> + <span class="frac"><span class="num">&euro;215,000</span><span class="den">1.10<sup>2</sup></span></span> = &euro;9,090.91 + &euro;177,685.95 = <strong>&euro;186,776.86</strong></span>`,
          workHtml: `<div class="work-line">Always break irregular early cash flows + tail perpetuity into pieces aligned on the timeline!</div>`
        }
      ],
      finalResult: { value: "€186,776.86", decision: "Total PV of mixed stream" },
      insight: "This result means the entire infinite stream is worth €186,776.86 today, with over 95% of its value coming from the Year 2 lump sum and ongoing €20,000 perpetuity."
    },

    {
      id: "ac-tvm-16",
      cat: "annuities",
      badge: "Part IB · Example 4.4",
      priority: true,
      title: "Lottery Prize: Annuity Starting Today vs Lump Sum",
      prompt: "You win a $30 million lottery! Option A pays $1,000,000 per year for 30 years STARTING TODAY (Dates 0 through 29). Option B pays $15,000,000 as a single lump sum today. If the interest rate is 8%, what is the present value of Option A, and which option should you choose?",
      input: {
        label: "Present value of Option A ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 12158406",
        answer: 12158406.01,
        tolerance: 10000,
        acceptValues: [12158406, 12158406.01, 12160000],
        decisionPrompt: "Which lottery payout should you choose?",
        decisionOptions: ["Option A (30 × $1M starting today)", "Option B ($15M lump sum today)"],
        correctDecision: 1,
        nudge: "Watch the timing! Because the first $1M is paid TODAY (Date 0), only the remaining 29 payments (N = 29, NOT 30!) go into the ordinary annuity formula — then add $1M!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0 (Today)", cf: "+$1M", kind: "in", sub: "Already in PV!" },
          { t: "1", cf: "+$1M", kind: "in", sub: "Annuity starts" },
          { t: "2", cf: "+$1M", kind: "in" },
          { t: "...", cf: "...", kind: "ellipsis" },
          { t: "29", cf: "+$1M", kind: "in", sub: "29th discounted pymt" }
        ],
        note: "IMPORTANT (red underlined in your notes p. 63): N = 29 NOT 30, and remember to ADD the $1,000,000 Date-0 payment!"
      },
      steps: [
        {
          title: "1. Split into Date-0 cash flow + 29-year Ordinary Annuity",
          formulaHtml: `<span class="math-expr">PV = C + C &times; <span class="frac"><span class="num">1</span><span class="den">r</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">(1+r)<sup>29</sup></span></span>)</span></span>`,
          workHtml: `<div class="work-line">First $1,000,000 occurs today (t = 0); remaining 29 payments occur at t = 1..29.</div>`
        },
        {
          title: "2. Compute PV of the 29-year ordinary annuity",
          formulaHtml: `<span class="math-expr">PV<sub>29</sub> = $1,000,000 &times; <span class="frac"><span class="num">1</span><span class="den">0.08</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">1.08<sup>29</sup></span></span>)</span> = <strong>$11,158,406.01</strong></span>`,
          workHtml: `<div class="work-line">Annuity factor for 29 yrs at 8% = 11.158406.</div>`
        },
        {
          title: "3. Add today's $1M & compare to $15M",
          formulaHtml: `<span class="math-expr">Total PV(A) = $11,158,406.01 + $1,000,000 = <strong>$12,158,406.01</strong> (&approx; $12.16M)</span>`,
          workHtml: `<div class="work-line">$15,000,000 &gt; $12,158,406.01 &rarr; <strong>Choose Option B ($15M today)</strong>, gaining $2.84M extra in present value!</div>`
        }
      ],
      finalResult: { value: "$12,158,406 (≈ $12.16M)", decision: "Take Option B ($15M today)" },
      insight: "This result means the '30 million' stream is actually worth only $12.16 million today at 8% interest — taking the $15 million lump sum leaves you $2.84 million better off immediately."
    },

    {
      id: "ac-tvm-17",
      cat: "annuities",
      badge: "Part IB · Example 4.4a",
      priority: true,
      title: "Early Inheritance: 7-Year Annuity vs BMW",
      prompt: "You can choose between two early inheritance gifts: Option A pays $10,000 per year for 7 years BEGINNING TODAY (Dates 0 through 6), or Option B gives you a BMW M5 you can sell today for $61,000 guaranteed. If you can invest at 7% annually, what is the present value of Option A, and which gift should you pick?",
      input: {
        label: "Present value of Option A ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 57665.40",
        answer: 57665.40,
        tolerance: 2,
        decisionPrompt: "Which inheritance gift should you pick?",
        decisionOptions: ["Option A ($10k/yr for 7 yrs)", "Option B (BMW worth $61,000)"],
        correctDecision: 1,
        nudge: "Same annuity-due pattern: $10,000 today PLUS a 6-year ordinary annuity (N = 6, not 7!) at 7%."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0 (Today)", cf: "+$10,000", kind: "in", sub: "Already in PV" },
          { t: "1", cf: "+$10,000", kind: "in" },
          { t: "...", cf: "...", kind: "ellipsis" },
          { t: "6", cf: "+$10,000", kind: "in", sub: "6 remaining payments" }
        ]
      },
      steps: [
        {
          title: "1. Compute PV of the 6 remaining end-of-year payments",
          formulaHtml: `<span class="math-expr">PV<sub>6</sub> = $10,000 &times; <span class="frac"><span class="num">1</span><span class="den">0.07</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">1.07<sup>6</sup></span></span>)</span> = <strong>$47,665.40</strong></span>`,
          workHtml: `<div class="work-line">First payment is today, leaving N = 7 &minus; 1 = 6 discounted payments.</div>`
        },
        {
          title: "2. Add today's $10,000 & compare to the BMW",
          formulaHtml: `<span class="math-expr">Total PV(A) = $10,000 + $47,665.40 = <strong>$57,665.40</strong></span>`,
          workHtml: `<div class="work-line">$61,000 (BMW) &gt; $57,665.40 (Annuity) &rarr; <strong>Take the BMW</strong> (worth $3,334.60 more today)!</div>`
        }
      ],
      finalResult: { value: "$57,665.40", decision: "Take the BMW ($61,000)" },
      insight: "This result means the 7-year payout stream is worth $57,665.40 today, so taking the BMW worth $61,000 puts you $3,334.60 ahead in present-value terms (and you could even sell it and replicate the payments with money left over)."
    },

    {
      id: "ac-tvm-18",
      cat: "annuities",
      badge: "Part IB · Examples 4.5 & 4.5a",
      priority: true,
      title: "Adam's Retirement Plan (FV of Annuity + Extra Compounding)",
      prompt: "Adam is 25 years old. At the end of each year from age 26 through age 45 (20 deposits total), he saves $10,000 in an account earning 10% per year. At age 45 he stops contributing and leaves the balance invested at 10% until retiring at age 65 (20 more years). How much will Adam have at age 65?",
      input: {
        label: "Account balance at age 65 ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 3853175.56",
        answer: 3853175.56,
        tolerance: 5000,
        acceptValues: [3853175, 3853175.56, 3850000],
        nudge: "Two steps! Step 1: FV of a 20-year ordinary annuity at age 45 ($572,750). Step 2: Compound that lump sum forward 20 more years (× 1.10²⁰) to age 65!"
      },
      timeline: {
        unit: "Age",
        ticks: [
          { t: "25", cf: "$0", kind: "zero", sub: "Today" },
          { t: "26", cf: "$10,000", kind: "in", sub: "1st deposit" },
          { t: "...", cf: "20 deposits", kind: "ellipsis" },
          { t: "45", cf: "$10,000 → $572,750", kind: "in", sub: "Stops saving" },
          { t: "65", cf: "?", kind: "target", sub: "× 1.10²⁰" }
        ],
        note: "Counting tip: ages 26 through 45 = 45 − 25 = 20 deposits; then 65 − 45 = 20 extra years of pure compounding!"
      },
      steps: [
        {
          title: "1. Compute FV of the 20-year annuity at age 45",
          formulaHtml: `<span class="math-expr">FV<sub>45</sub> = C &times; <span class="frac"><span class="num">1</span><span class="den">r</span></span><span class="paren">((1+r)<sup>N</sup> &minus; 1)</span> = $10,000 &times; <span class="frac"><span class="num">1</span><span class="den">0.10</span></span>(1.10<sup>20</sup> &minus; 1) = <strong>$572,749.99</strong></span>`,
          workHtml: `<div class="work-line">FV of annuity lands directly on the date of the final deposit (age 45).</div>`
        },
        {
          title: "2. Compound the age-45 balance 20 more years to age 65",
          formulaHtml: `<span class="math-expr">FV<sub>65</sub> = $572,749.99 &times; (1.10)<sup>20</sup> = <strong>$3,853,175.56</strong> (&approx; $3.85M)</span>`,
          workHtml: `<div class="work-line">Compare with Ellen (Ex. 4.5): saving $10k/yr from age 36–65 (30 deposits = $300k) yields only $1,644,940!</div>`
        }
      ],
      finalResult: { value: "$3,853,175.56 (≈ $3.85M)", decision: "Beats starting 10 years later by $2.21M" },
      insight: "This result means Adam builds $3.85 million by age 65 despite contributing only $200,000 total — more than double Ellen's $1.64 million — because starting 10 years earlier gives compound interest 20 extra years to snowball."
    },

    {
      id: "ac-tvm-19",
      cat: "growing",
      badge: "Part IB · Example 4.6 (Test Flag!)",
      priority: true,
      title: "Inflation-Adjusted Graduation Party (Growing Perpetuity)",
      prompt: "Building on the graduation party endowment: next year's party (Year 1) costs $30,000, and due to inflation the cost will grow by 4% per year forever thereafter. If the university earns 8% per year, how much must you donate today?",
      input: {
        label: "Donation needed today (PV)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 750000",
        answer: 750000,
        tolerance: 1,
        nudge: "Flagged in your notes for testing! Growing Perpetuity formula: PV = C₁ / (r − g), requiring r > g."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "?", kind: "target" },
          { t: "1", cf: "$30,000", kind: "in", sub: "C₁ (Year 1)" },
          { t: "2", cf: "$30,000 × 1.04", kind: "in", sub: "$31,200" },
          { t: "3", cf: "$30,000 × 1.04²", kind: "in", sub: "$32,448" },
          { t: "∞", cf: "Grows 4%/yr", kind: "ellipsis" }
        ],
        note: "Always verify: (1) numerator is C₁ (next period, NOT today), and (2) r > g (8% > 4%)."
      },
      steps: [
        {
          title: "1. Write the Growing Perpetuity formula",
          formulaHtml: `<span class="math-expr">PV(Growing Perpetuity) = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">r &minus; g</span></span></span>`,
          workHtml: `<div class="work-line">Here C<sub>1</sub> = $30,000, r = 0.08, g = 0.04 (and r &gt; g holds!).</div>`
        },
        {
          title: "2. Substitute and compute",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">$30,000</span><span class="den">0.08 &minus; 0.04</span></span> = <span class="frac"><span class="num">$30,000</span><span class="den">0.04</span></span> = <strong>$750,000</strong></span>`,
          workHtml: `<div class="work-line">Compare with the flat perpetuity ($375,000): adding 4% perpetual growth doubles the required donation!</div>`
        }
      ],
      finalResult: { value: "$750,000", decision: "Double the flat-party gift" },
      insight: "This result means accounting for 4% annual inflation doubles the required donation today from $375,000 to $750,000, because half of the fund's 8% annual return must be reinvested each year to keep pace with rising costs."
    },

    {
      id: "ac-tvm-20",
      cat: "growing",
      badge: "Part IB · Example 4.6a",
      priority: true,
      title: "Inflation-Adjusted Professorship (Solve Growing Perpetuity for C₁)",
      prompt: "You donate $4,000,000 today to endow a professorship. The university earns 5% per year, and the professor's salary must grow by 2% per year forever to keep up with inflation. What is the maximum first-year salary (C₁) paid 1 year from today?",
      input: {
        label: "First-year salary C₁ ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 120000",
        answer: 120000,
        tolerance: 1,
        nudge: "Rearrange PV = C₁ / (r − g) to get C₁ = PV × (r − g). (Note: Pearson Slide 89 had a 7% typo — the true rate from Ex. 4.3a is 5%!)"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($4,000,000)", kind: "out", sub: "Endowment" },
          { t: "1", cf: "C₁ = ?", kind: "target" },
          { t: "2", cf: "C₁ × 1.02", kind: "in" },
          { t: "∞", cf: "Grows 2%/yr", kind: "ellipsis" }
        ]
      },
      steps: [
        {
          title: "1. Rearrange Growing Perpetuity for C₁",
          formulaHtml: `<span class="math-expr">PV = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">r &minus; g</span></span> &nbsp;&rArr;&nbsp; C<sub>1</sub> = PV &times; (r &minus; g)</span>`,
          workHtml: `<div class="work-line">Here PV = $4,000,000, r = 0.05, and g = 0.02.</div>`
        },
        {
          title: "2. Compute C₁",
          formulaHtml: `<span class="math-expr">C<sub>1</sub> = $4,000,000 &times; (0.05 &minus; 0.02) = $4,000,000 &times; 0.03 = <strong>$120,000</strong></span>`,
          workHtml: `<div class="work-line">Year 1 earns $200,000 (5%): $120,000 pays the salary and $80,000 (2%) is retained so the principal grows to $4.08M!</div>`
        }
      ],
      finalResult: { value: "$120,000", decision: "First-year salary (grows 2%/yr)" },
      insight: "This result means the starting salary must be lowered from $200,000 to $120,000 so the remaining $80,000 earned in Year 1 can be reinvested to grow the endowment by 2% every year forever."
    },

    {
      id: "ac-tvm-21",
      cat: "growing",
      badge: "Part IB · Example 4.7",
      priority: true,
      title: "Ellen's Growing Retirement Savings (Growing Annuity → FV)",
      prompt: "Ellen is 35 years old and plans to retire at age 65 (30 annual deposits at ages 36–65). She saves $10,000 at the end of her first year (age 36), and increases her savings by 5% each year as her salary grows. If the account earns 10% per year, how much will Ellen have at age 65?",
      input: {
        label: "Retirement balance at age 65 ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 2625492",
        answer: 2625491.98,
        tolerance: 3000,
        acceptValues: [2625492, 2625491.98, 2625489.41, 2625000],
        nudge: "Two steps! Step 1: Use the Growing Annuity PV formula at age 35 (N = 30, C = $10,000, r = 10%, g = 5%). Step 2: Multiply that PV by (1.10)³⁰!"
      },
      timeline: {
        unit: "Age",
        ticks: [
          { t: "35", cf: "PV = ?", kind: "zero", sub: "Find PV first" },
          { t: "36", cf: "$10,000", kind: "in", sub: "1st deposit" },
          { t: "37", cf: "$10,000 × 1.05", kind: "in" },
          { t: "...", cf: "30 deposits", kind: "ellipsis" },
          { t: "65", cf: "FV = ?", kind: "target", sub: "PV × 1.10³⁰" }
        ]
      },
      steps: [
        {
          title: "1. Compute PV of the Growing Annuity at age 35 (Date 0)",
          formulaHtml: `<span class="math-expr">PV = C &times; <span class="frac"><span class="num">1</span><span class="den">r &minus; g</span></span><span class="paren">(1 &minus; (<span class="frac"><span class="num">1+g</span><span class="den">1+r</span></span>)<sup>N</sup>)</span></span>`,
          workHtml: `<div class="work-line">PV = $10,000 &times; (1 / 0.05) &times; (1 &minus; (1.05 / 1.10)<sup>30</sup>) = $10,000 &times; 15.046315 = <strong>$150,463.15</strong></div>`
        },
        {
          title: "2. Compound total PV forward 30 years to age 65",
          formulaHtml: `<span class="math-expr">FV<sub>65</sub> = $150,463.15 &times; (1.10)<sup>30</sup> = <strong>$2,625,491.98</strong> (&approx; $2.625M)</span>`,
          workHtml: `<div class="work-line">Nearly $1 million more than Ellen's flat $10,000/yr plan ($1.645M)!</div>`
        }
      ],
      finalResult: { value: "$2,625,491.98 (≈ $2.625M)", decision: "Nearly $1M more than flat savings" },
      insight: "This result means increasing her annual savings by 5% each year grows Ellen's retirement nest egg to $2.63 million at age 65 — nearly $1 million more than keeping her deposits flat at $10,000."
    },

    {
      id: "ac-tvm-22",
      cat: "annuities",
      badge: "Part IB · Loan Instalment",
      priority: false,
      title: "Car Loan Equal Annual Instalments (Solving Annuity for C)",
      prompt: "Dandalla borrows €10,000 from her bank at 5% interest per year over 4 years to buy a car, repaid in 4 equal annual instalments at the end of each year (Dates 1–4). What is the size of each equal annual loan repayment (C)?",
      input: {
        label: "Equal annual repayment C (€)",
        prefix: "€",
        suffix: "/yr",
        placeholder: "e.g. 2820.12",
        answer: 2820.12,
        tolerance: 1,
        nudge: "Set PV = €10,000 in the Ordinary Annuity formula and divide €10,000 by the 4-year 5% annuity factor: (1/0.05) × (1 − 1/1.05⁴)."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "+€10,000", kind: "in", sub: "Loan received" },
          { t: "1", cf: "(C)", kind: "target" },
          { t: "2", cf: "(C)", kind: "target" },
          { t: "3", cf: "(C)", kind: "target" },
          { t: "4", cf: "(C)", kind: "target" }
        ]
      },
      steps: [
        {
          title: "1. Rearrange Ordinary Annuity PV formula to solve for C",
          formulaHtml: `<span class="math-expr">C = <span class="frac"><span class="num">PV</span><span class="den"><span class="frac"><span class="num">1</span><span class="den">r</span></span>(1 &minus; <span class="frac"><span class="num">1</span><span class="den">(1+r)<sup>N</sup></span></span>)</span></span></span>`,
          workHtml: `<div class="work-line">First find the annuity factor for N = 4, r = 0.05: (1 / 0.05) &times; (1 &minus; 1 / 1.05<sup>4</sup>) = <strong>3.545951</strong>.</div>`
        },
        {
          title: "2. Divide the loan principal by the annuity factor",
          formulaHtml: `<span class="math-expr">C = <span class="frac"><span class="num">&euro;10,000</span><span class="den">3.545951</span></span> = <strong>&euro;2,820.12 per year</strong></span>`,
          workHtml: `<div class="work-line">Total cash paid over 4 years = 4 &times; €2,820.12 = €11,280.47 (€10,000 principal + €1,280.47 total interest).</div>`
        }
      ],
      finalResult: { value: "€2,820.12 / year", decision: "4 equal end-of-year repayments" },
      insight: "This result means Dandalla must pay €2,820.12 at the end of each year for four years to fully pay off the €10,000 car loan plus €1,280.47 in total 5% interest."
    }
  ],

  /* ========================================================================
     2. PART II — NPV, PAYBACK & INVESTMENT DECISION RULES (12 Problems)
     ======================================================================== */
  rules: [
    {
      id: "ac-r-1",
      cat: "npv",
      badge: "Part II · Section 8.1",
      priority: true,
      title: "Simple 1-Year Investment NPV",
      prompt: "An investment requires paying $500 today and pays back $550 in 1 year. If the cost of capital is 8%, calculate the net present value (NPV) and decide whether the firm should accept it.",
      input: {
        label: "Net Present Value (NPV)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 9.26",
        answer: 9.26,
        tolerance: 0.1,
        decisionPrompt: "NPV Rule verdict:",
        decisionOptions: ["Accept (NPV > 0)", "Reject (NPV < 0)"],
        correctDecision: 0,
        nudge: "NPV = PV(Benefits) − PV(Costs) = ($550 / 1.08) − $500."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($500)", kind: "out", sub: "Initial cost" },
          { t: "1", cf: "+$550", kind: "in", sub: "÷ 1.08 = $509.26" }
        ]
      },
      steps: [
        {
          title: "1. Write the NPV formula",
          formulaHtml: `<span class="math-expr">NPV = PV(Benefits) &minus; PV(Costs) = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">1 + r</span></span> &minus; I<sub>0</sub></span>`,
          workHtml: `<div class="work-line">Discount the Year 1 inflow at r = 8%: $550 / 1.08 = <strong>$509.26</strong>.</div>`
        },
        {
          title: "2. Subtract initial cost & apply the NPV rule",
          formulaHtml: `<span class="math-expr">NPV = $509.26 &minus; $500 = <strong>+$9.26</strong></span>`,
          workHtml: `<div class="work-line">Since NPV = +$9.26 &gt; 0 &rarr; <strong>Accept</strong>.</div>`
        }
      ],
      finalResult: { value: "+$9.26", decision: "Accept (creates value)" },
      insight: "This result means the project is economically viable and creates $9.26 of net value today — economically equivalent to receiving $9.26 in free cash right now."
    },

    {
      id: "ac-r-2",
      cat: "npv",
      badge: "Part II · Example 8.1",
      priority: true,
      title: "'One Year Same as Cash' TV Deal (NPV = Cash Today)",
      prompt: "You are buying a $1,500 TV. The store offers 'one year same as cash': instead of paying $1,500 today, you keep your $1,500 today and pay $1,500 in 1 year. Your savings account earns 5% per year. What is the NPV of taking the store's delayed-payment offer?",
      input: {
        label: "NPV of taking the deal",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 71.43",
        answer: 71.43,
        tolerance: 0.2,
        decisionPrompt: "Should you take the 1-year delayed-payment offer?",
        decisionOptions: ["Take the delayed offer", "Pay $1,500 cash today"],
        correctDecision: 0,
        nudge: "Taking the deal saves +$1,500 today (benefit) and creates a −$1,500 outflow in Year 1 (cost). Discount the Year 1 outflow at 5%!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "+$1,500", kind: "in", sub: "Cash kept today" },
          { t: "1", cf: "($1,500)", kind: "out", sub: "÷ 1.05 = −$1,428.57" }
        ]
      },
      steps: [
        {
          title: "1. Find the PV of paying $1,500 in 1 year",
          formulaHtml: `<span class="math-expr">PV(Cost) = <span class="frac"><span class="num">$1,500</span><span class="den">1.05</span></span> = <strong>$1,428.57</strong></span>`,
          workHtml: `<div class="work-line">Depositing $1,428.57 today at 5% grows to exactly $1,500 in 1 year to pay the store.</div>`
        },
        {
          title: "2. Compute NPV today",
          formulaHtml: `<span class="math-expr">NPV = +$1,500 &minus; $1,428.57 = <strong>+$71.43</strong></span>`,
          workHtml: `<div class="work-line">Positive NPV &rarr; <strong>Take the offer</strong>!</div>`
        }
      ],
      finalResult: { value: "+$71.43", decision: "Take the delayed-payment deal" },
      insight: "This result means taking the 'one year same as cash' offer is economically identical to receiving a $71.43 instant cash discount today, because you only need to set aside $1,428.57 at 5% to cover next year's bill."
    },

    {
      id: "ac-r-3",
      cat: "npv",
      badge: "Part II · Section 8.2 (Fredrick's)",
      priority: true,
      title: "Fredrick's Fertilizer Project (Multi-Year Annuity NPV)",
      prompt: "Fredrick's Feed and Farm can invest $81.6 million today to build an environmentally friendly fertilizer plant that generates cash inflows of $28 million per year for 4 years (Years 1–4). If the cost of capital is 10%, calculate the project's NPV (in $ millions).",
      input: {
        label: "Project NPV ($ millions)",
        prefix: "$",
        suffix: "M",
        placeholder: "e.g. 7.16 or 7.2",
        answer: 7.16,
        tolerance: 0.1,
        acceptValues: [7.16, 7.2, 7.156],
        decisionPrompt: "Decision under the NPV rule:",
        decisionOptions: ["Accept project", "Reject project"],
        correctDecision: 0,
        nudge: "The inflows are a 4-year ordinary annuity of $28M at 10%. Use NPV = −81.6 + (28 / 0.10) × (1 − 1 / 1.10⁴)."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($81.6M)", kind: "out", sub: "Factory cost" },
          { t: "1", cf: "+$28M", kind: "in" },
          { t: "2", cf: "+$28M", kind: "in" },
          { t: "3", cf: "+$28M", kind: "in" },
          { t: "4", cf: "+$28M", kind: "in", sub: "4-yr annuity" }
        ]
      },
      steps: [
        {
          title: "1. Write the Annuity NPV formula (Eq. 8.3)",
          formulaHtml: `<span class="math-expr">NPV = &minus;I<sub>0</sub> + C &times; <span class="frac"><span class="num">1</span><span class="den">r</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">(1+r)<sup>N</sup></span></span>)</span></span>`,
          workHtml: `<div class="work-line">Here I<sub>0</sub> = $81.6M, C = $28M, r = 0.10, N = 4 years.</div>`
        },
        {
          title: "2. Compute PV of inflows & subtract initial outlay",
          formulaHtml: `<span class="math-expr">PV(Inflows) = $28M &times; <span class="frac"><span class="num">1</span><span class="den">0.10</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">1.10<sup>4</sup></span></span>)</span> = <strong>$88.76M</strong></span>`,
          workHtml: `<div class="work-line">NPV = &minus;$81.6M + $88.756M = <strong>+$7.16 million</strong> (slides round to <strong>$7.2M</strong>) &rarr; <strong>Accept</strong>!</div>`
        }
      ],
      finalResult: { value: "+$7.16M (≈ $7.2M)", decision: "Accept project" },
      insight: "This result means building the fertilizer plant increases Fredrick's market value by $7.16 million today, earning well above the 10% required return (its IRR is 14%)."
    },

    {
      id: "ac-r-4",
      cat: "payback",
      badge: "Part II · Example 8.2",
      priority: true,
      title: "Fredrick's Payback Period vs NPV Conflict",
      prompt: "Using the exact same Fredrick's project ($81.6M initial cost, $28M annual inflow for Years 1–4, NPV = +$7.16M at 10%): suppose Fredrick's requires a payback period of 2 years or less. Calculate the exact payback period (in years), and state what the firm should ACTUALLY do.",
      input: {
        label: "Exact Payback Period (years)",
        prefix: "",
        suffix: "years",
        placeholder: "e.g. 2.91",
        answer: 2.91,
        tolerance: 0.15,
        acceptValues: [2.91, 3],
        decisionPrompt: "Payback says Reject (2.91 > 2 yrs), NPV says Accept (+$7.16M). What should Fredrick's do?",
        decisionOptions: ["Accept — always trust the NPV rule", "Reject — enforce the 2-year payback cutoff"],
        correctDecision: 0,
        nudge: "For equal annual cash flows: Payback Period = Initial Investment / Annual Cash Inflow = 81.6 / 28."
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($81.6M)", kind: "out" },
          { t: "1", cf: "+$28M", kind: "in", sub: "Cum: $28M" },
          { t: "2", cf: "+$28M", kind: "in", sub: "Cum: $56M (< $81.6M)" },
          { t: "3", cf: "+$28M", kind: "in", sub: "Cum: $84M (recovers!)" },
          { t: "4", cf: "+$28M", kind: "in", sub: "Ignored by payback!" }
        ],
        note: "Your notes (p. 30): 'always trust the NPV!' Payback ignores both TVM and the huge $28M inflow in Year 4."
      },
      steps: [
        {
          title: "1. Track cumulative undiscounted cash inflows",
          formulaHtml: `<span class="math-expr">Payback = <span class="frac"><span class="num">Initial Outlay</span><span class="den">Annual Inflow</span></span> = <span class="frac"><span class="num">$81.6M</span><span class="den">$28M</span></span> = <strong>2.91 years</strong></span>`,
          workHtml: `<div class="work-line">End of Year 2 cumulative = $56M (short by $25.6M). Remaining $25.6M / $28M = 0.914 of Year 3 &rarr; recovers during Year 3 (~2.91 yrs).</div>`
        },
        {
          title: "2. Assess against cutoff & resolve the conflict",
          formulaHtml: `<span class="math-expr">2.91 yrs &gt; 2-yr cutoff &rArr; Payback says Reject; &nbsp; NPV = +$7.16M &gt; 0 &rArr; <strong>Accept!</strong></span>`,
          workHtml: `<div class="work-line">Whenever Payback conflicts with NPV, <strong>always follow NPV</strong> because Payback ignores TVM, ignores Year 4's $28M, and relies on an arbitrary cutoff.</div>`
        }
      ],
      finalResult: { value: "2.91 years (Year 3)", decision: "Accept — trust NPV (+$7.16M)" },
      insight: "This result means it will take 2.91 years (nearly 3 years) to recover the $81.6M outlay, which misses the arbitrary 2-year payback cutoff — yet rejecting it would throw away $7.16 million of real shareholder value."
    },

    {
      id: "ac-r-5",
      cat: "payback",
      badge: "Part II · Uneven Payback",
      priority: true,
      title: "Uneven Cash Flows: Fractional Payback Period",
      prompt: "A project requires an initial investment of €15,000 today and generates cash inflows of €6,000 in Year 1, €7,000 in Year 2, and €8,000 in Year 3. The firm uses a 2.5-year payback cutoff (and its cost of capital is 10%). Calculate the exact payback period in years.",
      input: {
        label: "Payback Period (years)",
        prefix: "",
        suffix: "years",
        placeholder: "e.g. 2.25",
        answer: 2.25,
        tolerance: 0.03,
        decisionPrompt: "Assessment against the 2.5-year payback criterion:",
        decisionOptions: ["Accept (Payback < 2.5 years)", "Reject (Payback > 2.5 years)"],
        correctDecision: 0,
        nudge: "Sum inflows year by year: Y1 = €6,000; Y1+Y2 = €13,000. Only €2,000 remains to be recovered out of Year 3's €8,000!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "(€15,000)", kind: "out" },
          { t: "1", cf: "+€6,000", kind: "in", sub: "Remaining: €9,000" },
          { t: "2", cf: "+€7,000", kind: "in", sub: "Remaining: €2,000" },
          { t: "3", cf: "+€8,000", kind: "in", sub: "2,000 / 8,000 = 0.25 yr" }
        ]
      },
      steps: [
        {
          title: "1. Accumulate cash flows until just before full recovery",
          formulaHtml: `<span class="math-expr">Payback = Full Years + <span class="frac"><span class="num">Unrecovered Cost</span><span class="den">Next Year's Cash Flow</span></span></span>`,
          workHtml: `
            <div class="work-line">End of Year 1: €6,000 recovered (€9,000 left)</div>
            <div class="work-line">End of Year 2: €6,000 + €7,000 = €13,000 recovered (<strong>€2,000 left</strong>)</div>`
        },
        {
          title: "2. Calculate fractional year & cross-check with NPV",
          formulaHtml: `<span class="math-expr">Payback = 2 + <span class="frac"><span class="num">&euro;2,000</span><span class="den">&euro;8,000</span></span> = <strong>2.25 years</strong> (2 yrs, 3 months)</span>`,
          workHtml: `<div class="work-line">2.25 yrs &le; 2.5-yr cutoff &rarr; <strong>Accept</strong>. (NPV check at 10%: &minus;15,000 + 5,454.55 + 5,785.12 + 6,010.52 = <strong>+&euro;2,250.19</strong>, confirming acceptance!)</div>`
        }
      ],
      finalResult: { value: "2.25 years (2 yrs, 3 mos)", decision: "Accept (meets 2.5-yr cutoff & NPV > 0)" },
      insight: "This result means it will take 2.25 years (2 years and 3 months) to recover the €15,000 initial cost, passing the 2.5-year cutoff — and the positive NPV of +€2,250.19 confirms the project genuinely creates value."
    },

    {
      id: "ac-r-6",
      cat: "payback",
      badge: "Part II · Section 8.3",
      priority: true,
      title: "Discounted Payback Period (Fixing TVM)",
      prompt: "A project costs €10,000 today and pays €4,000 at the end of each year for 4 years (Years 1–4). The cost of capital is 10%. While simple payback is 2.50 years, calculate the DISCOUNTED payback period (in years).",
      input: {
        label: "Discounted Payback Period (years)",
        prefix: "",
        suffix: "years",
        placeholder: "e.g. 3.02",
        answer: 3.02,
        tolerance: 0.05,
        nudge: "First discount each €4,000 cash flow at 10% (Y1 €3,636.36, Y2 €3,305.79, Y3 €3,005.26, Y4 €2,732.05), then find when the cumulative PV reaches €10,000!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "(€10,000)", kind: "out" },
          { t: "1", cf: "PV €3,636.36", kind: "in", sub: "Cum: €3,636.36" },
          { t: "2", cf: "PV €3,305.79", kind: "in", sub: "Cum: €6,942.15" },
          { t: "3", cf: "PV €3,005.26", kind: "in", sub: "Cum: €9,947.41" },
          { t: "4", cf: "PV €2,732.05", kind: "in", sub: "Recovers €52.59!" }
        ],
        note: "Discounted payback fixes TVM, so it is ALWAYS longer than simple payback (3.02 yrs vs 2.50 yrs) — yet it STILL ignores cash flows after payback!"
      },
      steps: [
        {
          title: "1. Discount each cash flow to Date 0 at 10%",
          formulaHtml: `<span class="math-expr">PV<sub>t</sub> = <span class="frac"><span class="num">&euro;4,000</span><span class="den">(1.10)<sup>t</sup></span></span></span>`,
          workHtml: `
            <div class="work-line">Y1: €3,636.36 &middot; Y2: €3,305.79 &middot; Y3: €3,005.26 &rarr; 3-yr cumulative PV = <strong>€9,947.41</strong></div>
            <div class="work-line">Remaining PV still needed at start of Year 4 = €10,000 &minus; €9,947.41 = <strong>€52.59</strong></div>`
        },
        {
          title: "2. Divide remaining PV by Year 4's discounted cash flow",
          formulaHtml: `<span class="math-expr">Discounted Payback = 3 + <span class="frac"><span class="num">&euro;52.59</span><span class="den">&euro;2,732.05</span></span> = <strong>3.02 years</strong></span>`,
          workHtml: `<div class="work-line">Note: Any project that pays back on a discounted basis before its end automatically has NPV &gt; 0 (here NPV = +€2,679.46).</div>`
        }
      ],
      finalResult: { value: "3.02 years", decision: "Longer than 2.50-yr simple payback; NPV = +€2,679.46" },
      insight: "This result means once you account for the 10% time value of money, it takes 3.02 years (not 2.50 years) to truly break even in present-value terms — though discounted payback still suffers from ignoring cash flows after cutoff and using an arbitrary cutoff."
    },

    {
      id: "ac-r-7",
      cat: "payback",
      badge: "Part II · Example 8.2a",
      priority: true,
      title: "Project A vs Project B (Why Payback Fails Badly)",
      prompt: "Two mutually exclusive projects both cost $10,000 today. Project A pays $1,000 (Y1), $1,000 (Y2), $8,000 (Y3), and $1,000,000 (Y4). Project B pays $5,000 every year for Years 1–4. Which project does the Payback Rule pick — and why is that a major mistake?",
      choices: [
        { text: "Payback picks Project B (2 yrs vs 3 yrs) — a mistake because it ignores Project A's $1,000,000 Year-4 cash flow", correct: true },
        { text: "Payback picks Project A (2 yrs vs 3 yrs) — correctly capturing the Year-4 payoff", correct: false },
        { text: "Payback ranks both projects equally because both cost $10,000 today", correct: false },
        { text: "Payback picks Project B — and NPV agrees because earlier cash flows always win", correct: false }
      ],
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($10k) both", kind: "out" },
          { t: "1", cf: "A: $1k | B: $5k", kind: "in" },
          { t: "2", cf: "A: $1k | B: $5k ✓", kind: "in", sub: "B pays back!" },
          { t: "3", cf: "A: $8k ✓ | B: $5k", kind: "in", sub: "A pays back" },
          { t: "4", cf: "A: $1,000,000! | B: $5k", kind: "in", sub: "Payback blind spot" }
        ]
      },
      steps: [
        {
          title: "1. Compute both payback periods",
          formulaHtml: `<span class="math-expr">Payback(A) = 3 yrs ($1k+$1k+$8k = $10k) &nbsp;|&nbsp; Payback(B) = 2 yrs ($5k+$5k = $10k)</span>`,
          workHtml: `<div class="work-line">Because 2 years &lt; 3 years, the Payback Rule blindly selects <strong>Project B</strong>.</div>`
        },
        {
          title: "2. Expose Payback's fatal flaw",
          formulaHtml: `<span class="math-expr">Payback ignores ALL cash flows after the payback point!</span>`,
          workHtml: `<div class="work-line">Project A generates <strong>$1,000,000</strong> in Year 4, giving it a vastly higher NPV at any realistic discount rate.</div>`
        }
      ],
      finalResult: { value: "Payback picks B (2 yrs vs 3 yrs)", decision: "Huge mistake — choose Project A via NPV" },
      insight: "This result means the payback rule can reject enormously profitable long-term projects because it completely ignores all cash flows occurring after the initial cost is recovered."
    },

    {
      id: "ac-r-8",
      cat: "mutually-exclusive",
      badge: "Part II · Example 8.3",
      priority: true,
      title: "Commercial Land: Choosing Among 4 Mutually Exclusive Projects",
      prompt: "You own commercial land with 4 mutually exclusive options (operating forever): (1) Sell Land today for $220,000; (2) Bar: cost $400k, CF₁ = $60k, g = 3.5%, r = 12%; (3) Coffee Shop: cost $200k, CF₁ = $40k, g = 3%, r = 10%; (4) Apparel Store: cost $500k, CF₁ = $75k, g = 3%, r = 13%. What is the NPV of the winning option, and which should you build?",
      input: {
        label: "Highest NPV among the 4 options ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 371429",
        answer: 371428.57,
        tolerance: 50,
        acceptValues: [371429, 371428.57, 371428],
        decisionPrompt: "Which mutually exclusive alternative maximises firm value?",
        decisionOptions: ["Coffee Shop", "Bar", "Apparel Store", "Sell the Land"],
        correctDecision: 0,
        nudge: "For each business operating forever, use NPV = [CF₁ / (r − g)] − Initial Investment, then pick the highest NPV!"
      },
      timeline: {
        unit: "Compare at t = 0",
        ticks: [
          { t: "Sell", cf: "$220,000", kind: "in" },
          { t: "Bar", cf: "$305,882", kind: "in" },
          { t: "Coffee Shop", cf: "$371,429 ★", kind: "target", sub: "Highest NPV!" },
          { t: "Apparel", cf: "$250,000", kind: "in" }
        ]
      },
      steps: [
        {
          title: "1. Compute NPV of each growing-perpetuity business",
          formulaHtml: `<span class="math-expr">NPV = <span class="frac"><span class="num">CF<sub>1</sub></span><span class="den">r &minus; g</span></span> &minus; Initial Investment</span>`,
          workHtml: `
            <div class="work-line"><strong>Sell Land:</strong> NPV = $220,000</div>
            <div class="work-line"><strong>Bar:</strong> $60,000 / (0.12 &minus; 0.035) &minus; $400,000 = $705,882 &minus; $400,000 = <strong>$305,882</strong></div>
            <div class="work-line"><strong>Coffee Shop:</strong> $40,000 / (0.10 &minus; 0.03) &minus; $200,000 = $571,429 &minus; $200,000 = <strong>$371,429</strong></div>
            <div class="work-line"><strong>Apparel Store:</strong> $75,000 / (0.13 &minus; 0.03) &minus; $500,000 = $750,000 &minus; $500,000 = <strong>$250,000</strong></div>`
        },
        {
          title: "2. Apply Mutually Exclusive NPV Rule",
          formulaHtml: `<span class="math-expr">Pick the single option with the highest positive NPV: <strong>Coffee Shop ($371,429)</strong></span>`,
          workHtml: `<div class="work-line">Lower startup outlay ($200k) and lower risk/cost of capital (10%) give the Coffee Shop the biggest net value creation.</div>`
        }
      ],
      finalResult: { value: "$371,429", decision: "Build the Coffee Shop" },
      insight: "This result means building the Coffee Shop creates $371,429 of net value today — beating the next-best option (the Bar) by $65,546 and outperforming an outright land sale by $151,429."
    },

    {
      id: "ac-r-9",
      cat: "mutually-exclusive",
      badge: "Part II · Example 8.3a",
      priority: true,
      title: "Commercial Land Variation (Bike Shop vs Bakery)",
      prompt: "Another commercial land decision (all perpetual businesses): (1) Sell Land today for $600,000; (2) Laundromat: cost $200k, CF₁ = $35k, g = 2%, r = 7%; (3) Bakery: cost $750k, CF₁ = $45k, g = 3.5%, r = 6.5%; (4) Bike Shop: cost $800k, CF₁ = $40k, g = 4.5%, r = 7%. What is the highest NPV, and which option wins?",
      input: {
        label: "Winning NPV ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 800000",
        answer: 800000,
        tolerance: 10,
        decisionPrompt: "Winning mutually exclusive choice:",
        decisionOptions: ["Bike Shop", "Bakery", "Sell Land", "Laundromat"],
        correctDecision: 0,
        nudge: "Calculate [CF₁ / (r − g)] − Cost for Laundromat, Bakery, and Bike Shop, and compare with $600,000!"
      },
      timeline: {
        unit: "Compare at t = 0",
        ticks: [
          { t: "Sell", cf: "$600,000", kind: "in" },
          { t: "Laundromat", cf: "$500,000", kind: "in" },
          { t: "Bakery", cf: "$750,000", kind: "in" },
          { t: "Bike Shop", cf: "$800,000 ★", kind: "target" }
        ]
      },
      steps: [
        {
          title: "1. Calculate all four NPVs",
          formulaHtml: `<span class="math-expr">NPV = <span class="frac"><span class="num">CF<sub>1</sub></span><span class="den">r &minus; g</span></span> &minus; Cost</span>`,
          workHtml: `
            <div class="work-line"><strong>Sell Land:</strong> $600,000</div>
            <div class="work-line"><strong>Laundromat:</strong> $35,000 / (0.07 &minus; 0.02) &minus; $200,000 = $700k &minus; $200k = <strong>$500,000</strong></div>
            <div class="work-line"><strong>Bakery:</strong> $45,000 / (0.065 &minus; 0.035) &minus; $750,000 = $1,500k &minus; $750k = <strong>$750,000</strong></div>
            <div class="work-line"><strong>Bike Shop:</strong> $40,000 / (0.07 &minus; 0.045) &minus; $800,000 = $1,600k &minus; $800k = <strong>$800,000</strong></div>`
        },
        {
          title: "2. Choose highest NPV",
          formulaHtml: `<span class="math-expr">Winner: <strong>Bike Shop ($800,000)</strong></span>`,
          workHtml: `<div class="work-line">Even with the highest initial outlay ($800k), its strong 4.5% growth rate yields the largest net wealth gain.</div>`
        }
      ],
      finalResult: { value: "$800,000", decision: "Build the Bike Shop" },
      insight: "This result means opening the Bike Shop adds $800,000 in value today — $50,000 more than the Bakery and $200,000 more than selling the land — proving higher upfront cost is justified when net value created is larger."
    },

    {
      id: "ac-r-10",
      cat: "traps",
      badge: "Part II · Section 8.3 (IRR Pitfall)",
      priority: true,
      title: "Evan Cole's Delayed Investment (Why IRR Reverses)",
      prompt: "Evan is offered two mutually exclusive deals (cost of capital = 10%): Option A pays $1,000,000 upfront today (t = 0); Option B pays $500,000 at the end of Years 1, 2, and 3. Taking Option A instead of B creates incremental cash flows of +$1,000,000 today and −$500,000 in Years 1–3 (IRR is given as 23.38%). Calculate the NPV of choosing Option A over Option B.",
      input: {
        label: "NPV of choosing Option A over B ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. -243426",
        answer: -243426,
        tolerance: 20,
        decisionPrompt: "Despite IRR (23.38%) > 10%, which deal should Evan take?",
        decisionOptions: ["Option A ($1M upfront)", "Option B ($500k/yr for 3 yrs)"],
        correctDecision: 1,
        nudge: "Compute NPV = +1,000,000 − PV of a 3-year ordinary annuity of $500,000 at 10%. Notice inflows come BEFORE outflows!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "+$1,000,000", kind: "in", sub: "Inflow FIRST!" },
          { t: "1", cf: "($500,000)", kind: "out" },
          { t: "2", cf: "($500,000)", kind: "out" },
          { t: "3", cf: "($500,000)", kind: "out" }
        ],
        note: "When cash INFLOW comes BEFORE outflows (like borrowing), the IRR rule REVERSES — always check NPV!"
      },
      steps: [
        {
          title: "1. Find the PV of the foregone $500,000/yr annuity at 10%",
          formulaHtml: `<span class="math-expr">PV(B) = $500,000 &times; <span class="frac"><span class="num">1</span><span class="den">0.10</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">1.10<sup>3</sup></span></span>)</span> = <strong>$1,243,426</strong></span>`,
          workHtml: `<div class="work-line">Option B is worth $1,243,426 in today's dollars.</div>`
        },
        {
          title: "2. Compute NPV of taking A over B",
          formulaHtml: `<span class="math-expr">NPV = +$1,000,000 &minus; $1,243,426 = <strong>&minus;$243,426</strong></span>`,
          workHtml: `<div class="work-line">Negative NPV &rarr; <strong>Reject Option A and choose Option B!</strong> Taking A is equivalent to borrowing at 23.38% when the market rate is only 10%.</div>`
        }
      ],
      finalResult: { value: "−$243,426", decision: "Choose Option B (Reject A)" },
      insight: "This result means taking the $1M upfront destroys $243,426 of value compared to the $500k/yr deal — showing why blindly applying 'IRR > r' fails whenever inflows arrive before outflows."
    },

    {
      id: "ac-r-11",
      cat: "traps",
      badge: "Part II · Section 8.4 (Scale)",
      priority: true,
      title: "Maria's Scale Conflict (Boyfriend's Business vs 10 Drones)",
      prompt: "Maria has a 12% cost of capital and two 3-year mutually exclusive investments: Boyfriend's Business costs $10,000 today and pays $6,000/yr for 3 years (IRR = 36.3%, NPV = $4,411). A 10-Drone Delivery Service costs $50,000 today and pays $25,000/yr for 3 years (IRR = 23.4%). Calculate the NPV of the 10-Drone Service and decide which Maria should pick.",
      input: {
        label: "NPV of 10-Drone Service ($)",
        prefix: "$",
        suffix: "",
        placeholder: "e.g. 10046",
        answer: 10045.78,
        tolerance: 15,
        acceptValues: [10046, 10045.78],
        decisionPrompt: "Which project should Maria pick at r = 12%?",
        decisionOptions: ["10-Drone Delivery Service (higher NPV)", "Boyfriend's Business (higher IRR 36.3%)"],
        correctDecision: 0,
        nudge: "Compute NPV = −$50,000 + ($25,000 / 0.12) × (1 − 1 / 1.12³), then compare directly to $4,411!"
      },
      timeline: {
        unit: "Year",
        ticks: [
          { t: "0", cf: "($50,000)", kind: "out", sub: "5× larger scale" },
          { t: "1", cf: "+$25,000", kind: "in" },
          { t: "2", cf: "+$25,000", kind: "in" },
          { t: "3", cf: "+$25,000", kind: "in" }
        ],
        note: "IRR is unaffected by project scale (2 drones and 10 drones BOTH have IRR = 23.4%), whereas NPV scales up 5×!"
      },
      steps: [
        {
          title: "1. Compute PV of 10-Drone inflows at 12%",
          formulaHtml: `<span class="math-expr">PV = $25,000 &times; <span class="frac"><span class="num">1</span><span class="den">0.12</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">1.12<sup>3</sup></span></span>)</span> = <strong>$60,045.78</strong></span>`,
          workHtml: `<div class="work-line">3-year annuity factor at 12% = 2.401831.</div>`
        },
        {
          title: "2. Subtract $50,000 cost & compare NPVs",
          formulaHtml: `<span class="math-expr">NPV(10-Drone) = $60,045.78 &minus; $50,000 = <strong>+$10,045.78</strong> (&approx; $10,046)</span>`,
          workHtml: `<div class="work-line">$10,046 &gt; $4,411 &rarr; <strong>Choose the 10-Drone Service!</strong> Even though 36.3% &gt; 23.4%, a smaller percentage return on a 5&times; larger project creates far more dollar wealth.</div>`
        }
      ],
      finalResult: { value: "+$10,046", decision: "Choose 10-Drone Delivery Service" },
      insight: "This result means the 10-Drone business creates $10,046 of value today — $5,635 more than the smaller project — proving that IRR fails on mutually exclusive projects of different scale because you spend dollars, not percentages."
    },

    {
      id: "ac-r-12",
      cat: "traps",
      badge: "Part II · Section 8.4 (Timing)",
      priority: true,
      title: "Why NPV Beats Payback & IRR When Maximising Firm Value",
      prompt: "On the Final Exam Prep Sheet: suppose an exam sub-question asks you to explain why the NPV rule is the most appropriate decision-making tool when the objective is to maximise firm value (compared to Payback and IRR). Which explanation captures ALL key reasons accurately?",
      choices: [
        {
          text: "NPV directly measures net dollar value added today using all cash flows and the time value of money; Payback ignores TVM and post-cutoff cash flows with an arbitrary cutoff, while IRR fails on delayed inflows, multiple sign changes, and mutually exclusive scale/timing differences.",
          correct: true
        },
        {
          text: "NPV is faster to calculate than Payback and never requires estimating a discount rate.",
          correct: false
        },
        {
          text: "NPV always gives the exact same ranking as IRR and Payback, so it is just a matter of preference.",
          correct: false
        },
        {
          text: "NPV ignores long-term cash flows beyond the payback cutoff to protect short-term liquidity.",
          correct: false
        }
      ],
      steps: [
        {
          title: "1. Direct link to firm value (Valuation Principle)",
          formulaHtml: `<span class="math-expr">NPV = PV(Benefits) &minus; PV(Costs) = &Delta; Firm Value Today</span>`,
          workHtml: `<div class="work-line">NPV incorporates <strong>every</strong> cash flow, respects the <strong>time value of money</strong> via the risk-appropriate cost of capital, and measures exact value added in currency today.</div>`
        },
        {
          title: "2. Contrast concisely with Payback & IRR",
          formulaHtml: `<span class="math-expr">Payback: 3 flaws &nbsp;|&nbsp; IRR: fails on non-conventional &amp; mutually exclusive projects</span>`,
          workHtml: `
            <div class="work-line"><strong>Payback</strong> ignores TVM, ignores post-cutoff cash flows, and uses an arbitrary cutoff (Discounted Payback fixes only TVM).</div>
            <div class="work-line"><strong>IRR</strong> breaks down when inflows precede outflows, when sign changes create multiple IRRs, or when mutually exclusive projects differ in scale or timing.</div>`
        }
      ],
      finalResult: { value: "NPV = Gold-Standard Benchmark", decision: "Always rely on NPV when rules conflict" },
      insight: "This result means NPV is the only rule that directly measures how much shareholder wealth a decision creates today; in the exam, keep this explanation concise (3–4 bullet points) and always cite NPV as the tie-breaker."
    }
  ],

  /* ========================================================================
     3. PART III — CAPITAL BUDGETING & INCREMENTAL CASH FLOWS (8 Conceptual)
     (Matches Exam Prep Sheet + Notes p. 69: conceptual understanding, no heavy calc)
     ======================================================================== */
  cb: [
    {
      id: "ac-cb-1",
      cat: "process",
      badge: "Part III · Section 9.1",
      priority: true,
      title: "The Three Stages of Project Cash Flows",
      prompt: "In the capital budgeting process (Figure 9.1), a typical investment project has three cash-flow stages: Initial Outlay, Ongoing Cash Flows, and Terminal Cash Flows. Where does the RECOVERY (decrease) of Net Working Capital belong?",
      choices: [
        { text: "Terminal Cash Flows (Ending stage) — cash tied up in inventory and receivables is freed back up as a cash inflow", correct: true },
        { text: "Initial Outlay (Start stage) — alongside purchasing new equipment", correct: false },
        { text: "Nowhere — Net Working Capital never affects cash flows", correct: false },
        { text: "Ongoing Cash Flows only — recorded as annual depreciation expense", correct: false }
      ],
      steps: [
        {
          title: "1. Recall the 3 Stages of a Typical Project (Fig. 9.1)",
          formulaHtml: `<span class="math-expr">Start (Initial Outlay) &rarr; Ongoing Operations &rarr; Ending (Terminal CFs)</span>`,
          workHtml: `
            <div class="work-line"><strong>1. Initial Outlay:</strong> Purchase equipment (CapEx), initial development costs, <em>increase</em> in NWC (outflow).</div>
            <div class="work-line"><strong>2. Ongoing CFs:</strong> Incremental revenues, incremental costs, taxes, ongoing &Delta;NWC.</div>
            <div class="work-line"><strong>3. Terminal CFs:</strong> Asset sale (net of tax), shutdown costs, <strong>decrease/recovery of NWC (inflow)</strong>.</div>`
        }
      ],
      finalResult: { value: "Terminal Cash Flows (Ending)", decision: "Recovery of NWC is a cash inflow at project end" },
      insight: "This result means money tied up in inventories and customer receivables during a project isn't lost forever — it flows back into the firm as a positive terminal cash inflow when the project winds down."
    },

    {
      id: "ac-cb-2",
      cat: "incremental",
      badge: "Part III · Section 9.2",
      priority: true,
      title: "Why Incremental Cash Flows (Not Total Firm Cash Flows)?",
      prompt: "Your handwritten notes emphasize 'NOT total' when forecasting project revenues and costs. What does identifying incremental cash flows mean in capital budgeting?",
      choices: [
        { text: "Measuring ONLY the additional cash inflows and outflows caused specifically by undertaking the project (the firm WITH the project minus the firm WITHOUT it)", correct: true },
        { text: "Adding up the company's entire existing revenues and total overhead expenses across all divisions", correct: false },
        { text: "Using last year's historical accounting profit as the forecast for every future year", correct: false },
        { text: "Counting only positive revenues while ignoring changes in costs, taxes, and working capital", correct: false }
      ],
      steps: [
        {
          title: "1. Core Incremental Principle",
          formulaHtml: `<span class="math-expr">Incremental CF = CF(Firm WITH Project) &minus; CF(Firm WITHOUT Project)</span>`,
          workHtml: `<div class="work-line">Only cash flows that <strong>change</strong> as a direct result of saying 'yes' to the project belong in the analysis. Also remember 3 realism factors from slides: new products start with lower sales, prices/costs change over time, and competition erodes profit margins.</div>`
        }
      ],
      finalResult: { value: "WITH Project − WITHOUT Project", decision: "Measure only what changes" },
      insight: "This result means a capital budgeting decision must isolate the exact cash impact caused by the project itself — including existing firm revenues or unchanged overhead would distort the project's true value."
    },

    {
      id: "ac-cb-3",
      cat: "incremental",
      badge: "Part III · Section 9.2",
      priority: true,
      title: "Operating Expenses vs Capital Expenditures (CapEx)",
      prompt: "A firm spends €50,000 on plant redesign/wages today and €1,020,000 buying new factory machinery with a 5-year depreciable life. How are these two items treated differently in capital budgeting?",
      choices: [
        { text: "Redesign/wages are Operating Expenses (expensed immediately for tax); the €1.02M machinery is CapEx (cash outflow at Year 0, depreciated straight-line over 5 years on the income statement)", correct: true },
        { text: "Both are expensed in full on the Year 0 income statement and neither is depreciated", correct: false },
        { text: "Both are ignored in Free Cash Flow because they are accounting entries", correct: false },
        { text: "Machinery is never recorded as a cash outflow at Year 0; only annual depreciation is a cash outflow", correct: false }
      ],
      steps: [
        {
          title: "1. Contrast Operating Expenses vs CapEx",
          formulaHtml: `<span class="math-expr">Straight-Line Depr = <span class="frac"><span class="num">Purchase Cost</span><span class="den">Depreciable Life</span></span> = <span class="frac"><span class="num">&euro;1,020,000</span><span class="den">5</span></span> = &euro;204,000/yr</span>`,
          workHtml: `
            <div class="work-line"><strong>Operating Expenses</strong> (rent, wages, utilities, redesign): normal business costs expensed immediately.</div>
            <div class="work-line"><strong>Capital Expenditure (CapEx)</strong> (machinery, equipment, buildings): actual cash leaves at purchase (Year 0), while accounting cost is spread via depreciation.</div>`
        }
      ],
      finalResult: { value: "OpEx = immediate; CapEx = Y0 cash + depreciated", decision: "Keep cash timing vs tax timing distinct" },
      insight: "This result means the €1.02M leaves the bank immediately at Year 0 as CapEx, while its €204,000 annual depreciation is a non-cash accounting entry that only matters because it lowers annual taxes."
    },

    {
      id: "ac-cb-4",
      cat: "incremental",
      badge: "Part III · Section 9.2",
      priority: true,
      title: "Why Interest Expense Is Excluded (Unlevered Net Income)",
      prompt: "Suppose a company plans to borrow €5 million from a bank to finance a new project, paying €300,000 per year in interest. Should that €300,000 interest expense be subtracted when calculating the project's incremental earnings and Free Cash Flow?",
      choices: [
        { text: "No — interest is part of the FINANCING decision, NOT the investment decision; evaluate the project on its own using Unlevered Net Income", correct: true },
        { text: "Yes — interest must always be subtracted from EBIT before computing project Free Cash Flow", correct: false },
        { text: "Yes, but only in the final year of the project", correct: false },
        { text: "Only if the interest rate exceeds the inflation rate", correct: false }
      ],
      steps: [
        {
          title: "1. Separate Investment Decisions from Financing Decisions",
          formulaHtml: `<span class="math-expr">Unlevered Net Income = (Rev &minus; Costs &minus; Depr) &times; (1 &minus; &tau;)</span>`,
          workHtml: `<div class="work-line">Your notes (p. 13): <em>'interest is NOT included due to being part of a financing decision, NOT investment.'</em> Financing effects are captured separately (e.g., via the cost of capital), so including interest in cash flows would double-count financing!</div>`
        }
      ],
      finalResult: { value: "Exclude Interest Expense", decision: "Use Unlevered Net Income" },
      insight: "This result means a bad investment project never becomes good simply because you change how you borrow for it — excluding interest lets you judge the project purely on its own economic merits."
    },

    {
      id: "ac-cb-5",
      cat: "fcf",
      badge: "Part III · Section 9.3 (Table 9.1)",
      priority: true,
      title: "Why Earnings ≠ Free Cash Flow & The Depreciation Tax Shield",
      prompt: "A project generates $1,000,000 in gross profit, has $200,000 in depreciation, and faces a 20% marginal tax rate (no CapEx or ΔNWC this year). Why is Free Cash Flow $840,000 instead of $800,000 (the after-tax profit if you ignored depreciation)?",
      choices: [
        { text: "Deducting $200,000 depreciation lowers taxable EBIT to $800,000, saving $40,000 in taxes (20% × $200,000 = Depreciation Tax Shield), and then non-cash depreciation is added back!", correct: true },
        { text: "Because depreciation is an extra $40,000 cash payment received from customers", correct: false },
        { text: "Because accounting earnings and Free Cash Flow are always identical", correct: false },
        { text: "Because the firm pays 0% tax whenever it owns depreciable equipment", correct: false }
      ],
      steps: [
        {
          title: "1. Compare Correct vs Incorrect FCF (Table 9.1)",
          formulaHtml: `<span class="math-expr">Depreciation Tax Shield = &tau; &times; Depreciation = 0.20 &times; $200,000 = <strong>+$40,000</strong></span>`,
          workHtml: `
            <div class="work-line"><strong>Correct:</strong> EBIT = $1,000k &minus; $200k = $800k &rarr; Tax (20%) = &minus;$160k &rarr; Earnings = $640k &rarr; +$200k Depr = <strong>$840,000 FCF</strong>.</div>
            <div class="work-line"><strong>Alternative Eq. 9.7:</strong> $1,000k &times; (1 &minus; 0.20) + (0.20 &times; $200k) = $800k + $40k = <strong>$840,000</strong>!</div>`
        }
      ],
      finalResult: { value: "$840,000 FCF (+$40,000 tax shield)", decision: "Deduct Depr for tax, then ADD IT BACK" },
      insight: "This result means non-cash depreciation still creates $40,000 of real cash value this year by shielding $200,000 of profit from the 20% corporate tax bill."
    },

    {
      id: "ac-cb-6",
      cat: "fcf",
      badge: "Part III · Section 9.2 (Ex. 9.2)",
      priority: true,
      title: "Taxes on Negative EBIT (Tax Credit)",
      prompt: "Kellogg Company earns $460 million in pre-tax profit across its other divisions (tax rate = 25%). A new pastry launch has a Year-1 operating loss (negative EBIT) of −$20 million. What is the incremental tax effect of this −$20 million loss?",
      choices: [
        { text: "A $5 million tax savings (negative tax bill of −$5M), because the −$20M loss offsets taxable profit elsewhere in the firm", correct: true },
        { text: "$0 tax effect — negative EBIT never changes a profitable firm's tax bill", correct: false },
        { text: "An extra $5 million tax outflow paid to the government", correct: false },
        { text: "A $20 million cash refund from the government", correct: false }
      ],
      steps: [
        {
          title: "1. Compare firm-wide taxes WITH vs WITHOUT the project",
          formulaHtml: `<span class="math-expr">Incremental Tax = &minus;$20M &times; 25% = <strong>&minus;$5 million</strong> (tax savings!)</span>`,
          workHtml: `
            <div class="work-line">Taxes without project: $460M &times; 25% = $115M.</div>
            <div class="work-line">Taxes with project: ($460M &minus; $20M) &times; 25% = $110M &rarr; firm saves <strong>$5 million</strong> in cash taxes!</div>`
        }
      ],
      finalResult: { value: "+$5 million tax savings", decision: "Negative EBIT reduces firm-wide taxes" },
      insight: "This result means the −$20M launch loss only reduces Kellogg's after-tax earnings by $15M (not $20M), because the loss shelters $20M of other profits and cuts the company's total tax bill by $5M."
    },

    {
      id: "ac-cb-7",
      cat: "fcf",
      badge: "Part III · Section 9.3",
      priority: true,
      title: "Net Working Capital (NWC) Cash Flow Sign Rule",
      prompt: "To launch a new product, a firm must increase Net Working Capital (Inventory + Receivables − Payables) from €0 to €20,000 in Year 0, hold it at €20,000 during Years 1–2, and liquidate it back to €0 at Year 3. What are the cash flow effects from ΔNWC?",
      choices: [
        { text: "Year 0: −€20,000 outflow · Years 1–2: €0 · Year 3: +€20,000 inflow", correct: true },
        { text: "Year 0: +€20,000 inflow · Years 1–2: +€20,000 each · Year 3: €0", correct: false },
        { text: "Year 0: −€20,000 · Year 1: −€20,000 · Year 2: −€20,000 · Year 3: €0", correct: false },
        { text: "€0 in all years because NWC is a balance-sheet item", correct: false }
      ],
      steps: [
        {
          title: "1. Apply ΔNWC = NWCₜ − NWCₜ₋₁ and Cash Flow = −ΔNWC",
          formulaHtml: `<span class="math-expr">Cash Flow from NWC = &minus;&Delta;NWC<sub>t</sub> = &minus;(NWC<sub>t</sub> &minus; NWC<sub>t&minus;1</sub>)</span>`,
          workHtml: `
            <div class="work-line"><strong>Year 0:</strong> &Delta;NWC = +20,000 &rArr; Cash Flow = <strong>&minus;&euro;20,000</strong> (cash tied up in stock/credit).</div>
            <div class="work-line"><strong>Years 1–2:</strong> &Delta;NWC = 20,000 &minus; 20,000 = 0 &rArr; Cash Flow = <strong>&euro;0</strong>.</div>
            <div class="work-line"><strong>Year 3:</strong> &Delta;NWC = 0 &minus; 20,000 = &minus;20,000 &rArr; Cash Flow = <strong>+&euro;20,000</strong> (cash released!).</div>`
        }
      ],
      finalResult: { value: "Y0: −€20k · Y1–2: €0 · Y3: +€20k", decision: "Increase in NWC = Outflow; Decrease = Inflow" },
      insight: "This result means only CHANGES in Net Working Capital affect cash flow — building up €20,000 of inventory/receivables consumes cash today, while winding the project down releases that €20,000 back at Year 3."
    },

    {
      id: "ac-cb-8",
      cat: "incremental",
      badge: "Part III · Core Exam Synthesis",
      priority: true,
      title: "Spot the True Incremental Cash Flows (Include vs Ignore)",
      prompt: "A firm is deciding today whether to launch a new product. Which of the following items should be EXCLUDED (ignored) when identifying the project's incremental free cash flows?",
      choices: [
        { text: "€10,000 already paid last year for market research/planning permission (sunk cost) AND annual interest paid on a bank loan (financing cost)", correct: true },
        { text: "The cost of purchasing new machinery required for the factory extension (CapEx)", correct: false },
        { text: "Additional inventory and accounts receivable needed to launch production (+ΔNWC)", correct: false },
        { text: "The annual depreciation tax shield (Tax Rate × Depreciation) on the new equipment", correct: false }
      ],
      steps: [
        {
          title: "1. Filter every item through the Incremental Cash Flow test",
          formulaHtml: `<span class="math-expr">Include: CapEx, &Delta;NWC, Tax Shield, Opportunity Costs &nbsp;|&nbsp; Exclude: Sunk Costs &amp; Interest</span>`,
          workHtml: `
            <div class="work-line"><strong>Exclude Sunk Costs:</strong> Past R&amp;D or fees already spent cannot be recovered regardless of today's decision.</div>
            <div class="work-line"><strong>Exclude Interest Expense:</strong> Financing costs are separate from investment cash flows (Unlevered Net Income).</div>`
        }
      ],
      finalResult: { value: "Exclude Sunk Costs & Financing Interest", decision: "Keep only true incremental CFs" },
      insight: "This result means disciplined capital budgeting ignores money already spent (sunk costs) and financing interest, focusing strictly on the future cash flows that actually change because of today's decision."
    }
  ],

  /* ========================================================================
     4. EXAM MIX — OFFICIAL SAMPLE MCQ (15 Qs) + SLIDE QUIZZES (9 Qs)
     ======================================================================== */
  mcq: [
    {
      id: "mcq-1",
      source: "Sample MCQ Q1",
      topic: "Part IA · TVM",
      q: "Why is a euro received today generally worth more than a euro received one year from today, assuming a positive interest rate?",
      options: [
        "A euro received today can be invested to earn a return.",
        "A euro received in the future cannot be spent.",
        "Inflation must always be zero today.",
        "Future cash flows have no financial value."
      ],
      answer: 0,
      formula: "FV = C × (1 + r) > C whenever r > 0",
      insight: "Money in hand today can be invested immediately to earn interest, making it strictly more valuable than receiving the same nominal amount a year later."
    },
    {
      id: "mcq-2",
      source: "Sample MCQ Q2",
      topic: "Part IA · Timelines",
      q: "On a standard cash-flow timeline, what does date 0 represent?",
      options: [
        "The end of the first year.",
        "The beginning of the second year.",
        "Today, the beginning of the first period.",
        "The date on which the final cash flow is received."
      ],
      answer: 2,
      formula: "Date 0 = Today (Start of Year 1) · Date 1 = End of Year 1",
      insight: "Knowing that Date 0 is today and Date 1 is the end of Period 1 prevents the #1 exam mistake of miscounting discounting exponents."
    },
    {
      id: "mcq-3",
      source: "Sample MCQ Q3",
      topic: "Part IA · Compounding",
      q: "You deposit €1,500 today in an account paying 4% interest per year, compounded annually. How much will be in the account after two years?",
      options: ["€1,560.00", "€1,620.00", "€1,622.40", "€1,650.00"],
      answer: 2,
      formula: "FV = €1,500 × (1.04)² = €1,622.40",
      insight: "You earn €120 in simple interest plus an extra €2.40 in interest-on-interest during Year 2, growing your balance to €1,622.40."
    },
    {
      id: "mcq-4",
      source: "Sample MCQ Q4",
      topic: "Part IA · Discounting",
      q: "What is the present value of €2,420 to be received in two years if the annual discount rate is 10%?",
      options: ["€2,000.00", "€2,200.00", "€2,420.00", "€2,662.00"],
      answer: 0,
      formula: "PV = €2,420 / (1.10)² = €2,420 / 1.21 = €2,000.00",
      insight: "Investing €2,000 today at 10% compounded annually grows to exactly €2,420 in two years, so both amounts have identical economic value."
    },
    {
      id: "mcq-5",
      source: "Sample MCQ Q5",
      topic: "Part IA · Timing",
      q: "Two investments have the same total amount of positive cash flows, but one pays more of its cash flows earlier. With a positive discount rate, which statement is generally correct?",
      options: [
        "The investments must have the same present value.",
        "The investment with earlier cash flows generally has the higher present value.",
        "The investment with later cash flows always has the higher present value.",
        "Timing does not affect present value."
      ],
      answer: 1,
      formula: "Earlier cash flows have smaller exponent n in C / (1 + r)ⁿ",
      insight: "Receiving cash earlier means discounting for fewer periods (and reinvesting sooner), which produces a higher Present Value whenever r > 0."
    },
    {
      id: "mcq-6",
      source: "Sample MCQ Q6",
      topic: "Part IA · Compounding",
      q: "Which statement best describes compound interest?",
      options: [
        "Interest is calculated only on the original amount in every period.",
        "The interest rate must increase each year.",
        "Interest is earned on the original amount and on interest already accumulated.",
        "It applies only when an investment lasts for one year."
      ],
      answer: 2,
      formula: "Compound Interest = earning 'interest on interest'",
      insight: "Because previously accumulated interest earns its own interest each period, balances grow exponentially rather than linearly."
    },
    {
      id: "mcq-7",
      source: "Sample MCQ Q7",
      topic: "Part IA · Discount Rate",
      q: "In a standard present-value calculation, the discount rate is most closely related to:",
      options: [
        "The number of cash flows in the investment.",
        "The accounting profit reported last year.",
        "The face value of the future cash flow.",
        "The return available on an investment of comparable risk."
      ],
      answer: 3,
      formula: "Discount Rate (r) = Opportunity Cost of Capital for comparable risk",
      insight: "The discount rate represents the return investors could earn elsewhere at the same risk level — ensuring you only accept projects beating their opportunity cost."
    },
    {
      id: "mcq-8",
      source: "Sample MCQ Q8",
      topic: "Part IB · Streams",
      q: "A project pays €1,000 at the end of Year 1 and €1,000 at the end of Year 2. If the annual discount rate is 10%, what is the present value of the two payments?",
      options: ["€1,900.00", "€1,826.45", "€1,735.54", "€2,000.00"],
      answer: 2,
      formula: "PV = €1,000/1.10 + €1,000/1.10² = €909.09 + €826.45 = €1,735.54",
      insight: "The two €1,000 payments are worth €1,735.54 combined today — €264.46 less than their €2,000 nominal sum due to 10% discounting."
    },
    {
      id: "mcq-9",
      source: "Sample MCQ Q9",
      topic: "Part IB · Annuities",
      q: "Which of the following best describes an ordinary annuity?",
      options: [
        "Equal payments made at the end of each period for a finite number of periods.",
        "Equal payments made forever, with no final payment.",
        "One payment made immediately.",
        "Payments that must increase by the same percentage every period."
      ],
      answer: 0,
      formula: "Ordinary Annuity: equal C at t = 1, 2, ..., N (finite)",
      insight: "Distinguishing an ordinary annuity (finite, end-of-period) from a perpetuity (forever) or annuity due (starts today at t = 0) ensures you pick the right exam formula."
    },
    {
      id: "mcq-10",
      source: "Sample MCQ Q10",
      topic: "Part IA · Rule 1",
      q: "Why must cash flows occurring at different dates be converted to the same point in time before they are compared or added?",
      options: [
        "Cash flows at different dates must always be negative.",
        "Interest rates can be applied only to the first cash flow.",
        "Every cash flow must be converted to a future value, never a present value.",
        "Amounts at different dates are not directly comparable because of the time value of money."
      ],
      answer: 3,
      formula: "Rule 1: Only values at the SAME point in time can be compared or combined",
      insight: "Adding a euro today to a euro next year is like adding euros and dollars without an exchange rate — discounting or compounding converts them to a common date."
    },
    {
      id: "mcq-11",
      source: "Sample MCQ Q11",
      topic: "Part IA · Sensitivity",
      q: "All else equal, what happens to the present value of a fixed positive cash flow when the discount rate increases?",
      options: [
        "It increases.",
        "It decreases.",
        "It remains unchanged.",
        "It becomes equal to the future value."
      ],
      answer: 1,
      formula: "PV = C / (1 + r)ⁿ — larger r makes denominator larger → smaller PV",
      insight: "A higher discount rate means future cash flows are discounted more heavily (higher opportunity cost), lowering their value today."
    },
    {
      id: "mcq-12",
      source: "Sample MCQ Q12",
      topic: "Part IA · Compounding",
      q: "A company invests €2,500 today at 8% interest compounded annually. What is the future value after three years?",
      options: ["€2,700.00", "€3,000.00", "€3,149.28", "€3,200.00"],
      answer: 2,
      formula: "FV = €2,500 × (1.08)³ = €3,149.28",
      insight: "Compounding at 8% for three years adds €649.28 in total interest (€600 simple + €49.28 compound), lifting the investment to €3,149.28."
    },
    {
      id: "mcq-13",
      source: "Sample MCQ Q13",
      topic: "Part IB · Annuities",
      q: "What is the present value of an ordinary annuity paying €300 at the end of each year for four years, if the annual discount rate is 10%?",
      options: ["€1,200.00", "€1,000.00", "€950.96", "€820.00"],
      answer: 2,
      formula: "PV = €300 × (1/0.10) × (1 − 1/1.10⁴) = €950.96",
      insight: "Receiving €300 annually for four years (€1,200 nominal) has a present value of €950.96 today at a 10% discount rate."
    },
    {
      id: "mcq-14",
      source: "Sample MCQ Q14",
      topic: "Part IB · Perpetuities",
      q: "A level perpetuity pays €400 at the end of every year, with the first payment one year from today. If the annual discount rate is 8%, what is its present value?",
      options: ["€3,200", "€4,000", "€4,800", "€5,000"],
      answer: 3,
      formula: "PV = C / r = €400 / 0.08 = €5,000",
      insight: "Depositing €5,000 today at 8% produces €400 in interest every year forever without ever reducing the €5,000 balance."
    },
    {
      id: "mcq-15",
      source: "Sample MCQ Q15",
      topic: "Part IB · Growing Perpetuities",
      q: "A growing perpetuity has a next-period cash flow of €600, a discount rate of 10%, and a constant growth rate of 4%. Assuming r > g, what is its present value?",
      options: ["€6,000", "€10,000", "€15,000", "€60,000"],
      answer: 1,
      formula: "PV = C₁ / (r − g) = €600 / (0.10 − 0.04) = €10,000",
      insight: "Because cash flows grow 4% every year forever, the perpetuity is worth €10,000 today — compared to only €6,000 if payments stayed flat at €600."
    }
  ],

  slideQuizzes: [
    {
      id: "sq-1",
      source: "Intro Quiz Q1",
      topic: "Part IA · Financial Mgmt",
      q: "What are the THREE main types of decisions a financial manager makes, and what is their overriding objective?",
      options: [
        "Investment decisions, financing decisions, and managing short-term cash (working capital) — all aimed at maximising shareholder wealth.",
        "Tax filing, payroll processing, and auditing — aimed at minimising expenses.",
        "Maximising short-term sales volume regardless of cost or risk.",
        "Setting interest rates, printing currency, and regulating stock exchanges."
      ],
      answer: 0,
      formula: "Overriding Goal: Maximise the wealth of the owners (stockholders)",
      insight: "Every capital budgeting and valuation technique in AC2206 serves this single goal: accept decisions whose market-value benefits exceed their costs."
    },
    {
      id: "sq-2",
      source: "Ch. 3 Quiz Q1",
      topic: "Part IA · Valuation",
      q: "If crude oil trades in a competitive market, would an oil refiner that has a use for the oil value it differently than another investor would?",
      options: [
        "Yes — the refiner values it higher because it uses the oil in production.",
        "No — in a competitive market, the market price alone determines value regardless of personal use or opinion.",
        "Yes — the investor values it at zero because they cannot refine oil.",
        "It depends on whether oil prices are expected to rise next month."
      ],
      answer: 1,
      formula: "Valuation Principle: Competitive market price determines value",
      insight: "Because anyone can buy or sell oil at the exact same competitive market price today, both the refiner and an outside investor face the identical market value."
    },
    {
      id: "sq-3",
      source: "Ch. 3 Quiz Q4",
      topic: "Part IA · TVM",
      q: "What THREE pieces of information do you need to compute a single cash flow's present value or future value?",
      options: [
        "The cash flow amount (C), its timing (n), and the relevant interest/discount rate (r).",
        "Accounting profit, tax rate, and payback cutoff.",
        "Face value, personal preference, and historical cost.",
        "Only the nominal cash flow amount and the currency."
      ],
      answer: 0,
      formula: "PV = C / (1+r)ⁿ  ·  FV = C × (1+r)ⁿ",
      insight: "In every exam problem, extract these three ingredients onto a timeline first before touching your calculator."
    },
    {
      id: "sq-4",
      source: "Ch. 8 Quiz Q1",
      topic: "Part II · NPV Rule",
      q: "How does the NPV rule work for a stand-alone project when NPV > 0, NPV < 0, and NPV = 0?",
      options: [
        "Accept if NPV > 0 (increases firm value), reject if NPV < 0 (destroys firm value), and indifferent if NPV = 0 (earns exact required return).",
        "Accept only if NPV = 0; reject if NPV > 0.",
        "Accept any project with positive undiscounted inflows, regardless of NPV.",
        "Reject if NPV > 0 because costs exceed benefits."
      ],
      answer: 0,
      formula: "NPV > 0 → Accept · NPV < 0 → Reject · NPV = 0 → Indifferent",
      insight: "Even an NPV = 0 project isn't 'bad' — it earns investors exactly their required cost of capital, leaving firm value unchanged."
    },
    {
      id: "sq-5",
      source: "Ch. 8 Quiz Q2",
      topic: "Part II · IRR vs NPV",
      q: "Under what exact conditions will the IRR rule lead to the SAME decision as the NPV rule?",
      options: [
        "For a stand-alone project where ALL negative cash flows (outflows) precede ALL positive cash flows (inflows).",
        "For every mutually exclusive project comparison regardless of scale or timing.",
        "Whenever cash flows switch sign three or more times.",
        "Whenever inflows occur first and outflows happen later."
      ],
      answer: 0,
      formula: "Stand-alone + Conventional Cash Flows (−, +, +, ...) ⇒ IRR agrees with NPV",
      insight: "Outside this strict case (stand-alone with conventional signs), IRR can reverse, produce multiple rates, or misrank mutually exclusive projects — so always verify with NPV."
    },
    {
      id: "sq-6",
      source: "Ch. 8 Quiz Q3",
      topic: "Part II · Mutually Exclusive",
      q: "What is the most reliable way to choose among mutually exclusive investment projects?",
      options: [
        "Pick the project with the highest positive Net Present Value (NPV).",
        "Pick the project with the highest Internal Rate of Return (IRR).",
        "Pick the project with the shortest Payback Period.",
        "Pick the project with the lowest initial outlay."
      ],
      answer: 0,
      formula: "Mutually Exclusive Rule: Choose Highest Positive NPV",
      insight: "Only NPV correctly accounts for project scale, cash-flow timing, risk-adjusted discounting, and total post-payback cash flows."
    },
    {
      id: "sq-7",
      source: "Part II · NPV Profile",
      topic: "Part II · Sensitivity",
      q: "On a standard NPV Profile (conventional project: outflow today, inflows later), what does the point where the downward-sloping curve crosses the horizontal axis (NPV = 0) represent?",
      options: [
        "The project's Internal Rate of Return (IRR) — showing how high the cost of capital can rise before NPV turns negative.",
        "The project's Payback Period in years.",
        "The sum of all undiscounted cash flows (r = 0%).",
        "The project's initial capital expenditure."
      ],
      answer: 0,
      formula: "Horizontal intercept (NPV = 0) = IRR · Vertical intercept (r = 0%) = Σ CFs",
      insight: "Even when you use NPV to decide, the gap between your cost of capital and the IRR shows your margin of safety against discount-rate estimation errors."
    },
    {
      id: "sq-8",
      source: "Part III · Capital Budgeting",
      topic: "Part III · FCF",
      q: "Why does the direct Free Cash Flow equation (Eq. 9.6) ADD BACK Depreciation after computing Unlevered Net Income?",
      options: [
        "Because depreciation was subtracted to calculate taxable EBIT and taxes, but it is a non-cash accounting charge that did not actually leave the bank.",
        "Because the government sends a cash check equal to 100% of depreciation every year.",
        "Because depreciation is a financing cost like interest expense.",
        "Because depreciation increases Net Working Capital."
      ],
      answer: 0,
      formula: "FCF = (Rev − Costs − Depr)(1 − τ) + Depr − CapEx − ΔNWC",
      insight: "Deducting depreciation reduces taxes by τ × Depr (the Depreciation Tax Shield), and adding depreciation back restores the non-cash deduction so FCF reflects true cash flow."
    }
  ],

  /* ========================================================================
     5. EXAM NOTES & COMPLETE FORMULA SHEET (Modal Tabs)
     ======================================================================== */
  cheatSheet: {
    formulas: `
      <div class="soft-box" style="margin-bottom:1.15rem;">
        <strong style="display:block; margin-bottom:0.25rem;">Formula Sheet Note (Exam Prep Sheet &amp; Class Notes)</strong>
        <p style="margin:0; font-size:0.86rem; color:var(--ink-muted);">A formula sheet is provided in the exam, but <strong>not all formulas on it are needed</strong>. Know which formula fits your timeline, what every symbol means, and check timing carefully before calculating.</p>
      </div>

      <h2 class="formula-section-head">Part IA &middot; Valuation &amp; Time Value of Money</h2>
      <div class="formula-grid">
        <div class="formula-card">
          <div class="formula-title">Net Value (Cost-Benefit / Valuation Principle)</div>
          <div class="formula-display"><span class="math-expr">Net Value = Benefits &minus; Costs</span></div>
          <div class="formula-meta">Convert both to competitive market prices at the <strong>same date</strong>. Positive &rArr; increases firm value (Accept).</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">One-Period Interest &amp; Discount Factors</div>
          <div class="formula-display"><span class="math-expr">Interest Factor = (1 + r) &nbsp;&middot;&nbsp; Discount Factor = <span class="frac"><span class="num">1</span><span class="den">1 + r</span></span></span></div>
          <div class="formula-meta"><code>r</code> = interest / discount rate per period. Multiply to move forward; divide to move back.</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">Future Value of a Single Cash Flow (Compounding)</div>
          <div class="formula-display"><span class="math-expr">FV<sub>n</sub> = C &times; (1 + r)<sup>n</sup></span></div>
          <div class="formula-meta"><code>C</code> = cash flow today (t = 0) &middot; <code>n</code> = periods forward &middot; earns compound interest (&ldquo;interest on interest&rdquo;).</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">Present Value of a Single Cash Flow (Discounting)</div>
          <div class="formula-display"><span class="math-expr">PV = <span class="frac"><span class="num">C</span><span class="den">(1 + r)<sup>n</sup></span></span></span></div>
          <div class="formula-meta"><code>C</code> = future cash flow at Date n &middot; <code>n</code> = periods back to today. Higher <code>r</code> or larger <code>n</code> &rArr; smaller PV.</div>
        </div>
      </div>

      <h2 class="formula-section-head">Part IB &middot; Cash-Flow Streams, Perpetuities &amp; Annuities</h2>
      <div class="formula-grid">
        <div class="formula-card">
          <div class="formula-title">PV of a Cash-Flow Stream</div>
          <div class="formula-display"><span class="math-expr">PV = C<sub>0</sub> + <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">1+r</span></span> + <span class="frac"><span class="num">C<sub>2</sub></span><span class="den">(1+r)<sup>2</sup></span></span> + &hellip; + <span class="frac"><span class="num">C<sub>N</sub></span><span class="den">(1+r)<sup>N</sup></span></span></span></div>
          <div class="formula-meta">For FV of a stream (lecturer&rsquo;s <em>&ldquo;most intelligent way&rdquo;</em>): find total PV at Date 0 first, then compute <code>FV = PV &times; (1+r)<sup>N</sup></code>.</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">PV of a Level Perpetuity</div>
          <div class="formula-display"><span class="math-expr">PV = <span class="frac"><span class="num">C</span><span class="den">r</span></span> &nbsp;&nbsp;(and C = PV &times; r)</span></div>
          <div class="formula-meta">Equal <code>C</code> forever, 1st payment at <strong>Date 1</strong>.</div>
          <div class="formula-trap">Delayed start at Date k? Value at (k&minus;1), then divide by (1+r)<sup>k&minus;1</sup>!</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">PV of an Ordinary Annuity</div>
          <div class="formula-display"><span class="math-expr">PV = C &times; <span class="frac"><span class="num">1</span><span class="den">r</span></span><span class="paren">(1 &minus; <span class="frac"><span class="num">1</span><span class="den">(1+r)<sup>N</sup></span></span>)</span></span></div>
          <div class="formula-meta"><code>N</code> equal payments at Dates 1&hellip;N. Solving for loan payment: <code>C = PV &divide; Annuity Factor</code>.</div>
          <div class="formula-trap">Starts TODAY (Annuity Due, M total pymts)? Add C + PV of (M&minus;1) ordinary annuity!</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">FV of an Ordinary Annuity</div>
          <div class="formula-display"><span class="math-expr">FV = C &times; <span class="frac"><span class="num">1</span><span class="den">r</span></span><span class="paren">((1+r)<sup>N</sup> &minus; 1)</span> = PV &times; (1+r)<sup>N</sup></span></div>
          <div class="formula-meta">Gives balance right at <strong>Date N</strong> (date of final payment). If held <code>k</code> extra years after stopping, multiply by <code>(1+r)<sup>k</sup></code>.</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">PV of a Growing Perpetuity <span class="pill-tag is-accent" style="margin-left:0.35rem;">High Priority</span></div>
          <div class="formula-display"><span class="math-expr">PV = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">r &minus; g</span></span> &nbsp;&nbsp;(and C<sub>1</sub> = PV(r &minus; g))</span></div>
          <div class="formula-meta"><code>C<sub>1</sub></code> = <strong>next period&rsquo;s</strong> cash flow (Date 1) &middot; <code>g</code> = constant growth rate forever.</div>
          <div class="formula-trap">Requires <strong>r &gt; g</strong> strictly! If there is also a Date-0 cash flow, add it separately.</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">PV of a Growing Annuity</div>
          <div class="formula-display"><span class="math-expr">PV = C &times; <span class="frac"><span class="num">1</span><span class="den">r &minus; g</span></span><span class="paren">(1 &minus; (<span class="frac"><span class="num">1+g</span><span class="den">1+r</span></span>)<sup>N</sup>)</span></span></div>
          <div class="formula-meta"><code>N</code> payments starting with <code>C</code> at Date 1, growing at <code>g</code> each period (Date N = <code>C(1+g)<sup>N&minus;1</sup></code>). For FV at Date T: multiply <code>PV &times; (1+r)<sup>T</sup></code>.</div>
        </div>
      </div>

      <h2 class="formula-section-head">Part II &middot; Investment Decision Rules</h2>
      <div class="formula-grid">
        <div class="formula-card">
          <div class="formula-title">Net Present Value (General &amp; Annuity Forms)</div>
          <div class="formula-display"><span class="math-expr">NPV = C<sub>0</sub> + <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">1+r</span></span> + &hellip; + <span class="frac"><span class="num">C<sub>N</sub></span><span class="den">(1+r)<sup>N</sup></span></span></span></div>
          <div class="formula-meta">Level inflows: <code>NPV = &minus;I<sub>0</sub> + (C/r)(1 &minus; 1/(1+r)<sup>N</sup>)</code>. Perpetual growing inflows: <code>NPV = C<sub>1</sub>/(r&minus;g) &minus; I<sub>0</sub></code>. Accept if <strong>NPV &gt; 0</strong>.</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">Payback Period &amp; Discounted Payback</div>
          <div class="formula-display"><span class="math-expr">Payback = Full Yrs + <span class="frac"><span class="num">Unrecovered Cost</span><span class="den">Next Yr Cash Flow</span></span></span></div>
          <div class="formula-meta">Level CFs: <code>I<sub>0</sub> / C</code>. Accept if Payback &lt; cutoff. For <strong>Discounted Payback</strong>, discount each cash flow <code>C<sub>t</sub>/(1+r)<sup>t</sup></code> BEFORE accumulating.</div>
        </div>
      </div>

      <h2 class="formula-section-head">Part III &middot; Capital Budgeting Reference (Conceptual Focus)</h2>
      <div class="formula-grid">
        <div class="formula-card">
          <div class="formula-title">Incremental Free Cash Flow &amp; Tax Shield</div>
          <div class="formula-display"><span class="math-expr">FCF = (Rev &minus; Costs &minus; Depr)(1 &minus; &tau;) + Depr &minus; CapEx &minus; &Delta;NWC</span></div>
          <div class="formula-meta">Equivalently: <code>(Rev &minus; Costs)(1 &minus; &tau;) &minus; CapEx &minus; &Delta;NWC + (&tau; &times; Depr)</code>. Straight-line Depr = Cost / Life. <code>NWC = Cash + Inv + Rec &minus; Pay</code>.</div>
        </div>
      </div>
    `,

    format: `
      <div class="soft-box" style="margin-bottom:1.15rem;">
        <h2 style="font-size:1.05rem; margin-bottom:0.45rem;">AC2206 / AC3302 Investment Appraisal &middot; Final Exam Format</h2>
        <ul style="margin:0; padding-left:1.2rem; display:grid; gap:0.35rem; font-size:0.9rem;">
          <li><strong>80% of overall module grade</strong> (remaining 20% = in-class midterm).</li>
          <li><strong>90 minutes</strong> &middot; Marked out of 100.</li>
          <li><strong>2 COMPULSORY questions, 50 marks each</strong> (~45 minutes per question, <strong>4&ndash;5 subparts each</strong>). <em>Unlike past papers, there is NO choice &mdash; answer ALL parts of BOTH questions!</em></li>
          <li><strong>Formula sheet provided</strong> in the exam paper (not every formula on it will be needed).</li>
        </ul>
      </div>

      <h2 style="font-size:1rem; margin:1rem 0 0.55rem;">Dr. Wang&rsquo;s Exam Strategy &amp; Your Class Notes</h2>
      <ol style="margin:0 0 1.15rem; padding-left:1.25rem; display:grid; gap:0.4rem; font-size:0.9rem;">
        <li><strong>Practising slide examples is #1 priority</strong> (lecturer&rsquo;s first year teaching AC2206 &mdash; past papers reflect a previous lecturer&rsquo;s syllabus).</li>
        <li><strong>Most questions are numerical</strong> &mdash; draw a quick <strong>timeline</strong> before calculating so you never miscount periods.</li>
        <li><strong>Show clear workings:</strong> write the formula first, show main substitution steps, include currency/units and sensible rounding.</li>
        <li><strong>Interpret your answers directly:</strong> no lengthy essays needed &mdash; give a crisp 1&ndash;2 sentence financial conclusion (<em>&ldquo;get straight to the point&rdquo;</em>).</li>
        <li><strong>Part III (Capital Budgeting):</strong> focus on understanding the process &amp; identifying incremental cash flows (your notes: <em>&ldquo;just need to understand this point &mdash; no calculation&rdquo;</em>).</li>
      </ol>

      <div class="feedback-box fb-warn">
        <div class="feedback-head">Topics NOT Needed for This Year&rsquo;s Final Exam (Save Your Time!)</div>
        <ul style="margin:0.25rem 0 0; padding-left:1.2rem; display:grid; gap:0.25rem; font-size:0.86rem;">
          <li><strong>Financial calculator keystrokes / Excel functions</strong> (Notes Part 1B p. 28: <em>&ldquo;SKIP IT&rdquo;</em>).</li>
          <li><strong>Solving algebraically for multi-period IRR (r) or crossover rate</strong> (Notes Part II p. 42: <em>&ldquo;Will NOT appear in FINAL EXAM to solve for r&rdquo;</em>).</li>
          <li><strong>Part III heavy calculations post-p. 69</strong> (Notes p. 69 red <em>&ldquo;NOT EXAM&rdquo;</em>: MACRS, salvage capital-gain tax, replacement decisions, sensitivity/break-even/scenario tables, real options).</li>
          <li><strong>Previous-lecturer past-paper topics:</strong> Options / Black-Scholes / Straddles, Bonds &amp; Stock DDM, Irish reducing-balance capital allowances with 1-yr tax lag, Profitability Index / Capital Rationing.</li>
        </ul>
      </div>
    `,

    rules: `
      <h2 style="font-size:1rem; margin-bottom:0.65rem;">Investment Decision Rules Comparison (Table 8.5)</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Investment Decision Rules Comparison" style="margin-bottom:1.25rem;">
        <table class="data-table">
          <caption>Why NPV Wins When Maximising Firm Value</caption>
          <thead>
            <tr>
              <th scope="col">Rule</th>
              <th scope="col">Decision Criterion</th>
              <th scope="col">Advantages</th>
              <th scope="col">Limitations / Flaws</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">NPV (Gold Standard)</th>
              <td>Accept if <strong>NPV &gt; 0</strong>; Reject if NPV &lt; 0. Mutually exclusive: pick <strong>highest NPV</strong>.</td>
              <td>Directly measures change in firm value today; uses all cash flows &amp; TVM; direct application of Valuation Principle.</td>
              <td>Requires an accurate estimate of the cost of capital (discount rate).</td>
            </tr>
            <tr>
              <th scope="row">Payback Period</th>
              <td>Accept if Payback &lt; prespecified cutoff; otherwise reject.</td>
              <td>Simple to compute; favours short-term liquidity.</td>
              <td><strong>1.</strong> Ignores TVM.<br><strong>2.</strong> Ignores all cash flows after cutoff.<br><strong>3.</strong> Cutoff is arbitrary (not grounded in firm value).</td>
            </tr>
            <tr>
              <th scope="row">Discounted Payback</th>
              <td>Discount CFs first; accept if Discounted Payback &lt; cutoff.</td>
              <td>Fixes the TVM flaw of simple payback; guarantees NPV &gt; 0 if it pays back.</td>
              <td><strong>Still</strong> ignores cash flows after cutoff and <strong>still</strong> uses an arbitrary cutoff.</td>
            </tr>
            <tr>
              <th scope="row">IRR</th>
              <td>Accept if IRR &gt; cost of capital (for conventional stand-alone projects only).</td>
              <td>Intuitive percentage return; shows sensitivity to discount rate error; usually agrees with NPV on stand-alone conventional projects.</td>
              <td>Fails on delayed investments (inflows first), multiple IRRs (multiple sign flips), and mutually exclusive scale or timing differences.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style="font-size:1rem; margin-bottom:0.65rem;">Part III &middot; Incremental Cash Flows Quick Map</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Part III Incremental Cash Flows">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Include in FCF?</th>
              <th scope="col">Why / Exam Point</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">CapEx &amp; OpEx</th>
              <td><strong>Include</strong></td>
              <td>CapEx leaves cash at purchase (Y0); OpEx (wages, rent) expensed immediately.</td>
            </tr>
            <tr>
              <th scope="row">Depreciation</th>
              <td><strong>Via Tax Shield (&tau;&times;Depr)</strong></td>
              <td>Non-cash! Deduct for EBIT &amp; tax, then <strong>add back</strong> to convert earnings to FCF.</td>
            </tr>
            <tr>
              <th scope="row">&Delta;Net Working Capital</th>
              <td><strong>Include (&minus;&Delta;NWC)</strong></td>
              <td>Increase in NWC = cash outflow; terminal recovery of NWC = cash inflow.</td>
            </tr>
            <tr>
              <th scope="row">Interest Expense</th>
              <td><strong>EXCLUDE</strong></td>
              <td>Part of financing decision, NOT investment decision (use Unlevered Net Income).</td>
            </tr>
            <tr>
              <th scope="row">Sunk Costs</th>
              <td><strong>EXCLUDE</strong></td>
              <td>Already spent regardless of decision (e.g., past R&amp;D, old planning fees).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,

    traps: `
      <h2 style="font-size:1rem; margin-bottom:0.75rem;">6 Classic Timing Traps (From Your Notes &amp; Practice Sheet)</h2>
      <div style="display:grid; gap:0.75rem;">
        <div class="soft-box">
          <strong>1. Annuity Starting TODAY (Annuity Due) &mdash; Use N &minus; 1, NOT N!</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">Example: 30 payments of $1M starting today (Dates 0&ndash;29). Date 0 is already in PV; only the remaining <strong>29</strong> payments go in the ordinary annuity formula, then add $1M!</p>
        </div>
        <div class="soft-box">
          <strong>2. Delayed Perpetuity / Annuity &mdash; Discount Back (t &minus; 1) Periods!</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">The perpetuity formula <code>C / r</code> gives the value ONE period <em>before</em> the first payment. If payments start at Year 4, <code>C / r</code> lands at <strong>Year 3</strong> &mdash; divide by <code>(1+r)<sup>3</sup></code>, NOT 4!</p>
        </div>
        <div class="soft-box">
          <strong>3. Growing Perpetuity &mdash; Numerator Must Be C<sub>1</sub> (and r &gt; g)</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">Always use next period&rsquo;s cash flow <code>C<sub>1</sub></code> (if given today&rsquo;s <code>C<sub>0</sub></code>, multiply by <code>1+g</code> first). Always check <code>r &gt; g</code>.</p>
        </div>
        <div class="soft-box">
          <strong>4. Counting Deposits Between Ages</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">Saving at the end of every year from age 35 until age 65 (payments at ages 36&ndash;65) is <code>65 &minus; 35 = 30</code> deposits (not 29!). Drawing a 3-tick timeline catches this instantly.</p>
        </div>
        <div class="soft-box">
          <strong>5. Extra Compounding Years After Stopping Deposits</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">FV of an annuity lands on the date of the <em>last deposit</em> (e.g. Adam at age 45). If money stays invested until age 65, compound that lump sum by <code>(1+r)<sup>20</sup></code>!</p>
        </div>
        <div class="soft-box">
          <strong>6. Cash Flow Already at the Target Date</strong>
          <p style="margin:0.3rem 0 0; font-size:0.87rem; color:var(--ink-muted);">When finding FV at Year 5, a deposit made at Year 5 earns <strong>0 periods</strong> of interest (<code>&times; (1+r)<sup>0</sup> = 1</code>). When finding PV at Date 0, a Date-0 cash flow is discounted 0 periods.</p>
        </div>
      </div>
    `
  }
};
