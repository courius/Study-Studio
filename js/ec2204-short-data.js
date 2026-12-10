/* ==========================================================================
   EC2204 Section A — Short Questions & Interactive Calculation Lab
   Exam Weight: 50 Marks · Attempt 2 of 3 Short Questions (~22 mins each)
   Contains:
     1) 14 Interactive Multi-Part Calculation Problems (Python-verified, with
        trap detection for Midpoint vs Original Base, Terminal Values, etc.)
     2) 11 Official Applied Short-Answer Questions (from Lecturer's 10 sets)
   ========================================================================== */

window.EC2204_CALC_PROBLEMS = [
  {
    id: "ec-calc-npv1",
    shortLabel: "NPV Q1 · Coyle UK",
    topic: "npv",
    topicLabel: "Goal of the Firm & NPV",
    sourceBadge: "Official Set 1.2 · Q1 (20m)",
    title: "Coyle Agri-Engineering Ltd — UK Acquisition (10% vs 7% NPV)",
    prompt: "Coyle Agri-Engineering Ltd, an Irish SME, is considering acquiring a UK business for an initial outlay of £260,000. Expected net cash flows are £80,000/year for 4 years, PLUS a terminal sale value of £50,000 at the end of Year 4. Compare the NPV at the UK risk-adjusted 10% rate versus Coyle's standard Irish 7% rate.",
    inputs: [
      {
        id: "npv10",
        label: "NPV at 10% UK risk-adjusted discount rate",
        hint: "Include the £50,000 terminal value in Year 4 (so Year 4 total CF = £130,000). Nearest £.",
        prefix: "£",
        suffix: "",
        answer: 27739.91,
        tolerance: 15,
        traps: [
          {
            value: -6410.76,
            tol: 20,
            msg: "You forgot the £50,000 terminal sale value at Year 4! Adding £50,000 / 1.10⁴ (= £34,150.67) flips NPV from −£6,411 to +£27,740."
          }
        ]
      },
      {
        id: "npv7",
        label: "NPV at 7% standard Irish discount rate",
        hint: "Same cash flows (£80k × 3 yrs, £130k in Year 4) discounted at 7%. Nearest £.",
        prefix: "£",
        suffix: "",
        answer: 49121.66,
        tolerance: 20,
        traps: [
          {
            value: 10976.90,
            tol: 25,
            msg: "You omitted the £50,000 terminal value at Year 4 (£50,000 / 1.07⁴ = £38,144.76)!"
          }
        ]
      }
    ],
    steps: [
      { title: "Step 1: Map the cash flows (don't miss Terminal Value!)", math: "CF₀ = −£260,000 | CF₁ = £80,000 | CF₂ = £80,000 | CF₃ = £80,000 | CF₄ = £80,000 + £50,000 = £130,000" },
      { title: "Step 2: Discount each cash flow at r = 10%", math: "PV₁ = 80,000/1.10 = £72,727.27 | PV₂ = 80,000/1.10² = £66,115.70 | PV₃ = 80,000/1.10³ = £60,105.18 | PV₄ = 130,000/1.10⁴ = £88,791.75" },
      { title: "Step 3: Sum PVs and subtract outlay (10%)", math: "Total PV = £287,739.91 → NPV(10%) = £287,739.91 − £260,000 = +£27,739.91 (Accept)" },
      { title: "Step 4: Repeat at r = 7%", math: "PV₁ = £74,766.36 | PV₂ = £69,875.10 | PV₃ = £65,303.83 | PV₄ = £99,176.38 → Total PV = £309,121.66 → NPV(7%) = +£49,121.66" }
    ],
    writtenParts: [
      {
        heading: "(b) Which discount rate should management use, and why? [6 marks]",
        text: "Management MUST use the 10% discount rate. Under the shareholder wealth maximisation model (V₀ = Σ πt/(1+ke)^t), the discount rate must reflect the specific risk profile of the project — here, post-Brexit UK political, regulatory, and GBP/EUR exchange-rate risk. Applying the domestic 7% rate would underprice risk and artificially inflate perceived value by £21,382. Even at the stricter 10% hurdle, NPV is +£27,740 (> 0), so the acquisition adds shareholder wealth."
      },
      {
        heading: "(c) Two non-financial (PESTLE) factors to consider [4 marks]",
        text: "1) Political/Legal: Post-Brexit customs friction, UK regulatory divergence on agri-machinery standards, and employment law differences. 2) Economic/Social: GBP/EUR currency volatility when repatriating profits to Ireland, and cultural/staff integration challenges for an SME stretching limited management capacity."
      }
    ],
    insight: "Higher risk demands a higher discount rate (10% vs 7%), shrinking PV — yet because NPV stays positive at +£27,740, the UK acquisition still creates shareholder wealth provided PESTLE integration risks are manageable."
  },
  {
    id: "ec-calc-npv2",
    shortLabel: "NPV Q2 · Compounding",
    topic: "npv",
    topicLabel: "Goal of the Firm & NPV",
    sourceBadge: "Official Set 1.2 · Q2 (20m)",
    title: "Coyle Agri-Engineering — Compounding & Discount-Rate Sensitivity",
    prompt: "Coyle's finance director worries the 10% UK discount rate could rise to 13%. Meanwhile, Coyle holds €150,000 in cash reserves earning 3% per year in a deposit account. Calculate the compounded future value of the €150,000 in 4 years' time if left invested.",
    inputs: [
      {
        id: "fv4",
        label: "Future Value of €150,000 after 4 years at 3% compounded annually",
        hint: "Formula: FV = PV × (1 + r)ⁿ. Enter in euros (nearest €).",
        prefix: "€",
        suffix: "",
        answer: 168826.32,
        tolerance: 5,
        traps: [
          {
            value: 168000,
            tol: 5,
            msg: "You used simple interest (€150,000 + 4 × €4,500 = €168,000)! Use COMPOUND interest: €150,000 × (1.03)⁴ = €168,826.32."
          }
        ]
      }
    ],
    steps: [
      { title: "Step 1: Compounding formula", math: "FV = PV × (1 + r)ⁿ = €150,000 × (1 + 0.03)⁴" },
      { title: "Step 2: Compute growth factor", math: "(1.03)⁴ = 1.12550881" },
      { title: "Step 3: Multiply to get Future Value", math: "FV = €150,000 × 1.12550881 = €168,826.32 (total compound interest = €18,826.32)" },
      { title: "Check on part (a) sensitivity (10% → 13%)", math: "At 13%, NPV falls sharply from +£27,740 down to +£8,624 (still positive, but far thinner safety margin!)." }
    ],
    writtenParts: [
      {
        heading: "(a) What happens to UK acquisition NPV if discount rate rises 10% → 13%? [6 marks]",
        text: "Without recalculating in full, NPV MUST FALL substantially. Because (1 + r)^t sits in the denominator of every future cash flow, raising r from 10% to 13% shrinks the present value of all four inflows — hitting the largest, most distant cash flow (Year 4's £130,000 including terminal value) hardest due to compounding in the denominator. The safety margin narrows sharply (and if r rose high enough, NPV could turn negative)."
      },
      {
        heading: "(c) Explain Opportunity Cost of Capital using part (b) [8 marks]",
        text: "Using the €150,000 cash reserves to buy the UK business is NOT 'free' — Coyle sacrifices the €18,826.32 of safe compound interest it would have earned (reaching €168,826.32 in 4 years). That foregone return is the baseline opportunity cost of capital. More broadly, the discount rate applied to an acquisition (10%) represents the return foregone on the next-best alternative investment of COMPARABLE RISK — far above the 3% risk-free deposit rate."
      }
    ],
    insight: "Discounting (PV) and Compounding (FV) are mirror images of the time value of money: raising the discount rate disproportionately penalises distant cash flows, and internal cash always carries an opportunity cost."
  },
  {
    id: "ec-calc-npv3",
    shortLabel: "NPV Q3 · IE vs MY",
    topic: "npv",
    topicLabel: "Goal of the Firm & NPV",
    sourceBadge: "Official Set 1.2 · Q3 (20m)",
    title: "Pharma MNC — Expand in Ireland vs Relocate to Malaysia",
    prompt: "A pharma MNC can either: (1) Expand in Ireland: €5m capex, net cash flows of €12m/yr for 10 years, discounted at 8%; OR (2) Relocate to Malaysia: €18m setup cost, net cash flows of €15m/yr for 10 years, discounted at 12% to reflect additional risk. Calculate the NPV of each option in € millions.",
    inputs: [
      {
        id: "npv_ie",
        label: "Ireland Expansion NPV (in € millions)",
        hint: "Use annuity factor AF(8%, 10) = (1 − 1.08⁻¹⁰)/0.08 = 6.7101, then subtract €5m. Answer in €m (e.g. 75.52).",
        prefix: "€",
        suffix: "m",
        answer: 75.52,
        tolerance: 0.2,
        traps: [
          {
            value: 80.52,
            tol: 0.25,
            msg: "You computed the PV of inflows (€80.52m) but forgot to subtract the €5m initial capital expenditure!"
          }
        ]
      },
      {
        id: "npv_my",
        label: "Malaysia Relocation NPV (in € millions)",
        hint: "Use annuity factor AF(12%, 10) = (1 − 1.12⁻¹⁰)/0.12 = 5.6502, then subtract €18m. Answer in €m.",
        prefix: "€",
        suffix: "m",
        answer: 66.75,
        tolerance: 0.2,
        traps: [
          {
            value: 84.75,
            tol: 0.25,
            msg: "You computed the PV of inflows (€84.75m) but forgot to subtract the €18m relocation setup cost!"
          }
        ]
      }
    ],
    steps: [
      { title: "Step 1: Ireland PV of 10-year annuity @ 8%", math: "AF(8%, 10) = [1 − (1.08)⁻¹⁰] / 0.08 = 6.71008 → PV = €12m × 6.71008 = €80.52m" },
      { title: "Step 2: Ireland NPV", math: "NPV_Ireland = €80.52m − €5m = +€75.52m" },
      { title: "Step 3: Malaysia PV of 10-year annuity @ 12%", math: "AF(12%, 10) = [1 − (1.12)⁻¹⁰] / 0.12 = 5.65022 → PV = €15m × 5.65022 = €84.75m" },
      { title: "Step 4: Malaysia NPV & Comparison", math: "NPV_Malaysia = €84.75m − €18m = +€66.75m → Ireland wins by +€8.77m!" }
    ],
    writtenParts: [
      {
        heading: "(b) Financial recommendation [4 marks]",
        text: "On financial grounds alone, expand in IRELAND. Even though Malaysia generates €3m/year higher annual cash flows (€15m vs €12m), its higher upfront setup cost (€18m vs €5m) AND higher risk-adjusted discount rate (12% vs 8%) push Ireland's NPV €8.77m higher (€75.52m vs €66.75m), maximising shareholder wealth."
      },
      {
        heading: "(c) Two PESTLE reasons for Malaysia's higher discount rate + 1 non-financial attraction [6 marks]",
        text: "Higher 12% risk premium (PESTLE): (1) Political/Legal — greater regulatory, intellectual-property/patent enforcement, or trade-policy uncertainty outside the EU single market; (2) Economic — MYR/EUR exchange-rate volatility and emerging-market macro/inflation risk. Non-financial attraction of Malaysia: strategic geographic proximity and faster market entry into booming Asian/ASEAN healthcare markets (or supply-chain diversification beyond Europe)."
      }
    ],
    insight: "Bigger headline cash flows (€15m/yr) do NOT automatically win — higher upfront setup costs and a higher risk-adjusted discount rate reverse the ranking in favour of Ireland (+€75.52m vs +€66.75m)."
  },
  {
    id: "ec-calc-npv4",
    shortLabel: "NPV Q4 · Bakery Oven",
    topic: "npv",
    topicLabel: "Goal of the Firm & NPV",
    sourceBadge: "Official Set 1.2 · Q4 (20m)",
    title: "Small Bakery Automated Oven — NPV vs Simple Payback",
    prompt: "A small bakery considers an automated oven costing €45,000, saving €14,000/year for 4 years with €0 resale value. Cost of capital is 9%. Calculate (a) the NPV and (b) the simple (undiscounted) payback period in years.",
    inputs: [
      {
        id: "oven_npv",
        label: "(a) NPV of the automated oven at 9%",
        hint: "Discount €14,000/yr for 4 years at 9% and subtract €45,000. Nearest €.",
        prefix: "€",
        suffix: "",
        answer: 356.08,
        tolerance: 10
      },
      {
        id: "oven_pb",
        label: "(b) Simple (undiscounted) payback period",
        hint: "Initial Outlay ÷ Annual Cost Savings. Round to 2 decimal places (years).",
        prefix: "",
        suffix: "years",
        answer: 3.21,
        tolerance: 0.03
      }
    ],
    steps: [
      { title: "Step 1: Discount annual €14,000 savings @ 9%", math: "PV₁ = €12,844.04 | PV₂ = €11,783.52 | PV₃ = €10,810.57 | PV₄ = €9,917.95" },
      { title: "Step 2: Sum PVs (or use Annuity Factor 3.23972)", math: "Total PV = €14,000 × 3.23972 = €45,356.08" },
      { title: "Step 3: Compute NPV", math: "NPV = €45,356.08 − €45,000 = +€356.08 (strictly positive, but razor-thin!)" },
      { title: "Step 4: Compute Simple Payback", math: "Payback = €45,000 / €14,000 = 3.21 years (approx. 3 years, 2.6 months)" }
    ],
    writtenParts: [
      {
        heading: "(b) Why simple payback gives a misleading impression vs NPV [6 marks]",
        text: "Simple payback (3.21 years) makes the oven look comfortably profitable — appearing to recover cost with ~9.5 months of pure €11,000 surplus left (€56,000 undiscounted total vs €45,000 cost). However, payback completely ignores the TIME VALUE OF MONEY (discounting) and risk. Once cash flows are properly discounted at 9%, NPV is a razor-thin +€356.08 — meaning a tiny 1% rise in cost of capital or one breakdown turns it value-destroying!"
      },
      {
        heading: "(c) 11% loan vs 2% savings — how financing should & should not affect r [6 marks]",
        text: "Should NOT: Do not use 2% simply because cash sits in savings — a risky commercial oven carries far more risk than a risk-free bank deposit, so 2% would severely understate opportunity cost of capital. Should: The discount rate should match the PROJECT'S risk (9%); however, if the SME must take out an 11% loan, its marginal financing cost exceeds 9% (at 11%, NPV turns NEGATIVE at −€1,566!), making debt financing unattractive."
      }
    ],
    insight: "Undiscounted payback (3.21 yrs) hides how marginal this project truly is: at 9% NPV is barely +€356, and borrowing at 11% flips NPV deeply negative (−€1,566)!"
  },
  {
    id: "ec-calc-ryanair",
    shortLabel: "SWM · Ryanair Share",
    topic: "npv",
    topicLabel: "Goal of the Firm & NPV",
    sourceBadge: "Lecture 2 · Worked Slide Example",
    title: "Shareholder Wealth Maximisation — Ryanair Share Valuation",
    prompt: "Suppose Ryanair's expected profits per share are Year 1: €5, Year 2: €6, and Year 3: €7 (with no further cash flows), and investors require a 10% rate of return (ke = 0.10). Calculate the present value of one share (V₀).",
    inputs: [
      {
        id: "ryanair_v0",
        label: "Present value of one Ryanair share (V₀)",
        hint: "V₀ = 5/(1.10)¹ + 6/(1.10)² + 7/(1.10)³. Round to 2 decimal places.",
        prefix: "€",
        suffix: "",
        answer: 14.76,
        acceptValues: [14.77],
        tolerance: 0.03
      }
    ],
    steps: [
      { title: "Step 1: Apply Shareholder Wealth Model formula", math: "V₀ = π₁/(1+ke)¹ + π₂/(1+ke)² + π₃/(1+ke)³" },
      { title: "Step 2: Discount each year's expected profit at 10%", math: "Yr 1: 5 / 1.10 = €4.55 | Yr 2: 6 / 1.21 = €4.96 | Yr 3: 7 / 1.331 = €5.26" },
      { title: "Step 3: Sum present values", math: "V₀ = 4.55 + 4.96 + 5.26 = €14.77 (unrounded exact sum: €14.76)" }
    ],
    writtenParts: [
      {
        heading: "How decomposing π = (P×Q) − (VC×Q) − FC connects to management decisions",
        text: "Shareholder wealth rises when management increases price/demand (product innovation, differentiation), increases profitable volume Q, lowers variable or fixed costs (process innovation — e.g. Ryanair's rapid turnarounds and single-aircraft fleet), or reduces perceived risk (lowering ke)."
      }
    ],
    insight: "€18 of undiscounted future profits (€5+€6+€7) is worth only €14.76 today at a 10% required return — illustrating both timing and investor return expectations."
  },
  {
    id: "ec-calc-coffee",
    shortLabel: "D&S Q1 · Coffee Eq.",
    topic: "ds",
    topicLabel: "Demand & Supply",
    sourceBadge: "Official Set 2a · Q1",
    title: "Market Equilibrium — University District Takeaway Coffee",
    prompt: "The demand and supply functions for takeaway coffees near campus are Qd = 240 − 30P and Qs = 40 + 20P, where P is price in euros and Q is daily coffees sold. Calculate the equilibrium price (P*) and equilibrium quantity (Q*).",
    inputs: [
      {
        id: "coffee_p",
        label: "Equilibrium Price (P*)",
        hint: "Set Qd = Qs and solve for P.",
        prefix: "€",
        suffix: "",
        answer: 4,
        tolerance: 0.02
      },
      {
        id: "coffee_q",
        label: "Equilibrium Quantity (Q*)",
        hint: "Substitute P* back into EITHER Qd or Qs to verify!",
        prefix: "",
        suffix: "coffees/day",
        answer: 120,
        tolerance: 0.5
      }
    ],
    steps: [
      { title: "Step 1: Set Market Clearing Condition (Qd = Qs)", math: "240 − 30P = 40 + 20P" },
      { title: "Step 2: Collect P terms and solve for P*", math: "240 − 40 = 20P + 30P → 200 = 50P → P* = €4.00" },
      { title: "Step 3: Substitute P* = 4 into BOTH equations as a check", math: "Qd = 240 − 30(4) = 120 | Qs = 40 + 20(4) = 120 → Q* = 120 coffees/day" },
      { title: "Bonus Lecture 3 Check (Aldi Chateauneuf Du Pape)", math: "Qd = 90 − 2p, Qs = 10 + 3p → 80 = 5p → P* = €16, Q* = 58 bottles!" }
    ],
    diagramKey: "supplyDemandShift",
    writtenParts: [
      {
        heading: "How an increase in coffee bean costs affects equilibrium (with diagram)",
        text: "Coffee beans are a key variable INPUT cost (a determinant of supply). Higher bean prices raise cafés' marginal cost, shifting the Supply curve LEFT/UP from S₀ to S₁. At the old price (€4), an excess demand (shortage) emerges, bidding the market-clearing price UP (P* > €4) and causing an upward MOVEMENT ALONG the unchanged demand curve to a lower equilibrium quantity (Q* < 120 coffees/day)."
      }
    ],
    insight: "Always substitute P* into BOTH Qd and Qs in the exam — if both yield 120, your algebra is 100% error-free! Then remember: bean costs shift Supply LEFT, causing a movement ALONG Demand."
  },
  {
    id: "ec-calc-mu",
    shortLabel: "MU Q1 · Sandwiches",
    topic: "consumer",
    topicLabel: "Consumer Choice & MU",
    sourceBadge: "Official Set 4.1 · Q1",
    title: "Marginal Utility — A Student's Lunch Decision",
    prompt: "The marginal utilities (MU) of successive sandwiches are: 1st = 30, 2nd = 20, 3rd = 12, and 4th = 5 utility units. Each sandwich costs €5, and the student values each euro spent elsewhere at 3 utility units. Using marginal analysis, how many sandwiches should the student buy?",
    inputs: [
      {
        id: "sandwiches_q",
        label: "Optimal number of sandwiches to purchase",
        hint: "Compare each sandwich's MU/€ against 3 utils/€ (or compare MU against €5 × 3 = 15 utils opportunity cost).",
        prefix: "",
        suffix: "sandwiches",
        answer: 2,
        tolerance: 0.01,
        traps: [
          {
            value: 3,
            tol: 0.01,
            msg: "Check Sandwich #3: MU = 12 utils, which is only 12/€5 = 2.4 utils/€ — LESS than the 3 utils/€ (15 utils) opportunity cost!"
          },
          {
            value: 4,
            tol: 0.01,
            msg: "Don't buy just because MU > 0! Sandwich #3 (12 < 15) and #4 (5 < 15) yield less utility than keeping the €5."
          }
        ]
      }
    ],
    steps: [
      { title: "Method A — Value per Euro (MU / P vs 3 utils/€)", math: "1st: 30/5 = 6.0 (>3 ✓) | 2nd: 20/5 = 4.0 (>3 ✓) | 3rd: 12/5 = 2.4 (<3 ✗) | 4th: 5/5 = 1.0 (<3 ✗)" },
      { title: "Method B — Marginal Benefit vs Opportunity Cost (€5 × 3 = 15 utils)", math: "1st: 30 ≥ 15 (+15 net ✓) | 2nd: 20 ≥ 15 (+5 net ✓) | 3rd: 12 < 15 (−3 net ✗) | 4th: 5 < 15 (−10 net ✗)" },
      { title: "Optimal Decision", math: "Buy exactly 2 sandwiches (Total utility from sandwiches = 50 utils; opportunity cost = 30 utils; net utility gain = +20 utils)." }
    ],
    writtenParts: [
      {
        heading: "Explain Diminishing Marginal Utility",
        text: "Diminishing marginal utility means that as a consumer consumes additional units of a good within a given period, each extra unit yields less additional satisfaction than the previous one (30 → 20 → 12 → 5 as hunger is satisfied). Even though the 3rd sandwich still tastes decent (MU = 12 > 0), its value per euro (2.4 utils/€) falls below the 3 utils/€ available from spending that €5 on the next-best alternative (Equimarginal Principle)."
      }
    ],
    insight: "Rational marginal choice stops when Marginal Benefit < Marginal Opportunity Cost — NOT when Marginal Utility hits zero!"
  },
  {
    id: "ec-calc-nightclub",
    shortLabel: "Elast Q1 · Nightclub",
    topic: "consumer",
    topicLabel: "Elasticity & Revenue",
    sourceBadge: "Official Set 4.2 · Q1 (Original Base!)",
    title: "Nightclub Pricing Decision — Original-Base PED & Total Revenue",
    prompt: "A nightclub increases admission from €10 to €12. Weekly admissions fall from 500 to 420. Calculate (a) Price Elasticity of Demand (|PED|) using ORIGINAL values as the base (NOT midpoint!), and (b) the new weekly Total Revenue in euros.",
    inputs: [
      {
        id: "club_ped",
        label: "(a) Price Elasticity of Demand |PED| (ORIGINAL base)",
        hint: "Use %ΔQ = (420−500)/500 and %ΔP = (12−10)/10. Enter positive absolute value (e.g. 0.80).",
        prefix: "",
        suffix: "",
        answer: 0.8,
        acceptValues: [-0.8],
        tolerance: 0.02,
        traps: [
          {
            value: 0.96,
            tol: 0.02,
            msg: "MIDPOINT TRAP! You used the midpoint formula (0.957). Official Set 4.2 explicitly specifies ORIGINAL base: |−16% / +20%| = 0.80!"
          },
          {
            value: 1.25,
            tol: 0.03,
            msg: "You flipped the fraction (%ΔP / %ΔQ = 20%/16% = 1.25)! Quantity ALWAYS goes on top: %ΔQ / %ΔP = 16% / 20% = 0.80."
          }
        ]
      },
      {
        id: "club_tr",
        label: "(b) New Weekly Admission Revenue (at €12)",
        hint: "TR₁ = P₁ × Q₁ = €12 × 420. Enter in euros.",
        prefix: "€",
        suffix: "",
        answer: 5040,
        tolerance: 1
      }
    ],
    steps: [
      { title: "Step 1: Percentage change in Quantity (Original base Q₀ = 500)", math: "%ΔQ = (420 − 500) / 500 = −80 / 500 = −16% (−0.16)" },
      { title: "Step 2: Percentage change in Price (Original base P₀ = €10)", math: "%ΔP = (12 − 10) / 10 = +2 / 10 = +20% (+0.20)" },
      { title: "Step 3: Compute |PED| & Classify", math: "|PED| = |−16% / +20%| = 0.80 < 1 → INELASTIC demand" },
      { title: "Step 4: Total Revenue Comparison", math: "TR₀ = €10 × 500 = €5,000 | TR₁ = €12 × 420 = €5,040 → Revenue RISES by +€40 (+0.8%)" }
    ],
    diagramKey: "elasticityRevenue",
    writtenParts: [
      {
        heading: "Advise the manager whether the price increase succeeded on revenue",
        text: "On pure admission revenue, YES — because demand is inelastic (0.80 < 1), the +20% price rise outweighs the −16% drop in attendance, lifting weekly door revenue by +€40 (€5,000 → €5,040). CRITICAL EVALUATION (1H1 bonus): For TOTAL nightclub profit, the manager should be cautious! Losing 80 patrons/week means losing complementary bar/drink spending (which typically carries high margins) and atmosphere — which could easily outweigh a modest €40 door gain."
      }
    ],
    insight: "In EC2204 ALWAYS follow the original-base formula: |−16% / +20%| = 0.80 (inelastic → P↑ raises door TR). Adding the complementary bar-sales caveat earns top critical-evaluation marks!"
  },
  {
    id: "ec-calc-labour",
    shortLabel: "Elast Q2 · Student Pay",
    topic: "consumer",
    topicLabel: "Elasticity of Supply",
    sourceBadge: "Official Set 4.2 · Q2 (Original Base!)",
    title: "Supply of Student Labour — Original-Base Wage Elasticity",
    prompt: "A restaurant raises hourly pay from €14 to €16. Weekend student labour hours offered rise from 200 to 220. Calculate the wage elasticity of labour supply using ORIGINAL values as the base (round to 2 decimal places).",
    inputs: [
      {
        id: "lab_pes",
        label: "Wage Elasticity of Labour Supply (ORIGINAL base)",
        hint: "Use %ΔH = (220−200)/200 and %ΔW = (16−14)/14. Round to 2 decimal places.",
        prefix: "",
        suffix: "",
        answer: 0.7,
        tolerance: 0.02,
        traps: [
          {
            value: 0.71,
            tol: 0.008,
            msg: "Watch out — 0.714 is the midpoint formula! Using the ORIGINAL base gives exactly 10% / 14.2857% = 0.70."
          }
        ]
      }
    ],
    steps: [
      { title: "Step 1: Percentage change in Hours Supplied (Original base H₀ = 200)", math: "%ΔH = (220 − 200) / 200 = +20 / 200 = +10% (+0.10)" },
      { title: "Step 2: Percentage change in Hourly Wage (Original base W₀ = €14)", math: "%ΔW = (16 − 14) / 14 = +2 / 14 = +14.29% (+0.142857)" },
      { title: "Step 3: Compute Wage Elasticity of Supply", math: "PES_labour = +10% / +14.2857% = 0.10 × (14/2) = 0.70 (< 1 → Inelastic)" }
    ],
    writtenParts: [
      {
        heading: "Why might student labour supply elasticity differ during examination periods?",
        text: "During university exams, labour supply becomes EVEN MORE INELASTIC (closer to 0) and shifts left. The opportunity cost of working an extra weekend hour rises dramatically (risking failed modules/lower degree honours), leaving students far less willing or able to supply extra hours even for a generous wage increase. Restaurants must therefore pay much steeper wages or hire non-student staff during exam weeks."
      }
    ],
    insight: "0.70 shows inelastic weekend student labour supply — and during exam weeks, skyrocketing study opportunity costs push elasticity even closer to zero!"
  },
  {
    id: "ec-calc-cafe-mc",
    shortLabel: "Costs Q1 · Café MR=MC",
    topic: "sellers",
    topicLabel: "Production, Costs & Profit",
    sourceBadge: "Official Set 5 · Q1",
    title: "Marginal Cost, Marginal Revenue & Profit Maximisation in a Café",
    prompt: "A café's daily output, TC and TR are: 100 coffees (€250 TC, €400 TR); 120 (€290, €480); 140 (€350, €560); 160 (€430, €640); 180 (€530, €720). Calculate (a) batch MC for moving from 140→160 coffees, (b) the profit-maximising output Q where MR = MC, and (c) maximum daily profit.",
    inputs: [
      {
        id: "cafe_mc160",
        label: "(a) Batch Marginal Cost (ΔTC) for moving 140 → 160 coffees",
        hint: "Enter ΔTC for the 20-coffee batch (in €). (Per-unit MC = €4.00).",
        prefix: "€",
        suffix: "",
        answer: 80,
        acceptValues: [4],
        tolerance: 0.1
      },
      {
        id: "cafe_qmax",
        label: "(b) Profit-maximising daily quantity (where MR = MC)",
        hint: "Output level where marginal revenue equals marginal cost.",
        prefix: "",
        suffix: "coffees",
        answer: 160,
        acceptValues: [140],
        tolerance: 0.5,
        traps: [
          {
            value: 180,
            tol: 0.5,
            msg: "180 maximises SALES REVENUE (€720), NOT profit! From 160→180, MC = €100 > MR = €80, dropping profit from €210 to €190."
          }
        ]
      },
      {
        id: "cafe_profit",
        label: "(c) Maximum daily profit (π = TR − TC)",
        hint: "TR − TC at the profit-maximising output.",
        prefix: "€",
        suffix: "",
        answer: 210,
        tolerance: 1
      }
    ],
    steps: [
      { title: "Q = 100 → 120 (+20 coffees)", math: "Batch MC = €290−€250 = €40 (€2/cup) | Batch MR = €480−€400 = €80 (€4/cup) | MR > MC → Profit rises €150 → €190" },
      { title: "Q = 120 → 140 (+20 coffees)", math: "Batch MC = €350−€290 = €60 (€3/cup) | Batch MR = €560−€480 = €80 (€4/cup) | MR > MC → Profit rises €190 → €210" },
      { title: "Q = 140 → 160 (+20 coffees)", math: "Batch MC = €430−€350 = €80 (€4/cup) | Batch MR = €640−€560 = €80 (€4/cup) | MR = MC → Profit stays at peak €210 ✓" },
      { title: "Q = 160 → 180 (+20 coffees)", math: "Batch MC = €530−€430 = €100 (€5/cup) | Batch MR = €720−€640 = €80 (€4/cup) | MC > MR → Profit FALLS €210 → €190 ✗" }
    ],
    diagramKey: "costCurvesMRMC",
    writtenParts: [
      {
        heading: "Explain why maximum sales (180 coffees) do not maximise profit",
        text: "Because of diminishing marginal returns in the short run (fixed espresso machine/bar space causing congestion, waste, or overtime wages), Marginal Cost rises steeply (€2 → €3 → €4 → €5 per coffee) while price/MR remains flat at €4/coffee. Selling the last 20 coffees from 160 to 180 boosts Total Revenue by €80 (€640 → €720) but adds €100 in extra costs (€430 → €530), reducing profit by €20."
      }
    ],
    insight: "Always check BOTH per-batch (ΔTC vs ΔTR) and per-unit (MC = ΔTC/20 vs MR = €4) — at Q = 160, MR = MC = €80/batch (€4/cup) achieves peak profit of €210 (tied with 140)."
  },
  {
    id: "ec-calc-surplus",
    shortLabel: "Welfare · CS & PS",
    topic: "welfare",
    topicLabel: "Surplus & Welfare",
    sourceBadge: "Official Set 6 · Q1 & Q2",
    title: "Discrete Consumer Surplus (Concert) & Producer Surplus (Nightclub)",
    prompt: "Part 1 (CS): Four students have max WTP of €60, €50, €40, and €25 for a concert ticket priced at €35. Part 2 (PS): Three students have minimum acceptable shift payments of €55, €65, and €75 for a 5-hour nightclub shift paying €80. Calculate Total Consumer Surplus and Total Producer Surplus.",
    inputs: [
      {
        id: "tot_cs",
        label: "Total Consumer Surplus (Concert Tickets at €35)",
        hint: "Sum (WTP − €35) ONLY for students who buy (WTP ≥ €35).",
        prefix: "€",
        suffix: "",
        answer: 45,
        tolerance: 0.5,
        traps: [
          {
            value: 35,
            tol: 0.5,
            msg: "Don't include Student 4 (€25 − €35 = −€10)! Anyone whose WTP < €35 simply doesn't buy (CS = €0)."
          }
        ]
      },
      {
        id: "tot_ps",
        label: "Total Producer Surplus (Nightclub Shifts at €80)",
        hint: "Sum (€80 − Min Acceptable Payment) for each student willing to work.",
        prefix: "€",
        suffix: "",
        answer: 45,
        tolerance: 0.5
      }
    ],
    steps: [
      { title: "Part 1: Concert Consumer Surplus (P = €35)", math: "Student 1: €60−€35 = €25 | Student 2: €50−€35 = €15 | Student 3: €40−€35 = €5 | Student 4 (WTP €25 < €35): Does NOT buy (€0)" },
      { title: "Total Consumer Surplus", math: "Total CS = €25 + €15 + €5 = €45 (3 tickets sold)" },
      { title: "Part 2: Nightclub Producer Surplus (Wage = €80/shift)", math: "Student A: €80−€55 = €25 | Student B: €80−€65 = €15 | Student C: €80−€75 = €5 (all 3 supply a shift)" },
      { title: "Total Producer Surplus", math: "Total PS = €25 + €15 + €5 = €45" }
    ],
    writtenParts: [
      {
        heading: "Why do students' reservation (minimum acceptable) payments differ?",
        text: "A seller's minimum acceptable payment reflects their OPPORTUNITY COST of supplying that 5-hour shift. Reservation payments differ across students due to varying study/exam commitments, value placed on weekend leisure/sleep, alternative part-time jobs, commuting costs, and differing marginal utility of extra cash (financial need)."
      }
    ],
    insight: "CS = WTP − Price (buyers with WTP ≥ P); PS = Price − Reservation Cost (sellers with Min Payment ≤ P). Voluntary exchange never produces negative individual surplus!"
  },
  {
    id: "ec-calc-trade",
    shortLabel: "Trade · IE vs PT PPF",
    topic: "trade",
    topicLabel: "Absolute & Comparative Adv.",
    sourceBadge: "Lecture 7 · Corrected Trade Model",
    title: "Ireland vs Portugal — Opportunity Costs & After-Trade Consumption",
    prompt: "With equal labour, Ireland can produce max 32 Software OR 80 Food; Portugal can produce max 16 Software OR 64 Food. Reallocating by comparative advantage, Ireland produces (28 Software, 10 Food), exports 10 Software, and imports 31 Food (ToT = 3.1 Food/Software). Calculate (a) Ireland's opportunity cost of 1 Software (in Food), (b) Portugal's opportunity cost of 1 Software (in Food), and (c) Ireland's after-trade Food consumption.",
    inputs: [
      {
        id: "ie_oc",
        label: "(a) Ireland's Opportunity Cost of 1 Software (in Food units)",
        hint: "OC of 1 Software = Max Food ÷ Max Software = 80 ÷ 32.",
        prefix: "",
        suffix: "food",
        answer: 2.5,
        tolerance: 0.05
      },
      {
        id: "pt_oc",
        label: "(b) Portugal's Opportunity Cost of 1 Software (in Food units)",
        hint: "OC of 1 Software = Max Food ÷ Max Software = 64 ÷ 16.",
        prefix: "",
        suffix: "food",
        answer: 4,
        tolerance: 0.05
      },
      {
        id: "ie_food_after",
        label: "(c) Ireland's After-Trade Food Consumption",
        hint: "Ireland produces 10 Food and imports 31 Food (compare with 40 Food under self-sufficiency!).",
        prefix: "",
        suffix: "food",
        answer: 41,
        tolerance: 0.1
      }
    ],
    steps: [
      { title: "Step 1: Absolute Advantage (compare Max Output)", math: "Ireland (32 S, 80 F) > Portugal (16 S, 64 F) → Ireland has Absolute Advantage in BOTH goods." },
      { title: "Step 2: Comparative Advantage (compare Opportunity Cost)", math: "1 Software costs: Ireland 80/32 = 2.5 Food (LOWER → Comp. Adv. in Software) vs Portugal 64/16 = 4.0 Food. 1 Food costs: Portugal 16/64 = 0.25 S (LOWER → Comp. Adv. in Food) vs Ireland 0.40 S." },
      { title: "Step 3: Check Terms of Trade", math: "10 S for 31 F → ToT = 3.1 Food/Software. Since 2.5 < 3.1 < 4.0, BOTH countries gain!" },
      { title: "Step 4: Account for EVERY unit separately", math: "Ireland: Prod (28S, 10F) − Exp (10S) + Imp (31F) = Consumes (18S, 41F) vs Self-suff (16S, 40F) → GAIN +2S, +1F! Portugal: Prod (0S, 64F) − Exp (31F) + Imp (10S) = Consumes (10S, 33F) vs Self-suff (8S, 32F) → GAIN +2S, +1F!" }
    ],
    diagramKey: "comparativeAdvantagePPF",
    writtenParts: [
      {
        heading: "Distinguishing the model's POSSIBLE gains from real-world distribution effects",
        text: "Both countries consume strictly BEYOND their own PPFs (+4 Software and +2 Food globally) because production reallocated to lower opportunity costs. However, as Lecture 7 warns (and in the GenAI vs Humans case: AI 400D/80C vs Human 100D/40C), aggregate gains are NOT automatically shared by every worker: Irish food workers and Portuguese software workers face displacement, so actual welfare depends on wages, transition costs, retraining, and institutions."
      }
    ],
    insight: "Show 4 distinct columns in any trade exam answer: Production, Exports, Imports, and After-Trade Consumption — and verify that Total Consumption = Total Production (28S, 74F)!"
  },
  {
    id: "ec-calc-auto",
    shortLabel: "Innov · Automation",
    topic: "innovation",
    topicLabel: "Process Innovation & Costs",
    sourceBadge: "Lecture 8.2 · Cost Arithmetic Check",
    title: "Food SME Process Innovation — Automation Breakeven Scale",
    prompt: "Before automation, a food SME incurs €2.50 variable cost per pack. Automating packaging cuts variable cost to €1.80 per pack, but adds €9,000/year in fixed equipment cost. Calculate (a) the NET annual saving (negative if costs rise!) at 10,000 packs, (b) the net annual saving at 20,000 packs, and (c) the breakeven volume in packs/year.",
    inputs: [
      {
        id: "auto_10k",
        label: "(a) Net annual cost saving at 10,000 packs (use minus sign if costs rise)",
        hint: "Old TC = 10,000 × €2.50; New TC = (10,000 × €1.80) + €9,000. Saving = Old − New.",
        prefix: "€",
        suffix: "",
        answer: -2000,
        tolerance: 10,
        traps: [
          {
            value: 7000,
            tol: 10,
            msg: "€7,000 is the variable-cost saving BEFORE subtracting the €9,000 extra annual fixed cost! Net saving = €7,000 − €9,000 = −€2,000."
          }
        ]
      },
      {
        id: "auto_20k",
        label: "(b) Net annual cost saving at 20,000 packs",
        hint: "Old TC = €50,000; New TC = (20,000 × €1.80) + €9,000 = €45,000.",
        prefix: "€",
        suffix: "",
        answer: 5000,
        tolerance: 10
      },
      {
        id: "auto_be",
        label: "(c) Breakeven volume where New TC = Old TC",
        hint: "Extra Fixed Cost (€9,000) ÷ Variable Cost Saving per pack (€0.70). Nearest whole pack.",
        prefix: "",
        suffix: "packs",
        answer: 12857,
        tolerance: 15
      }
    ],
    steps: [
      { title: "Step 1: Compare Total Cost at Q = 10,000 packs", math: "Before: 10,000 × €2.50 = €25,000 | After: (10,000 × €1.80) + €9,000 = €27,000 → Net saving = −€2,000 (DO NOT automate at 10k!)" },
      { title: "Step 2: Compare Total Cost at Q = 20,000 packs", math: "Before: 20,000 × €2.50 = €50,000 | After: (20,000 × €1.80) + €9,000 = €45,000 → Net saving = +€5,000 (AUTOMATE!)" },
      { title: "Step 3: Solve Breakeven Scale", math: "2.50Q = 1.80Q + 9,000 → 0.70Q = 9,000 → Q* = 12,857.14 packs/year" }
    ],
    writtenParts: [
      {
        heading: "Economic insight: why process automation depends on Economies of Scale",
        text: "Automation trades lower Variable/Marginal Cost (€2.50 → €1.80) for higher Fixed Cost (+€9,000). At small output (10,000 packs), Average Fixed Cost (€0.90/pack) exceeds the €0.70/pack variable saving, raising ATC! Only once volume surpasses 12,857 packs does spreading the fixed cost push ATC down — explaining why AI software pays for a large accountancy firm but not a tiny practice (Official Set 5 Q2)."
      }
    ],
    insight: "Process innovation frequently RAISES fixed costs while CUTTING variable/marginal costs — scale determines whether Average Total Cost actually falls!"
  },
  {
    id: "ec-calc-monopoly",
    shortLabel: "Struct · Drug Monopoly",
    topic: "structure",
    topicLabel: "Monopoly & Welfare",
    sourceBadge: "Lecture 6 · Handwritten Worked Example",
    title: "Patented Drug Monopoly vs Perfect Competition — Pricing & DWL",
    prompt: "A patented medicine monopolist faces market demand P = 100 − Q (so MR = 100 − 2Q) and constant Marginal Cost MC = AC = €20. Calculate (a) Monopoly output (Qm), (b) Monopoly price (Pm), and (c) the Deadweight Loss (DWL) relative to Perfect Competition (where P_pc = €20, Q_pc = 80).",
    inputs: [
      {
        id: "mono_q",
        label: "(a) Monopoly Profit-Maximising Quantity (Qm)",
        hint: "Set MR = MC → 100 − 2Q = 20.",
        prefix: "",
        suffix: "units",
        answer: 40,
        tolerance: 0.2
      },
      {
        id: "mono_p",
        label: "(b) Monopoly Price (Pm)",
        hint: "Plug Qm back into the DEMAND curve P = 100 − Q (NOT into MR!).",
        prefix: "€",
        suffix: "",
        answer: 60,
        tolerance: 0.2
      },
      {
        id: "mono_dwl",
        label: "(c) Deadweight Loss (DWL triangle area)",
        hint: "Area of triangle = ½ × (Q_pc − Qm) × (Pm − MC) = ½ × (80 − 40) × (60 − 20).",
        prefix: "€",
        suffix: "",
        answer: 800,
        tolerance: 5
      }
    ],
    steps: [
      { title: "Step 1: Find Monopoly Quantity where MR = MC", math: "100 − 2Q = 20 → 2Q = 80 → Qm = 40 units" },
      { title: "Step 2: Read Monopoly Price off the Demand Curve", math: "Pm = 100 − 40 = €60 (compare Perfect Competition: P = MC → €20 = 100 − Q → Q_pc = 80)" },
      { title: "Step 3: Compute Surplus & Deadweight Loss", math: "Monopoly CS = ½ × 40 × (100−60) = €800 | Monopoly PS (Profit) = 40 × (60−20) = €1,600 | DWL = ½ × (80−40) × (60−20) = €800" }
    ],
    diagramKey: "monopolyWelfareDWL",
    writtenParts: [
      {
        heading: "If monopoly creates €800 of DWL, why do governments grant drug patents?",
        text: "Static efficiency (Pillar I) suffers under a patent because Q is halved (80 → 40) and P triples (€20 → €60), transferring €1,600 from patients to the firm and destroying €800 of total surplus. However, dynamic efficiency (Pillar II / Schumpeter) requires temporary monopoly rents to incentivise massive, risky upfront pharmaceutical R&D — without temporary patents, the medicine might never be invented at all. Once the patent expires, generic entry drives P toward €20 and restores full Consumer Surplus (€3,200)!"
      }
    ],
    insight: "This single calculation unites Pillar I (DWL from P > MC) and Pillar II (temporary Schumpeterian rents funding R&D) — a guaranteed high-scoring exam insight!"
  }
];

