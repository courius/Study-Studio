/* ==========================================================================
   EC2204 Section B — 45-Minute Long Essay Studio (13 Complete Model Answers)
   Exam Weight: 50 Marks · Attempt 1 of 2 Long Questions (45 mins / ~800 words)
     • Group 1 ('tutorial'): All 5 Core Tutorial Case Essays
     • Group 2 ('practice'): 8 High-Priority Official Practice Essays
   Strictly follows Dr. McElroy's checklist: apply theory to the scenario,
   draw clearly labelled diagrams, critically evaluate — NEVER write a mere
   article summary!
   ========================================================================== */

window.EC2204_ESSAYS = [
  // ==================== GROUP 1: ALL 5 CORE TUTORIAL ESSAYS ====================
  {
    id: "ec-essay-t1-butter",
    group: "tutorial",
    shortLabel: "T1 · European Butter",
    sourceBadge: "Tutorial 1 · Core Essay",
    topicBadge: "Demand, Supply & PES",
    title: "European Butter Market: 2014 Price Collapse vs 2017 Skyrocketing Prices",
    questionParts: [
      {
        label: "Tutorial 1 Prompt (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "Analyse the market for European butter for both 2014 and 2017. For 2014, what caused the 'dramatically lower prices'? For 2017, how can the 'skyrocketing prices' be explained? Include determinants of demand and supply, a D&S graph for 2014, a D&S graph for 2017, and an explanation of short-run vs long-run price elasticity of supply (PES)."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~750–850 words + 2 labelled S&D graphs",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "2014 Collapse + Graph", mins: 13, kind: "primary" },
        { label: "2017 Spike + Graph", mins: 15, kind: "secondary" },
        { label: "SR vs LR PES & Eval", mins: 13, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Identify 2014 shock as a LEFTWARD DEMAND SHIFT (Russian food embargo removed 24% of EU butter exports → loss of buyers).",
      "Show 2014 graph: steep SR supply, D₀ → D₁, sharp price drop ('milk cheaper than bottled water') & over 1,000 UK dairy farmers exiting.",
      "Identify 2017 as a SIMULTANEOUS SHIFT: Demand shifts RIGHT (Chinese imports +38%; health studies moving away from fat fears toward natural butter vs margarine) AND Supply shifts LEFT (-5% EU output after 2014 exits; stockpiles down 98%).",
      "Explicitly state 2017 simultaneous-shift conclusion: P* skyrockets UNAMBIGUOUSLY (wholesale ~doubled, retail +20%), while Q* is AMBIGUOUS.",
      "Contrast SR INELASTIC PES (biological lags — breeding dairy herds takes years; empty 98%-depleted stockpiles) with LR ELASTIC PES (farmers eventually expand herds or re-enter)."
    ],
    answerSections: [
      {
        heading: "1. Framework & 2014 Collapse: Leftward Demand Shock (13 mins)",
        meta: "~250 words · Diagram 1 (2014)",
        diagramKey: "butterMarket2014_2017",
        blocks: [
          {
            type: "p",
            text: "In a competitive commodity market like European butter, equilibrium price (P*) and quantity (Q*) clear where Qd = Qs. Non-price determinants of demand (tastes, income, related goods, number of buyers, expectations) shift D, while non-price determinants of supply (input costs, technology, number of sellers, expectations) shift S."
          },
          {
            type: "p",
            text: "In 2014, Russia imposed a retaliatory embargo on EU food imports. Because Russia accounted for 24% of EU butter exports, the number/scale of international buyers plummeted. This shifted the European demand curve sharply LEFT from D₀ to D₁. Because dairy supply is highly inelastic in the short run (cows must still be milked daily regardless of price), excess supply forced prices steeply down from P₀ to P₁ — pushing milk cheaper than bottled water. Despite EU market intervention, sustained losses caused over 1,000 UK dairy farmers (and many across Europe) to exit the industry."
          }
        ]
      },
      {
        heading: "2. 2017 Price Spike: Simultaneous Rightward Demand & Leftward Supply Shifts (15 mins)",
        meta: "~280 words · Diagram 2 (2017) + Ambiguity Rule",
        blocks: [
          {
            type: "p",
            text: "By 2017, wholesale butter prices nearly doubled (and retail prices jumped ~20%, threatening French bakers' croissant and brioche costs) due to TWO reinforcing non-price shocks occurring simultaneously:"
          },
          {
            type: "bullets",
            items: [
              "Rightward Demand Shift (D₀ → D₁): Three demand determinants turned sharply positive. First, Tastes & Preferences shifted back from processed margarine toward 'natural' butter after 2016 medical studies suggested butter had a neutral link with mortality (shifting health worries from fats to sugars). Second, rising Income & Number of Buyers in Asia drove projected Chinese milk imports up 38% (average EU consumption rose from 7.9 to 8.4 lb; US from 4.9 to 5.6 lb).",
              "Leftward Supply Shift (S₀ → S₁): Delayed consequences of the 2014 collapse reduced the Number of Sellers — European butter output fell 5% in the year to May 2017, while buffer inventories/stockpiles plunged 98%, stripping the market of any supply cushion."
            ]
          },
          {
            type: "p",
            text: "Simultaneous-shift outcome: Because D shifting right (P↑, Q↑) and S shifting left (P↑, Q↓) BOTH exert upward pressure on price, equilibrium price P* skyrocketed UNAMBIGUOUSLY (P₀ → P₁). Equilibrium quantity Q*, however, is AMBIGUOUS — depending on whether surging global demand or shrinking European capacity dominated."
          }
        ]
      },
      {
        heading: "3. Short-Run vs Long-Run Price Elasticity of Supply & Critical Evaluation (13 mins)",
        meta: "~240 words · PES Determinants + Evaluation",
        blocks: [
          {
            type: "p",
            text: "Price Elasticity of Supply (PES = %ΔQs ÷ %ΔP) determines how violently prices react to demand shocks, driven by three determinants: (1) inventory levels, (2) ease of expanding inputs/labour, and (3) time horizon."
          },
          {
            type: "bullets",
            items: [
              "Short-Run PES is highly INELASTIC: Biological constraints mean dairy farmers cannot instantly breed extra heifers or expand herd capacity when butter prices double; worse, the 98% plunge in EU stockpiles eliminated inventory buffers. Consequently, surging 2017 demand landed almost entirely on PRICE rather than quantity.",
              "Long-Run PES is far MORE ELASTIC: Given 2–3 years of sustained high prices, surviving farms can invest in larger herds, improved feed/milking technology, and new entrants can return — shifting supply back rightward and moderating butter prices over time."
            ]
          },
          {
            type: "p",
            text: "Critical evaluation: The butter cycle demonstrates Hayek's price signals in action (high prices incentivise farmers to expand and French bakers to economise or substitute fats), yet also reveals agricultural cobweb volatility: irreversible farm exits during the 2014 geopolitical shock directly sowed the seeds of the 2017 shortage."
          }
        ]
      }
    ],
    examinerRubric: [
      "Do NOT summarise the CNN article chronologically — organise strictly by economic mechanisms (2014 D-shift, 2017 simultaneous D+S shifts, SR vs LR PES).",
      "Always label BOTH diagrams clearly (P, Q, D₀/D₁, S₀/S₁, E₀/E₁) and state that Q* is AMBIGUOUS under simultaneous opposite shifts!"
    ]
  },
  {
    id: "ec-essay-t2-pricing",
    group: "tutorial",
    shortLabel: "T2 · Smart Pricing & PED",
    sourceBadge: "Tutorial 2 · Reading + Elasticity",
    topicBadge: "PED, Revenue & Pricing Strategy",
    title: "Thinking Twice About Price: Elasticity, Revenue & Strategic Pricing",
    questionParts: [
      {
        label: "Tutorial 2 Exam-Ready Essay Prompt (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "Drawing on 'Thinking Twice About Price' (The Economist, 2013) and microeconomic theory of elasticity and consumer choice, critically evaluate how firms can use pricing strategy — rather than merely cutting costs or chasing volume — to increase profitability. Note: Canvas accidentally attached Tutorial 4's prompt to Tutorial 2's DOCX; this model answer aligns directly to the Tutorial 2 pricing reading and appended tutor notes."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~750–850 words + Inelastic vs Elastic TR diagram",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "PED & TR Theory + Graph", mins: 13, kind: "primary" },
        { label: "4 Pricing Levers Applied", mins: 17, kind: "secondary" },
        { label: "Limits & Critique", mins: 11, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Anchor in π = TR − TC = (P × Q) − TC: when costs are already cut to the bone and volume growth stalls, price is the third lever.",
      "Explain & draw PED (original base) and TR = P × Q: raising P raises TR ONLY when demand is INELASTIC (|PED| < 1); explain the 3 PED determinants (substitutes, budget share, time horizon).",
      "Apply 4 tactical levers from the reading: (1) Written pricing policy & sales incentives (Simon-Kucher: only 2/100 delegates had one; Neil Hampson/PWC), (2) Benefit/WTP pricing vs cost-plus (Peter Drucker; oil-pump emergency dispatch; airline unbundling; 'power by the hour'), (3) Managing expectations (GM '29' badges → 17.5% share vs DHL annual rise), (4) Behavioural framing ('33% extra free' vs '25% off', restaurant wine anchoring).",
      "Critically evaluate limits: reputational backlash & fairness (Orbitz showing higher hotel rates to Apple Mac users; Tesco losing value trust) plus competitive rivalry/entry."
    ],
    answerSections: [
      {
        heading: "1. Economic Theory: Profit, PED & Total Revenue (13 mins)",
        meta: "π = (P×Q) − TC · Inelastic vs Elastic Diagram",
        diagramKey: "elasticityRevenue",
        blocks: [
          {
            type: "p",
            text: "A firm's profit equals π = TR − TC = (P × Q) − TC. Managers habitually chase volume (Q↑) or slash costs (TC↓), overlooking price (P) — yet in mature or austere markets where costs are already pared thin, raising price on the right customers directly expands margins without adding variable costs."
          },
          {
            type: "p",
            text: "Whether raising price increases Total Revenue depends critically on Price Elasticity of Demand (PED = |%ΔQ ÷ %ΔP|). When demand is INELASTIC (|PED| < 1), the percentage drop in volume is smaller than the percentage rise in price, so the positive price-gain rectangle outweighs the volume-loss rectangle and TR rises. Conversely, when demand is ELASTIC (|PED| > 1), hiking price cuts TR. Elasticity is governed by three determinants: (1) number and closeness of substitutes, (2) budget share spent on the good, and (3) time horizon to adjust."
          }
        ]
      },
      {
        heading: "2. Applying Elasticity & Value Pricing: Four Strategic Levers (17 mins)",
        meta: "Strategic differentiation + 4 Economist tactical levers",
        blocks: [
          {
            type: "p",
            text: "Strategically, firms like Apple (innovative features) or luxury brands Ferrari and Mulberry reduce PED (making demand steeper/more inelastic) via product differentiation and exclusivity. Even for mundane goods, however, firms can segment inelastic buyers and capture more Consumer Surplus through four tactical levers:"
          },
          {
            type: "bullets",
            items: [
              "1. Disciplined pricing governance: At a Simon-Kucher conference of ~100 executives, only 2 firms had a written pricing policy. Rewarding salespeople purely on volume encourages destructive discounting — as PWC's Neil Hampson asks, firms rarely congratulate a salesperson for walking away from an unprofitable deal.",
              "2. Benefit/WTP pricing instead of flat 'cost-plus': Quoting Peter Drucker, customers buy benefits, not products. Oil companies suffer massive downtime losses if a drilling pump fails (short time horizon, tiny budget share → highly inelastic demand), so equipment makers can charge premium fees for guaranteed same-day spare dispatch. Similarly, airlines unbundle baggage/meals, while jet-engine and lorry-tyre makers sell 'power by the hour' (usage-based pricing).",
              "3. Managing buyer expectations: In the early 2000s, GM executives wore '29' lapel pins signalling a 29% US market-share target; customers simply waited for chronic discounts, wrecking profits and collapsing GM's share to 17.5%. By contrast, DHL trained B2B shippers to expect predictable annual rate increases.",
              "4. Framing & behavioural pricing: Restaurants anchor perceptions with expensive wines on menus, and ice-cream firms offer '33% extra free' rather than the arithmetically identical '25% off' — protecting reference prices."
            ]
          }
        ]
      },
      {
        heading: "3. Critical Evaluation: Limits & Risks of Aggressive Pricing (11 mins)",
        meta: "Reputation, substitutes & long-run elasticity",
        blocks: [
          {
            type: "p",
            text: "Clever pricing is NOT a risk-free money machine. First, perceived unfairness destroys trust and brand equity: travel site Orbitz triggered backlash by steering Apple Mac users toward pricier hotels, while Tesco had to fund costly price cuts after eroding its value image. Second, demand is ALWAYS more elastic in the LONG RUN: sustained price premiums attract rival entrants or substitutes (Porter's Five Forces), eroding pricing power unless backed by genuine product differentiation or switching costs. Optimal pricing therefore requires aligning price with measurable customer value rather than sneaky extraction."
          }
        ]
      }
    ],
    examinerRubric: [
      "Explicitly tie every business example (oil pumps, Ferrari, airlines, GM '29', DHL, Orbitz) back to PED determinants, Consumer Surplus capture, and TR = P × Q!",
      "Keep the diagram crisp: show BOTH inelastic (gain > loss) and elastic (loss > gain) panels."
    ]
  },
  {
    id: "ec-essay-t3-shipping",
    group: "tutorial",
    shortLabel: "T3 · Shipping & EoS",
    sourceBadge: "Tutorial 3 · Core Essay",
    topicBadge: "Costs, MR=MC & Economies of Scale",
    title: "Container Shipping: Great Recession, Fuel Shocks & Economies of Scale",
    questionParts: [
      {
        label: "Tutorial 3 Prompt (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "Using the shipping industry ('Economies of scale made steel', The Economist 2011), critically evaluate the effects of both the Great Recession and increases in fuel prices on profitability in the shipping industry. The article describes two ways shippers are responding: one supply-side (costs) and one demand-side (product offering). Analyse both."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~780–880 words + MR=MC & LRAC diagrams",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Twin Profit Squeeze + Graph", mins: 13, kind: "primary" },
        { label: "Supply-Side: Mega-Ships/EoS", mins: 14, kind: "secondary" },
        { label: "Demand-Side & Critical Eval", mins: 14, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Anchor in π = TR − TC and MR = MC (draw SR MC/ATC + LRAC curves!).",
      "Twin squeeze: (1) Great Recession + pre-2008 ship over-ordering collapsed demand/freight rates below $700/TEU (< half prior peak) → P/MR drops below ATC; (2) Rising fuel prices raised Variable & Marginal Costs (MC & ATC shift UP) → severe losses (Maersk −$297m, Neptune −$91m, K Line −$239m).",
      "Supply-side response: Chasing Long-Run Economies of Scale (moving down LRAC) via 18,000-TEU mega-ships ($200m each; Eleonora Maersk 15k TEUs, 13 crew, 2.5¢/T-shirt) AND industry mergers.",
      "Demand-side response: Product differentiation to escape commodity pricing — 'Daily Maersk' (70 vessels, 95% on-time vs 65% industry average + late compensation) & Orient Overseas specialised cold-chain handling (blood plasma).",
      "Critical evaluation: Fallacy of composition / collective overcapacity (Maersk, Neptune, OOCL all ordering huge vessels simultaneously!) + Diseconomies of scale (port draft/crane bottlenecks, unfilled capacity raising unit costs!)."
    ],
    answerSections: [
      {
        heading: "1. The Twin Profit Squeeze: Recession Demand Drop & Fuel Cost Surge (13 mins)",
        meta: "π = (P×Q) − TC · MR = MC & LRAC Diagrams",
        diagramKey: "costCurvesMRMC",
        blocks: [
          {
            type: "p",
            text: "A shipping firm maximises profit (or minimises short-run loss) by choosing output where MR = MC, earning positive economic profit only if Price exceeds Average Total Cost (P > ATC). Container shipping faced a brutal double squeeze in 2011:"
          },
          {
            type: "bullets",
            items: [
              "Demand & Overcapacity Shock (P/MR falls): The post-2008 Great Recession slowed global trade (shifting demand for Asia–Europe freight LEFT), colliding with a wave of new vessels ordered optimistically before 2008 (supply shifted RIGHT). Freight rates plunged below $700/TEU — less than half the previous year's peak — pushing P/MR far below ATC.",
              "Fuel Cost Shock (MC & ATC shift UP): Rising bunker fuel prices raised variable voyage costs directly, shifting short-run MC and ATC upward and shrinking profit-maximising output. Caught between falling P and rising ATC, major carriers suffered steep losses: Maersk lost $297m in one quarter, Neptune swung from a $282m profit to a $91m loss, and Japan's 'K' Line lost $239m."
            ]
          }
        ]
      },
      {
        heading: "2. Supply-Side Response: Economies of Scale & Mergers (14 mins)",
        meta: "Moving down the LRAC curve",
        blocks: [
          {
            type: "p",
            text: "In the short run, fleet size is fixed; in the long run, all inputs are variable. Shippers responded on the cost side by pursuing massive Long-Run Economies of Scale (falling LRAC as capacity expands):"
          },
          {
            type: "bullets",
            items: [
              "Mega-Vessels: The automated Eleonora Maersk (15,000 TEUs, 400m long) requires a crew of just 13, cutting transport cost to 2.5 cents per Chinese T-shirt shipped to Rotterdam. Maersk ordered twenty even bigger 18,000-TEU ships ($200m each), followed by Neptune (14,000 TEU) and Orient Overseas (13,000 TEU). Larger hulls spread enormous fixed capital, engine, and crew costs over far more containers while reducing fuel burn per TEU.",
              "Industry Mergers: Analysts predicted horizontal consolidation ('smaller firms swallowed like containers'), enabling merged lines to share port slots, IT networks, and administrative overheads while reducing fragmented rivalry."
            ]
          }
        ]
      },
      {
        heading: "3. Demand-Side Response (Differentiation) & Critical Evaluation (14 mins)",
        meta: "Escaping commodity price-taking + Overcapacity critique",
        blocks: [
          {
            type: "p",
            text: "Because basic container space behaves almost like a homogeneous commodity (high PED, brutal price competition), carriers simultaneously pursued DEMAND-SIDE product differentiation (moving closer to monopolistic competition/differentiated oligopoly) to shift their individual demand curves right and make demand less elastic:"
          },
          {
            type: "bullets",
            items: [
              "'Daily Maersk': Deploying 70 ships on the China–Europe route to guarantee daily departures to Felixstowe, Bremerhaven, and Rotterdam with a 95% on-time target (vs 65% industry average) backed by delay compensation — capturing high-WTP time-sensitive shippers.",
              "Orient Overseas (OOCL): Specialising in high-value, perishable cargo handling such as blood plasma, where reliability matters far more than freight price (inelastic demand)."
            ]
          },
          {
            type: "p",
            text: "Critical Evaluation: While economically logical for ONE firm, chasing economies of scale carries a severe industry trap (fallacy of composition). Because rivals simultaneously ordered 13k–18k TEU giants, industry capacity expanded into weak demand — keeping freight rates depressed! Moreover, mega-ships risk DISECONOMIES OF SCALE if vessels sail half-empty (high fixed capital costs per carried TEU) or exceed port depth/crane capacity, and 'Daily Maersk' promises can easily be imitated over time."
          }
        ]
      }
    ],
    examinerRubric: [
      "Directly address ALL parts of the prompt: (1) Great Recession effect, (2) Fuel price effect, (3) Supply-side response, AND (4) Demand-side response.",
      "Highlight the strategic irony: rational individual pursuit of Economies of Scale worsens collective industry overcapacity!"
    ]
  },
  {
    id: "ec-essay-t4-oligopoly",
    group: "tutorial",
    shortLabel: "T4 · Detergent Oligopoly",
    sourceBadge: "Tutorial 4 · Core Essay",
    topicBadge: "Oligopoly, Collusion & Five Forces",
    title: "Oligopoly, Strategic Interdependence & Collusion: French Detergent Cartel",
    questionParts: [
      {
        label: "Tutorial 4 Prompt (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "Drawing on the French detergent industry ('The Temptation to Defy the Law', OpenStax), critically evaluate how market structure influences pricing decisions, competitive behaviour and profitability. Examine oligopoly characteristics, barriers to entry, strategic interdependence, consequences of collusion for consumers and producers, and Porter's Five Forces / other industry examples."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~780–880 words + Monopoly/DWL & Five Forces sketches",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Oligopoly & Interdependence", mins: 13, kind: "primary" },
        { label: "Collusion & Instability", mins: 15, kind: "secondary" },
        { label: "Welfare, Porter & Eval", mins: 13, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Define Oligopoly traits: few very large firms (high Concentration Ratio), high barriers to entry (economies of scale, brand dominance, R&D/logistics, switching costs), differentiated/homogeneous products, and STRATEGIC INTERDEPENDENCE.",
      "Explain 'cats in a bag': fierce price competition destroys collective profit (rivals match price cuts → price war), tempting explicit/tacit COLLUSION to act like a joint monopoly (P > MR = MC).",
      "Apply French detergent cartel (Henkel, Procter & Gamble, Colgate-Palmolive — 4+ hr secret meetings 'to clean up the market', chaotic cheating accusations, early-1990s price war, €361m antitrust fine) + US bagged-ice cartel ($600k fine turning PC commodity into regional monopolies!).",
      "Evaluate welfare consequences: higher P, restricted Q, transfer of Consumer Surplus to Producer Surplus, Deadweight Loss (DWL), plus risk of antitrust fines.",
      "Apply Porter's Five Forces & real-world contrasts (Irish groceries: Tesco, Dunnes, SuperValu, Aldi, Lidl; Apple vs Samsung smartphones)."
    ],
    answerSections: [
      {
        heading: "1. Oligopoly Structure, Barriers to Entry & Strategic Interdependence (13 mins)",
        meta: "High CR, Entry Barriers & Mutual Dependence",
        diagramKey: "oligopolyPorterMap",
        blocks: [
          {
            type: "p",
            text: "Oligopoly sits between monopolistic competition and monopoly: a small number of large firms dominate market share (high Concentration Ratio, e.g. Irish groceries: Tesco, Dunnes, SuperValu, Aldi, Lidl; or Apple and Samsung in smartphones). High barriers to entry — massive economies of scale, national advertising/brand dominance, supermarket shelf-space relationships, and capital outlays — protect incumbents from easy entry and allow positive long-run economic profits."
          },
          {
            type: "p",
            text: "The defining feature shaping oligopoly pricing is STRATEGIC INTERDEPENDENCE. Unlike price-takers in perfect competition, each giant knows rivals will react immediately to its moves: if Colgate-Palmolive slashes detergent prices to steal share, Henkel and P&G match the cut, shrinking everyone's profit margins; if one raises price unilaterally, buyers defect to rivals. Oligopolists therefore prefer non-price competition (branding, packaging, R&D) — or face an intense temptation to collude."
          }
        ]
      },
      {
        heading: "2. The Temptation to Collude — and Why Cartels Collapse (15 mins)",
        meta: "French Detergents (€361m) & Bagged Ice ($600k)",
        blocks: [
          {
            type: "p",
            text: "By colluding explicitly (forming a cartel), oligopolists attempt to act as a single joint monopoly: restricting industry output so MR = MC and holding prices well above marginal cost. As Adam Smith warned in 1776, competitors rarely meet without plotting against the public. In France, Henkel, P&G, and Colgate-Palmolive executives held 4-hour secret meetings to establish complex pricing structures and 'limit the intensity of competition'. Similarly, US bagged-ice producers — selling a pure commodity with zero brand loyalty — illegally carved up geographic territories to convert a perfectly competitive market into lucrative regional monopolies."
          },
          {
            type: "p",
            text: "Yet oligopolists remain 'cats in a bag': cartels are inherently UNSTABLE. Once the cartel pushes price far above MC, every member faces a powerful individual profit temptation to secretly cheat (offering hidden rebates to win extra volume). As one soap executive recalled, meetings turned 'chaotic' as rivals accused each other of bending the rules, culminating in an early-1990s price war — followed by €361 million in French antitrust fines (and $600,000 in US bagged-ice fines)."
          }
        ]
      },
      {
        heading: "3. Welfare Consequences, Porter's Five Forces & Critical Evaluation (13 mins)",
        meta: "CS loss, DWL, and when oligopoly still competes",
        blocks: [
          {
            type: "bullets",
            items: [
              "Consequences for Consumers & Welfare: Successful collusion mimics monopoly outcomes — higher prices (Pm > Ppc) and lower output (Qm < Qpc) transfer Consumer Surplus into Producer Surplus and create Deadweight Loss (DWL), disproportionately hurting lower-income households buying essentials like laundry detergent.",
              "Porter's Five Forces Link: Collusion artificially suppresses Rivalry Among Existing Competitors, yet profitability still faces constraints from high Buyer Power (giant supermarket chains like Carrefour/Tesco demanding lower wholesale prices), Threat of Substitutes (own-label supermarket detergents), and Threat of Entry if margins stay excessive.",
              "Critical Evaluation: Market structure does NOT automatically equal anti-competitive harm. Concentrated oligopolies can still compete fiercely — e.g. Aldi and Lidl's entry into Ireland intensified grocery price competition, while Apple and Samsung invest billions in R&D rivalry. Strong competition law and credible fines are therefore essential to keep oligopolies competing on efficiency and innovation rather than collusion."
            ]
          }
        ]
      }
    ],
    examinerRubric: [
      "Balance BOTH sides of oligopoly: high temptation to collude vs internal cheating instability & active non-price/R&D rivalry!",
      "Cite specific evidence from Tutorial 4 (Henkel/P&G/Colgate-Palmolive €361m fine, 4-hour chaotic meetings, bagged-ice $600k) plus Irish/global oligopolies from Lecture 6."
    ]
  },
  {
    id: "ec-essay-t5-containers",
    group: "tutorial",
    shortLabel: "T5 · Containerisation",
    sourceBadge: "Tutorial 5 · Core Essay",
    topicBadge: "Process Innovation, Smith & Schumpeter",
    title: "Containerisation: Process Innovation, Commercialisation & Creative Destruction",
    questionParts: [
      {
        label: "Tutorial 5 Prompt (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "Drawing on Marc Levinson (2017) on containerisation, critically evaluate the role of process innovation and entrepreneurship in improving productivity, reducing costs and transforming competition. Distinguish invention vs innovation, discuss commercialisation hurdles, and apply Adam Smith and Joseph Schumpeter."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~800–900 words + Process Innovation / PPF diagram",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Invention vs Process Innov.", mins: 12, kind: "primary" },
        { label: "Commercialisation Hurdles", mins: 14, kind: "secondary" },
        { label: "Smith, Schumpeter & Critique", mins: 15, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Distinguish Invention vs Innovation (OECD Oslo Manual 2018: implementation into operational use; laser = 'solution looking for a problem') vs Commercialisation (scaling to global adoption).",
      "Classify containerisation as a BUSINESS PROCESS & ORGANISATIONAL INNOVATION (didn't change the goods, changed how goods were handled — detaching boxes from wheels so they stack; slashing ocean freight from 15–20% of goods' value!).",
      "Detail Malcom McLean's entrepreneurship (26 Apr 1956 Ideal-X: 58 boxes Newark→Houston) & 5 Commercialisation Hurdles: (1) missing cranes/ships, (2) ICC rules forcing him to sell McLean Trucking to launch Sea-Land, (3) incumbent skepticism, (4) Atlantic/Pacific dockworker strikes & buyouts, (5) 10-yr ISO/US Navy standardisation deadlock broken when McLean gave away corner-fitting patents royalty-free → 40ft global standard!",
      "Apply Adam Smith (slashing transport cost vastly expanded the 'extent of the market', unlocking global division of labour & comparative advantage) AND Joseph Schumpeter (5 innovation categories; dynamic creative destruction sweeping away breakbulk shipping & old port industries — plus 1967 Vietnam return legs opening Japanese electronics exports!).",
      "Critically evaluate uneven impact & entrepreneurial risk (winners: global consumers & efficient exporters; losers: displaced dockworkers, old New York/San Francisco port jobs, import-competing manufacturing; plus McLean's own 1986 US Lines bankruptcy betting on oil prices!)."
    ],
    answerSections: [
      {
        heading: "1. Invention vs Process Innovation: Re-engineering Global Freight (12 mins)",
        meta: "OECD Oslo Manual + Supply/PPF Shift Diagram",
        diagramKey: "innovationProductProcess",
        blocks: [
          {
            type: "p",
            text: "Under the OECD/Eurostat Oslo Manual (2018), an INVENTION is merely a novel technical idea or prototype (like the early laser, 'a solution looking for a problem'), whereas INNOVATION requires economic implementation — bringing a significantly improved product or business process into operational use. COMMERCIALISATION goes further: scaling the implemented innovation to widespread adoption and viable revenue."
          },
          {
            type: "p",
            text: "Containerisation was a transformative BUSINESS PROCESS INNOVATION (supply-side). Before 1956, breakbulk ships carried ~200,000 loose crates, barrels, and bags handled piece-by-piece from truck to warehouse to dock to hold — pushing ocean freight to 15–20% of goods' value. Trucking entrepreneur Malcom McLean realised roll-on trailers wasted precious ship space; detaching stackable metal boxes from wheels (launched 26 April 1956 when the Ideal-X carried 58 boxes from Newark to Houston) radically lowered handling labour, port turnaround times, and unit shipping costs — shifting global logistics supply sharply right (S₀ → S₁) and expanding the world economy's PPF outward."
          }
        ]
      },
      {
        heading: "2. Entrepreneurship & Overcoming Five Commercialisation Hurdles (14 mins)",
        meta: "Why technical feasibility ≠ easy commercial scale",
        blocks: [
          {
            type: "p",
            text: "Putting goods in metal boxes had been tried decades earlier and failed; McLean's genius was entrepreneurial execution under extreme uncertainty, systematically breaking five commercialisation bottlenecks:"
          },
          {
            type: "bullets",
            items: [
              "1. Complementary technology: Dedicated cranes, stackable boxes, and cellular ships didn't exist — McLean hired engineers to build an integrated intermodal system.",
              "2. Regulatory barriers: Federal ICC rules barred trucking firms from owning ships; in 1955 McLean sold his profitable trucking firm and bet everything on Sea-Land Service.",
              "3. Incumbent skepticism: Established shipping lines dismissed him as a naive outsider focused on freight customers rather than ships.",
              "4. Labour resistance: Knowing automation threatened dock jobs, Atlantic and Pacific unions staged repeated strikes until early-1960s employer buyout/compensation deals enabled adoption.",
              "5. Standardisation deadlock (biggest hurdle): Rival lines built incompatible box sizes and crane hooks. After a decade of stalled US Navy and ISO talks, McLean released Sea-Land's corner-fitting patents ROYALTY-FREE, unlocking universal corner locks and the global 40-foot standard — followed by a 1967 Vietnam military contract whose empty Pacific return legs let Sea-Land haul Japanese TVs and stereos (Matsushita, Pioneer) cheaply to the US."
            ]
          }
        ]
      },
      {
        heading: "3. Smith, Schumpeter & Critical Evaluation of Creative Destruction (15 mins)",
        meta: "Pillar II Wealth Creation · Winners, Losers & Entrepreneurial Risk",
        blocks: [
          {
            type: "p",
            text: "Containerisation vividly links EC2204's great Pillar II thinkers. For ADAM SMITH (1776), division of labour and comparative advantage are 'limited by the extent of the market': by slashing freight costs, containerisation fused separate national markets into one integrated global marketplace (~10 million truck-size containers entering US ports yearly by 2016), unlocking vast specialisation and productivity gains."
          },
          {
            type: "p",
            text: "For JOSEPH SCHUMPETER (1911/1942), innovation means introducing 'new combinations' across five categories (new products, new methods of production, new markets, new raw-material sources, and new forms of organisation). Containerisation combined new production/logistics methods, new intermodal organisation, and new global markets — unleashing CREATIVE DESTRUCTION that rewarded pioneers with temporary innovation rents while sweeping away breakbulk shipping, local protected manufacturers, and traditional port economies."
          },
          {
            type: "p",
            text: "Critical Evaluation: Creative destruction creates enormous net wealth (lower consumer prices, vast product choice, rapid export-led growth in Asia), yet gains are unevenly distributed. Dockworkers lost livelihoods, historic port districts in New York and San Francisco endured decades of painful dislocation, and Western manufacturing workers faced intense import competition. Moreover, entrepreneurship never guarantees permanent profit: McLean himself later misjudged oil prices with 12 giant US Lines ships, ending in a 1986 bankruptcy — proving Schumpeter's point that dynamic markets continually reward successful adaptation and punish miscalculation."
          }
        ]
      }
    ],
    examinerRubric: [
      "Explicitly tie Levinson's facts to ALL FOUR pillars asked in the prompt: (1) Process innovation, (2) Invention vs Innovation vs Commercialisation, (3) Adam Smith, and (4) Joseph Schumpeter's 5 categories & creative destruction.",
      "Do NOT just retell Malcom McLean's biography — every fact must prove an economic concept!"
    ]
  },

  // ==================== GROUP 2: 8 OFFICIAL PRACTICE ESSAYS ====================
  {
    id: "ec-essay-market",
    group: "practice",
    shortLabel: "P1 · Smith & Hayek",
    sourceBadge: "Official Set 2 · Essay Q3",
    topicBadge: "Market Coordination",
    title: "Cork Shopping Centre: How Markets Coordinate Economic Activity (Smith & Hayek)",
    questionParts: [
      {
        label: "Official Set 2 Essay (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "A new shopping centre opens near Cork city, attracting retailers, cafés, restaurants and service providers. Hundreds of independent decisions must be made about investment, employment, prices and production. Using Adam Smith and Friedrich Hayek, discuss how a market economy coordinates these decisions without central direction. Explain specialisation, exchange, prices and competition, and consider when market coordination may be imperfect."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~780–860 words",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Smith: Specialisation & IH", mins: 14, kind: "primary" },
        { label: "Hayek: Knowledge & Prices", mins: 15, kind: "secondary" },
        { label: "Imperfections & Critique", mins: 12, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Contrast Market Economy (decentralised) vs Command Economy (central quotas — East vs West Germany; N. vs S. Korea; $930 vs $8,030 East/West block gap).",
      "Adam Smith (1776): Division of labour & specialisation (pin factory; separate coffee roasters, bakers, logistics, retail tenants), voluntary exchange, and the Invisible Hand ('butcher, brewer, baker' — self-interest aligned with shoppers' needs via competition).",
      "Friedrich Hayek (1945): Dispersed local knowledge too complex for any central planner; spontaneous order ('human action, not human design'); prices/rents/wages as signals & incentives. Support with Leonard Read's 'I, Pencil' (1958) & Lincoln's 1861 cotton blockade.",
      "Critical evaluation — when market coordination is IMPERFECT: externalities (traffic congestion/waste around the Cork centre), public goods (access roads/policing), monopoly/oligopoly collusion, unequal income distribution/equity, and institutional quality (Lecture 3 Divergence in Growth)."
    ],
    answerSections: [
      {
        heading: "1. The Coordination Problem & Adam Smith's Invisible Hand (14 mins)",
        meta: "Division of labour, voluntary exchange & competition",
        blocks: [
          {
            type: "p",
            text: "Stocking and staffing a new Cork shopping centre requires coordinating thousands of daily choices — store fit-outs, menus, staffing rosters, rents, and supply deliveries — without any government ministry issuing production or consumption quotas. Economic systems are judged on efficiency (technical and allocative) and equity; historical natural experiments (West vs East Germany; South vs North Korea; West-block GDP/capita averaging $8,030 vs East-block $930) demonstrate the decisive coordination advantage of decentralised markets over command economies."
          },
          {
            type: "p",
            text: "Adam Smith (The Wealth of Nations, 1776) explained how specialisation and voluntary exchange harness self-interest for collective benefit. Just as his pin factory multiplied productivity through division of labour, the shopping centre relies on specialised retailers, baristas, security firms, dairy suppliers, and logistics carriers. Quoting Smith: 'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.' Guided by the INVISIBLE HAND and disciplined by COMPETITION — because shoppers can walk next door if a café overcharges or offers poor service — profit-seeking tenants must satisfy consumer willingness to pay to survive."
          }
        ]
      },
      {
        heading: "2. Friedrich Hayek: Dispersed Knowledge & Price Signals (15 mins)",
        meta: "Spontaneous order + I, Pencil & Lincoln blockade",
        blocks: [
          {
            type: "p",
            text: "Friedrich Hayek (1945) deepened Smith's insight by showing why central direction fails: the relevant knowledge — local Cork footfall patterns, teen fashion trends, barista availability, and daily ingredient shortages — is dispersed across thousands of minds and changes hourly. Market coordination is SPONTANEOUS ORDER ('the result of human action, but not of human design')."
          },
          {
            type: "p",
            text: "Prices, wages, and retail rents serve a dual function: (1) INFORMATION SIGNALS compressing complex scarcity into one number, and (2) INCENTIVES driving rapid adjustment. High prime-unit rents allocate front-entrance spaces to high-margin retailers; higher weekend wages draw student staff without central orders. Leonard Read's 'I, Pencil' (1958) proves that no single mastermind knows how to make even one Mongol 482 pencil (cedar from Oregon, graphite from Ceylon, pumice from Italy), while Lincoln's 1861 Civil War blockade saw 6× higher cotton prices redirect Lancashire mills to Indian and Egyptian supply spontaneously. The Cork centre's supply chains work through the exact same price-guided web."
          }
        ]
      },
      {
        heading: "3. Critical Evaluation: Limits to Market Coordination (12 mins)",
        meta: "Market failures, equity & role of institutions",
        blocks: [
          {
            type: "p",
            text: "Market coordination is powerful, yet NOT perfect:"
          },
          {
            type: "bullets",
            items: [
              "Externalities & Public Goods: Private tenants ignore external costs such as peak-hour Cork ring-road traffic congestion, air pollution, or packaging waste, and under-provide public goods like surrounding roads, street lighting, and policing — requiring local government planning and regulation.",
              "Market Power & Collusion: If anchor tenants hold local monopoly power or rival chains tacitly collude, P > MC creates Deadweight Loss (Smith himself warned against collusion).",
              "Equity & Uneven Impacts: Markets respond to willingness AND ability to pay (money votes), not social need — and a giant suburban shopping centre can devastate independent city-centre traders.",
              "Institutional Dependence: As Lecture 3's 'Divergence in Growth' (South Korea vs Argentina/Nigeria) proves, markets thrive only alongside secure property rights, contract enforcement, competition law, and public infrastructure."
            ]
          }
        ]
      }
    ],
    examinerRubric: [
      "Explicitly distinguish Smith (division of labour, self-interest, Invisible Hand, competition) from Hayek (dispersed local knowledge, spontaneous order, prices as information signals)!",
      "Always include concrete empirical evidence (I, Pencil, Lincoln blockade, East/West Germany) AND a balanced critique of market imperfections."
    ]
  },
  {
    id: "ec-essay-cork-housing",
    group: "practice",
    shortLabel: "P2 · Cork Housing vs Cafés",
    sourceBadge: "Official Set 2a · Essay Q3",
    topicBadge: "D&S · SR vs LR Adjustment",
    title: "1,000 New Cork Tech Workers: Rental Housing vs Cafés & Restaurants",
    questionParts: [
      {
        label: "Official Set 2a Essay Q3 (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "A large technology company announces plans to employ 1,000 additional workers in Cork. Local businesses expect higher spending, while existing residents are concerned about rising rents. Using supply-and-demand analysis, including the determinants of supply and demand, examine possible effects on the rental housing market and on cafés and restaurants. Explain why the size and timing of price and quantity adjustments may differ between the two markets."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~780–850 words + Comparative S&D sketches",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Demand Determinants", mins: 12, kind: "primary" },
        { label: "Housing vs Cafés Supply/PES", mins: 17, kind: "secondary" },
        { label: "SR→LR Timing & Critique", mins: 12, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Identify Demand determinants shifting D RIGHT in BOTH markets: (1) Number/scale of buyers (+1,000 relocating workers), (2) Higher average Income (high-paid tech jobs → normal goods YED > 0), and (3) Buyers' & landlords' future Expectations (immediate pre-arrival bidding!).",
      "Contrast Supply Elasticity (PES) in SHORT RUN: Rental Housing = VERY INELASTIC (fixed existing stock, planning permission, construction labour shortages — cite your Lecture 3 Cork rent note: €400 in 2018 → €800 in 2026!); Cafés/Restaurants = MUCH MORE ELASTIC (can extend hours, add tables/shifts, hire staff rapidly).",
      "Show exact P & Q split: Housing absorbs demand shock mostly via SHARP RENT SPIKE (P↑↑, Q barely moves in SR); Cafés absorb demand mostly via HIGHER QUANTITY (Q↑↑, modest menu P↑).",
      "Explain LONG-RUN adjustment & secondary cost spillovers (higher commercial rents & tighter Cork hospitality wages shift café supply slightly LEFT!) plus distributional winners (landlords/owners) vs losers (existing Cork renters/students)."
    ],
    answerSections: [
      {
        heading: "1. Demand Shocks in Both Markets: Determinants & Expectations (12 mins)",
        meta: "Number of buyers, Income (YED > 0) & Expectations",
        diagramKey: "supplyDemandShift",
        blocks: [
          {
            type: "p",
            text: "An announcement of 1,000 new tech roles triggers an immediate rightward shift in Demand (D₀ → D₁) across both Cork rental housing and local hospitality via three core determinants of demand:"
          },
          {
            type: "bullets",
            items: [
              "Number and scale of buyers: Relocating engineers and their households expand Cork's resident population and daytime footfall.",
              "Higher consumer income: High-earning tech workers raise local purchasing power; because both dining out and quality accommodation are normal goods (YED > 0), demand shifts outward at every price.",
              "Expectations of future prices: Crucially, the ANNOUNCEMENT alone moves housing early — landlords and prospective renters anticipate tighter future supply, bidding rents upward even before all 1,000 hires arrive."
            ]
          }
        ]
      },
      {
        heading: "2. Why Size & Timing Differ: Rental Housing vs Cafés (17 mins)",
        meta: "Short-Run vs Long-Run Price Elasticity of Supply",
        blocks: [
          {
            type: "p",
            text: "Although both markets experience rightward demand shifts, the split between price rises and quantity expansion depends critically on Price Elasticity of Supply (PES) — determined by spare capacity, ease of scaling inputs, and time horizon."
          },
          {
            type: "bullets",
            items: [
              "Cork Rental Housing (Steep / Highly Inelastic SR Supply): Building apartments faces severe lags — land scarcity, zoning/planning permissions, financing, and skilled construction labour shortages (precisely why Cork student accommodation rents doubled from ~€400/month in 2018 to ~€800/month by 2026 amid migration, Brexit, and fewer construction workers). Because SR supply is nearly vertical, excess demand forces an acute SHORT-RUN RENT SPIKE (P↑↑) with almost zero immediate increase in housing units (Q≈unchanged).",
              "Cafés & Restaurants (Flatter / Elastic Supply): Hospitality venues typically operate with spare off-peak capacity and face low barriers to entry. Existing cafés can quickly extend opening hours, add seating, and hire extra baristas; within months, new independent cafés can lease units. Thus, rightward demand shifts translate primarily into HIGHER QUANTITY of meals/coffees served (Q↑↑) with only modest menu price increases (P↑)."
            ]
          }
        ]
      },
      {
        heading: "3. Long-Run Dynamics, Spillovers & Distributional Evaluation (12 mins)",
        meta: "Simultaneous café cost shift + Winners vs Losers",
        blocks: [
          {
            type: "p",
            text: "Over the LONG RUN (3–5+ years), sustained high rents act as Hayekian price signals encouraging developers to build apartments and homeowners to rent spare rooms, making housing supply more elastic and moderating rent growth. However, a vital cross-market spillover complicates cafés: booming tech salaries and rising city property prices push up Cork hospitality WAGES and commercial RENTS (input cost determinants of supply!), shifting café supply partially LEFT (S₀ → S₁) and putting upward pressure on meal prices while making Q* somewhat ambiguous."
          },
          {
            type: "p",
            text: "Critical Evaluation: While total local income and Producer Surplus for landlords and café owners rise, gains are unevenly shared — existing lower-income Cork residents and UCC students suffer severe Consumer Surplus losses from soaring housing rents unless long-run planning and construction bottlenecks are relaxed."
          }
        ]
      }
    ],
    examinerRubric: [
      "Draw TWO contrasting S&D diagrams side by side: one with a STEEP (inelastic) SR supply curve for Cork housing, and one with a FLATTER (elastic) supply curve for cafés!",
      "Mentioning the secondary input-cost spillover (higher Cork wages/rents shifting café supply left) is a true 1H1 analytical flourish."
    ]
  },
  {
    id: "ec-essay-subscriptions",
    group: "practice",
    shortLabel: "P3 · MU & Subscriptions",
    sourceBadge: "Official Set 4.1 · Essay Q3",
    topicBadge: "Marginal Utility & Equimarginal",
    title: "Student Subscriptions & The Equimarginal Principle Across Changing Circumstances",
    questionParts: [
      {
        label: "Official Set 4.1 Essay Q3 (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "A student subscribes to Netflix, Spotify, a gaming service and a gym but faces a limited monthly budget. Using marginal utility, diminishing marginal utility and the equimarginal principle, explain how spending should be allocated. Discuss why the optimal allocation might change during examinations or after starting full-time employment."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~750–850 words",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "MU, DMU & Equimarginal Rule", mins: 15, kind: "primary" },
        { label: "Exam Period Reallocation", mins: 12, kind: "secondary" },
        { label: "Full-Time Work & Critique", mins: 14, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Define Total Utility (TU), Marginal Utility (MU), and Diminishing Marginal Utility (each extra hour of streaming/gaming yields less extra satisfaction).",
      "State Dr. McElroy's exact Equimarginal Principle: MU_x / P_x = MU_y / P_y — keep spending on service X until its value for money (MU/€) equals or falls below the next-best alternative Y.",
      "Apply concretely to discrete/indivisible subscriptions (compare MU per € across Netflix €12, Spotify €6, Gaming €15, Gym €35 — cancel the lowest MU/€ service first when budget tightens!).",
      "Exam period shift: scarce TIME raises the opportunity cost of gaming/Netflix → MU per hour of passive bingeing drops (or guilt rises), while Spotify (study focus) & Gym (stress relief) may retain higher MU/€ → pause gaming/Netflix!",
      "Full-time employment shift: (1) Higher income relaxes the monthly budget constraint (normal goods ↑, may add premium tiers/PT), BUT (2) higher wage raises the OPPORTUNITY COST OF LEISURE TIME, shrinking gaming hours while raising value of time-efficient gym/commute Spotify!",
      "Critical critique: real-world subscription inertia, bundling/cancel friction, and bounded rationality (people forget to cancel unused subscriptions!)."
    ],
    answerSections: [
      {
        heading: "1. Marginal Utility, Diminishing MU & The Equimarginal Principle (15 mins)",
        meta: "MUx / Px = MUy / Py (Value per Euro)",
        blocks: [
          {
            type: "p",
            text: "Constrained optimisation (Pillar I) asks how a student allocates scarce monthly euros across competing subscriptions — Netflix, Spotify, gaming, and a gym — to maximise Total Utility (overall satisfaction). Marginal Utility (MU) measures the extra satisfaction gained from one additional unit or service, governed by Diminishing Marginal Utility: the first few hours of Spotify or Netflix deliver high enjoyment, while successive hours yield progressively smaller extra satisfaction."
          },
          {
            type: "p",
            text: "Because subscriptions carry different monthly prices (e.g. Spotify €6, Netflix €12, Gaming €15, Gym €35), rational allocation follows the EQUIMARGINAL PRINCIPLE: MU_N / P_N = MU_S / P_S = MU_G / P_G = MU_Gym / P_Gym. As emphasised in EC2204, spending on good X should continue only until its value for money (MU per euro) is less than or equal to the value for money of the next-best alternative Y. For indivisible monthly subscriptions, the student ranks each subscription by total utility gained per euro spent (and compares the marginal benefit of keeping each tier against the opportunity cost of spending those euros on food, nights out, or savings), cutting whichever subscription yields the lowest utility per euro."
          }
        ]
      },
      {
        heading: "2. How Optimal Allocation Changes During Examinations (12 mins)",
        meta: "Time scarcity alters marginal utilities & opportunity costs",
        blocks: [
          {
            type: "p",
            text: "During university examinations, the student faces a severe TIME constraint alongside the money budget, dramatically shifting the marginal utility of each subscription:"
          },
          {
            type: "bullets",
            items: [
              "Gaming & Netflix (MU/€ falls sharply): Consuming long gaming sessions or TV series carries a huge opportunity cost in lost study hours and lower grades, lowering net marginal utility per euro — making pausing gaming or Netflix optimal.",
              "Spotify & Gym (MU/€ may stay high or rise): Spotify complements studying (background focus music while revising/walking to the library), and short 45-minute gym workouts relieve exam stress and boost concentration — preserving high utility per euro spent."
            ]
          }
        ]
      },
      {
        heading: "3. Starting Full-Time Employment & Critical Evaluation (14 mins)",
        meta: "Income effect vs Opportunity cost of time + Behavioural critique",
        blocks: [
          {
            type: "p",
            text: "Transitioning into full-time graduate employment pulls the student's bundle in two distinct directions: (1) Relaxed Money Budget (Income Effect): Higher monthly salary expands total affordable spending — assuming these services are normal goods (YED > 0), the graduate may upgrade to ad-free tiers, a closer premium gym, or keep all four subscriptions simultaneously. (2) Higher Opportunity Cost of Time: Full-time work (40+ hours/week plus commuting) reduces free leisure hours and makes every spare hour more valuable. Time-intensive gaming often drops in marginal utility, whereas commute-friendly Spotify and convenient location gyms rise in relative value."
          },
          {
            type: "p",
            text: "Critical Evaluation: The neoclassical equimarginal model assumes smooth divisibility, perfect calculation, and rational re-optimisation every month. In reality, subscriptions are 'lumpy' (all-or-nothing monthly fees), bundled (e.g. student Prime/Spotify deals), and prone to behavioural inertia ('status-quo bias') — many consumers keep paying for unused gym memberships or streaming services even when MU/€ has collapsed far below alternatives."
          }
        ]
      }
    ],
    examinerRubric: [
      "Quote the exact equimarginal definition highlighted in Official Set 4.1 ('value for money of X ≤ value for money of next-best alternative Y')!",
      "Distinguish BOTH constraints — money budget AND time budget — when comparing exam season and full-time employment."
    ]
  },
  {
    id: "ec-essay-hosp-eos",
    group: "practice",
    shortLabel: "P4 · Hospitality & Scale",
    sourceBadge: "Official Sets 4.2 Q3 & 5 Q3",
    topicBadge: "Elasticity, Pass-Through & Scale",
    title: "Hospitality Pricing Power & Expanding a Munster Restaurant Chain",
    questionParts: [
      {
        label: "Official Sets 4.2 Q3 & 5 Q3 Synthesis (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "(Part A) A restaurant, nightclub and supermarket all face rising operating costs; using PED and PES, evaluate their ability to raise prices without losing substantial sales, plus effects on revenue and cost incidence. (Part B) Evaluate an independent restaurant's decision to expand by opening three additional outlets in Munster using fixed, variable, average, and marginal costs, economies of scale, and diseconomies of scale."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~800–880 words + Elasticity & LRAC diagrams",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "PED/PES Cost Pass-Through", mins: 16, kind: "primary" },
        { label: "Munster Expansion & EoS", mins: 14, kind: "secondary" },
        { label: "Diseconomies & Critique", mins: 11, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Compare PED across all 3 venues via substitutes, budget share, necessity & differentiation: Supermarket staples (most inelastic overall, though fierce oligopoly rivalry among Dunnes/Tesco/Aldi/Lidl makes any ONE chain's demand elastic!), Nightclub (inelastic late-night niche if differentiated, PED ≈ 0.80, but bar spend vulnerable), Restaurant (relatively elastic — close dining/takeaway substitutes & discretionary budget share).",
      "Explain cost-increase distribution (incidence): whoever is LESS elastic bears more of the cost rise (if demand is inelastic & capacity-constrained, firm passes costs to consumers via P↑ and TR↑; if demand is elastic, firm absorbs costs in compressed margins!).",
      "Munster expansion costs: Fixed costs jump (3 extra leases, kitchens, POS systems, area manager); Variable/MC (ingredients, waitstaff) scale with meals.",
      "Economies of scale gains: bulk purchasing discounts from Munster food suppliers, shared brand marketing, centralised prep/admin, specialist staff.",
      "Diseconomies of scale risks: loss of founder oversight, inconsistent food quality across 4 sites, coordination/management bloat, and capital risk if demand drops."
    ],
    answerSections: [
      {
        heading: "1. Passing On Rising Costs: Restaurant vs Nightclub vs Supermarket (16 mins)",
        meta: "PED, PES, Revenue & Cost Distribution",
        diagramKey: "elasticityRevenue",
        blocks: [
          {
            type: "p",
            text: "When energy, food, and wage costs rise (shifting Supply LEFT), a firm's ability to pass costs onto customers without collapsing sales depends on Price Elasticity of Demand (PED) and Supply (PES):"
          },
          {
            type: "bullets",
            items: [
              "Supermarket: Overall demand for essential groceries is INELASTIC (necessity, few substitutes), so an industry-wide cost shock is largely passed onto consumers with modest volume loss. However, because Irish supermarkets operate in a fierce oligopoly (Tesco, Dunnes, SuperValu, Aldi, Lidl), any SINGLE chain raising prices unilaterally faces highly ELASTIC residual demand as shoppers switch to discounters.",
              "Nightclub: A differentiated venue with strict licensing barriers and weekend capacity constraints (inelastic PES) often enjoys mildly INELASTIC admission demand (as in Official Set 4.2: PED = 0.80, raising entry €10→€12 increased door TR). Yet hiking prices too far risks losing high-margin complementary bar revenue as students pre-drink or switch venues.",
              "Independent Restaurant: Typically faces the MOST ELASTIC demand among the three — dining out is discretionary (larger budget share) with abundant close substitutes (other restaurants, cafés, home cooking, delivery apps). Passing full cost hikes onto menu prices triggers substantial volume drops and falling Total Revenue, forcing the restaurant to absorb more of the cost increase via thinner margins unless strongly differentiated."
            ]
          }
        ]
      },
      {
        heading: "2. Expanding a Munster Restaurant Chain: Cost Structure & Economies of Scale (14 mins)",
        meta: "FC, VC, MC, ATC & Falling LRAC",
        diagramKey: "costCurvesMRMC",
        blocks: [
          {
            type: "p",
            text: "Opening three additional Munster outlets transforms fixed short-run capacity into a long-run scale expansion. While Fixed Costs rise substantially (three new leases, kitchen fit-outs, licences, head-office admin), Variable Costs (ingredients, kitchen/waiting staff) scale with meals. Crucially, multi-site expansion unlocks genuine ECONOMIES OF SCALE (moving down the LRAC curve):"
          },
          {
            type: "bullets",
            items: [
              "Purchasing economies: Bulk ordering of beef, dairy, and packaging across four Munster sites increases buyer bargaining power with food suppliers, lowering AVC and MC per dish.",
              "Marketing & Managerial specialisation: One brand identity, website, booking platform, and specialist accountant/HR manager can be spread across 4× output (lowering AFC = FC/Q).",
              "Operational learning: Centralised prep kitchens or standardised recipes boost labour productivity (Smithian division of labour)."
            ]
          }
        ]
      },
      {
        heading: "3. Diseconomies of Scale & Critical Evaluation (11 mins)",
        meta: "Why rapid multi-site expansion can fail",
        blocks: [
          {
            type: "p",
            text: "However, expanding from one flagship restaurant to four regional outlets risks rapid DISECONOMIES OF SCALE (upward-sloping LRAC). Hospitality relies heavily on ambience, freshness, and personal chef/founder oversight: delegating to branch managers introduces agency problems, slower communication, inconsistent food standards, and rising management overhead. Moreover, tripling fixed lease commitments drastically raises breakeven volume — leaving the chain vulnerable to economic downturns or rising input inflation. A staged rollout (opening one second site first and validating positive NPV at a risk-adjusted discount rate) is far safer than an immediate three-outlet leap."
          }
        ]
      }
    ],
    examinerRubric: [
      "This single model prepares you for BOTH Official Set 4.2 Essay Q3 (Hospitality Pricing) AND Official Set 5 Essay Q3 (Expanding a Munster Restaurant Chain)!",
      "Distinguish MARKET-LEVEL elasticity (groceries inelastic) from FIRM-LEVEL elasticity (one supermarket raising price alone faces elastic switching!)."
    ]
  },
  {
    id: "ec-essay-welfare-structure",
    group: "practice",
    shortLabel: "P5 · 4 Structures & Welfare",
    sourceBadge: "Official Sets 6 Q3/4 & 8 Q3",
    topicBadge: "Market Structures & Surplus",
    title: "Comparing 4 Industries: Market Structures, Welfare & Why Reality Blurs Textbook Categories",
    questionParts: [
      {
        label: "Official Set 8 Essay Q3 (50 Marks — links Set 6 Q3/Q4)",
        marks: "50 marks",
        mins: 45,
        text: "Compare independent Cork cafés/restaurants, supermarket chains, smartphone operating systems and patent-protected medicines. Using perfect competition, monopolistic competition, oligopoly and monopoly, discuss pricing, output, profitability, innovation and consumer welfare. Explain why actual industries may not fit a single category (and what total surplus misses)."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~800–900 words + Monopoly vs PC Welfare diagram",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "4-Industry Mapping", mins: 16, kind: "primary" },
        { label: "Welfare, DWL & Innovation", mins: 14, kind: "secondary" },
        { label: "Blurred Reality & Critique", mins: 11, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Benchmark against Perfect Competition (P = MR = MC = min AC; zero LR profit; maximised social surplus — e.g. commodities/TikTok reviews).",
      "Map all 4 industries accurately: (1) Cork cafés = Monopolistic Competition (many, differentiated, low barriers, P>MC, LR π=0); (2) Supermarkets = Oligopoly (high CR: Tesco/Dunnes/SuperValu/Aldi/Lidl, scale barriers, interdependence); (3) Smartphone OS = Duopoly/Tight Oligopoly (iOS & Android — extreme network/switching barriers, high profits); (4) Patented Medicines = Legal Monopoly (1 seller, P_m > MC, DWL, high SR/LR profit until generic entry!).",
      "Draw Patented Drug Monopoly vs PC diagram (showing CS, PS, DWL, and how generic entry eliminates DWL).",
      "Evaluate the Pillar I vs Pillar II trade-off: Monopoly restricts static surplus (DWL) YET funds dynamic Schumpeterian R&D!",
      "Explain why real industries blur categories (e.g. a patented drug faces therapeutic substitutes; supermarkets compete fiercely on commodity staples yet hold local oligopoly power) AND what total surplus misses (distributional equity, town-centre community decay from supermarket entry)."
    ],
    answerSections: [
      {
        heading: "1. Mapping the Four Real Industries Across the Market-Structure Spectrum (16 mins)",
        meta: "Pricing, Output, Barriers & Long-Run Profits",
        blocks: [
          {
            type: "p",
            text: "Microeconomics benchmarks real markets against PERFECT COMPETITION (many price-takers, identical product, zero entry barriers, P = MR = MC = min AC, zero long-run economic profit, maximised total surplus). Moving along the market-power spectrum reveals sharp contrasts across our four industries:"
          },
          {
            type: "bullets",
            items: [
              "Independent Cork Cafés/Restaurants → Monopolistic Competition: Many small venues selling differentiated experiences behind low entry barriers. Cafés set P > MR = MC for modest short-run pricing power, but free entry erodes long-run economic profit to zero (P = AC). Consumers pay slightly above MC in exchange for rich variety.",
              "Supermarket Chains → Oligopoly: A few dominant multiples (in Ireland: Tesco, Dunnes, SuperValu, Aldi, Lidl) hold a high Concentration Ratio behind massive scale, logistics, and brand barriers. Strategic interdependence drives intense promotions, own-label differentiation, and potential positive LR profits — though fierce discounter rivalry keeps margins relatively tight (~5% at Tesco per CORE 7.1).",
              "Smartphone Operating Systems → Tight Duopoly / Oligopoly: Apple iOS and Google Android dominate globally behind extreme network effects, app ecosystems, and switching costs. Strong pricing power and ecosystem rents generate huge sustained supernormal profits (Apple ~50% iPhone unit margins) and massive R&D budgets.",
              "Patent-Protected Medicines → Legal Monopoly: Statutory patent exclusivity creates a single supplier with no identical substitute, setting MR = MC at high Pm and restricted Qm to earn substantial economic profits until patent expiry."
            ]
          }
        ]
      },
      {
        heading: "2. Consumer Welfare, Deadweight Loss & The Innovation Trade-Off (14 mins)",
        meta: "Patented Drug Diagram · Static DWL vs Dynamic R&D",
        diagramKey: "monopolyWelfareDWL",
        blocks: [
          {
            type: "p",
            text: "Under static Pillar I welfare analysis, rising market power shrinks Consumer Surplus and generates Deadweight Loss (DWL). On the Patented Drug diagram, monopoly output Qm sits below competitive output Qpc while price Pm sits well above MC — transferring surplus from patients to the firm and destroying mutually beneficial trades (DWL). When patents expire and generic manufacturers enter, structure shifts toward competition: P collapses toward MC, output expands, DWL vanishes, and Consumer Surplus surges."
          },
          {
            type: "p",
            text: "Yet Pillar II (Schumpeter) reveals why pure Perfect Competition is not always socially optimal: zero-profit competitive firms lack the cash and incentive to invest billions in risky pharmaceutical R&D or smartphone ecosystems. Temporary monopoly/oligopoly rents finance breakthroughs that ultimately create vastly larger long-run consumer welfare."
          }
        ]
      },
      {
        heading: "3. Why Real Industries Rarely Fit One Textbook Box — & Limits of Total Surplus (11 mins)",
        meta: "Critical evaluation (Checklist priority!)",
        blocks: [
          {
            type: "p",
            text: "Textbook models are analytical tools, not rigid labels. Real industries blur boundaries: (a) a patented medicine may still face close therapeutic substitutes from rival drug classes (behaving more like differentiated oligopoly than pure monopoly); (b) smartphone OS platforms face duopoly competition in software yet compete globally across hardware tiers; (c) a large supermarket entering a rural Irish town creates a local quasi-monopoly even while battling oligopolistic rivals nationally."
          },
          {
            type: "p",
            text: "Finally, total surplus (CS + PS) misses crucial welfare dimensions: as in a superstore displacing independent town grocers, total surplus can rise via lower prices while imposing harsh distributional losses on local shopkeepers, hollowing out main-street community vitality, and hurting non-driving elderly residents. Policy must therefore weigh static efficiency, dynamic innovation, AND distributional equity."
          }
        ]
      }
    ],
    examinerRubric: [
      "Explicitly evaluate ALL FIVE dimensions asked in Official Set 8 Q3: Pricing, Output, Profitability, Innovation, and Consumer Welfare!",
      "End with both critical nuances from Dr. McElroy's checklist: (1) why real industries don't fit one neat box, and (2) what Total Surplus misses."
    ]
  },
  {
    id: "ec-essay-porter-software",
    group: "practice",
    shortLabel: "P6 · Porter & Software",
    sourceBadge: "Official Set 8 · Essay Q4",
    topicBadge: "Porter's Five Forces & Strategy",
    title: "Irish SME Accounting Software: Market Structure, Porter's Five Forces & Sustaining Profit",
    questionParts: [
      {
        label: "Official Set 8 Essay Q4 (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "A small Irish company develops accounting software for SMEs against large international providers. Using market-structure theory and Porter's Five Forces, assess entry barriers, substitutes, buyer/supplier power, differentiation and scale. Evaluate whether innovation can sustain profitability."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~780–860 words + Porter's Five Forces map",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Market Structure & Scale", mins: 11, kind: "primary" },
        { label: "Porter's 5 Forces Applied", mins: 18, kind: "secondary" },
        { label: "Can Innovation Sustain π?", mins: 12, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Classify the market: Differentiated Oligopoly dominated by global giants (Xero, Sage, QuickBooks) with a fringe of niche monopolistic competitors (like the Irish SME).",
      "Draw Porter's Five Forces diagram linking every force to microeconomics.",
      "Assess all 5 forces specifically for Irish SME accounting software: (1) Threat of Entrants (moderate tech cost to code, HIGH brand/trust/scale barriers), (2) Rivalry (intense non-price & SaaS subscription rivalry against deep-pocketed global incumbents), (3) Substitutes (Excel spreadsheets, hiring manual bookkeepers, ERP suites — high XED unless differentiated), (4) Buyer Power (many small SMEs = fragmented individually, YET price-sensitive + sticky once locked in by switching costs/data migration), (5) Supplier Power (cloud hosting AWS/Azure, AI APIs, scarce Irish software engineers — risk of dependency/holdup like GM & Fisher Body!).",
      "Evaluate whether innovation sustains profit: Product differentiation (Irish Revenue ROS/VAT compliance, local payroll) builds a temporary Buffett 'moat' / Schumpeterian innovation rent — YET imitation by global rivals eventually erodes supernormal profits unless reinforced by switching costs & continuous IVC execution!"
    ],
    answerSections: [
      {
        heading: "1. Market Structure, Scale Economics & Competitive Context (11 mins)",
        meta: "Differentiated Oligopoly + Near-Zero Marginal Cost",
        diagramKey: "oligopolyPorterMap",
        blocks: [
          {
            type: "p",
            text: "SME cloud accounting software resembles a differentiated oligopoly dominated by global incumbents (e.g. Sage, Xero, Intuit QuickBooks) alongside smaller niche challengers. Software exhibits extreme ECONOMIES OF SCALE: enormous upfront fixed R&D, security, and marketing costs paired with near-zero Marginal Cost per extra subscriber. Global rivals spread fixed R&D across millions of users, achieving far lower ATC than a small Irish entrant unless the Irish firm carves out a defensible differentiated niche."
          }
        ]
      },
      {
        heading: "2. Applying Porter's Five Forces to the Irish SME (18 mins)",
        meta: "Linking all 5 forces directly to microeconomic theory",
        blocks: [
          {
            type: "bullets",
            items: [
              "1. Threat of New Entrants (Moderate–High for coding, High barrier to scale): Cloud infrastructure lowers initial technical startup costs, inviting fintech entrants. However, incumbents erect steep barriers via brand trust, accountant referral networks, data-security certifications, and scale economies.",
              "2. Threat of Substitutes (High at entry level): Micro-businesses can substitute free/cheap spreadsheets (Excel), traditional human bookkeepers, or all-in-one ERP/banking apps. High positive Cross-Price Elasticity (XED) forces the SME to prove clear time-saving value over Excel or get dragged into price competition.",
              "3. Buyer Bargaining Power (Mixed — Price-Sensitive yet Sticky): Individual Irish SMEs are small and fragmented (low individual leverage), yet cost-conscious when comparing SaaS subscriptions (elastic acquisition demand). Crucially, ONCE onboarded, high SWITCHING COSTS (retraining staff, migrating tax history, integrating with accountants) reduce buyer power dramatically — creating recurring revenue.",
              "4. Supplier Bargaining Power (Moderate–High): Key inputs include cloud hosting (AWS/Microsoft Azure), payment/AI APIs, and scarce Irish software developers. High technical dependency on one cloud or AI vendor creates asset specificity and potential 'holdup' pressure (echoing GM and Fisher Body in Lecture 6), squeezing margins.",
              "5. Rivalry Among Existing Competitors (Very High): Global incumbents battle via continuous feature releases, aggressive freemium trials, and marketing spend — keeping industry attractiveness tough for undifferentiated small players."
            ]
          }
        ]
      },
      {
        heading: "3. Critical Evaluation: Can Innovation Sustain Profitability? (12 mins)",
        meta: "Buffett's 'Moat' vs Schumpeterian Imitation",
        blocks: [
          {
            type: "p",
            text: "Innovation CAN generate strong short-to-medium-run supernormal profits (Schumpeterian innovation rents) if focused on sharp local product differentiation — e.g. seamless Irish Revenue ROS/PAYE/VAT automation, local accountant workflows, and AI receipt scanning tailored to Irish SMEs. Like Warren Buffett's economic 'moat' (CORE 7.1), combining localisation with high customer switching costs shields the SME from head-to-head price wars."
          },
          {
            type: "p",
            text: "However, a ONE-OFF innovation rarely sustains profitability permanently. Global giants possess huge R&D budgets to imitate successful features or acquire rivals ('kill zones'), eroding innovation rents over time (Schumpeter). Sustained economic profit therefore requires CONTINUOUS innovation across the Innovation Value Chain (customer validation, rapid conversion, and accountant-channel diffusion) — or positioning the niche firm as an attractive acquisition target for an international giant."
          }
        ]
      }
    ],
    examinerRubric: [
      "Assess ALL FIVE of Porter's forces explicitly — and weave in microeconomic concepts (XED, Economies of Scale, Switching Costs, GM/Fisher Body asset specificity, Schumpeterian imitation) rather than listing generic business buzzwords!"
    ]
  },
  {
    id: "ec-essay-schumpeter-ai",
    group: "practice",
    shortLabel: "P7 · Schumpeter & GenAI",
    sourceBadge: "Official Sets 9 Q3 & 5 Q4",
    topicBadge: "Creative Destruction & AI Jobs",
    title: "AI Accounting Platform: Schumpeterian Creative Destruction, Innovation Rents & Graduate Jobs",
    questionParts: [
      {
        label: "Official Set 9 Q3 (linked with Set 5 Q4 & Set 4.2 Q4) — 50 Marks",
        marks: "50 marks",
        mins: 45,
        text: "A small Irish technology company develops an AI accounting platform that reduces time preparing financial statements and attracts clients from established providers. Using Schumpeter and creative destruction, discuss product/process innovation, productivity, competition, profits, employment (substitutes vs complements) and consumer welfare. Explain possible costs to incumbents, workers, and the role of institutions."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~800–880 words + Product/Process & PPF diagram",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Schumpeter & Innov. Rents", mins: 14, kind: "primary" },
        { label: "Prod/Process & AI Labour", mins: 15, kind: "secondary" },
        { label: "Costs, Institutions & Eval", mins: 12, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Define Schumpeter's Creative Destruction accurately: dynamic entrepreneurial disruption introducing 'new combinations' that displace obsolete business models — NOT merely static price competition driving P down to AC!",
      "Link to CORE Econ Unit 2: relative prices (high graduate wages vs falling AI compute costs) incentivise adopting AI; first movers earn temporary INNOVATION RENTS (π_new − π_old) until rivals imitate, supply expands, prices fall, and laggard incumbents fail.",
      "Classify BOTH innovation routes: for the Irish tech firm = Product Innovation (higher WTP, shifts D right); for client accountancy firms adopting it = Process Innovation (higher FC, lower VC/MC, shifts S right & pivots PPF outward!).",
      "Analyse graduate labour carefully: distinguish TASKS AI SUBSTITUTES (routine invoice entry, basic financial statement drafting) vs TASKS AI COMPLEMENTS (complex client judgement, audit ethics, strategic tax advisory — link directly to Lecture 7 GenAI vs Humans Comparative Advantage!).",
      "Evaluate costs to incumbents/workers + Lisa Cook's insight on inclusive institutions, retraining, and social conditions."
    ],
    answerSections: [
      {
        heading: "1. Schumpeterian Dynamic Competition & Innovation Rents (14 mins)",
        meta: "CORE Unit 2 + Schumpeter (1942) · Not mere price competition",
        diagramKey: "innovationProductProcess",
        blocks: [
          {
            type: "p",
            text: "Standard Pillar I competition focuses on static price cutting toward P = AC. Joseph Schumpeter (1911/1942) argued that capitalism's true wealth-creating engine (Pillar II) is DYNAMIC COMPETITION — entrepreneurs introducing 'new combinations' (new products, processes, or business models) that unleash CREATIVE DESTRUCTION, replacing older methods just as streaming disrupted traditional TV, Uber disrupted NYC taxi medallions, and containerisation swept away breakbulk docks."
          },
          {
            type: "p",
            text: "Drawing on CORE Econ Unit 2, relative factor prices drive adoption: when skilled accounting labour is expensive while AI software costs plummet (steep isocost slope −w/p, echoing high-wage/cheap-coal Britain during the Industrial Revolution), early adopters cut total cost per financial statement and earn temporary SCHUMPETERIAN INNOVATION RENTS (π_new − π_old). As competing accountancy firms imitate the platform, industry supply shifts right, client fees fall, innovation rents erode to zero, and slow incumbents clinging to manual billing lose clients and exit."
          }
        ]
      },
      {
        heading: "2. Product vs Process Innovation, Productivity & Graduate Labour Demand (15 mins)",
        meta: "Substitutes vs Complements · Lecture 7 GenAI Comparative Advantage",
        blocks: [
          {
            type: "p",
            text: "The AI platform spans BOTH Oslo Manual innovation types: to the Irish tech start-up, it is a PRODUCT INNOVATION raising clients' willingness to pay (D₀ → D₁); to client firms deploying it, it is a PROCESS INNOVATION raising output per accountant, raising fixed software costs while slashing variable/marginal cost per statement (S₀ → S₁), and pivoting the economy's PPF outward toward financial services."
          },
          {
            type: "bullets",
            items: [
              "Tasks AI Substitutes (Displaced Demand): Routine bookkeeping, invoice matching, and first-draft financial statements face falling labour demand — squeezing entry-level junior accounting roles.",
              "Tasks AI Complements (Expanded Demand): Complex judgement, regulatory accountability, client relationships, and strategic advisory become MORE valuable when paired with instant AI drafts. As Lecture 7's GenAI vs Humans PPF model shows (GenAI 400 drafts/80 judgement cases vs Humans 100/40), humans retain comparative advantage in judgement tasks — AND if lower accounting fees expand SME demand (elastic demand), overall advisory employment can even grow!"
            ]
          }
        ]
      },
      {
        heading: "3. Consumer Welfare, Disruption Costs & Institutions (12 mins)",
        meta: "Winners vs Losers + Lisa Cook & Retraining",
        blocks: [
          {
            type: "p",
            text: "Consumer Welfare rises markedly: Irish SMEs enjoy faster, cheaper, more accurate financial reporting (higher Consumer Surplus), freeing resources for productive investment. Yet creative destruction ALWAYS creates losers alongside winners: traditional bookkeeping practices face stranded software/staff investments and exit, while mid-career workers and entry-level graduates trained solely in routine compliance risk wage compression or unemployment if the 'training ladder' disappears."
          },
          {
            type: "p",
            text: "Critical Evaluation: As Lecture 7 cautions, comparative advantage shows POSSIBLE productivity gains, not guaranteed jobs. Echoing economist Lisa Cook's research on institutions and social conditions, turning technological breakthroughs into broad-based prosperity requires supportive institutions — updated university curricula emphasising AI-complementary judgement, retraining programmes, clear GDPR/audit liability rules, and inclusive access to capital so talent across society can participate in wealth creation."
          }
        ]
      }
    ],
    examinerRubric: [
      "Hit the exact Revision Checklist requirement: define creative destruction as entrepreneurs displacing incumbents with new products/processes — NOT merely price competition pushing P to AC!",
      "Weaving together Schumpeter, CORE Unit 2 innovation rents, Lecture 7 GenAI comparative advantage, and Lisa Cook creates an unmistakable 1H1 synthesis!"
    ]
  },
  {
    id: "ec-essay-pharma-ivc",
    group: "practice",
    shortLabel: "P8 · Pharma Patent Cliff IVC",
    sourceBadge: "Official Set 9 · Essay Q4",
    topicBadge: "Innovation Value Chain (IVC)",
    title: "Pharmaceutical Patent Cliff: Systematic Diagnosis via the Innovation Value Chain",
    questionParts: [
      {
        label: "Official Set 9 Essay Q4 (50 Marks)",
        marks: "50 marks",
        mins: 45,
        text: "A pharmaceutical company has been relying for profits on a highly profitable heart drug whose patent ends in 2 years, and promising alternatives are not emerging. Using the Innovation Value Chain (Hansen & Birkinshaw, 2007), explain how the company can systematically test its new product development process. Discuss ideas generation and its link to customer need, potential demand, potential costs, attracting customers and achieving adoption milestones."
      }
    ],
    timeBudget: {
      totalMins: 45,
      targetWords: "~800–880 words + IVC Flowchart",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Patent Cliff & IVC Map", mins: 12, kind: "primary" },
        { label: "Audit All 3 Stages + KPIs", mins: 18, kind: "secondary" },
        { label: "Targeted Fixes & Critique", mins: 11, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Frame the economic urgency: Patent expiry shifts the heart drug from Legal Monopoly (high Pm, supernormal profit) to generic competition (P → MC) in 24 months — creating an acute Shareholder Wealth / NPV cliff!",
      "Draw Hansen & Birkinshaw's (2007) 3-stage, 6-link Innovation Value Chain: Generate (In-house, Cross-pollination, External) → Convert (Selection, Development) → Diffuse (Spread).",
      "Emphasise the WEAKEST-LINK diagnostic rule: DO NOT blindly order more lab brainstorming — audit all 6 links using objective KPIs (# quality ideas, % funded, months to clinical/first sale, % prescriber penetration) and cross-functional employee surveys!",
      "Address ALL prompt elements systematically: (1) Ideas linked to real unmet patient/clinician need (External discovery/solution networks — P&G Connect & Develop, Eli Lilly InnoCentive, overcoming Sony-style NIH!), (2) Potential demand & costs (Stage 2 Selection: risk-adjusted NPV, clinical trial costs, avoiding both overly bureaucratic BT R&D and loose Emap £100m failure via Shell GameChanger staged milestones / Tenco safe havens), (3) Attracting customers & adoption milestones (Stage 3 Diffusion: hospital/doctor clinical evidence, reimbursement approval, internal evangelists like Sara Lee's Martin Muñoz!).",
      "Critically evaluate the 2-year horizon: true new molecular R&D takes 8–12 years, so short-run survival requires external licensing/partnerships, reformulations/process innovation, or M&A alongside fixing the IVC for the long run!"
    ],
    answerSections: [
      {
        heading: "1. The Patent Cliff & The Innovation Value Chain Framework (12 mins)",
        meta: "Monopoly → Generic Expiry + IVC Flowchart",
        diagramKey: "innovationValueChain",
        blocks: [
          {
            type: "p",
            text: "When the heart-drug patent expires in two years, legal barriers to entry vanish: generic rivals will enter, collapsing price toward marginal cost and wiping out the supernormal profits sustaining the firm's Shareholder Wealth (V₀ = Σ πt/(1+ke)^t). Because promising replacements are missing, management must avoid panicked ad-hoc initiatives and instead apply Hansen & Birkinshaw's (2007) INNOVATION VALUE CHAIN (IVC)."
          },
          {
            type: "p",
            text: "Hansen & Birkinshaw model innovation as an end-to-end 3-stage, 6-link sequence: (1) Idea Generation (In-house, Cross-pollination, External sourcing), (2) Idea Conversion (Selection/funding and Development), and (3) Idea Diffusion (Companywide spread/commercialisation). Their core principle is 'one size doesn't fit all': innovation output is capped by the WEAKEST LINK. Adding brainstorming if screening is broken simply overloads the pipeline and worsens frustration."
          }
        ]
      },
      {
        heading: "2. Systematically Testing All Three Stages with Evidence & KPIs (18 mins)",
        meta: "Customer need, Demand, Costs & Adoption Milestones",
        blocks: [
          {
            type: "bullets",
            items: [
              "Stage 1 — Audit Idea Generation & Customer Need (Links 1–3): Measure quality ideas generated within R&D labs, across therapeutic divisions (cross-pollination), and externally. Relying on a blockbuster heart drug often breeds insular 'Not Invented Here' (NIH) syndrome (as Sony suffered in the 1990s). Crucial check: are scientists chasing purely technical inventions or genuine unmet clinical/patient needs? If Idea-Poor, build external solution networks (like Eli Lilly's InnoCentive or P&G's Connect & Develop) and discovery scouts (like Siemens TTB) engaging cardiologists, universities, and biotech startups.",
              "Stage 2 — Audit Conversion: Demand, Costs & Staged Selection (Links 4–5): Track % of ideas funded, % generating revenue, and months to first sale. Test whether selection is TOO TIGHT/risk-averse (risking good candidates dying in bureaucracy, like BT R&D's formal process) or TOO LOOSE without culling (like Emap wasting £100m across 43 weak ventures). Rigorously evaluate expected market demand (patient volume, WTP, health-insurer reimbursement) against R&D/clinical-trial fixed costs using risk-adjusted NPV. Fix Conversion bottlenecks via multichannel staged milestone funding (like Shell's GameChanger $300k–$500k seed grants) and autonomous 'safe havens' backed by senior project champions (like Tenco).",
              "Stage 3 — Audit Diffusion: Attracting Customers & Adoption Milestones (Link 6): Track % penetration across target hospital/GP segments and months to full rollout. Even a clinically approved drug fails commercially without regulatory reimbursement, clear efficacy evidence for prescribing doctors, sales-force readiness, and empowered 'internal evangelists' (like Sara Lee's Martin Muñoz rolling out Sanex across 29 countries) to prevent regional rollout delays (such as P&G's 5-year Pampers lag in France)."
            ]
          }
        ]
      },
      {
        heading: "3. Critical Evaluation: Realism Under a 2-Year Countdown (11 mins)",
        meta: "Pharma R&D lead times + Dynamic bottleneck shifting",
        blocks: [
          {
            type: "p",
            text: "A crucial real-world critique is TIME HORIZON: discovering and testing a brand-new drug from scratch typically takes 8–12 years and fails frequently in clinical trials. Fixing internal Stage 1 lab ideation will NOT plug a revenue cliff arriving in 24 months! Therefore, an evidence-based IVC response must pair (a) IMMEDIATE EXTERNAL SOURCING — in-licensing late-stage Phase III biotech compounds, acquiring niche drugs, or developing improved delivery/combination product innovations and manufacturing process efficiencies to defend post-expiry margins — with (b) LONG-RUN IVC REFORM across all six links. Finally, Hansen & Birkinshaw warn that the IVC is dynamic: once the firm fixes its weakest link today, another link will eventually become the new bottleneck, demanding ongoing KPI monitoring."
          }
        ]
      }
    ],
    examinerRubric: [
      "Draw the Generate → Convert → Diffuse diagram clearly and explicitly address EVERY phrase in Official Set 9 Q4: customer need, potential demand, potential costs, attracting customers, and adoption milestones!",
      "Pointing out that a 2-year patent cliff is far shorter than 10-year drug R&D (so external in-licensing/conversion is urgent!) is a killer 1H1 insight."
    ]
  }
];
