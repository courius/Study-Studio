/* ==========================================================================
   AC2206 Clickable Keyword & Concept Glossary (Investment Appraisal)
   Short 1–2 sentence definitions + exam tips grounded in Dr. William Senyu
   Wang's slides, your handwritten notes, and the Final Exam Prep Sheet.
   ========================================================================== */

window.AC2206_GLOSSARY = {
  // Part IA — Intro, Cost-Benefit & Time Value of Money
  "financial management": {
    term: "Objective of Financial Management",
    topic: "Part IA · Intro",
    def: "The overriding goal of a financial manager is to maximise the wealth of the firm's owners (shareholders) by choosing investments whose benefits exceed their costs.",
    tip: "Financial managers make 3 core decisions: investment decisions, financing decisions, and managing working capital."
  },
  "cost-benefit analysis": {
    term: "Cost-Benefit Analysis",
    topic: "Part IA · Valuation",
    def: "Quantifying the costs and benefits of a decision in equivalent cash terms today; any decision whose benefits exceed its costs increases the value of the firm.",
    tip: "Always convert every benefit and cost to the same currency and the same point in time before comparing."
  },
  "competitive market": {
    term: "Competitive Market",
    topic: "Part IA · Valuation",
    def: "A market in which a good can be bought and sold at the exact same price.",
    tip: "In a competitive market, market price alone determines value — personal preferences or beliefs about future prices are irrelevant."
  },
  "valuation principle": {
    term: "The Valuation Principle",
    topic: "Part IA · Valuation",
    def: "The value of an asset or decision is determined by its competitive market price; when the value of benefits exceeds costs, the decision increases firm market value.",
    tip: "Never let face value, sunk cost, or personal opinion override current competitive market prices."
  },
  "law of one price": {
    term: "Law of One Price",
    topic: "Part IA · Valuation",
    def: "In competitive markets, securities or goods that produce identical cash flows must trade at the exact same price.",
    tip: "If two identical goods had different prices, buyers would instantly exploit the gap (arbitrage)."
  },
  "arbitrage": {
    term: "Arbitrage",
    topic: "Part IA · Valuation",
    def: "The practice of simultaneously buying and selling equivalent goods in different markets to profit from a price difference.",
    tip: "An arbitrage opportunity earns risk-free profit with zero investment, so competitive markets eliminate it almost instantly."
  },
  "time value of money": {
    term: "Time Value of Money (TVM)",
    topic: "Part IA · TVM",
    def: "The difference in value between money today and money in the future: a euro today is worth more than a euro tomorrow because today's money can be invested to earn interest.",
    tip: "Because of TVM, you can NEVER add or compare cash flows occurring at different dates without discounting or compounding first."
  },
  "timeline": {
    term: "Cash-Flow Timeline",
    topic: "Part IA · TVM",
    def: "A linear diagram showing the timing and direction of cash flows: Date 0 is today (start of period 1), Date 1 is the end of period 1, inflows are positive (+), and outflows are negative (−).",
    tip: "Lecturer's #1 exam recommendation: draw a quick timeline before choosing any formula!"
  },
  "interest rate": {
    term: "Interest Rate (r)",
    topic: "Part IA · TVM",
    def: "The rate at which money can be borrowed or lent over a given period — acting as the exchange rate between money today and money in the future.",
    tip: "Make sure the interest rate's period (annual vs monthly) matches the timing of the cash flows."
  },
  "interest rate factor": {
    term: "Interest Rate Factor (1 + r)",
    topic: "Part IA · TVM",
    def: "The multiplier converting cash today into cash one period in the future (units: future € per € today).",
    tip: "Multiply by (1 + r)ⁿ to move forward (compound); divide by (1 + r)ⁿ to move backward (discount)."
  },
  "opportunity cost": {
    term: "Opportunity Cost",
    topic: "Part IA & III",
    def: "The value of the best foregone alternative — such as the interest you give up by investing cash in a project instead of earning the market return on a comparable-risk investment.",
    tip: "Both the discount rate (cost of capital) and using an existing firm resource represent real opportunity costs."
  },
  "present value": {
    term: "Present Value (PV)",
    topic: "Part IA · TVM",
    def: "The value of a future cost, benefit, or cash-flow stream expressed in terms of equivalent cash today (Date 0).",
    tip: "Higher discount rates or longer waiting times make the Present Value smaller."
  },
  "future value": {
    term: "Future Value (FV)",
    topic: "Part IA · TVM",
    def: "The value of a cash flow (or stream of cash flows) moved forward in time through compounding at rate r.",
    tip: "Lecturer's 'most intelligent way' for streams: find total PV at Date 0 first, then multiply by (1 + r)ⁿ."
  },
  "compounding": {
    term: "Compounding",
    topic: "Part IA · TVM",
    def: "Moving a cash flow forward in time by multiplying by (1 + r)ⁿ to find its Future Value.",
    tip: "Rule 2 of Valuing Cash Flows: FV = C × (1 + r)ⁿ."
  },
  "compound interest": {
    term: "Compound Interest",
    topic: "Part IA · TVM",
    def: "Earning 'interest on interest' — interest is calculated on both the original principal and all previously accumulated interest.",
    tip: "Unlike simple interest (calculated only on the base principal), compound interest accelerates dramatically over long horizons."
  },
  "simple interest": {
    term: "Simple Interest",
    topic: "Part IA · TVM",
    def: "Interest earned solely on the original principal each period, with no interest earned on prior interest.",
    tip: "Simple interest over n years = Principal × r × n. Compound interest portion = Total Interest − Simple Interest."
  },
  "discounting": {
    term: "Discounting",
    topic: "Part IA · TVM",
    def: "Moving a future cash flow backward in time by dividing by (1 + r)ⁿ to find its Present Value at an earlier date.",
    tip: "Rule 3 of Valuing Cash Flows: PV = C / (1 + r)ⁿ."
  },
  "discount rate": {
    term: "Discount Rate (Cost of Capital)",
    topic: "Part IA & II",
    def: "The interest rate used to discount future cash flows back to an earlier point in time — reflecting the return available on an investment of comparable risk.",
    tip: "As the discount rate increases, the Present Value of any fixed positive future cash flow decreases."
  },
  "discount factor": {
    term: "Discount Factor",
    topic: "Part IA · TVM",
    def: "The value today of €1 received in the future: 1 / (1 + r) for one period, or 1 / (1 + r)ⁿ for n periods.",
    tip: "Always strictly less than 1 whenever r > 0 and n ≥ 1."
  },

  // Part IB — Cash-Flow Valuation
  "perpetuity": {
    term: "Perpetuity",
    topic: "Part IB · Valuation",
    def: "A stream of equal cash flows (C) paid at regular intervals that continues forever, with the first cash flow arriving one period from today (Date 1).",
    tip: "PV = C / r gives the value ONE period before the first payment. For a delayed perpetuity starting at Date t, discount back (t − 1) periods!"
  },
  "growing perpetuity": {
    term: "Growing Perpetuity",
    topic: "Part IB · Valuation",
    def: "A stream of cash flows occurring at regular intervals forever, where each payment grows at a constant rate g per period (C₁, C₁(1+g), ...).",
    tip: "Flagged for testing! PV = C₁ / (r − g). Numerator MUST be next period's cash flow C₁ (not C₀), and r must be strictly greater than g."
  },
  "ordinary annuity": {
    term: "Ordinary Annuity",
    topic: "Part IB · Valuation",
    def: "A stream of N equal cash flows (C) paid at the end of each regular period (Dates 1 through N).",
    tip: "PV = C × (1/r) × [1 − 1/(1+r)ᴺ] gives value at Date 0 (one period before first payment). FV gives value at Date N (final payment date)."
  },
  "annuity": {
    term: "Annuity",
    topic: "Part IB · Valuation",
    def: "A finite stream of equal cash flows paid at regular intervals (e.g., car loans, mortgages, fixed retirement deposits).",
    tip: "Always check whether the first payment arrives at Date 1 (ordinary annuity) or Date 0 (starting today / annuity due)!"
  },
  "annuity due": {
    term: "Annuity Starting Today (Annuity Due)",
    topic: "Part IB · Valuation",
    def: "An annuity whose first equal payment occurs immediately at Date 0 rather than at Date 1.",
    tip: "Count carefully! For M total payments starting today, add C (Date 0) + PV of an ordinary annuity with N = M − 1 remaining payments."
  },
  "growing annuity": {
    term: "Growing Annuity",
    topic: "Part IB · Valuation",
    def: "A finite stream of N regular cash flows that starts with C at Date 1 and grows at a constant rate g each period until ending at Date N.",
    tip: "To find the FV of a growing annuity, compute PV at Date 0 first using PV = C × [1/(r−g)] × [1 − ((1+g)/(1+r))ᴺ], then multiply by (1+r)ᵀ."
  },
  "growth rate": {
    term: "Constant Growth Rate (g)",
    topic: "Part IB · Valuation",
    def: "The constant percentage rate by which each subsequent cash flow increases from one period to the next (e.g., inflation or salary growth).",
    tip: "For a growing perpetuity, g must be strictly smaller than the discount rate r (r > g); otherwise PV would be infinite."
  },

  // Part II — Investment Decision Rules
  "net present value": {
    term: "Net Present Value (NPV)",
    topic: "Part II · Decision Rules",
    def: "The difference between the present value of a project's benefits and the present value of its costs — measuring the exact net cash value created today.",
    tip: "Gold-standard benchmark! Always trust NPV: accept if NPV > 0, reject if NPV < 0, indifferent if NPV = 0."
  },
  "npv rule": {
    term: "The NPV Decision Rule",
    topic: "Part II · Decision Rules",
    def: "Accept any stand-alone project with NPV > 0 and reject any project with NPV < 0; when choosing among mutually exclusive projects, pick the one with the highest positive NPV.",
    tip: "Directly applies the Valuation Principle and maximises shareholder wealth — always wins if other rules conflict."
  },
  "npv profile": {
    term: "NPV Profile",
    topic: "Part II · Decision Rules",
    def: "A graph plotting a project's NPV across a range of discount rates (cost of capital), showing how sensitive NPV is to changes in r.",
    tip: "For normal projects (outflow then inflows), the curve slopes downward and crosses zero at the IRR."
  },
  "cost of capital": {
    term: "Cost of Capital (r)",
    topic: "Part II · Decision Rules",
    def: "The minimum required rate of return on an investment — equal to the return available on alternative investments of comparable risk.",
    tip: "Used as the discount rate in NPV calculations. Higher risk → higher cost of capital → lower NPV."
  },
  "payback period": {
    term: "Payback Period",
    topic: "Part II · Decision Rules",
    def: "The amount of time it takes for a project's cumulative cash inflows to recover its initial investment outlay.",
    tip: "Payback Rule: accept if Payback Period < prespecified cutoff. Simple and favours liquidity, but ignores TVM, ignores post-cutoff cash flows, and uses an arbitrary cutoff."
  },
  "payback rule": {
    term: "The Payback Rule",
    topic: "Part II · Decision Rules",
    def: "An investment rule that accepts a project only if its initial cost is recovered within a prespecified cutoff period.",
    tip: "Exam favourite! Know its 3 flaws: (1) ignores TVM, (2) ignores cash flows after payback, (3) arbitrary cutoff not grounded in firm value."
  },
  "discounted payback": {
    term: "Discounted Payback Rule",
    topic: "Part II · Decision Rules",
    def: "A modified payback rule that discounts each future cash flow to present value before summing to find how long it takes to recover the initial outlay.",
    tip: "Fixes the TVM flaw, but STILL ignores cash flows after the cutoff and STILL lacks an economically grounded cutoff."
  },
  "internal rate of return": {
    term: "Internal Rate of Return (IRR)",
    topic: "Part II · Decision Rules",
    def: "The discount rate that makes a project's NPV equal to exactly zero — representing the investment's average percentage return.",
    tip: "Final exam note: you will NOT be asked to solve multi-period IRR algebraically by hand, but know why IRR fails (delayed investments, multiple IRRs, scale, and timing)."
  },
  "mutually exclusive": {
    term: "Mutually Exclusive Projects",
    topic: "Part II · Decision Rules",
    def: "Competing investment alternatives where choosing one project prevents you from taking the others (e.g., building a bar vs coffee shop on the same land).",
    tip: "Never rank mutually exclusive projects by IRR (it ignores scale and timing) — ALWAYS choose the project with the highest positive NPV."
  },
  "crossover point": {
    term: "Crossover Point",
    topic: "Part II · Decision Rules",
    def: "The discount rate at which two mutually exclusive projects have the exact same NPV (making you indifferent between them).",
    tip: "Below vs above the crossover rate, the higher-NPV winner switches between the two projects."
  },
  "multiple irrs": {
    term: "Multiple IRRs",
    topic: "Part II · Decision Rules",
    def: "Occurs when a project's cash flows change sign more than once (e.g., +, −, +), causing its NPV profile to cross zero multiple times and making the IRR rule ambiguous.",
    tip: "Whenever sign flips happen more than once, ignore IRR and rely directly on NPV."
  },

  // Part III — Fundamentals of Capital Budgeting (Conceptual)
  "capital budgeting": {
    term: "Capital Budgeting",
    topic: "Part III · Capital Budgeting",
    def: "The process of analysing long-term investment projects and deciding which ones a firm should accept to maximise shareholder value.",
    tip: "A typical project has 3 cash-flow stages: Initial Outlay (start), Ongoing Cash Flows (operations), and Terminal Cash Flows (ending/recovery)."
  },
  "capital budget": {
    term: "Capital Budget",
    topic: "Part III · Capital Budgeting",
    def: "A list of the long-term projects and investments a firm plans to undertake (such as building a new factory or developing a new product).",
    tip: "Built by evaluating each candidate project's incremental free cash flows."
  },
  "incremental cash flows": {
    term: "Incremental Cash Flows",
    topic: "Part III · Capital Budgeting",
    def: "The exact additional cash inflows and outflows caused specifically by undertaking a project — comparing the firm WITH the project versus WITHOUT it.",
    tip: "Focus ONLY on incremental changes (not total firm revenues/costs). Exclude sunk costs and financing interest; include opportunity costs and NWC changes."
  },
  "incremental earnings": {
    term: "Incremental Earnings (Unlevered Net Income)",
    topic: "Part III · Capital Budgeting",
    def: "The expected change in the firm's after-tax operating earnings from a project, calculated before any interest expense: (Rev − Costs − Depr) × (1 − τ).",
    tip: "Accounting earnings ≠ cash flow! You must still add back non-cash depreciation, subtract CapEx, and adjust for ΔNWC."
  },
  "free cash flow": {
    term: "Incremental Free Cash Flow (FCF)",
    topic: "Part III · Capital Budgeting",
    def: "The incremental effect of a project on a firm's actual available cash: Unlevered Net Income + Depreciation − CapEx − ΔNWC.",
    tip: "FCF is what gets discounted in NPV — not accounting profit (EBIT or Net Income)."
  },
  "capital expenditure": {
    term: "Capital Expenditure (CapEx)",
    topic: "Part III · Capital Budgeting",
    def: "Cash spent to acquire long-term productive assets (machinery, equipment, buildings) that is recorded as an immediate cash outflow at purchase, not expensed all at once on the income statement.",
    tip: "In contrast, Operating Expenses (rent, wages, utilities) are expensed immediately when incurred."
  },
  "depreciation": {
    term: "Depreciation",
    topic: "Part III · Capital Budgeting",
    def: "An accounting allocation of a long-term asset's purchase cost over its depreciable life (e.g., Straight-Line = Cost / Life) — it is NOT an actual cash outflow.",
    tip: "Deduct depreciation first to calculate taxable EBIT, then ADD IT BACK when converting earnings to Free Cash Flow!"
  },
  "depreciation tax shield": {
    term: "Depreciation Tax Shield",
    topic: "Part III · Capital Budgeting",
    def: "The real cash tax savings created because depreciation reduces taxable income (EBIT), equal to Tax Rate × Depreciation.",
    tip: "This is the ONLY reason non-cash depreciation affects Free Cash Flow: it shields the firm from paying more tax."
  },
  "net working capital": {
    term: "Net Working Capital (NWC)",
    topic: "Part III · Capital Budgeting",
    def: "Short-term capital tied up in running operations: Current Assets − Current Liabilities = Cash + Inventory + Receivables − Payables.",
    tip: "Watch the sign! An INCREASE in NWC (+ΔNWC) is a cash OUTFLOW (−ΔNWC); releasing NWC at project end is a cash INFLOW."
  },
  "unlevered net income": {
    term: "Unlevered Net Income",
    topic: "Part III · Capital Budgeting",
    def: "Project net income calculated assuming zero debt — deliberately excluding interest expense so investment value is evaluated separately from financing.",
    tip: "Interest expense is a FINANCING decision, NOT an investment cash flow!"
  },
  "sunk cost": {
    term: "Sunk Cost",
    topic: "Part III · Capital Budgeting",
    def: "An unrecoverable cost that has already been incurred or committed regardless of whether the project is accepted or rejected (e.g., past R&D or planning fees).",
    tip: "ALWAYS IGNORE sunk costs — they are not incremental to today's decision."
  },
  "ebit": {
    term: "EBIT (Earnings Before Interest & Taxes)",
    topic: "Part III · Capital Budgeting",
    def: "Incremental operating profit before interest and income tax: Incremental Revenues − Incremental Costs − Depreciation.",
    tip: "If a profitable firm's project has negative EBIT, it offsets taxable income elsewhere and creates a tax credit (positive tax savings)."
  }
};

