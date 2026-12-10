/* ==========================================================================
   EC2204 Business Economics 1 — Concept & Applied MCQ Bank (40 Questions)
   20 Applied Business Scenarios + 20 Quick Checks (incl. Lecture Vevox Checks,
   Shareholder Wealth Checks & Oslo Manual / IVC Diagnostics)
   Note: Intertemporal Choice (Borrowing/Lending) is excluded per lecture notes.
   ========================================================================== */

window.EC2204_MCQ_TOPICS = [
  { id: "all", label: "All Topics" },
  { id: "pestle", label: "PESTLE & Firm Goal" },
  { id: "market", label: "Market System" },
  { id: "ds", label: "Demand & Supply" },
  { id: "consumer", label: "MU & Elasticity" },
  { id: "sellers", label: "Costs & Profit" },
  { id: "welfare", label: "Surplus & Welfare" },
  { id: "structure", label: "Market Structure" },
  { id: "trade", label: "Trade & Comp. Adv." },
  { id: "innovation", label: "Innovation & IVC" }
];

window.EC2204_MCQS = [
  // ==================== 1. PESTLE & GOAL OF THE FIRM ====================
  {
    id: "ec-mcq-1",
    kind: "scenario",
    topic: "pestle",
    topicLabel: "PESTLE & Firm Goal",
    examLink: "Official Set 1.1 · PESTLE",
    title: "PESTLE Categorisation + Application: Irish Bakery in the UK",
    scenario: "An Irish artisan bakery plans to export chilled scones to UK supermarkets. Its finance manager flags three external developments: (1) Sterling depreciating 10% against the Euro, (2) new post-Brexit customs border inspection paperwork at UK ports, and (3) rising UK consumer preference for low-sugar, clean-label foods.",
    q: "How should these three factors be categorised under PESTLE, and what is the immediate commercial effect of Sterling depreciation on the Irish exporter?",
    options: [
      "(1) Political, (2) Economic, (3) Environmental; Sterling depreciation makes Irish exports cheaper for UK buyers.",
      "(1) Economic, (2) Political/Legal, (3) Social; Sterling depreciation makes Irish exports MORE expensive in £ terms (or shrinks € revenue per £ sold).",
      "(1) Legal, (2) Technological, (3) Economic; exchange rates do not affect exporters' revenue.",
      "(1) Economic, (2) Social, (3) Legal; Sterling depreciation automatically eliminates customs tariffs."
    ],
    answer: 1,
    explanation: "Exchange rates sit under Economic, post-Brexit trade/customs policy under Political (and regulatory compliance under Legal), and health/diet trends under Social. When Sterling weakens against the Euro, either UK prices must rise in £ (hurting sales) or each £ earned converts into fewer Euros for the Irish bakery.",
    trap: "Dr. McElroy's checklist specifically notes that PESTLE assessment combines CATEGORISATION with APPLICATION — always state whether a factor is an opportunity or risk and why it matters strategically.",
    relatedShortId: "ec-sq-pestle"
  },
  {
    id: "ec-mcq-2",
    kind: "definition",
    topic: "pestle",
    topicLabel: "PESTLE & Firm Goal",
    examLink: "Lecture 1 · PESTLE Critique",
    title: "Critical Limitation of PESTLE Analysis",
    q: "An Irish SME has completed a detailed PESTLE scan of the UK market. Which of the following is a core DISADVANTAGE of PESTLE emphasised in lectures?",
    options: [
      "It requires expensive proprietary econometric software to run.",
      "It focuses exclusively on internal operational costs and ignores macro trends.",
      "It ignores internal firm capabilities/strengths, is qualitative/subjective, and risks 'analysis paralysis'.",
      "It can only be used by publicly listed multinational corporations."
    ],
    answer: 2,
    explanation: "Lecture 1 highlights four disadvantages: PESTLE ignores internal factors (cash reserves, production capacity, management skills), can be overly simplistic (mere bullet lists), is subjective/qualitative, and risks analysis paralysis by drowning managers in irrelevant data.",
    trap: "Remember the nuance handwritten in your slides: simplicity is BOTH an advantage (fast, low-cost overview) AND a disadvantage (risks superficial lists without prioritisation!).",
    relatedShortId: "ec-sq-pestle"
  },
  {
    id: "ec-mcq-3",
    kind: "definition",
    topic: "pestle",
    topicLabel: "PESTLE & Firm Goal",
    examLink: "Lecture 2 · Shareholder Wealth Model",
    title: "Why Shareholder Wealth Beats Simple Profit Maximisation",
    q: "According to the Shareholder Wealth Maximisation Model (V0 × Shares = Σ πt / (1 + ke)^t), what two critical shortcomings of static single-period profit maximisation does it overcome?",
    options: [
      "It eliminates all fixed costs and ignores variable costs.",
      "It explicitly accounts for the TIMING of future cash flows (discounting) and differential RISK (via ke).",
      "It guarantees every project has a simple payback period under 3 years.",
      "It replaces economic profit with accounting profit."
    ],
    answer: 1,
    explanation: "Static profit maximisation ignores when profits arrive and how uncertain they are. Discounting expected future cash flows at investors' required rate of return (ke) explicitly values earlier cash flows more highly and penalises riskier cash flows with a higher discount rate.",
    trap: "Watch the denominator effect: a HIGHER discount rate (ke) REDUCES the present value and lowers shareholder wealth!",
    relatedShortId: "ec-calc-npv1"
  },
  {
    id: "ec-mcq-4",
    kind: "scenario",
    topic: "pestle",
    topicLabel: "PESTLE & Firm Goal",
    examLink: "Official Set 1.2 · NPV Q4c",
    title: "Financing Source vs Project Discount Rate",
    scenario: "A small bakery is evaluating an automated oven using NPV. The owner currently earns 2% interest on cash savings, or could borrow from a bank at 11% interest. The bakery's overall risk-adjusted cost of capital for equipment investments is 9%.",
    q: "How should the choice between using 2% savings vs an 11% loan affect the discount rate used to evaluate the oven?",
    options: [
      "Use 2% if paid from savings because cash sitting in the bank is nearly 'free'.",
      "Use 11% only if financed by the loan, and 0% if financed by retained profits.",
      "The discount rate should primarily reflect the RISK and opportunity cost of the investment project (9%), NOT merely the cheap 2% deposit rate — though a high borrowing cost (11%) signals financing risk/higher WACC if debt is required.",
      "Discount rates only apply to multinational companies, so the bakery should use simple payback instead."
    ],
    answer: 2,
    explanation: "Using 2% understates the true opportunity cost of capital because the automated oven is far riskier than a risk-free bank deposit. The discount rate must match the project's risk profile; however, if the firm is capital-constrained and must borrow at 11%, that marginal cost of debt raises the hurdle/financing cost and must be checked against the thin +€356 NPV.",
    trap: "Never say internal cash is 'free' (0% cost) or equate a risky bakery machine's discount rate to a safe 2% deposit account!",
    relatedShortId: "ec-calc-npv4"
  },
  {
    id: "ec-mcq-5",
    kind: "definition",
    topic: "pestle",
    topicLabel: "PESTLE & Firm Goal",
    examLink: "Core Reading · Shareholder Wealth MCQs",
    title: "Theories of Profit & The Agency Problem",
    q: "In the Shareholder Wealth reading, when pharmaceutical firms earn 26.5% returns compared with 15% for average firms due to high R&D failure uncertainty, which theory of profit explains this, and which measure reduces the Agency Problem?",
    options: [
      "Dynamic Equilibrium (Frictional) theory; paying managers strictly by total expenses.",
      "Risk-Bearing theory of profit; tying executive pay to profitability and stock options.",
      "Monopoly theory of profit; prohibiting managers from owning any company shares.",
      "Managerial Efficiency theory; eliminating internal audits."
    ],
    answer: 1,
    explanation: "Above-normal returns compensating owners for high residual risk reflect the Risk-Bearing Theory of Profit (whereas temporary oil-price spikes after the 1990 Iraq/Kuwait shock reflect Dynamic Equilibrium/Frictional profit). Aligning incentives via profit-based pay, share ownership, or stock options directly reduces the Agency Problem.",
    trap: "Memorise all 5 Theories of Profit from the reading: Risk-Bearing, Dynamic Equilibrium (Frictional), Monopoly, Innovation, and Managerial Efficiency."
  },

  // ==================== 2. MARKET SYSTEM: SMITH & HAYEK ====================
  {
    id: "ec-mcq-6",
    kind: "definition",
    topic: "market",
    topicLabel: "Market System",
    examLink: "Lecture 3 · Efficiency vs Equity",
    title: "Technical Efficiency vs Allocative (Pareto) Efficiency",
    q: "A factory produces 10,000 winter coats using the minimum possible fabric, energy, and labour — zero material is wasted — yet it produces only unpopular neon-orange coats that consumers refuse to buy. Which statement is correct?",
    options: [
      "The factory is both technically efficient and allocatively efficient.",
      "The factory is technically efficient (maximising output from inputs) but allocatively INEFFICIENT (failing to maximise society's well-being).",
      "The factory is allocatively efficient because it uses minimal fabric.",
      "The factory is equitable but technically inefficient."
    ],
    answer: 1,
    explanation: "Technical efficiency concerns producing maximum output/value with minimum input waste; Allocative (Pareto) efficiency asks whether society's resources are directed to the goods people actually value most. Producing unwanted goods wastes resources that could yield higher well-being elsewhere.",
    trap: "Your notes explicitly define 'waste' as 'resources that could be used in another context for better efficiency' — a classic failure of command-economy production quotas!"
  },
  {
    id: "ec-mcq-7",
    kind: "scenario",
    topic: "market",
    topicLabel: "Market System",
    examLink: "Lecture 3 · Hayek & CORE 8.1 Lincoln",
    title: "Hayek's Price Signals: The 1861 Civil War Cotton Blockade",
    scenario: "When Abraham Lincoln ordered the Union naval blockade of Confederate ports in 1861, US cotton exports collapsed. Without any international central planner issuing orders, Lancashire textile mills halved cotton consumption, switched rapidly to Indian, Egyptian, and Brazilian cotton, and machinery maker Dobson & Barlow boomed inventing new spinning machines tailored for shorter Indian fibres.",
    q: "Which economic principle does this historical case best illustrate?",
    options: [
      "Command quotas are required to coordinate supply chains during wartime shortages.",
      "Hayek's insight that price spikes transmit dispersed scarcity information and incentivise spontaneous adaptation ('human action, not human design').",
      "Economies of scale always eliminate input shortages automatically.",
      "Perfectly inelastic supply prevents markets from ever adjusting."
    ],
    answer: 1,
    explanation: "As CORE 8.1 and Lecture 3 highlight, the 6× jump in cotton prices shouted two messages across the globe: conserve US cotton, and find alternative sources and technologies. Tens of thousands of actors adjusted in the right direction without anyone needing to understand the full global picture.",
    trap: "Pair this with Leonard Read's 'I, Pencil' (1958) and Smith's Invisible Hand in Section B essays — and always evaluate limits (e.g. the cotton boom worsened slavery in Egypt!).",
    relatedEssayId: "ec-essay-market"
  },
  {
    id: "ec-mcq-8",
    kind: "scenario",
    topic: "market",
    topicLabel: "Market System",
    examLink: "Official Set 2 · Smith & Hayek Q1",
    title: "Adam Smith's Division of Labour in a Busy Cork Café",
    scenario: "A Cork city café previously had every staff member take orders, make espresso, cook toasted sandwiches, and clear tables. After redesigning shifts so dedicated baristas pull shots, kitchen staff prep food, and floor staff clear tables, hourly throughput rises 45%.",
    q: "Which of the following correctly pairs Adam Smith's mechanism with a genuine DISADVANTAGE of this greater specialisation?",
    options: [
      "Mechanism: central production quotas; Disadvantage: lower output per worker.",
      "Mechanism: dexterity, less task-switching time, specialised workflow; Disadvantage: worker monotony/boredom and vulnerability if one specialist calls in sick.",
      "Mechanism: higher fixed rent; Disadvantage: rising marginal product.",
      "Mechanism: price collusion; Disadvantage: perfect competition."
    ],
    answer: 1,
    explanation: "Adam Smith (1776) identified three sources of productivity gains from division of labour: greater skill/dexterity, time saved not switching tasks, and specialised tools/equipment (his pin factory: 10 workers across 18 operations making ~50,000 pins/day). Drawbacks include repetitive monotony, lower job satisfaction, and operational bottlenecks if a key specialist is absent.",
    trap: "Official Set 2 Q1 explicitly asks for BOTH productivity gains AND two disadvantages — never give a one-sided answer!",
    relatedShortId: "ec-sq-cafe-smith"
  },
  {
    id: "ec-mcq-9",
    kind: "definition",
    topic: "market",
    topicLabel: "Market System",
    examLink: "Lecture 3 · Divergence in Capitalist Growth",
    title: "Why Not All Market Economies Grow Equally Fast",
    q: "Lecture 3 compares East vs West Germany and South Korea vs Argentina/Nigeria. While market economies far outperformed command economies (average $8,030 vs $930 GDP/capita), why do some capitalist economies still lag behind others?",
    options: [
      "Because price signals only function in European climates.",
      "Because capitalism works identically regardless of laws, governance, or infrastructure.",
      "Success also depends on economic conditions (secure property/functioning markets), political institutions (rule of law/regulation), and government provision of essential public goods (education, infrastructure).",
      "Because capitalist economies forbid any government involvement."
    ],
    answer: 2,
    explanation: "Lecture 3 (slide 14) stresses 'Divergence in Growth': markets alone are not enough. Thriving market economies depend on sound economic institutions, stable political governance, and effective government provision of essential public services and infrastructure.",
    trap: "Crucial for critical evaluation in any Smith/Hayek essay: market coordination is imperfect and requires supportive institutions (linking directly to Lisa Cook later in the course!).",
    relatedEssayId: "ec-essay-market"
  },

  // ==================== 3. DEMAND, SUPPLY & EQUILIBRIUM ====================
  {
    id: "ec-mcq-10",
    kind: "scenario",
    topic: "ds",
    topicLabel: "Demand & Supply",
    examLink: "Official Set 2a · Q2 Labour Supply",
    title: "Movement Along vs Shift of Student Labour Supply",
    scenario: "A Cork nightclub raises its weekend hourly bar wage from €14 to €17. At the exact same time, UCC introduces additional compulsory Friday morning assessments that leave students needing more weekend study time.",
    q: "How do these two events appear on a student weekend labour supply diagram (Wage on vertical axis, Hours on horizontal axis)?",
    options: [
      "Both events shift the labour supply curve to the right.",
      "The wage rise (€14→€17) is an upward MOVEMENT ALONG the labour supply curve; compulsory Friday classes cause a LEFTWARD SHIFT of the labour supply curve.",
      "The wage rise shifts the labour supply curve right; compulsory classes cause a downward movement along the curve.",
      "Both events only affect labour demand, leaving labour supply unchanged."
    ],
    answer: 1,
    explanation: "A change in the good's own price (here, the hourly wage) ALWAYS causes a movement along the existing supply curve. A non-wage factor increasing the opportunity cost of working weekends (compulsory Friday classes/study burden) reduces willingness to work at EVERY wage, shifting the entire labour supply curve LEFT.",
    trap: "The single most common D&S exam mistake is shifting the curve when only the own price/wage changed!",
    relatedShortId: "ec-sq-labour-shift"
  },
  {
    id: "ec-mcq-11",
    kind: "scenario",
    topic: "ds",
    topicLabel: "Demand & Supply",
    examLink: "Tutorial 1 · European Butter 2017",
    title: "Simultaneous Shifts: The 2017 European Butter Crisis",
    scenario: "In 2017, global butter demand surged (Chinese milk imports +38%, Western consumers switching back from margarine after neutral heart-disease studies), while European butter supply fell (-5% production after earlier farm exits; stockpiles down 98%).",
    q: "When Demand shifts RIGHT and Supply shifts LEFT simultaneously, what happens to equilibrium price (P*) and equilibrium quantity (Q*)?",
    options: [
      "P* falls unambiguously; Q* rises unambiguously.",
      "P* rises unambiguously; Q* is AMBIGUOUS (depends on the relative magnitude of the demand vs supply shift).",
      "P* is ambiguous; Q* falls unambiguously.",
      "Both P* and Q* stay unchanged because the two shifts cancel out."
    ],
    answer: 1,
    explanation: "A rightward demand shift pushes P↑ and Q↑; a leftward supply shift pushes P↑ and Q↓. Both push P upward (so P* skyrockets unambiguously!), while they pull Q in opposite directions (making Q* ambiguous without knowing which shift is larger).",
    trap: "Always explicitly state WHICH variable is ambiguous in any simultaneous-shift question — Dr. McElroy's revision checklist specifically flags this!",
    relatedEssayId: "ec-essay-t1-butter"
  },
  {
    id: "ec-mcq-12",
    kind: "definition",
    topic: "ds",
    topicLabel: "Demand & Supply",
    examLink: "Lecture 3 · Strawberries Surplus & Shortage",
    title: "Market Clearing, Excess Supply & Excess Demand",
    q: "In Lecture 3's strawberry market, equilibrium is €6/punnet (Qd = Qs = 500). If the price is temporarily €10/punnet (Qd = 100, Qs = 900), what exists and how does the market adjust?",
    options: [
      "Excess demand (shortage) of 800 punnets; buyers bid the price up further.",
      "Excess supply (surplus) of 800 punnets; unsold inventories lead sellers to cut prices toward €6.",
      "Market equilibrium because 900 punnets are supplied.",
      "A leftward shift of the demand curve until price hits €10."
    ],
    answer: 1,
    explanation: "At P = €10 > P* = €6, Qs (900) exceeds Qd (100), creating an excess supply (surplus) of 800 punnets. To clear perishable unsold stock, sellers cut prices, causing Qd to rise and Qs to fall along the curves until Qd = Qs = 500 at €6.",
    trap: "Remember: adjustment back to equilibrium from a non-equilibrium price happens via MOVEMENTS ALONG the curves, not shifts!"
  },
  {
    id: "ec-mcq-13",
    kind: "scenario",
    topic: "ds",
    topicLabel: "Demand & Supply",
    examLink: "Official Set 2a Essay · Cork Tech Workers",
    title: "Short-Run vs Long-Run Supply Response: Cork Housing vs Cafés",
    scenario: "A multinational tech firm announces 1,000 new well-paid jobs in Cork city. Demand jumps immediately for both rental apartments and nearby cafés.",
    q: "Why will the SHORT-RUN price increase be much sharper in Cork rental housing than in Cork cafés?",
    options: [
      "Because housing is an inferior good whereas coffee is a luxury good.",
      "Because rental housing has highly INELASTIC short-run supply (planning, land, and construction take years), forcing adjustment mainly onto rents, whereas cafés can expand hours/staff/capacity much faster.",
      "Because cafés face higher fixed entry barriers than apartment developers.",
      "Because coffee demand is perfectly inelastic."
    ],
    answer: 1,
    explanation: "When demand surges, the split between price rise and quantity rise depends on Price Elasticity of Supply (PES). Housing supply is steep/inelastic in the short run (remember your handwritten Cork note: student rent doubled €400→€800 between 2018–2026 amid migration, Brexit, and fewer construction workers!), so rents spike sharply. Cafés have far more elastic supply (extra shifts, tables, new entrants), absorbing demand largely through higher quantity.",
    trap: "Always connect D&S timing differences to PES determinants: inventory, ease of hiring/scaling, and time horizon!",
    relatedEssayId: "ec-essay-cork-housing"
  },

  // ==================== 4. CONSUMER CHOICE, MU & ELASTICITY ====================
  {
    id: "ec-mcq-14",
    kind: "scenario",
    topic: "consumer",
    topicLabel: "MU & Elasticity",
    examLink: "Lecture 4 · Equimarginal Principle",
    title: "Applying the Equimarginal Principle (MUx/Px = MUy/Py)",
    scenario: "A student currently spends her entire weekly entertainment budget on cinema trips (€10 each, last trip gave MU = 120) and pizzas (€10 each, last pizza gave MU = 160). Both goods experience diminishing marginal utility.",
    q: "Is she maximising total utility, and how should she adjust her spending?",
    options: [
      "Yes — because both goods cost €10, she is already at equilibrium.",
      "No — Pizza yields 16 utils/€ vs Cinema's 12 utils/€, so she should buy MORE pizza and FEWER cinema trips until MU/P equalises.",
      "No — she should buy MORE cinema trips because 120 is lower than 160.",
      "No — she should stop buying both goods."
    ],
    answer: 1,
    explanation: "Value for money is MU/P: Pizza delivers 160/10 = 16 utils per euro, beating Cinema's 120/10 = 12 utils per euro. Shifting €10 from Cinema to Pizza gains ~160 utils while losing ~120 utils (net gain!). As she buys more pizza and fewer films, MU_pizza falls and MU_cinema rises until MU_F/P_F = MU_P/P_P.",
    trap: "Never compare raw MU alone if prices differ — ALWAYS compare marginal utility PER EURO (MU / P)!",
    relatedEssayId: "ec-essay-subscriptions"
  },
  {
    id: "ec-mcq-15",
    kind: "definition",
    topic: "consumer",
    topicLabel: "MU & Elasticity",
    examLink: "Lecture 4 · Linear Demand Curve Trap",
    title: "Slope vs Elasticity Along a Straight-Line Demand Curve",
    q: "Moving downward from top-left to bottom-right along a straight-line (linear) downward-sloping demand curve, what happens to SLOPE and PRICE ELASTICITY OF DEMAND (PED)?",
    options: [
      "Both slope and elasticity stay constant everywhere along the line.",
      "Slope is constant (absolute change), while PED FALLS from elastic (>1) in the upper half, to UNIT ELASTIC (=1) at the midpoint, to inelastic (<1) in the lower half.",
      "Slope changes while PED stays permanently at 1.",
      "PED is perfectly elastic (=1) at the midpoint."
    ],
    answer: 1,
    explanation: "Slope (ΔP/ΔQ) measures absolute changes and is constant on a straight line. Elasticity (%ΔQ/%ΔP) measures RELATIVE percentage changes: at high P and low Q, a €1 drop is a small % change in P but a huge % jump in Q (elastic, >1); at the midpoint PED = 1 (unit elastic); at low P and high Q, PED < 1 (inelastic).",
    trap: "WATCH-OUT from your Lecture 4 p.18 notes: εD = 1 at the midpoint is UNIT ELASTIC (not 'perfectly elastic' — perfectly elastic is εD = ∞, a horizontal curve!)."
  },
  {
    id: "ec-mcq-16",
    kind: "scenario",
    topic: "consumer",
    topicLabel: "MU & Elasticity",
    examLink: "Official Set 4.2 · Elasticity & Revenue",
    title: "Original-Base PED & Total Revenue Rule",
    scenario: "A nightclub raises entry from €10 to €12 (+20%), and weekly admissions fall from 500 to 420 (−16%).",
    q: "Using EC2204's ORIGINAL-BASE formula, what is the PED and did the price hike raise total admission revenue?",
    options: [
      "PED = 0.96 (midpoint); revenue fell by €40.",
      "PED = 1.25 (elastic); revenue fell from €5,000 to €4,200.",
      "PED = 0.80 (inelastic); YES — revenue rose by €40 (from €5,000 to €5,040).",
      "PED = 0.80 (elastic); NO — revenue fell by €40."
    ],
    answer: 2,
    explanation: "Original-base %ΔQ = (420 − 500)/500 = −16%; %ΔP = (12 − 10)/10 = +20%. PED = |−16% / +20%| = 0.80 (< 1, inelastic). Because demand is inelastic, raising price increases TR: €10 × 500 = €5,000 → €12 × 420 = €5,040 (+€40). (Note: consider bar/drink spend lost from 80 fewer guests in commercial evaluation!)",
    trap: "Official Set 4.2 explicitly commands: 'using the ORIGINAL price and quantity as the base (NOT the midpoint method)'!",
    relatedShortId: "ec-calc-nightclub"
  },
  {
    id: "ec-mcq-17",
    kind: "definition",
    topic: "consumer",
    topicLabel: "MU & Elasticity",
    examLink: "Lecture 4 · XED & YED Signs",
    title: "Interpreting Signs in Cross-Price (XED) & Income (YED) Elasticity",
    q: "A market study finds XED between Product A and Product B is −0.45, and Product A's YED is −0.75. What does this tell a business manager?",
    options: [
      "A and B are substitutes, and A is a normal luxury good.",
      "A and B are COMPLEMENTS (price rise in B lowers demand for A), and A is an INFERIOR good (demand falls as consumer incomes rise).",
      "A and B are unrelated, and A is price inelastic.",
      "We should take absolute values so both become positive (+0.45 and +0.75)."
    ],
    answer: 1,
    explanation: "NEVER use absolute brackets for XED or YED — the sign carries the economic meaning! Negative XED (−0.45) means Complements (e.g. meat & potatoes −0.2); negative YED (−0.75) means an Inferior good (e.g. public transit −0.75 or rice −0.44 in Lecture 4).",
    trap: "Only PED uses absolute brackets |...| in EC2204. Dropping the minus sign on XED or YED reverses complements↔substitutes and inferior↔normal!"
  },
  {
    id: "ec-mcq-18",
    kind: "scenario",
    topic: "consumer",
    topicLabel: "MU & Elasticity",
    examLink: "Tutorial 2 · Think Twice About Price",
    title: "Smart Pricing: Benefit-Based Pricing vs Cost-Plus",
    scenario: "An industrial pump manufacturer uses a flat 20% cost-plus markup for every client. However, offshore oil drillers lose €200,000 per day if a pump fails, making them highly price-inelastic for emergency spare parts, whereas small farm buyers have cheap substitutes.",
    q: "Drawing on Tutorial 2 ('Thinking Twice About Price') and elasticity theory, how can the firm increase profits?",
    options: [
      "Cut prices across the board by 20% to chase market share like General Motors' '29' campaign.",
      "Move from cost-plus to benefit/WTP-based pricing: unbundle and charge a premium for guaranteed same-day spare dispatch to inelastic oil clients while keeping standard pricing for elastic buyers.",
      "Leave all discounting decisions to local sales reps rewarded strictly on volume.",
      "Hide higher prices specifically for Apple Mac users without adding extra service."
    ],
    answer: 1,
    explanation: "Quoting Peter Drucker, customers buy benefits, not products. Charging inelastic B2B clients for high-value service guarantees (or 'power by the hour' / unbundling) captures consumer surplus without triggering price wars (like GM's '29' badge mistake) or reputational backlash (like Orbitz targeting Mac users).",
    trap: "Connect Tutorial 2 examples directly to PED determinants (substitutes, budget share, urgency/time horizon) and TR = P × Q!",
    relatedEssayId: "ec-essay-t2-pricing"
  },

  // ==================== 5. SELLERS, PRODUCTION & COSTS ====================
  {
    id: "ec-mcq-19",
    kind: "scenario",
    topic: "sellers",
    topicLabel: "Costs & Profit",
    examLink: "Lecture 5 · Accounting vs Economic Profit",
    title: "The Surgeon Who Bakes Cakes: Economic vs Accounting Profit",
    scenario: "A consultant surgeon earning €400,000/year quits medicine to open an artisan bakery. In Year 1, the bakery generates €220,000 in revenue and incurs €120,000 in explicit financial costs (ingredients, rent, energy, wages).",
    q: "What are the bakery's Accounting Profit and Economic Profit, and which drives rational economic production decisions?",
    options: [
      "Accounting Profit = +€100,000; Economic Profit = +€100,000; Accounting profit drives decisions.",
      "Accounting Profit = +€100,000; Economic Profit = −€300,000 (after subtracting the €400,000 implicit opportunity cost); Economic profit drives production decisions.",
      "Accounting Profit = −€300,000; Economic Profit = +€100,000.",
      "Both equal €220,000 because rent is a sunk cost."
    ],
    answer: 1,
    explanation: "Accounting Profit = Revenue (€220k) − Explicit Costs (€120k) = +€100k. Economic Profit also deducts Implicit (Opportunity) Costs — the €400k foregone surgeon salary — giving €100k − €400k = −€300k economic loss! Unless non-monetary utility compensates, economic profit guides resource allocation.",
    trap: "Remember: Zero Economic Profit ('normal profit') does NOT mean zero accounting profit — it means accounting profit exactly covers opportunity costs!"
  },
  {
    id: "ec-mcq-20",
    kind: "definition",
    topic: "sellers",
    topicLabel: "Costs & Profit",
    examLink: "Lecture 5 · MC & ATC Relationship",
    title: "The Exact Mathematical Link Between MC and ATC",
    q: "If a firm's Marginal Cost (MC) of producing the 500th unit is €3.20 while its Average Total Cost (ATC) is €4.00, what must be happening to ATC as output expands?",
    options: [
      "ATC must be rising because MC is positive.",
      "ATC must be FALLING (MC < ATC pulls the average down), and MC will cross ATC at ATC's lowest point.",
      "ATC is already at its minimum.",
      "Fixed costs must be increasing."
    ],
    answer: 1,
    explanation: "Just like Lecture 5's 'weekly assessment grade' analogy: when the extra (marginal) unit costs less than the current average (MC < ATC), it pulls the average DOWN. Once MC > ATC, it pulls ATC UP. Therefore, MC ALWAYS cuts ATC at ATC's minimum point!",
    trap: "Watch out for the typo on Lecture 5 slide 8: Marginal Cost is ΔTC / ΔQ (change in total cost per extra unit of OUTPUT), NOT change in output per extra input (that's Marginal Product!)."
  },
  {
    id: "ec-mcq-21",
    kind: "scenario",
    topic: "sellers",
    topicLabel: "Costs & Profit",
    examLink: "Official Set 5 · Sellers Q1 & Q2",
    title: "Why Maximum Sales ≠ Maximum Profit (MR = MC)",
    scenario: "A café sells every coffee at €4 (so a batch of 20 coffees adds MR = €80). Expanding daily sales from 160 to 180 coffees lifts Total Revenue from €640 to €720, but Total Cost jumps from €430 to €530.",
    q: "Should the café produce 180 coffees to maximise sales revenue?",
    options: [
      "Yes — €720 is the highest total revenue shown.",
      "No — the batch from 160→180 has MC = €100 > MR = €80, which CUTS daily profit by €20 (from €210 down to €190).",
      "Yes — because Average Total Cost is lower at 180 coffees.",
      "No — it should shut down immediately."
    ],
    answer: 1,
    explanation: "Profit-maximising firms expand only while MR ≥ MC. From 140→160, MC = €80 = MR = €80 (profit stays at peak €210). Pushing to 180 adds €80 revenue but €100 cost (diminishing marginal returns/overtime/congestion), destroying €20 of profit!",
    trap: "Memorise this line for Section A: 'Maximum revenue occurs where MR = 0, NOT where profit is maximised (MR = MC).'",
    relatedShortId: "ec-calc-cafe-mc"
  },
  {
    id: "ec-mcq-22",
    kind: "scenario",
    topic: "sellers",
    topicLabel: "Costs & Profit",
    examLink: "Tutorial 3 · Shipping & Economies of Scale",
    title: "Supply-Side vs Demand-Side Responses in Container Shipping",
    scenario: "After the 2008 Great Recession collapsed global freight rates below $700/TEU while fuel prices surged, Maersk Line ordered twenty 18,000-TEU mega-ships ($200m each) AND launched 'Daily Maersk' promising 95% on-time delivery with late-compensation guarantees.",
    q: "How do these two strategies map onto microeconomic theory in Tutorial 3?",
    options: [
      "Both are purely demand-side strategies aimed at raising marginal costs.",
      "Mega-ships (18,000 TEU) are a SUPPLY-SIDE strategy chasing Economies of Scale (lowering LRAC/fuel cost per TEU); 'Daily Maersk' is a DEMAND-SIDE strategy using product differentiation to raise WTP and make demand less elastic.",
      "Mega-ships are diseconomies of scale; 'Daily Maersk' is perfect competition.",
      "Both strategies guarantee zero fixed costs in the short run."
    ],
    answer: 1,
    explanation: "The Eleonora Maersk (15,000 TEU, just 13 crew, shipping a T-shirt from China to the Netherlands for 2.5 cents) shows massive supply-side Economies of Scale (spreading capital, engine, and crew fixed costs). 'Daily Maersk' (and Orient Overseas' blood-plasma handling) differentiates service reliability to escape cut-throat commodity price competition.",
    trap: "Don't forget the critical evaluation: if ALL rivals simultaneously order giant ships, industry overcapacity persists and freight rates remain depressed!",
    relatedEssayId: "ec-essay-t3-shipping"
  },

  // ==================== 6. CONSUMER & PRODUCER SURPLUS / WELFARE ====================
  {
    id: "ec-mcq-23",
    kind: "scenario",
    topic: "welfare",
    topicLabel: "Surplus & Welfare",
    examLink: "Official Set 6 · Welfare Q1",
    title: "Calculating Discrete Consumer Surplus (Watch the Non-Buyer!)",
    scenario: "Four students' maximum willingness to pay (WTP) for a concert ticket is €60, €50, €40, and €25. Tickets are priced at €35 each.",
    q: "Who buys a ticket, and what is Total Consumer Surplus?",
    options: [
      "All four buy; Total CS = €25 + €15 + €5 − €10 = €35.",
      "The first three students buy; Total CS = (€60−€35) + (€50−€35) + (€40−€35) = €45.",
      "Only the €60 student buys; Total CS = €25.",
      "Three students buy; Total CS = €150."
    ],
    answer: 1,
    explanation: "Only consumers whose WTP ≥ Market Price (€35) buy the ticket. The fourth student (WTP = €25 < €35) simply does NOT buy (CS = €0, NOT −€10!). Total CS = €25 + €15 + €5 = €45.",
    trap: "Classic exam slip-up: never subtract (€25 − €35 = −€10) from total CS — voluntary trade never forces someone to buy below their WTP!",
    relatedShortId: "ec-calc-surplus"
  },
  {
    id: "ec-mcq-24",
    kind: "scenario",
    topic: "welfare",
    topicLabel: "Surplus & Welfare",
    examLink: "Official Set 6 Essay · New Supermarket Welfare",
    title: "What Total Surplus Captures — and What It Misses",
    scenario: "A large low-cost supermarket opens on the edge of an Irish market town. Grocery prices drop 15% and product variety expands, driving Total Surplus up. However, four family-run high-street grocers close, elderly non-drivers lose walkable shops, and town-centre footfall drops.",
    q: "How should an economist evaluate this outcome using welfare analysis?",
    options: [
      "Higher total surplus proves every resident in the town is strictly better off.",
      "Consumer surplus rises substantially (lower prices, wider choice), but incumbent retailers lose producer surplus — and total surplus MISSES distributional equity, local employment/community vitality, accessibility for non-drivers, and negative externalities.",
      "Total surplus falls whenever a supermarket cuts prices.",
      "Producer surplus always equals consumer surplus."
    ],
    answer: 1,
    explanation: "Dr. McElroy's revision checklist warns explicitly: 'Discuss what total surplus misses; do NOT assume everyone gains.' Total surplus treats €1 of gain to a wealthy shopper identically to €1 lost by a displaced shopkeeper, and ignores non-market community cohesion, town-centre decay, and transport externalities.",
    trap: "Always distinguish efficiency (size of total surplus) from equity/distribution (who wins and who loses) in Section B welfare essays!",
    relatedEssayId: "ec-essay-welfare-structure"
  },

  // ==================== 7. MARKET STRUCTURE & PORTER'S FIVE FORCES ====================
  {
    id: "ec-mcq-25",
    kind: "definition",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Lecture 6 · Master Comparison Table",
    title: "Comparing Long-Run Profits & Pricing Across 4 Market Structures",
    q: "In which pair of market structures do free entry and exit drive LONG-RUN economic profits down to ZERO (P = AC), even though one has P = MC and the other has P > MC?",
    options: [
      "Monopoly and Oligopoly",
      "Perfect Competition and Monopolistic Competition",
      "Perfect Competition and Oligopoly",
      "Monopolistic Competition and Monopoly"
    ],
    answer: 1,
    explanation: "Both Perfect Competition (P = MC = min AC) and Monopolistic Competition (P = AC > MC, downward-sloping residual demand) have NO long-run barriers to entry/exit — so positive economic profits attract entrants until economic profits reach zero! Only Oligopoly and Monopoly can sustain positive LR economic profits via barriers to entry.",
    trap: "Handwritten exam tip in your Lecture 6 notes: 'For exam: Describe characteristics' — know all 9 rows of the 4-structure table cold!"
  },
  {
    id: "ec-mcq-26",
    kind: "definition",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Lecture 6 · Monopoly MR Curve",
    title: "Why a Price-Maker's Marginal Revenue Lies Below Demand",
    q: "A patented drug monopolist faces market demand P = 100 − Q. What is its Marginal Revenue (MR) equation, and WHY is MR steeper than Demand?",
    options: [
      "MR = 100 − Q; because monopolists are price-takers.",
      "MR = 100 − 2Q (twice as steep); because to sell one additional unit without price discrimination, the firm must lower the price on ALL previous units sold.",
      "MR = 100 + 2Q; because monopoly raises consumer surplus.",
      "MR = 50 − Q; because fixed costs double with output."
    ],
    answer: 1,
    explanation: "TR = P × Q = (100 − Q)Q = 100Q − Q², so MR = dTR/dQ = 100 − 2Q — exactly twice the slope of the linear demand curve. Cutting price to win one more buyer reduces revenue on every inframarginal unit already sold, pushing MR below P.",
    trap: "Remember the Lecture 6 slide 17 typo: the slide printed 'P = 100 − 2Q' when it meant MR = 100 − 2Q! With MC = 20, setting 100 − 2Q = 20 gives Qm = 40 and Pm = €60.",
    relatedShortId: "ec-calc-monopoly"
  },
  {
    id: "ec-mcq-27",
    kind: "scenario",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Official Set 8 · Q1 Campus Cafés",
    title: "Identifying Market Structure: Two Campus Cafés",
    scenario: "Near UCC, dozens of independent cafés operate. One charges €4.20 for single-origin oat lattes in a quiet study space; another charges €3.80 for rapid grab-and-go espresso. New cafés open frequently whenever margins look attractive.",
    q: "Which market structure best fits this industry, and what happens in the long run?",
    options: [
      "Perfect competition — because coffee is an identical commodity.",
      "Monopolistic competition — many sellers, product differentiation gives modest short-run pricing power (P > MC), but low entry barriers erode LR economic profits to zero (P = AC).",
      "Natural monopoly — because espresso machines have infinite economies of scale.",
      "Collusive oligopoly — because two cafés are near each other."
    ],
    answer: 1,
    explanation: "Independent campus cafés are textbook Monopolistic Competition: many firms, low barriers to entry/exit, and differentiation (atmosphere, beans, speed, location) granting limited pricing power without preventing long-run entry from eroding supernormal profits.",
    trap: "Always link the characteristics explicitly: (1) Many firms, (2) Differentiated product, (3) Low barriers → SR profit possible, LR zero economic profit.",
    relatedShortId: "ec-sq-cafes-mc"
  },
  {
    id: "ec-mcq-28",
    kind: "scenario",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Tutorial 4 · French Detergent Oligopoly",
    title: "Why Cartels Are Unstable ('Cats in a Bag')",
    scenario: "In Tutorial 4 ('The Temptation to Defy the Law'), Henkel, Procter & Gamble, and Colgate-Palmolive met for 4+ hours to fix French detergent prices, yet by the early 1990s chaotic accusations broke out and a price war erupted before antitrust regulators fined them €361 million.",
    q: "What fundamental oligopoly force both TEMPTED them to collude and later DESTABILISED the cartel?",
    options: [
      "Perfectly elastic horizontal demand curves.",
      "Strategic interdependence: jointly acting as a monopoly maximises collective profit, YET each firm faces an overwhelming individual profit incentive to secretly cheat (undercut price / expand share).",
      "Zero barriers to entry allowing thousands of mom-and-pop soap factories to enter.",
      "Negative marginal utility of laundry detergent."
    ],
    answer: 1,
    explanation: "Because oligopolists are mutually interdependent, fierce price competition destroys industry profits — tempting collusion. Yet once prices are held high above MC, any single member can secretly shade prices to steal huge volume from rivals, causing mutual distrust and cartel collapse.",
    trap: "Mention BOTH examples from Tutorial 4 for top marks: the French detergent cartel (€361m fine) AND the US bagged-ice commodity cartel ($600k fine)!",
    relatedEssayId: "ec-essay-t4-oligopoly"
  },
  {
    id: "ec-mcq-29",
    kind: "scenario",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Lecture 6 · Porter's Five Forces (GM & Fisher Body)",
    title: "Porter's Five Forces: Asset Specificity & The Holdup Problem",
    scenario: "In the 1920s, General Motors invested heavily in car designs tailored specifically to closed metal bodies made by Fisher Body. Because GM could not easily switch suppliers, Fisher Body gained massive leverage to demand higher prices or threaten supply delays.",
    q: "Which of Porter's Five Forces does this Lecture 6 case exemplify, and how did GM resolve it?",
    options: [
      "Buyer Bargaining Power; GM lowered car prices to perfect competition.",
      "Supplier Bargaining Power driven by high asset specificity ('holdup problem'); GM resolved it via vertical integration ('make' instead of 'buy').",
      "Threat of Substitutes; GM switched from cars to bicycles.",
      "Threat of New Entrants; GM lobbied for patents."
    ],
    answer: 1,
    explanation: "Lecture 6 uses GM & Fisher Body to demonstrate Supplier Bargaining Power at its extreme: high asset specificity creates a 'holdup problem' where an essential input supplier can extract rents. GM mitigated the risk by vertically integrating (acquiring ownership of Fisher Body).",
    trap: "In Porter's Five Forces essays, link EVERY force to microeconomics: Substitutes ↔ XED/PED; Entrants ↔ barriers/scale; Supplier Power ↔ input dependency/holdup; Buyer Power ↔ price sensitivity!",
    relatedEssayId: "ec-essay-porter-software"
  },
  {
    id: "ec-mcq-30",
    kind: "definition",
    topic: "structure",
    topicLabel: "Market Structure",
    examLink: "Lecture 6 · Concentration Ratio",
    title: "Calculating Concentration Ratios (CR2 & Monopoly CR)",
    q: "An industry has 5 firms with market shares of 45%, 30%, 15%, 6%, and 4%. What is the 2-firm Concentration Ratio (CR2), and what is CR1 for a pure Monopoly?",
    options: [
      "CR2 = 15%; Monopoly CR1 = 50%.",
      "CR2 = 75% (45% + 30%); Monopoly CR1 = 100%.",
      "CR2 = 90%; Monopoly CR1 = 0%.",
      "CR2 = 37.5% (average); Monopoly CR1 = 100%."
    ],
    answer: 1,
    explanation: "CRn sums the market shares of the largest n firms (never average them!): CR2 = 45% + 30% = 75%, signalling a heavily concentrated oligopoly. A pure monopoly has 1 firm holding 100% of the market, so CR1 = 100%.",
    trap: "Remember Irish grocery examples from Lecture 6: Tesco, Dunnes, SuperValu, Aldi, and Lidl form a classic high-CR oligopoly!"
  },

  // ==================== 8. ABSOLUTE & COMPARATIVE ADVANTAGE ====================
  {
    id: "ec-mcq-31",
    kind: "scenario",
    topic: "trade",
    topicLabel: "Trade & Comp. Adv.",
    examLink: "Lecture 7 · Ireland vs Portugal PPF",
    title: "Absolute vs Comparative Advantage (Ireland & Portugal)",
    scenario: "With identical labour, Ireland can produce at most 32 Software OR 80 Food; Portugal can produce at most 16 Software OR 64 Food.",
    q: "Which country holds Absolute Advantage, and which holds Comparative Advantage in Food?",
    options: [
      "Ireland has Absolute Advantage in both, so Ireland also has Comparative Advantage in both and cannot gain from trade.",
      "Ireland has Absolute Advantage in BOTH goods (32>16, 80>64), while Portugal has Comparative Advantage in FOOD (1 food costs 0.25 software in Portugal vs 0.40 software in Ireland).",
      "Portugal has Absolute Advantage in Food; Ireland has Comparative Advantage in Food.",
      "Neither country has Comparative Advantage because their PPFs are straight lines."
    ],
    answer: 1,
    explanation: "Absolute advantage compares maximum output (Ireland wins both: 32>16 and 80>64). Comparative advantage compares OPPORTUNITY COST (PPF slope): Ireland sacrifices 80/32 = 2.5 food per software (0.40 S per food); Portugal sacrifices 64/16 = 4 food per software (0.25 S per food). Because 0.25 < 0.40, Portugal has comparative advantage in Food and Ireland in Software!",
    trap: "A single country can have Absolute Advantage in BOTH goods, but can NEVER have Comparative Advantage in both (unless opportunity costs are identical)!",
    relatedShortId: "ec-calc-trade"
  },
  {
    id: "ec-mcq-32",
    kind: "definition",
    topic: "trade",
    topicLabel: "Trade & Comp. Adv.",
    examLink: "Lecture 7 · Vevox Check (Slide 17)",
    title: "Lecture 7 Check: Accounting for Production, Trade & Consumption",
    q: "Ireland produces 28 software and 10 food. It exports 10 software to Portugal and imports 31 food. What does Ireland consume after trade, and why does the 3.1 food/software terms of trade benefit both?",
    options: [
      "Consumes 28 software & 41 food; because 3.1 > 4.",
      "Consumes 18 software (28−10) & 41 food (10+31); because 3.1 lies strictly between Ireland's OC (2.5) and Portugal's OC (4.0).",
      "Consumes 38 software & 10 food; because exports add to domestic consumption.",
      "Consumes 18 software & 31 food; ignoring the 10 food produced domestically."
    ],
    answer: 1,
    explanation: "After-trade consumption = Domestic Production − Exports + Imports: Software = 28 − 10 = 18; Food = 10 + 31 = 41 (beating self-sufficiency 16 S, 40 F by +2 S, +1 F!). Because 2.5 < 3.1 < 4, Ireland gets more than 2.5 food per software exported and Portugal pays less than 4 food per software imported.",
    trap: "Lecture 7 explicitly insists: 'Show production, exports, imports and consumption SEPARATELY' — and note total consumption ALWAYS equals total production!",
    relatedShortId: "ec-calc-trade"
  },
  {
    id: "ec-mcq-33",
    kind: "scenario",
    topic: "trade",
    topicLabel: "Trade & Comp. Adv.",
    examLink: "Lecture 7 · GenAI vs Humans (Slides 14–16)",
    title: "GenAI vs Humans: Does Comparative Advantage Guarantee Human Jobs?",
    scenario: "Suppose GenAI can produce max 400 routine drafts OR 80 judgement cases (1 draft = 0.2 cases), while a Human can produce max 100 drafts OR 40 judgement cases (1 draft = 0.4 cases). GenAI has absolute advantage in both, yet Humans have comparative advantage in judgement cases.",
    q: "According to Lecture 7 (Slide 16), does this comparative advantage model GUARANTEE that human jobs will be protected?",
    options: [
      "Yes — Ricardo's theorem guarantees zero job losses in every sector.",
      "No — the model only demonstrates POSSIBLE aggregate gains from task reallocation; actual employment depends on wages, AI costs, demand, trust, accountability, and institutions, so specific jobs may still disappear.",
      "Yes — because humans always have lower opportunity cost in routine drafts.",
      "No — because trade never increases total output."
    ],
    answer: 1,
    explanation: "Dr. McElroy stresses a vital exam nuance: comparative advantage shows POSSIBLE gains from reallocating tasks/resources, NOT automatic gains for every worker. Real-world distribution and job displacement depend on wages, technology costs, demand elasticity, accountability, and institutional/retraining support.",
    trap: "Use this exact nuance in BOTH Trade questions AND the GenAI/Graduate Employment essay!",
    relatedEssayId: "ec-essay-schumpeter-ai"
  },

  // ==================== 9. WEALTH CREATION, INNOVATION & IVC ====================
  {
    id: "ec-mcq-34",
    kind: "definition",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Lecture 8.1 · Vevox Checks 1 & 2",
    title: "Lecture 8.1 Check: Productivity, Schumpeter & Invention vs Innovation",
    q: "A scientist invents a brilliant battery chemistry in a lab, patents it, but NEVER launches it or puts it into operational use. Under the OECD Oslo Manual (2018), is this an innovation — and which thinker coined 'creative destruction'?",
    options: [
      "Yes, it is an innovation once patented; Alfred Marshall.",
      "NO — without implementation/use it remains an INVENTION only; Joseph Schumpeter.",
      "Yes, it is a process innovation; David Ricardo.",
      "NO — it is commercialisation; Adam Smith."
    ],
    answer: 1,
    explanation: "The OECD/Eurostat Oslo Manual (2018) draws a hard line: Invention is technical possibility; Innovation requires economic IMPLEMENTATION (introduced to users or brought into operational use). Joseph Schumpeter (1911/1942) coined 'creative destruction' for dynamic entrepreneurial disruption.",
    trap: "Also remember the flip-side Vevox Check in Lecture 8.2: if a firm launches a new service and it MAKES A LOSS, IS it still an innovation? YES — innovation ≠ commercial success!",
    relatedShortId: "ec-sq-app-invent"
  },
  {
    id: "ec-mcq-35",
    kind: "definition",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Lecture 8.2 · Vevox Check 1 & Oslo Manual",
    title: "Lecture 8.2 Check: New-to-Firm Adoption & Product vs Process",
    q: "A family bakery adopts an existing cloud digital-invoicing and automated packaging system for the very first time (competitors already use it). How does the Oslo Manual classify this?",
    options: [
      "Not an innovation because it is not a 'world first'.",
      "A valid BUSINESS PROCESS INNOVATION (new-to-firm adoption counts if it represents a significant change for that firm), shifting costs/supply.",
      "A product innovation because packaging touches the bread.",
      "Creative destruction only if the bakery immediately becomes a monopoly."
    ],
    answer: 1,
    explanation: "Lecture 8.2 explicitly stresses: 'Innovation need NOT be a world first' — adopting and diffusing a significantly improved process (automated packing, online ordering/stock control, digital invoicing) is a valid new-to-firm business process innovation working on the cost/supply side.",
    trap: "Oslo Manual 2018: Product innovation shifts Demand/WTP (e.g. new high-protein snack); Process innovation shifts Supply/Costs (e.g. automated packaging, stock-control software).",
    relatedShortId: "ec-sq-rest-process"
  },
  {
    id: "ec-mcq-36",
    kind: "scenario",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Lecture 8.2 · Automation Cost Arithmetic Check",
    title: "Process Innovation Trade-Off: Higher Fixed Cost, Lower Variable Cost",
    scenario: "Before automation, a food SME produces 10,000 packs/year at €2.50 variable cost each (€25,000). Automating cuts variable cost to €1.80/pack (€0.70 saved per pack) but adds €9,000 in annual fixed equipment cost.",
    q: "What is the net annual cost saving at 10,000 packs vs 20,000 packs?",
    options: [
      "+€7,000 saving at 10,000 packs; +€14,000 saving at 20,000 packs.",
      "−€2,000 (costs RISE by €2,000!) at 10,000 packs; +€5,000 net saving at 20,000 packs (breakeven is 12,857 packs).",
      "−€9,000 loss at both volumes because fixed costs never pay off.",
      "+€2,000 saving at 10,000 packs; −€5,000 loss at 20,000 packs."
    ],
    answer: 1,
    explanation: "At 10,000 packs: VC saving = 10,000 × €0.70 = €7,000, minus €9,000 extra FC = −€2,000 (costs rise from €25k to €27k!). At 20,000 packs: VC saving = €14,000 minus €9,000 FC = +€5,000 saving (€50k → €45k). Automation only pays off once scale exceeds €9,000 / €0.70 = 12,857 packs!",
    trap: "Directly mirrors Official Set 5 Q2 (Accountancy AI software): process automation raises FC while lowering VC/MC, so large firms reap economies of scale that small practices cannot!",
    relatedShortId: "ec-calc-auto"
  },
  {
    id: "ec-mcq-37",
    kind: "scenario",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Lecture 8.3 · IVC Vevox Checks & Bottlenecks",
    title: "Innovation Value Chain: Diagnosing the Weakest Link",
    scenario: "Firm A generates 100 ideas, funds/develops only 2 prototypes, and launches 1 successfully. Firm B generates 10 focused ideas, develops 8 strong working pilots, yet branch managers refuse to roll them out so customers adopt none.",
    q: "Using Hansen & Birkinshaw's (2007) Innovation Value Chain (Generate → Convert → Diffuse), what is each firm's weakest link?",
    options: [
      "Firm A is Idea-Poor (Generate); Firm B is Conversion-Poor (Convert).",
      "Firm A is CONVERSION-POOR (Selection/Development bottleneck); Firm B is DIFFUSION-POOR (Spread bottleneck — like P&G Europe delaying Pampers in France!).",
      "Both firms need more brainstorming workshops to generate additional ideas.",
      "Neither firm has an innovation problem because both generated ideas."
    ],
    answer: 1,
    explanation: "Hansen & Birkinshaw stress: 'Improve the weakest link rather than assuming more ideas are the answer.' Firm A needs better selection/multichannel funding (e.g. Shell GameChanger or safe havens like Tenco); Firm B needs internal evangelists (like Sara Lee's Martin Muñoz rolling out Sanex to 29 countries).",
    trap: "Adding brainstorming to a Conversion-Poor firm actually WORSENS performance by overloading the broken screening pipeline!",
    relatedEssayId: "ec-essay-pharma-ivc"
  },
  {
    id: "ec-mcq-38",
    kind: "scenario",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "CORE Econ Unit 2 · §§2.5–2.7 Innovation Rents",
    title: "CORE Unit 2: Relative Prices, Isocost Lines & Innovation Rents",
    scenario: "In CORE Econ Unit 2, producing 100m of cloth with Technology B takes (4 workers, 2 tons coal) while energy-intensive Technology A takes (1 worker, 6 tons coal). Originally w = £10 and coal p = £20 (B costs £80 vs A £130). Then coal falls to p = £5.",
    q: "What is the first adopter's Innovation Rent (Schumpeterian rent) per 100m when switching from B to A, and what happens in the long run?",
    options: [
      "£0 — B remains cheaper even when coal falls to £5.",
      "£10 per 100m (B now costs £50 vs A £40); rivals imitate A, industry supply rises, cloth prices fall, and the temporary innovation rent erodes to zero.",
      "£90 per 100m; the rent lasts permanently even with free imitation.",
      "£40 per 100m; high wages in France triggered the switch first."
    ],
    answer: 1,
    explanation: "At w = £10, p = £5: Cost(B) = 4(10)+2(5) = £50; Cost(A) = 1(10)+6(5) = £40 → Innovation rent = £50 − £40 = £10 per 100m. Robert Allen's data shows Britain's unique combination of high wages and cheap coal (steep isocost slope −w/p) triggered the Industrial Revolution. As rivals imitate, creative destruction sweeps away holdout firms on B.",
    trap: "Remember: Creative destruction is NOT static price competition — it is entrepreneurs earning temporary innovation rents by deploying new cost-saving or quality-raising combinations!",
    relatedEssayId: "ec-essay-schumpeter-ai"
  },
  {
    id: "ec-mcq-39",
    kind: "scenario",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Tutorial 5 · Containerisation (Marc Levinson)",
    title: "Commercialising Containerisation: Breaking the Standardisation Bottleneck",
    scenario: "After Malcom McLean's Ideal-X carried 58 truck boxes from Newark to Houston in April 1956, rival shipping lines built incompatible container sizes and crane hooks for a decade, stalling global adoption.",
    q: "What decisive entrepreneurial move broke the 10-year ISO/US Navy deadlock and unlocked global trade?",
    options: [
      "McLean lobbied Congress to ban all rival container companies.",
      "McLean released Sea-Land's corner-fitting patents ROYALTY-FREE, enabling universal ISO standards (40-foot box + standard corner fittings) so any container fit any ship, crane, or port.",
      "McLean switched back to breakbulk barrels to appease dockworker unions.",
      "Standardisation happened automatically on day one in 1956 with zero resistance."
    ],
    answer: 1,
    explanation: "Marc Levinson highlights five huge commercialisation obstacles: missing complementary cranes/ships, ICC rules barring truckers from owning ships (McLean sold his trucking firm!), incumbent skepticism, dockworker strikes, and incompatible sizes. Giving away Sea-Land's corner-fitting patents created global network interoperability, slashing ocean freight from 15–20% of goods' value.",
    trap: "Combine Smith (wider extent of the market → specialisation) + Schumpeter (process/organisational innovation & creative destruction of breakbulk ports/unions) in Tutorial 5!",
    relatedEssayId: "ec-essay-t5-containers"
  },
  {
    id: "ec-mcq-40",
    kind: "definition",
    topic: "innovation",
    topicLabel: "Innovation & IVC",
    examLink: "Lecture 8.1 · Thinkers & Lisa Cook",
    title: "Complementary Thinkers: Smith, Marshall, Schumpeter & Lisa Cook",
    q: "Which matching of economic thinkers to their core contribution to Wealth Creation & Innovation is completely accurate?",
    options: [
      "Smith: Creative destruction; Marshall: Price signals; Schumpeter: Pin factory; Lisa Cook: Payback period.",
      "Smith (1776): Division of labour & exchange; Marshall (1890): Knowledge, organisation & industrial districts; Schumpeter (1942): Entrepreneurial creative destruction; Lisa Cook: Inclusive institutions & social stability enabling innovation/patenting.",
      "Smith: Natural monopoly; Marshall: Central planning; Schumpeter: Perfect competition; Lisa Cook: Cross-price elasticity.",
      "All four argued that innovation occurs purely by chance independent of markets or institutions."
    ],
    answer: 1,
    explanation: "Lecture 8.1 and the Revision Checklist weave all four thinkers into Pillar II (Creation of New Wealth): Smith explains productivity via specialisation/trade; Marshall highlights knowledge, organisation, and external economies in industrial districts; Schumpeter explains dynamic entrepreneurial disruption; and Lisa Cook proves that inclusive institutions and social stability are prerequisites for turning human talent into patents and wealth.",
    trap: "Naming all four thinkers accurately in a Pillar II essay elevates your answer straight into the 1H1 band!"
  }
];