/* ==========================================================================
   PART 2: OFFICIAL APPLIED SHORT-ANSWER QUESTIONS (11 Questions · 25m / 22m)
   Covers EVERY non-calculation Short Question in Dr. McElroy's 10 official sets
   ========================================================================== */

window.EC2204_SHORT_WRITTEN = [
  {
    id: "ec-sq-pestle",
    shortLabel: "1.1 · PESTLE UK Bakery",
    topic: "pestle",
    topicLabel: "PESTLE Analysis",
    sourceBadge: "Official Set 1.1 · Q1, Q2 & Q3",
    title: "Irish SME Bakery Expanding to the UK — Identification, Prioritisation & Critique",
    questionParts: [
      {
        label: "Official Q1 — UK Expansion Decision",
        marks: "25 marks",
        mins: 22,
        text: "An Irish SME bakery is considering expanding into the UK. Using PESTLE analysis, identify and explain the most important external factors (at least five categories) and show how they create opportunities or risks."
      },
      {
        label: "Official Q2 & Q3 — Prioritising & Critically Evaluating PESTLE",
        marks: "Related variants",
        mins: 22,
        text: "(Q2) With limited management time, explain how the bakery prioritises which PESTLE factors matter most. (Q3) Critically evaluate whether a completed PESTLE analysis gives the owners a sufficient basis to decide. (Note: Q3 ends mid-sentence in the Canvas PDF — the full evaluation is covered below.)"
      }
    ],
    recallChecklist: [
      "Cover at least 5–6 PESTLE letters with SPECIFIC UK bakery examples (not generic textbook bullets).",
      "Label EVERY factor clearly as an Opportunity, Risk, or Both.",
      "Prioritise by likelihood × financial impact & immediacy (e.g. customs/FX/food law beat long-term ESG for a small exporter).",
      "Evaluate PESTLE's 4 strengths (broad overview, early risk spotting, strategic planning, simple/low-cost) vs 4 weaknesses (ignores INTERNAL cash/capacity, overly simplistic, subjective/qualitative, risk of analysis paralysis).",
      "Conclude that PESTLE must be paired with internal appraisal (NPV, cost/capacity, Porter's Five Forces)."
    ],
    answerSections: [
      {
        heading: "1. Applied PESTLE Scan: Opportunities vs Risks (12 mins)",
        meta: "~300 words · Cover all 6 categories",
        blocks: [
          {
            type: "bullets",
            items: [
              "Political (Risk — High Priority): Post-Brexit customs checks, export health certificates, and border delays threaten chilled/short-shelf-life baked goods, adding compliance costs and delivery risk.",
              "Economic (Opportunity & Risk — High Priority): The UK offers a huge consumer market (Opportunity), yet GBP/EUR exchange-rate volatility (Sterling depreciation shrinks € revenue), UK inflation squeezing disposable incomes, and higher borrowing rates create margin risk.",
              "Social (Opportunity & Risk): Growing UK demand for artisan, sourdough, and clean-label/Irish heritage foods is a strong Opportunity, though health trends toward low-sugar/gluten-free diets require recipe adaptation.",
              "Technological (Opportunity): Automated packaging, cold-chain tracking, and B2B online ordering can extend shelf life and cut unit logistics costs (process innovation), though requiring upfront capital.",
              "Legal (Risk — High Priority): Strict UK food safety, allergen labelling (Natasha's Law), packaging rules, and minimum-wage employment law if opening UK premises create non-negotiable legal barriers.",
              "Environmental (Mixed): Rising carbon/transport costs and UK Extended Producer Responsibility (EPR) packaging fees increase costs, yet verifiable sustainable Irish ingredients can differentiate the brand."
            ]
          }
        ]
      },
      {
        heading: "2. Prioritisation & Critical Evaluation of PESTLE (10 mins)",
        meta: "~200 words · Q2 & Q3 exam differentiator",
        blocks: [
          {
            type: "p",
            text: "Because an SME has scarce management time, it cannot investigate every macro trend equally. It must prioritise factors with high immediacy, direct cost/revenue impact, and deal-breaker risk: (1) Legal/Political border & food-labelling compliance (without which goods cannot cross the Irish Sea), (2) Economic FX/margin viability, and (3) Social buyer demand — ranking lower-immediacy trends secondary."
          },
          {
            type: "p",
            text: "Critical evaluation (Q3): PESTLE is a valuable, simple, low-cost first screen that prevents macro blind spots and spots early risks. However, it is NOT sufficient on its own to approve UK expansion: (1) it ignores INTERNAL capabilities (oven capacity, cash reserves, management bandwidth), (2) it is qualitative and prone to subjective bias, (3) simplicity can degenerate into a static bullet list, and (4) excessive scanning causes 'analysis paralysis'. The owners must combine PESTLE with financial NPV appraisal (with a UK risk premium) and industry-level competitor analysis (Porter's Five Forces)."
          }
        ]
      }
    ],
    examinerTips: [
      "Dr. McElroy emphasises CATEGORISATION + APPLICATION: every PESTLE letter must explicitly explain how it impacts the bakery's costs, demand, or risk.",
      "Highlight the paradox from your slide notes: simplicity is BOTH an advantage (accessible) and a disadvantage (can stay superficial unless prioritised)."
    ]
  },
  {
    id: "ec-sq-cafe-smith",
    shortLabel: "2 · Smith Cork Café",
    topic: "market",
    topicLabel: "Market System",
    sourceBadge: "Official Set 2 · Q1",
    title: "Adam Smith's Division of Labour in a Busy Cork Café",
    questionParts: [
      {
        label: "Official Q1 — The Economics of Running a Café",
        marks: "25 marks",
        mins: 22,
        text: "A busy café in Cork employs baristas, kitchen staff, cleaners and a manager. Previously, employees carried out several different tasks during each shift. Explain how Adam Smith's division of labour might improve the café's productivity. Identify two possible disadvantages of greater specialisation."
      }
    ],
    recallChecklist: [
      "Define division of labour & cite Adam Smith (1776, Wealth of Nations) and his pin-factory benchmark (10 workers, 18 steps, ~50,000 pins/day).",
      "Explain all 3 Smithian productivity mechanisms applied to the Cork café: (1) dexterity/learning-by-doing, (2) zero task-switching time, (3) specialised tools/workflow.",
      "Note Smith's constraint: division of labour is 'limited by the extent of the market' (works because this is a BUSY Cork café!).",
      "Identify & explain TWO clear disadvantages (e.g. monotony/alienation/turnover; operational fragility/absenteeism bottlenecks; loss of cross-trained flexibility during quiet hours)."
    ],
    answerSections: [
      {
        heading: "1. How Division of Labour Raises Café Productivity (13 mins)",
        meta: "Smith (1776) · 3 mechanisms + extent of the market",
        blocks: [
          {
            type: "p",
            text: "In The Wealth of Nations (1776), Adam Smith demonstrated via his pin factory (10 specialised workers across 18 operations producing ~50,000 pins/day versus <20 working individually) that breaking work into specialised tasks dramatically raises output per worker (productivity). Applied to the Cork café, separating baristas, kitchen staff, cleaners, and management lifts throughput via three channels:"
          },
          {
            type: "bullets",
            items: [
              "Increased dexterity & learning-by-doing: Dedicated baristas master espresso dialing, milk texturing, and latte art far faster and with fewer wasted shots than generalists.",
              "Elimination of task-switching time: Previously, staff lost valuable peak-hour minutes washing hands between clearing tables, prepping sandwiches, and pulling shots; fixed stations eliminate setup/transition friction.",
              "Specialised equipment & layout: Workstations can be ergonomically organised around each role (espresso bar vs hot kitchen pass), raising output per labour hour and lowering average cost per customer served."
            ]
          },
          {
            type: "p",
            text: "Crucially, Smith noted that division of labour is limited by the 'extent of the market': because this café is busy with high footfall, it has sufficient daily volume to keep specialised baristas and kitchen staff continuously utilised."
          }
        ]
      },
      {
        heading: "2. Two Disadvantages of Greater Specialisation (9 mins)",
        meta: "Balanced critical evaluation",
        blocks: [
          {
            type: "bullets",
            items: [
              "1. Worker monotony, demotivation & higher staff turnover: Performing one repetitive task (e.g. only dishwashing/cleaning or pulling shots nonstop) reduces job variety and satisfaction — Smith himself warned excessive specialisation dulls worker engagement, raising recruitment and training costs in hospitality.",
              "2. Operational vulnerability & inflexibility (bottlenecks): Narrow specialisation makes the café fragile if a key specialist calls in sick or rushes shift unexpectedly (e.g. a sudden food rush while baristas cannot cook). During quiet mid-afternoon lulls, rigid role boundaries can also leave specialists idle, raising labour cost per sale."
            ]
          }
        ]
      }
    ],
    examinerTips: [
      "Always mention Smith's 'extent of the market' condition — it shows why a busy Cork city café benefits from specialisation whereas a tiny rural kiosk cannot!"
    ]
  },
  {
    id: "ec-sq-hayek-wages",
    shortLabel: "2 · Hayek Cork Wages",
    topic: "market",
    topicLabel: "Market System",
    sourceBadge: "Official Set 2 · Q2",
    title: "Hayek's Price Signals — Cork Pharma vs Hospitality Labour Market",
    questionParts: [
      {
        label: "Official Q2 — Prices as Signals in the Labour Market",
        marks: "25 marks",
        mins: 22,
        text: "A large pharmaceutical company in Cork expands production and begins offering higher wages to laboratory technicians. Meanwhile, local hospitality businesses report difficulties recruiting staff. Using Hayek's understanding of the price mechanism, explain how changes in wages can help coordinate the allocation of labour between these industries."
      }
    ],
    recallChecklist: [
      "Cite Friedrich Hayek (1945, 'The Use of Knowledge in Society') and spontaneous order ('human action, not human design').",
      "Explain the 2 roles of prices/wages: (1) Information signal (relays dispersed local scarcity without central planning) & (2) Incentive mechanism (motivates reallocation).",
      "Trace the exact chain: Pharma expansion → higher demand for labour → higher wages → draws workers/graduates toward pharma → tighter Cork labour pool → hospitality faces shortages and must raise wages, improve conditions, or substitute capital/automation.",
      "Briefly evaluate frictions/limits (skill mismatch — bar staff cannot instantly become lab techs; training lags; housing constraints in Cork)."
    ],
    answerSections: [
      {
        heading: "1. Hayek's Price Mechanism: Information & Incentives (14 mins)",
        meta: "Decentralised coordination without central command",
        blocks: [
          {
            type: "p",
            text: "Friedrich Hayek argued that economic knowledge — workers' skills, preferences, commutes, and firms' urgent staffing needs — is dispersed across thousands of individuals and cannot be collected by a central planner. Instead, market prices (including wages, the price of labour) act as compressed information signals generating spontaneous order ('the result of human action, but not of human design')."
          },
          {
            type: "bullets",
            items: [
              "Signal of rising scarcity & higher value: When the Cork pharma plant expands and raises lab-technician wages, that wage hike broadcasts a clear message across the regional economy: labour has become relatively more valuable in pharma. Workers and universities do not need to read the pharma firm's confidential expansion plans to react.",
              "Incentive for voluntary reallocation: Higher pharma wages attract qualified technicians from other firms/regions, pull STEM graduates out of part-time hospitality jobs, and incentivise students/workers to retrain for technical roles.",
              "Ripple adjustment in hospitality: As the wider Cork labour pool tightens, hospitality recruitment shortages signal that existing hospitality wages are below market-clearing levels. Cafés and hotels respond by raising wages where customers' willingness to pay allows, offering better shifts/conditions, or adopting labour-saving process innovations (e.g. QR ordering)."
            ]
          }
        ]
      },
      {
        heading: "2. Critical Nuance: Short-Run Frictions (8 mins)",
        meta: "Shows mature economic judgement",
        blocks: [
          {
            type: "p",
            text: "While wage signals move labour in the right direction without central quotas, adjustment is not instantaneous. Skill specificity prevents an untrained waiter from immediately becoming a lab technician (creating short-run bottlenecks until training/migration responds), and Cork housing shortages can dampen inward worker migration. Nevertheless, compared to centrally planned labour quotas, decentralised wage signals adapt far faster and more accurately to local conditions."
          }
        ]
      }
    ],
    examinerTips: [
      "Explicitly distinguish BOTH functions of wages: (1) transmitting dispersed INFORMATION about scarcity, and (2) providing INCENTIVES for workers and employers to adjust!"
    ]
  },
  {
    id: "ec-sq-labour-shift",
    shortLabel: "2a · Student Bar Shifts",
    topic: "ds",
    topicLabel: "Demand & Supply",
    sourceBadge: "Official Set 2a · Q2",
    title: "Students as Suppliers of Labour — Movement Along vs Shift",
    questionParts: [
      {
        label: "Official Q2 — Movement vs Shift in Labour Supply",
        marks: "25 marks",
        mins: 22,
        text: "A large nightclub increases its hourly wage for weekend bar staff from €14 to €17. At the same time, the university introduces additional compulsory Friday classes. Using a labour-market supply-and-demand diagram, explain how these developments could affect the number of students willing to work weekend shifts. Distinguish between a movement along the labour supply curve and a shift of that curve."
      }
    ],
    recallChecklist: [
      "Axes clearly labelled: Vertical = Hourly Wage (W, €), Horizontal = Quantity of Student Labour (Hours/Shifts, Q).",
      "Wage increase €14 → €17 = UPWARD MOVEMENT ALONG the labour supply curve (more hours offered because the own price of labour rose).",
      "Compulsory Friday classes = LEFTWARD SHIFT of the labour supply curve (S₀ → S₁): raises opportunity cost of working weekends, so fewer hours are offered at EVERY wage.",
      "State the AMBIGUOUS net effect on weekend student hours: the movement increases Qs while the shift decreases Qs — net result depends on which effect is stronger!"
    ],
    diagramKey: "supplyDemandShift",
    answerSections: [
      {
        heading: "1. Movement Along vs Shift of Labour Supply (13 mins)",
        meta: "Own-price vs non-price determinant",
        blocks: [
          {
            type: "bullets",
            items: [
              "Wage hike (€14 → €17) = Movement ALONG Labour Supply: Because the hourly wage is the price on the vertical axis, raising the wage from €14 to €17 moves students UP along their existing labour supply curve (S₀). Higher pay makes sacrificing weekend leisure more attractive, increasing the quantity of labour supplied (Law of Supply).",
              "Compulsory Friday classes = LEFTWARD SHIFT of Labour Supply (S₀ → S₁): Additional academic workload is a non-wage determinant (raising the opportunity cost of time and fatigue before Friday/weekend work). At EVERY possible wage — including €14 and €17 — fewer students are willing to supply weekend shifts, shifting the entire supply curve to the left."
            ]
          }
        ]
      },
      {
        heading: "2. Net Effect on Weekend Staff Numbers (9 mins)",
        meta: "Explicitly state ambiguity",
        blocks: [
          {
            type: "p",
            text: "Because the two forces push student hours in opposite directions, the net change in weekend student labour is AMBIGUOUS and depends on their relative magnitudes: (a) if the €3/hr (+21.4%) wage boost dominates the extra study burden, more students work at €17 than originally worked at €14; (b) if compulsory Friday classes severely tighten students' schedules (large leftward shift), fewer students work even at €17 — potentially requiring the nightclub to raise wages further or recruit non-student staff."
          }
        ]
      }
    ],
    examinerTips: [
      "Check your axes! In a labour market diagram, WAGE (W) is on the vertical axis and HOURS/WORKERS (L or Q) is on the horizontal axis, and STUDENTS are the SUPPLIERS of labour (while the nightclub is the DEMANDER)."
    ]
  },
  {
    id: "ec-sq-extra-shift",
    shortLabel: "4.1 · Extra 5h Shift",
    topic: "consumer",
    topicLabel: "Marginal Analysis",
    sourceBadge: "Official Set 4.1 · Q2",
    title: "Working an Additional 5-Hour Shift — Marginal Benefit vs Opportunity Cost",
    questionParts: [
      {
        label: "Official Q2 — Working an Additional Shift",
        marks: "25 marks",
        mins: 22,
        text: "A student works 15 hours per week in a restaurant and is offered an additional five-hour shift at €15 per hour. Explain how the student might use marginal analysis to decide whether to accept the shift. Consider additional earnings and the opportunity cost of reduced study and leisure time."
      }
    ],
    recallChecklist: [
      "Frame the decision strictly at the MARGIN (hours 16–20 only — the existing 15 hours are already chosen, not the full 20 hours!).",
      "Calculate Marginal Benefit (MB): 5 hours × €15 = €75 extra gross pay (minus any extra commute/tax, plus utility of spending that €75).",
      "Identify Marginal Opportunity Cost (MC): the value of the NEXT-BEST alternative foregone — reduced study/exam grades, sleep, leisure, or social life.",
      "Apply Diminishing Marginal Utility of Income AND Rising Marginal Cost of Effort: hours 16–20 hurt study/fatigue far more than hours 1–5 did!",
      "Decision rule: Accept if MB ≥ MC; reject if MC > MB (and explain why the decision changes during exam weeks vs summer break)."
    ],
    answerSections: [
      {
        heading: "1. Marginal Decision Rule Applied to Hours 16–20 (13 mins)",
        meta: "Compare MB vs MC at the margin",
        blocks: [
          {
            type: "p",
            text: "Rational decision-makers evaluate choices at the MARGIN — weighing the EXTRA benefit of the additional 5-hour shift (moving from 15 to 20 hours/week) against its EXTRA opportunity cost, rather than averaging across all 20 hours."
          },
          {
            type: "bullets",
            items: [
              "Marginal Benefit (MB): Direct extra earnings of 5 × €15 = €75 (less any incremental transport cost or tax). Economically, the student values the marginal utility those extra €75 buy (rent, groceries, savings, or social spending), plus any workplace experience/tips.",
              "Marginal Opportunity Cost (MC): Because weekly hours are scarce, accepting the shift sacrifices the highest-valued alternative use of those specific 5 hours — study time (potentially lowering module grades), rest/sleep, or leisure with friends."
            ]
          }
        ]
      },
      {
        heading: "2. Why Marginal Cost Rises & Context Matters (9 mins)",
        meta: "Diminishing MU of income + rising marginal fatigue",
        blocks: [
          {
            type: "p",
            text: "Because the student ALREADY works 15 hours/week, two forces pull against accepting: (1) Diminishing marginal utility of income — having already earned €225/week covering basic essentials, each extra euro delivers slightly less urgency than the first €100; and (2) Rising marginal opportunity cost — squeezing out hours 16–20 cuts into remaining scarce study and recovery time, hurting academic performance far more than the first 5 work hours did."
          },
          {
            type: "p",
            text: "Decision rule: Accept ONLY if the subjective utility of the €75 marginal benefit equals or exceeds the marginal opportunity cost of lost study/leisure (MB ≥ MC). Thus the same student might rationally ACCEPT in October (low study opportunity cost) yet REJECT in December exam week (very high marginal opportunity cost of lost revision)."
          }
        ]
      }
    ],
    examinerTips: [
      "Show the €75 figure (5 × €15) immediately and emphasise that the decision hinges on HOURS 16–20 specifically — never treat all 20 hours as one all-or-nothing block!"
    ]
  },
  {
    id: "ec-sq-ai-accountancy",
    shortLabel: "5 · AI Accountancy Costs",
    topic: "sellers",
    topicLabel: "Production & Costs",
    sourceBadge: "Official Set 5 · Q2",
    title: "AI Automation Software in an Accountancy Firm — Fixed, Variable & Marginal Costs",
    questionParts: [
      {
        label: "Official Q2 — Automation in an Accountancy Firm",
        marks: "25 marks",
        mins: 22,
        text: "An accountancy firm considers AI-assisted software to process invoices and routine reports. Distinguish fixed, variable and marginal costs and explain the possible effect on each. Why might the investment pay for a large firm but not a small practice?"
      }
    ],
    recallChecklist: [
      "Define Fixed Costs (FC: independent of output in SR), Variable Costs (VC: vary directly with output/clients), and Marginal Cost (MC = ΔTC/ΔQ).",
      "Explain exact direction of AI software on each: FC RISES (licence, setup, staff training, cybersecurity); VC FALLS (fewer junior billable hours per invoice/report); MC FALLS sharply (near-zero cost to process one extra invoice!).",
      "Explain the scale difference using Economies of Scale & AFC = FC/Q: large firms spread the hefty FC over thousands of invoices so ATC falls below manual ATC; small practices have too few invoices (high AFC outweighs VC saving — just like Lecture 8.2's 10k vs 20k pack check!)."
    ],
    diagramKey: "costCurvesMRMC",
    answerSections: [
      {
        heading: "1. Definitions & Impact of AI Software on Cost Structure (12 mins)",
        meta: "FC ↑ while VC ↓ and MC ↓",
        blocks: [
          {
            type: "bullets",
            items: [
              "Fixed Costs (FC): Costs that do not vary with short-run output (e.g. office rent, software licences). Effect: FC INCREASES substantially due to annual AI platform fees, data integration, staff training, and compliance/GDPR setup.",
              "Variable Costs (VC): Costs varying directly with client volume/reports processed (e.g. junior accountant hours). Effect: VC DECREASES per client file as routine invoice entry and reconciliation are automated.",
              "Marginal Cost (MC = ΔTC/ΔQ): Extra cost of processing one additional invoice or report. Effect: MC FALLS sharply toward near-zero (only minor compute/review time) compared to manual human labour per additional document."
            ]
          }
        ]
      },
      {
        heading: "2. Why It Pays for a Large Firm but Not a Small Practice (10 mins)",
        meta: "Spreading FC → Economies of Scale (AFC = FC/Q)",
        blocks: [
          {
            type: "p",
            text: "Average Total Cost equals AFC + AVC = (FC/Q) + AVC. Automation introduces a classic Economies of Scale trade-off: it raises the numerator of AFC while reducing AVC/MC."
          },
          {
            type: "p",
            text: "A LARGE accountancy firm processes tens of thousands of client invoices, spreading the fixed AI licence across huge volume (pushing AFC down to pennies per file). Its variable-cost savings massively outweigh the extra fixed cost, lowering ATC and boosting profit margins. Conversely, a SMALL local practice handles too few routine filings: the heavy fixed licence and transition/training costs spread over low Q produce a high AFC that exceeds the modest variable labour savings — actually RAISING its ATC (exactly like Lecture 8.2's SME losing €2,000 at 10,000 packs before breaking even at 12,857 packs!)."
          }
        ]
      }
    ],
    examinerTips: [
      "Bonus 1H1 link: Note that in the short run, transition/disruption costs and GDPR accuracy checks can delay savings even for mid-sized firms!"
    ]
  },
  {
    id: "ec-sq-cafes-mc",
    shortLabel: "8 · Campus Cafés (MC)",
    topic: "structure",
    topicLabel: "Market Structure",
    sourceBadge: "Official Set 8 · Q1",
    title: "Competition Between Campus Cafés — Monopolistic Competition",
    questionParts: [
      {
        label: "Official Q1 — Competition Between Cafés",
        marks: "25 marks",
        mins: 22,
        text: "Two cafés near a campus charge similar prices. One offers speciality coffee and study spaces; the other offers speed and convenience. Identify the most appropriate market structure and explain product differentiation, entry barriers and pricing power."
      }
    ],
    recallChecklist: [
      "Identify structure explicitly: MONOPOLISTIC COMPETITION (many sellers, slightly differentiated products, free/low barriers to entry & exit).",
      "Product differentiation: competing on non-price features (speciality beans & study ambiance vs speed/convenience/location) → creates downward-sloping residual demand.",
      "Pricing power: limited price-maker power (P > MC in SR, supernormal profit possible), constrained by close substitutes (high cross-price elasticity!).",
      "Entry barriers: low/none in LR → if cafés earn supernormal profit, new cafés enter, shifting each café's demand curve LEFT until P = AC (zero LR economic profit)."
    ],
    answerSections: [
      {
        heading: "1. Market Structure Identification & Characteristics (13 mins)",
        meta: "Monopolistic Competition",
        blocks: [
          {
            type: "p",
            text: "Campus cafés operate in MONOPOLISTIC COMPETITION — a prevalent real-world form of imperfect competition sitting closer to Perfect Competition than Monopoly, defined by many sellers, low long-run barriers to entry/exit, and differentiated products."
          },
          {
            type: "bullets",
            items: [
              "Product Differentiation: Although both sell coffee, each differentiates its bundle of benefits — one emphasises artisan quality, comfort, and Wi-Fi study space; the other emphasises rapid queue speed and grab-and-go convenience. This non-price competition creates mild customer loyalty.",
              "Limited Pricing Power: Because products are not identical, each café faces a downward-sloping (rather than horizontal) demand curve and acts as a modest price-maker (setting MR = MC with P > MC). However, pricing power is tightly constrained because the rival café is a close substitute (high positive XED / elastic demand) — raising price far above €4 causes students to switch.",
              "Low Entry Barriers: Opening a coffee shop requires modest capital and no patents or legal exclusivity. Anyone can enter or exit relatively freely."
            ]
          }
        ]
      },
      {
        heading: "2. Short-Run vs Long-Run Equilibrium (9 mins)",
        meta: "Free entry erodes supernormal profit to P = AC",
        blocks: [
          {
            type: "p",
            text: "In the SHORT RUN, a well-differentiated campus café can earn supernormal (positive economic) profits where P > AC at MR = MC. However, because entry barriers are low, those profits attract new rival cafés near campus, stealing customers and shifting each incumbent's residual demand curve LEFTWARD until demand sits tangent to Average Cost (P = AC). In the LONG RUN, economic profits fall to zero — though society still benefits from product diversity (choice between study spaces and quick coffee)."
          }
        ]
      }
    ],
    examinerTips: [
      "Sketching a mini 45-second SR vs LR Monopolistic Competition tangency graph (P = AC > MC in LR) matches your Lecture 6 p.26 handwritten notes and immediately lifts marks!"
    ]
  },
  {
    id: "ec-sq-pharma-patent",
    shortLabel: "8 · Patent Expiry",
    topic: "structure",
    topicLabel: "Market Structure",
    sourceBadge: "Official Set 8 · Q2",
    title: "Pharmaceutical Patent Expiry & Generic Entry",
    questionParts: [
      {
        label: "Official Q2 — Pharmaceutical Competition",
        marks: "25 marks",
        mins: 22,
        text: "A pharmaceutical company has exclusive patent protection for a medicine. Later, generics enter. Explain how expiry changes market structure, price, output and profits, distinguishing the patent period from the post-entry period."
      }
    ],
    recallChecklist: [
      "Patent period = LEGAL MONOPOLY (high legal barrier to entry, 1 seller, unique product, price-maker setting MR = MC with P_m > MC, restricted output Q_m, high supernormal profits, DWL).",
      "Post-expiry = shift toward PERFECT COMPETITION or competitive OLIGOPOLY/MONOPOLISTIC COMPETITION (bioequivalent generic substitutes enter, barriers fall).",
      "Exact shifts: Price FALLS dramatically toward MC/AC; Output EXPANDS (Q_m → Q_pc); incumbent's supernormal profits erode toward normal/zero economic profit; Consumer Surplus expands massively and DWL shrinks/disappears.",
      "Balanced evaluation: mention brand loyalty/marketing persistence (some patients still pay a slight brand premium) AND why patents existed initially (to reward high R&D costs)."
    ],
    diagramKey: "monopolyWelfareDWL",
    answerSections: [
      {
        heading: "1. During the Patent Period (Legal Monopoly) (10 mins)",
        meta: "MR = MC → High Pm, Low Qm, Supernormal Profit & DWL",
        blocks: [
          {
            type: "p",
            text: "Under patent protection, the firm holds a LEGAL MONOPOLY — a statutory barrier preventing rivals from selling the identical molecule. Facing the entire downward-sloping market demand curve (with MR twice as steep as D), the firm restricts output to where MR = MC (Q_m) and charges a high monopoly price P_m well above MC. It earns substantial long-run supernormal profits (justifying massive upfront R&D risk), but patients experience reduced Consumer Surplus and society incurs a Deadweight Loss (DWL)."
          }
        ]
      },
      {
        heading: "2. Post-Expiry Period (Generic Entry) (12 mins)",
        meta: "P ↓ toward MC, Q ↑, CS ↑↑, DWL disappears",
        blocks: [
          {
            type: "bullets",
            items: [
              "Market Structure Shift: Removing the legal barrier lets multiple generic manufacturers enter with chemically identical (bioequivalent) substitutes, shifting the market from Monopoly toward Perfect Competition (or competitive oligopoly).",
              "Price & Output: Competition forces price sharply down toward Marginal Cost / Average Total Cost (P_m → P_pc), while quantity supplied and patient access expand markedly (Q_m → Q_pc).",
              "Profits & Welfare: The originator's supernormal profits collapse toward normal profit (zero economic profit, P = AC), triggering a 'patent cliff'. The former monopoly profit rectangle transfers back to patients as Consumer Surplus, and the DWL triangle is eliminated.",
              "Real-world nuance: The originator may retain slight residual pricing power via brand recognition, doctor habits, or reformulations (monopolistic-competition elements), though generic substitution laws sharply compress margins."
            ]
          }
        ]
      }
    ],
    examinerTips: [
      "Draw the Lecture 6 Patented Drug Monopoly vs PC diagram (Pm, Qm, Ppc, Qpc, CS, PS, DWL) — it takes 90 seconds and directly visually proves every point!"
    ]
  },
  {
    id: "ec-sq-rest-process",
    shortLabel: "9 · Restaurant Process",
    topic: "innovation",
    topicLabel: "Innovation",
    sourceBadge: "Official Set 9 · Q1",
    title: "Process Innovation in a Restaurant — Supply Shift & Who Benefits?",
    questionParts: [
      {
        label: "Official Q1 — Process Innovation in a Restaurant",
        marks: "25 marks",
        mins: 22,
        text: "A restaurant introduces automated ordering and kitchen-management software, reducing labour per meal without changing the menu. Explain why this is process rather than product innovation. With a supply-and-demand diagram, show how widespread adoption could affect the market for meals. Who benefits?"
      }
    ],
    recallChecklist: [
      "Define Process vs Product innovation (OECD Oslo Manual 2018): menu/good unchanged (NOT product innovation); internal business function/delivery improved & brought into operational use (PROCESS innovation).",
      "Mechanism: higher labour productivity → lower unit variable/marginal cost (after covering fixed software cost) → industry Supply shifts RIGHT/DOWN (S₀ → S₁).",
      "Equilibrium result on S&D diagram: lower market price (P₀ → P₁) and higher quantity of meals sold (Q₀ → Q₁).",
      "Who benefits & who loses? Early adopters earn temporary innovation rents; once widely adopted, CONSUMERS capture lasting gains (lower P, faster service, higher CS); software providers gain; some displaced waiting/admin staff may lose jobs (winners & losers!)."
    ],
    diagramKey: "innovationProductProcess",
    answerSections: [
      {
        heading: "1. Why This Is Process Rather Than Product Innovation (9 mins)",
        meta: "OECD Oslo Manual (2018) distinction",
        blocks: [
          {
            type: "p",
            text: "Under the OECD/Eurostat Oslo Manual (2018), PRODUCT innovation introduces a new or significantly improved good/service to raise customer willingness to pay (Demand side), whereas BUSINESS PROCESS innovation brings a significantly improved operational function (production, ordering, logistics, ICT) into use to cut costs or boost speed (Supply side). Because the menu items remain identical while internal order-taking and kitchen coordination become more labour-efficient, this is clearly a PROCESS innovation."
          }
        ]
      },
      {
        heading: "2. Market Diagram & Distributional Effects — Who Benefits? (13 mins)",
        meta: "S₀ → S₁ · P ↓, Q ↑ · Winners vs Losers",
        blocks: [
          {
            type: "p",
            text: "Diagram effect: As restaurants across the industry adopt the software, lower labour input per meal reduces Marginal Cost and Average Cost (assuming sufficient scale to cover fixed software fees). Industry Supply shifts RIGHT/DOWN from S₀ to S₁ along a downward-sloping Demand curve. Equilibrium price falls (P₀ → P₁) and equilibrium quantity of meals rises (Q₀ → Q₁)."
          },
          {
            type: "bullets",
            items: [
              "Early-adopting restaurants: Initially earn temporary Schumpeterian innovation rents (lower costs while market price is still P₀). Once adoption becomes widespread, competition drives prices down toward the new lower ATC, eroding excess rents.",
              "Consumers (Diners): Major long-run winners — paying lower prices (P₁ < P₀) for more meals (Q₁ > Q₀) and faster service, expanding Consumer Surplus.",
              "Tech/software vendors & complementary staff: Benefit from software sales and higher productivity/pay for remaining skilled chefs/managers.",
              "Potential losers: Routine order-taking staff may face reduced hours or displacement unless lower meal prices expand dining volume enough (elastic demand) to preserve total employment."
            ]
          }
        ]
      }
    ],
    examinerTips: [
      "Draw the Process Innovation supply shift (S₀ → S₁) cleanly — and explicitly distinguish the EARLY ADOPTER phase (temporary innovation rent) from WIDESPREAD ADOPTION (lower market price passing gains to consumers)!"
    ]
  },
  {
    id: "ec-sq-app-invent",
    shortLabel: "9 · App Invention→Launch",
    topic: "innovation",
    topicLabel: "Innovation",
    sourceBadge: "Official Set 9 · Q2",
    title: "Retail Forecasting App — Invention, Innovation & Commercialisation",
    questionParts: [
      {
        label: "Official Q2 — Invention to Commercial Innovation",
        marks: "25 marks",
        mins: 22,
        text: "A developer creates an app helping small retailers forecast demand and reduce unsold stock. Distinguish invention, innovation and commercialisation. Identify two economic considerations before launch. Explain why technical success may not mean commercial success."
      }
    ],
    recallChecklist: [
      "Distinguish all 3 cleanly: (1) Invention = novel technical code/prototype not yet in use; (2) Innovation (Oslo Manual) = implemented/made available to users; (3) Commercialisation = scaling adoption, sales, pricing, and sustainable profitable revenue.",
      "Cite a concrete example (e.g. the laser as 'a solution looking for a problem', or early shipping boxes before ISO standards).",
      "Two economic pre-launch considerations: (a) Customer willingness to pay vs subscription pricing & payback for cash-strapped small retailers; (b) Fixed/variable development, marketing & support costs vs addressable market size (plus competitive rivals/switching costs).",
      "Explain why technical success ≠ commercial success (customers may not value/trust the tool, switching/training costs exceed perceived savings, weak distribution/diffusion — link to IVC Convert & Diffuse!)."
    ],
    answerSections: [
      {
        heading: "1. Invention vs Innovation vs Commercialisation (10 mins)",
        meta: "Oslo Manual (2018) + Lecture 8.1/8.2",
        blocks: [
          {
            type: "bullets",
            items: [
              "Invention: The developer's novel forecasting algorithm or working prototype on a laptop — technical possibility only; it has not yet reached retailers (just as the early laser was 'a solution looking for a problem').",
              "Innovation: Making the significantly improved app actually available to small retailers and bringing it into operational use (economic implementation). Crucially, under the Oslo Manual, a launched app counts as an innovation even if it fails to profit.",
              "Commercialisation: Converting the implemented innovation into sustained market adoption, revenue, and economic profit through pricing, distribution, onboarding, and scaling (Stage 3 Diffusion in the Innovation Value Chain)."
            ]
          }
        ]
      },
      {
        heading: "2. Pre-Launch Economic Checks & Why Tech Success ≠ Commercial Success (12 mins)",
        meta: "WTP vs Cost + Diffusion/Switching barriers",
        blocks: [
          {
            type: "bullets",
            items: [
              "Economic Consideration 1 — Customer Willingness to Pay (WTP) vs Savings: Do small retailers lose enough unsold stock to justify paying a monthly fee? The developer must validate real customer need (not build in a vacuum!).",
              "Economic Consideration 2 — Full Cost Structure & Scale: Upfront fixed R&D, cloud hosting, customer support, and customer-acquisition costs must be recovered over a realistic paying subscriber base (positive NPV / sufficient scale).",
              "Why technical brilliance can still flop commercially: Even a 99%-accurate algorithm fails if (a) small shopkeepers lack clean POS/EPOS data or time to learn new software (high switching/transition costs), (b) free spreadsheet/POS built-in substitutes already exist (Porter's Threat of Substitutes), (c) pricing exceeds perceived benefit, or (d) the developer lacks sales/distribution channels to diffuse the app (IVC Diffusion bottleneck)."
            ]
          }
        ]
      }
    ],
    examinerTips: [
      "Explicitly note the Oslo Manual trick from Lecture 8.2 Vevox Check: 'A launched product that makes a loss IS still an innovation — innovation is not synonymous with commercial success!'"
    ]
  },
  {
    id: "ec-sq-ivc-diag",
    shortLabel: "8.3 · IVC Bottlenecks",
    topic: "innovation",
    topicLabel: "Innovation Value Chain",
    sourceBadge: "Lecture 8.3 · Applied Cases",
    title: "Diagnosing Weakest Links in the Innovation Value Chain (IVC)",
    questionParts: [
      {
        label: "Lecture 8.3 Applied Cases — Find the Weakest Link",
        marks: "25 marks",
        mins: 22,
        text: "(a) Firm A generates 100 ideas, develops 2, and launches 1 successfully. Firm B generates 10 ideas, develops 8, but customers adopt none. Diagnose each firm's weakest link in Hansen & Birkinshaw's Innovation Value Chain and propose one targeted remedy. (b) A digital accounting start-up has 40 developer feature ideas but has interviewed zero SME customers — is this an idea-generation problem or a customer-validation problem?"
      }
    ],
    recallChecklist: [
      "Draw Generate → Convert → Diffuse (Hansen & Birkinshaw, 2007) and state the Weakest-Link principle ('one size doesn't fit all').",
      "Firm A (100 → 2 → 1) = CONVERSION-POOR bottleneck (funding/selection/development). Remedy: multichannel seed funding (Shell GameChanger) or safe havens (Tenco) — NOT more brainstorming!",
      "Firm B (10 → 8 → 0) = DIFFUSION-POOR bottleneck (spread & commercialisation). Remedy: internal idea evangelists (Sara Lee's Martin Muñoz / Sanex), launch training, and aligned local rollout incentives.",
      "Accounting Start-up (40 features, 0 interviews) = CUSTOMER-VALIDATION / SELECTION problem (and missing external customer sourcing) — building unvalidated tech risks commercial failure."
    ],
    diagramKey: "innovationValueChain",
    answerSections: [
      {
        heading: "1. Diagnosing Firm A & Firm B Using the IVC (14 mins)",
        meta: "Hansen & Birkinshaw (2007) · Evidence over intuition",
        blocks: [
          {
            type: "p",
            text: "Hansen & Birkinshaw (2007) model innovation as a connected 3-stage, 6-link Innovation Value Chain: Generate (In-house, Cross-pollination, External) → Convert (Selection, Development) → Diffuse (Spread). A firm's innovation capacity is capped by its WEAKEST link — strengthening an already-strong stage can even worsen bottlenecks."
          },
          {
            type: "bullets",
            items: [
              "Firm A (100 ideas → 2 developed → 1 launched) — CONVERSION-POOR: Idea generation is abundant, and once developed, half launch successfully; the choke point is Stage 2 (Selection & Development: only 2% conversion!). Running more brainstorming would overload screening further. Targeted fix: Create multichannel seed funding with milestone gates (like Shell's GameChanger, $300k–$500k seed grants) or protected 'safe havens' with senior project champions (like UK tech firm Tenco, where 9 of 13 ventures succeeded).",
              "Firm B (10 ideas → 8 developed → 0 adopted) — DIFFUSION-POOR: Conversion is strong (80%), but Stage 3 (Spread/Commercialisation) fails completely. Targeted fix: Appoint empowered internal 'idea evangelists' (like Sara Lee's Martin Muñoz spreading Sanex from Spain to 29 countries), build sales/training capability, and track KPIs like % market penetration and months to full diffusion."
            ]
          }
        ]
      },
      {
        heading: "2. Digital Accounting Start-Up: Validation vs Generation (8 mins)",
        meta: "Link external sourcing to Convert/Select",
        blocks: [
          {
            type: "p",
            text: "With 40 internal suggestions and zero SME interviews, this is primarily a CUSTOMER-VALIDATION (and external idea-sourcing) problem — NOT an idea-quantity problem. Generating 40 more developer ideas without checking customer willingness to pay wastes scarce capital. Following Intuit's QuickBooks Simple Start ('40 follow-me-homes' with small firms + rapid stripped-down prototypes), the start-up must immediately interview SME buyers to validate which 1–2 problems actually merit funding and development."
          }
        ]
      }
    ],
    examinerTips: [
      "Always pair the Hansen & Birkinshaw diagnosis with a concrete real-world company remedy (P&G Connect & Develop, Shell GameChanger, Tenco, or Sara Lee Sanex) — Dr. McElroy specifically assigned the full 2007 HBR paper!"
    ]
  }
];