window.AC2206_GLOSSARY_ALIASES = {
  "npv": "net present value",
  "npv decision rule": "npv rule",
  "irr": "internal rate of return",
  "irr rule": "internal rate of return",
  "pv": "present value",
  "fv": "future value",
  "tvm": "time value of money",
  "nwc": "net working capital",
  "fcf": "free cash flow",
  "capex": "capital expenditure",
  "capital expenditures": "capital expenditure",
  "perpetuities": "perpetuity",
  "growing perpetuities": "growing perpetuity",
  "annuities": "annuity",
  "growing annuities": "growing annuity",
  "timelines": "timeline",
  "interest rates": "interest rate",
  "discount rates": "discount rate",
  "discount factors": "discount factor",
  "discounted payback rule": "discounted payback",
  "discounted payback period": "discounted payback",
  "opportunity costs": "opportunity cost",
  "sunk costs": "sunk cost",
  "incremental cash flow": "incremental cash flows",
  "incremental free cash flow": "free cash flow",
  "incremental free cash flows": "free cash flow",
  "competitive market price": "competitive market",
  "competitive market prices": "competitive market",
  "arbitrage opportunity": "arbitrage",
  "straight-line depreciation": "depreciation",
  "mutually exclusive projects": "mutually exclusive",
  "crossover rate": "crossover point"
};
