/* ==========================================================================
   EC2204 Business Economics 1 — Clickable Keyword & Concept Glossary
   Grounded strictly in Dr. Brendan McElroy's Winter 2026 lectures, handwritten
   notes, 10 official practice sheets, 5 tutorials, and core readings.
   ========================================================================== */

window.EC2204_GLOSSARY = {
  // 1. Preliminaries: PESTLE & Goal of the Firm
  "pestle": {
    term: "PESTLE Analysis",
    topic: "Environment Scanning",
    def: "Macro-environmental scanning framework covering Political, Economic, Social, Technological, Legal, and Environmental external factors shaping business opportunities and risks.",
    tip: "In short questions, never just list factors — prioritise the highest-impact ones, distinguish opportunities vs risks, and critique PESTLE (ignores internal capabilities, qualitative/subjective, analysis paralysis)."
  },
  "shareholder wealth maximisation": {
    term: "Shareholder Wealth Maximisation",
    topic: "Goal of the Firm",
    def: "The firm's objective is to maximise the present value of all expected future cash flows (profits) discounted at investors' required rate of return: V0 × Shares = Σ πt / (1 + ke)^t.",
    tip: "Superior to static profit maximisation because it explicitly incorporates BOTH the timing of future cash flows AND differential risk (via ke)."
  },
  "net present value": {
    term: "Net Present Value (NPV)",
    topic: "Goal of the Firm",
    def: "The sum of the present values of all expected future net cash inflows (including any terminal value) minus the initial capital outlay: NPV = Σ CFt / (1 + r)^t − Initial Outlay.",
    tip: "Accept if NPV > 0 (adds shareholder wealth). Always include terminal/resale values in the final year, show all workings, and consider non-financial PESTLE factors."
  },
  "discount rate": {
    term: "Discount Rate (ke / Cost of Capital)",
    topic: "Goal of the Firm",
    def: "The investors' required rate of return reflecting the time value of money, expected inflation, and the project's specific risk profile.",
    tip: "Higher risk → higher discount rate → LOWER present value and NPV. Use the project's risk-adjusted rate (e.g. 10% for post-Brexit UK risk, not 7% Irish rate)."
  },
  "opportunity cost of capital": {
    term: "Opportunity Cost of Capital",
    topic: "Goal of the Firm",
    def: "The return foregone on the next-best alternative investment of comparable risk when committing funds to a project.",
    tip: "Even cash in a 2%–3% deposit account has an opportunity cost — and a project's discount rate depends on the PROJECT'S risk, not merely whether it's funded by savings or a loan."
  },
  "simple payback": {
    term: "Simple (Undiscounted) Payback Period",
    topic: "Goal of the Firm",
    def: "The time required for cumulative undiscounted cash inflows to recover the initial capital outlay (Initial Outlay ÷ Annual Cash Flow for level streams).",
    tip: "Ignores the time value of money (discounting), risk, and all cash flows after payback — can make a razor-thin or negative-NPV project look misleadingly attractive."
  },
  "agency problem": {
    term: "Agency Problem",
    topic: "Goal of the Firm",
    def: "Conflict of interest when hired managers (agents) pursue their own goals (perks, empire-building, avoiding risk) rather than maximising wealth for shareholders (principals).",
    tip: "Reduced via profit-linked bonuses, share ownership/stock options, monitoring/audits, and golden parachutes in takeovers."
  },

  // 2. Pillar I: Market System, Smith, Hayek & Efficiency
  "constrained optimisation": {
    term: "Constrained Optimisation (Pillar I)",
    topic: "Course Themes",
    def: "Allocating scarce resources among competing ends given current technology and resource limits — moving to the best point on a constraint or equilibrium.",
    tip: "Pair with Pillar II (Creation of New Wealth): EC2204 is about optimising subject to constraints while taking opportunities to RELAX constraints."
  },
  "technical efficiency": {
    term: "Technical Efficiency",
    topic: "Market System",
    def: "Producing the maximum output (or creating the most value for the customer) from given inputs with no wasted resources.",
    tip: "Distinguish from Allocative/Pareto Efficiency, which asks whether society's overall well-being is maximised (producing the right mix of goods)."
  },
  "allocative efficiency": {
    term: "Allocative (Pareto) Efficiency",
    topic: "Market System",
    def: "Maximising the overall well-being of society so resources cannot be reallocated to make someone better off without making someone else worse off (achieved where P = MC / total surplus is maximised).",
    tip: "Your notes define waste as 'resources that could be used in another context for better efficiency'."
  },
  "command economy": {
    term: "Command Economy",
    topic: "Market System",
    def: "An economic system where a central planner determines society's needs, collects inputs, and directs output via production quotas and consumption quotas.",
    tip: "Struggles with two fatal problems: lack of dispersed local information (Hayek) and weak incentives for efficiency and innovation (East vs West Germany; North vs South Korea)."
  },
  "division of labour": {
    term: "Division of Labour (Adam Smith, 1776)",
    topic: "Market System",
    def: "Breaking production into narrow specialised tasks so workers gain dexterity, save task-switching time, and adopt specialised machinery (Smith's pin factory: 10 workers, 18 steps, ~50,000 pins/day).",
    tip: "Limited by the 'extent of the market'. Always note drawbacks too: monotony/boredom, vulnerability to absences, and loss of flexibility."
  },
  "invisible hand": {
    term: "Invisible Hand (Adam Smith, 1776)",
    topic: "Market System",
    def: "The principle that self-interested individuals and firms operating in competitive markets unintentionally promote society's broader well-being without central direction.",
    tip: "Quote Smith: 'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.'"
  },
  "spontaneous order": {
    term: "Spontaneous Order (Friedrich Hayek)",
    topic: "Market System",
    def: "Complex economic coordination that is 'the result of human action, but not of human design' — emerging organically from decentralised decisions guided by prices.",
    tip: "Pair Hayek with Leonard Read's 'I, Pencil' (1958) and Lincoln's 1861 Civil War cotton blockade to prove prices coordinate global supply without a mastermind."
  },
  "price signals": {
    term: "Price Signals",
    topic: "Market System",
    def: "Prices act as compressed messages conveying dispersed local scarcity information and giving buyers and sellers incentives to conserve scarce inputs and expand supply.",
    tip: "In Hayek's labour market example (Cork pharma vs hospitality), higher pharma wages signal scarcity and attract talent without any government directive."
  },
  "i, pencil": {
    term: "I, Pencil (Leonard Read, 1958)",
    topic: "Market System",
    def: "Classic essay showing that no single person knows how to make even a simple wooden pencil (cedar from Oregon, graphite from Ceylon, wax from Mexico, pumice from Italy) — millions cooperate via prices.",
    tip: "Brilliant evidence in essays on market coordination; always balance with limits (externalities, public goods, monopoly/collusion)."
  },

  // 3. Demand, Supply & Equilibrium
  "law of demand": {
    term: "Law of Demand",
    topic: "Demand & Supply",
    def: "Other things equal (ceteris paribus), as the price of a good increases, the quantity demanded decreases — producing a downward-sloping demand curve.",
    tip: "A change in the good's OWN price causes a MOVEMENT ALONG the curve, never a shift!"
  },
  "law of supply": {
    term: "Law of Supply",
    topic: "Demand & Supply",
    def: "Other things equal, as the price of a good increases, the quantity supplied increases — producing an upward-sloping supply curve.",
    tip: "Own price change = movement along supply; changes in input costs, technology, number of sellers, or expectations = SHIFT of the entire supply curve."
  },
  "market equilibrium": {
    term: "Market Equilibrium (Market-Clearing Price)",
    topic: "Demand & Supply",
    def: "The price and quantity where Qd = Qs — no tendency to change because buyers' desired purchases exactly match sellers' desired sales.",
    tip: "Above equilibrium → Excess Supply (surplus) pushing P down; below equilibrium → Excess Demand (shortage) pushing P up."
  },
  "determinants of demand": {
    term: "Determinants of Demand (Shift Factors)",
    topic: "Demand & Supply",
    def: "Non-price factors that shift the entire demand curve: Tastes & preferences, Income, Prices of related goods (substitutes & complements), Number/scale of buyers, and Future expectations.",
    tip: "Always name the specific determinant causing the shift (e.g. Russian embargo = drop in buyers; health studies = shift in tastes)."
  },
  "determinants of supply": {
    term: "Determinants of Supply (Shift Factors)",
    topic: "Demand & Supply",
    def: "Non-price factors that shift the entire supply curve: Input prices (costs), Technology/innovation, Number/scale of sellers, and Sellers' expectations of future prices.",
    tip: "Higher input costs (coffee beans, fuel) shift supply LEFT/UP; process innovation shifts supply RIGHT/DOWN."
  },
  "simultaneous shifts": {
    term: "Simultaneous Shifts",
    topic: "Demand & Supply",
    def: "When both demand and supply shift at once, one equilibrium variable (P or Q) moves unambiguously while the other is AMBIGUOUS (depends on the relative size of the shifts).",
    tip: "Exam gold: in 2017 European butter, D shifted right AND S shifted left → P rose unambiguously, while Q's direction depended on which shift dominated!"
  },

  // 4. Consumers, Marginal Utility & Elasticity
  "marginal utility": {
    term: "Marginal Utility (MU)",
    topic: "Consumer Choice",
    def: "The additional satisfaction (utility) gained from consuming one extra unit of a good or service: MU = ΔTU / ΔQ.",
    tip: "Compare marginal benefit against marginal opportunity cost — stop when MU of the next unit falls below the utility value of its price."
  },
  "diminishing marginal utility": {
    term: "Diminishing Marginal Utility",
    topic: "Consumer Choice",
    def: "As a consumer consumes more units of a good in a given period, each additional unit yields less extra satisfaction than the previous one.",
    tip: "Explains why demand curves slope downward and why rational buyers spread budgets across multiple goods/subscriptions."
  },
  "equimarginal principle": {
    term: "Equimarginal Principle",
    topic: "Consumer Choice",
    def: "A budget-constrained consumer maximises total utility by allocating spending so the marginal utility per euro is equal across goods: MUx / Px = MUy / Py.",
    tip: "Dr. McElroy's wording: keep consuming good X until its value for money (MUx/Px) is less than or equal to the next-best alternative Y (MUy/Py)."
  },
  "consumer surplus": {
    term: "Consumer Surplus (CS)",
    topic: "Welfare Analysis",
    def: "The difference between a buyer's maximum willingness to pay (WTP) and the actual market price paid: CS = WTP − P (graphically, area below D and above P).",
    tip: "Only buyers with WTP ≥ P buy the good! Never include negative differences for non-buyers."
  },
  "producer surplus": {
    term: "Producer Surplus (PS)",
    topic: "Welfare Analysis",
    def: "The difference between the market price received and the seller's minimum acceptable payment (reservation price / supply curve): PS = P − Min Acceptable Price.",
    tip: "Graphically, area above the Supply curve and below the Market Price. Total Surplus = CS + PS."
  },
  "deadweight loss": {
    term: "Deadweight Loss (DWL)",
    topic: "Welfare Analysis",
    def: "The net loss in total social surplus (CS + PS) when mutually beneficial trades fail to occur because output is restricted below the competitive level (e.g. monopoly or cartel pricing P > MC).",
    tip: "Always shade the DWL triangle between Qm and Qpc on your monopoly/patented drug diagram, then balance it against the R&D innovation incentive!"
  },
  "price elasticity of demand": {
    term: "Price Elasticity of Demand (PED)",
    topic: "Elasticity",
    def: "Responsiveness of quantity demanded to a price change, calculated in EC2204 using the ORIGINAL base: PED = |((Q1 − Q0)/Q0) ÷ ((P1 − P0)/P0)|.",
    tip: "CRITICAL EC2204 RULE: Use ORIGINAL P0 and Q0 as the base (NOT midpoint!). |PED| > 1 Elastic, < 1 Inelastic, = 1 Unit Elastic."
  },
  "inelastic demand": {
    term: "Inelastic Demand (PED < 1)",
    topic: "Elasticity",
    def: "Quantity demanded changes proportionally LESS than price. Raising price INCREASES total revenue (TR = P × Q) because the price gain outweighs the small volume loss.",
    tip: "Few close substitutes, small budget share, or short time horizon make demand inelastic (e.g. cigarettes 0.40, last-minute flights, nightclub admission 0.80)."
  },
  "elastic demand": {
    term: "Elastic Demand (PED > 1)",
    topic: "Elasticity",
    def: "Quantity demanded changes proportionally MORE than price. Raising price DECREASES total revenue, whereas cutting price increases total revenue.",
    tip: "Many close substitutes, large budget share, or long time horizon make demand elastic (e.g. olive oil 1.92, Broadway last-minute tickets)."
  },
  "cross-price elasticity": {
    term: "Cross-Price Elasticity of Demand (XED)",
    topic: "Elasticity",
    def: "Responsiveness of quantity demanded of Good X to a price change in Good Y: XED = %ΔQx ÷ %ΔPy (original base; NO absolute brackets — sign matters!).",
    tip: "XED > 0 (positive) = Substitutes (jeans & trousers +0.33, meat & fish +1.6); XED < 0 (negative) = Complements (meat & potatoes −0.2)."
  },
  "income elasticity": {
    term: "Income Elasticity of Demand (YED)",
    topic: "Elasticity",
    def: "Responsiveness of quantity demanded to a change in consumer income: YED = %ΔQ ÷ %ΔY (original base; NO absolute brackets — sign matters!).",
    tip: "YED > 0 = Normal good (foreign vacation +2.10, fresh fish); YED < 0 = Inferior good (rice −0.44, public transit −0.75, canned tuna)."
  },
  "price elasticity of supply": {
    term: "Price Elasticity of Supply (PES)",
    topic: "Elasticity",
    def: "Responsiveness of quantity supplied to a price (or wage) change: PES = %ΔQs ÷ %ΔP (original base). Greater with more inventory, easier hiring, and longer time horizons.",
    tip: "In Tutorial 1 (Butter) & Cork housing, SR supply is inelastic (cows/houses take years) → demand shocks cause huge price spikes before LR supply adjusts."
  },

  // 5. Sellers, Production & Costs
  "economic profit": {
    term: "Economic Profit vs Accounting Profit",
    topic: "Production & Costs",
    def: "Economic Profit = Total Revenue − Explicit (Financial) Costs − Implicit (Opportunity) Costs. Accounting Profit ignores implicit opportunity costs.",
    tip: "Production decisions rely on ECONOMIC profit! Remember the surgeon (€400k) who bakes cakes (€100k accounting profit → −€300k economic loss)."
  },
  "implicit costs": {
    term: "Implicit (Opportunity) Costs",
    topic: "Production & Costs",
    def: "The value of resources owned by the firm or owner (such as foregone salary, time, or return on own capital) used in production without a direct cash outlay.",
    tip: "Zero economic profit ('normal profit') means the firm covers BOTH explicit costs and its owners' opportunity cost of time and capital."
  },
  "marginal product": {
    term: "Marginal Product (MP)",
    topic: "Production & Costs",
    def: "The extra output produced by adding one more unit of a variable input (e.g. one worker): MP = ΔQ / ΔL. Passes through 3 stages: increasing, diminishing, then negative.",
    tip: "Increases initially via specialisation; falls later due to bottlenecks and coordination costs (diminishing marginal returns)."
  },
  "diminishing marginal returns": {
    term: "Diminishing Marginal Returns",
    topic: "Production & Costs",
    def: "In the short run (with fixed capital/space), adding successive units of a variable input eventually yields smaller increases in output due to bottlenecks and coordination costs.",
    tip: "This is the direct reason why short-run Marginal Cost (MC) eventually rises!"
  },
  "marginal cost": {
    term: "Marginal Cost (MC)",
    topic: "Production & Costs",
    def: "The change in total cost from producing one additional unit of output: MC = ΔTC / ΔQ. Always intersects Average Total Cost (ATC) at ATC's minimum point.",
    tip: "If MC < ATC, ATC is falling; if MC > ATC, ATC is rising (just like weekly assessment grades pulling your average up or down!)."
  },
  "mr = mc": {
    term: "Profit-Maximising Rule (MR = MC)",
    topic: "Production & Costs",
    def: "A firm maximises profit by expanding output as long as Marginal Revenue ≥ Marginal Cost, stopping where MR = MC. Producing past MR = MC lowers profit even if sales rise!",
    tip: "Check both per-unit AND per-batch changes in discrete tables (e.g. Cork Café batches of 20 coffees → max profit at Q = 160, not Q = 180!)."
  },
  "economies of scale": {
    term: "Economies of Scale",
    topic: "Production & Costs",
    def: "Long-run reduction in Average Total Cost (LRAC) as a firm expands its scale of production — via spreading high fixed costs, specialisation, bulk buying, and larger equipment.",
    tip: "Classic Tutorial 3 case: Eleonora Maersk (15,000 TEUs, 13 crew, 2.5¢/T-shirt) and 18,000 TEU mega-ships; also AI software in a large accountancy firm."
  },
  "diseconomies of scale": {
    term: "Diseconomies of Scale",
    topic: "Production & Costs",
    def: "Long-run rise in Average Total Cost (LRAC) when a firm grows too large, caused by bureaucratic bloat, slower communication, coordination failures, and weaker oversight.",
    tip: "Always balance economies of scale with diseconomies of scale in expansion essays (e.g. Munster restaurant chain losing local quality control)."
  },

  // 6. Market Structure & Porter's Five Forces
  "perfect competition": {
    term: "Perfect Competition",
    topic: "Market Structure",
    def: "Many small firms selling homogeneous (identical) products with free entry/exit. Firms are price-takers facing horizontal demand (P = MR = AR = MC) and earn zero LR economic profit.",
    tip: "Maximises total social surplus (allocatively & productively efficient at P = MC = min AC). Lecture Irish example: commodities & Irish TikTok food reviews (near-zero barriers)."
  },
  "monopolistic competition": {
    term: "Monopolistic Competition",
    topic: "Market Structure",
    def: "Many sellers offering slightly differentiated products with free entry/exit. Price-makers in SR (P > MR = MC, supernormal profit possible), but entry drives LR economic profit to zero (P = AC).",
    tip: "Compete via price, quality, and marketing (e.g. campus cafés, restaurants, barbers, toothpaste). Remember: free entry shifts each firm's demand curve left until tangent to AC!"
  },
  "oligopoly": {
    term: "Oligopoly",
    topic: "Market Structure",
    def: "A few very large firms dominate (high concentration ratio) behind high barriers to entry, selling identical or differentiated goods with strong strategic interdependence.",
    tip: "Irish examples: groceries (Tesco, Dunnes, SuperValu, Aldi, Lidl), smartphones (Apple/Samsung), streaming. Prone to non-price competition OR illegal collusion (French detergents)."
  },
  "monopoly": {
    term: "Monopoly",
    topic: "Market Structure",
    def: "Single supplier of a unique product with no close substitutes behind high legal (patents/copyrights) or natural (economies of scale) barriers. Price-maker setting MR = MC with P > MC.",
    tip: "MR is twice as steep as linear Demand (e.g. P = 100 − Q → MR = 100 − 2Q). Creates DWL, though patents can be justified to fund R&D."
  },
  "natural monopoly": {
    term: "Natural Monopoly",
    topic: "Market Structure",
    def: "An industry with massive fixed costs and low constant marginal costs where ATC falls continuously over the entire market — one firm supplies at lower cost than two competing firms.",
    tip: "Examples: road networks, rail networks, water/electricity grids."
  },
  "concentration ratio": {
    term: "Concentration Ratio (CRn)",
    topic: "Market Structure",
    def: "The combined percentage market share held by the largest n firms in an industry (e.g. CR2 = 50% + 40% = 90%; Monopoly has CR1 = 100%).",
    tip: "High concentration ratios signal oligopoly power and greater risk of tacit or explicit collusion."
  },
  "strategic interdependence": {
    term: "Strategic Interdependence",
    topic: "Market Structure",
    def: "Defining trait of oligopoly: because only a few large firms share the market, each firm's optimal price, output, or marketing choice depends directly on rivals' expected reactions.",
    tip: "Makes oligopolists 'cats in a bag' — tempted to collude like a monopoly, yet tempted to cheat on cartels for extra individual profit (French detergent cartel)."
  },
  "collusion": {
    term: "Collusion & Cartels",
    topic: "Market Structure",
    def: "Explicit or tacit agreement among rival oligopolists to restrict output, fix prices, or divide territories to earn monopoly-like profits — illegal under competition law.",
    tip: "Tutorial 4 proof: Henkel, P&G & Colgate-Palmolive fined €361m in France; cartels often collapse from cheating and price wars, harming consumers via higher P and DWL."
  },
  "porter's five forces": {
    term: "Porter's Five Forces (Michael Porter)",
    topic: "Market Structure",
    def: "Framework assessing industry competitive intensity and profitability via: (1) Threat of New Entrants, (2) Threat of Substitutes, (3) Buyer Power, (4) Supplier Power, (5) Rivalry.",
    tip: "Connect directly to microeconomics: Threat of Substitutes ↔ high XED/PED; Supplier Power ↔ asset specificity & holdup (GM & Fisher Body); Entrants ↔ barriers to entry."
  },
  "holdup problem": {
    term: "Holdup Problem & Asset Specificity",
    topic: "Market Structure",
    def: "When a firm invests in specialised assets tied to one supplier, that supplier gains massive bargaining leverage and can threaten to withhold supply to extract higher prices.",
    tip: "Lecture 6 case: General Motors & Fisher Body — GM solved supplier holdup by vertically integrating ('make' instead of 'buy')."
  },

  // 7. Pillar II: Trade, Comparative Advantage & Creation of New Wealth
  "absolute advantage": {
    term: "Absolute Advantage",
    topic: "Trade & Advantage",
    def: "The ability of a country or producer to produce a larger maximum output of a good using the same amount of resources.",
    tip: "Compares MAXIMUM OUTPUT only! Ireland has absolute advantage in BOTH software (32 vs 16) and food (80 vs 64), yet STILL gains from trading with Portugal."
  },
  "comparative advantage": {
    term: "Comparative Advantage (David Ricardo)",
    topic: "Trade & Advantage",
    def: "The ability to produce a good at a LOWER OPPORTUNITY COST (giving up less of the other good) than a trading partner. Comparative advantage drives mutually beneficial trade.",
    tip: "Calculate OC of 1 X = Max Y ÷ Max X (= PPF slope!). Ireland OC of 1 software = 2.5 food < Portugal's 4 food → Ireland specialises in software, Portugal in food."
  },
  "terms of trade": {
    term: "Terms of Trade",
    topic: "Trade & Advantage",
    def: "The agreed exchange rate between exports and imports. Both sides gain if and only if the terms of trade sit strictly BETWEEN their two opportunity costs.",
    tip: "Ireland/Portugal check: 2.5 < 3.1 food per software < 4 → BOTH consume BEYOND their own PPFs! Always distinguish possible aggregate gains from actual job/distribution effects."
  },
  "ppf": {
    term: "Production Possibilities Frontier (PPF)",
    topic: "Trade & Innovation",
    def: "Curve showing the maximum feasible combinations of two outputs producible with fixed resources and technology. On curve = efficient; inside = underused; outside = unattainable without trade or innovation.",
    tip: "Movement ALONG PPF = opportunity cost (static); OUTWARD SHIFT of PPF = innovation/productivity growth (economy-wide shifts both axes; sector-specific pivots one axis!)."
  },
  "creation of new wealth": {
    term: "Creation of New Wealth (Pillar II)",
    topic: "Course Themes",
    def: "Expanding what is economically possible — relaxing constraints through specialisation, trade, productivity gains, entrepreneurship, and innovation (Marshall's 'ordinary business of life').",
    tip: "Connects Smith (division of labour), Marshall (knowledge & industrial districts), and Schumpeter (dynamic innovation & creative destruction)."
  },
  "invention": {
    term: "Invention vs Innovation vs Commercialisation",
    topic: "Innovation",
    def: "Invention is a novel idea or technical discovery (e.g. early laser). Innovation (OECD Oslo Manual, 2018) requires IMPLEMENTATION into use/market. Commercialisation scales it to sustainable customer adoption and revenue.",
    tip: "Exam trap from Lecture 8.2: An unimplemented prototype is NOT an innovation — yet a launched product that makes a loss IS still an innovation (technical/innovation ≠ commercial success)!"
  },
  "product innovation": {
    term: "Product Innovation",
    topic: "Innovation",
    def: "A new or significantly improved good or service introduced to potential users (raising quality, features, or convenience — e.g. iPad, COVID vaccine, high-protein snack range).",
    tip: "Works on the DEMAND side: raises willingness to pay, shifts Demand right (D0 → D1) and/or makes demand less elastic."
  },
  "process innovation": {
    term: "Process Innovation",
    topic: "Innovation",
    def: "A significantly improved business function brought into operational use (production, logistics, ICT, marketing, admin — e.g. shipping containers, automated packaging, Aldi/Lidl logistics, Ryanair).",
    tip: "Works on the SUPPLY/COST side: lowers MC/ATC (though automation often raises FC while cutting VC!), shifting Supply right (S0 → S1) and expanding the PPF."
  },
  "creative destruction": {
    term: "Creative Destruction (Joseph Schumpeter)",
    topic: "Innovation",
    def: "Dynamic competition where entrepreneurs introduce 'new combinations' (new products, processes, markets, inputs, or organisations) that disrupt incumbents, earning temporary innovation rents until rivals imitate.",
    tip: "Crucial distinction from Checklist: Creative destruction is NOT merely price competition pushing P down to AC — it replaces old business models (streaming vs TV, containers vs breakbulk, Uber vs NYC taxis)."
  },
  "innovation rent": {
    term: "Innovation Rent (Schumpeterian Rent)",
    topic: "Innovation",
    def: "Profits earned above the opportunity cost of capital by being the first firm to adopt a cost-saving technology or superior product (CORE Econ Unit 2: π_new − π_old).",
    tip: "Temporary! Rivals imitate the new technology, market supply expands, prices fall, and rents erode — driving continuous productivity growth."
  },
  "innovation value chain": {
    term: "Innovation Value Chain (Hansen & Birkinshaw, 2007)",
    topic: "Innovation",
    def: "End-to-end 3-stage, 6-link sequence: Generate (In-house, Cross-pollination, External) → Convert (Selection, Development) → Diffuse (Companywide Spread). Performance is limited by the WEAKEST LINK.",
    tip: "Never blindly recommend 'more brainstorming' — diagnose the weakest link using KPIs (e.g. % funded, months to first sale, % market penetration) and apply a targeted fix (P&G, Shell GameChanger, Sara Lee Sanex)."
  },
  "lisa cook": {
    term: "Institutions & Social Conditions (Lisa Cook)",
    topic: "Innovation",
    def: "Economist Lisa Cook's research demonstrates that innovation depends not just on individual talent, but on inclusive institutions, secure property/patent rights, and social stability.",
    tip: "Cite when evaluating wealth creation: racial violence and weak institutional protections depressed African American patenting — showing social conditions constrain or unlock innovation."
  }
};

window.EC2204_GLOSSARY_ALIASES = {
  "pestle analysis": "pestle",
  "npv": "net present value",
  "payback period": "simple payback",
  "payback": "simple payback",
  "pareto efficiency": "allocative efficiency",
  "central planner": "command economy",
  "centrally planned": "command economy",
  "adam smith": "division of labour",
  "hayek": "spontaneous order",
  "price mechanism": "price signals",
  "market-clearing price": "market equilibrium",
  "equilibrium": "market equilibrium",
  "mu": "marginal utility",
  "ped": "price elasticity of demand",
  "xed": "cross-price elasticity",
  "cross-price elasticity of demand": "cross-price elasticity",
  "yed": "income elasticity",
  "income elasticity of demand": "income elasticity",
  "pes": "price elasticity of supply",
  "cs": "consumer surplus",
  "ps": "producer surplus",
  "dwl": "deadweight loss",
  "accounting profit": "economic profit",
  "opportunity cost": "implicit costs",
  "opportunity costs": "implicit costs",
  "mc": "marginal cost",
  "mp": "marginal product",
  "barriers to entry": "monopoly",
  "cartel": "collusion",
  "cartels": "collusion",
  "five forces": "porter's five forces",
  "asset specificity": "holdup problem",
  "ricardo": "comparative advantage",
  "schumpeter": "creative destruction",
  "innovation rents": "innovation rent",
  "schumpeterian rent": "innovation rent",
  "ivc": "innovation value chain",
  "oslo manual": "invention",
  "commercialisation": "invention"
};
