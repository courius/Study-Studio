/* ==========================================================================
   FE1200 Knowledge MCQ Bank (36 Questions: 17 Long Scenarios + 19 Definitions)
   Covers every examined FE1200 topic (excluding Inventory Management, which
   is marked NOT IN Exam in your lecture notes).
   ========================================================================== */

window.FE1200_MCQ_TOPICS = [
  {
    "id": "all",
    "label": "All Topics"
  },
  {
    "id": "channels",
    "label": "Channels & Dist."
  },
  {
    "id": "value",
    "label": "Value & Utilities"
  },
  {
    "id": "service",
    "label": "Customer Service"
  },
  {
    "id": "shopper",
    "label": "Shopper & Space"
  },
  {
    "id": "power",
    "label": "Power & SDGs"
  },
  {
    "id": "tce",
    "label": "TCE & M&S Case"
  },
  {
    "id": "rtm",
    "label": "Route to Market"
  }
];

window.FE1200_MCQS = [
  {
    "id": "fe-mcq-1",
    "kind": "scenario",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 Q1",
    "title": "Channel Strategy vs Supply Chain Strategy",
    "scenario": "A Cork-based founder launches an Irish high-protein almond bar (similar to All Real). After researching purchase occasions, she discovers her target consumers buy protein bars on impulse at gyms, university cafes, and Centra forecourt stores rather than during a weekly big-shop at Tesco. She therefore prioritises securing convenience-store and gym listings first, and only afterwards negotiates with a chilled logistics firm to consolidate pallet loads and cut transport costs per case.",
    "q": "How do these two sets of decisions divide between marketing channel strategy and supply chain strategy?",
    "options": [
      "Choosing convenience stores and gyms is supply chain strategy; consolidating pallet transport is marketing channel strategy.",
      "Both decisions are purely supply chain strategy because physical products are being moved from Point A to Point B.",
      "Choosing target customer channels (Centra, gyms, cafes) is marketing channel strategy; optimising logistics and pallet transport efficiency is supply chain strategy.",
      "Neither decision is channel strategy because marketing channels only apply to B2C direct-to-consumer e-commerce."
    ],
    "answer": 2,
    "explanation": "Dr. Collins distinguishes the two cleanly: marketing channel strategy focuses on the target customer/market (e.g. grocery vs convenience vs foodservice) and how to reach them where purchase occasions occur, whereas supply chain strategy focuses on moving the product efficiently through production, transport, and logistics.",
    "trap": "Don't blur the two in Q1a — define both Stern, El-Ansary & Coughlan (1996) and Christopher (1998), then explicitly contrast target-market focus vs process efficiency.",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-2",
    "kind": "definition",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 & 2025 Q1",
    "title": "Core Definition: Marketing Channel",
    "q": "According to Stern, El-Ansary & Coughlan (1996), how is a 'marketing channel' formally defined?",
    "options": [
      "A system of relationships among interdependent organisations involved in buying and selling to make a product or service available for consumption or use.",
      "The physical transport fleet and regional warehouses owned by a single grocery multiple.",
      "The advertising, social media, and in-store promotional campaigns used to build consumer brand awareness.",
      "A linear manufacturing process converting raw agricultural inputs into packaged consumer goods."
    ],
    "answer": 0,
    "explanation": "Stern, El-Ansary & Coughlan (1996) define a marketing channel as a 'system of relationships that exists among institutions involved in the process of buying and selling — a set of interdependent organisations involved in making a product or service available for consumption or use.'",
    "trap": "Do not confuse a marketing channel with a single retailer's physical transport fleet (hierarchy/logistics) or advertising campaigns (marketing communications).",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-3",
    "kind": "scenario",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 Q1b",
    "title": "Diagnosing the Production–Consumption Gap",
    "scenario": "A large dairy co-operative in North Cork produces 400,000 blocks of identical salted butter every week during peak spring grass growth, far ahead of winter retail demand. Meanwhile, an apartment-dwelling student in Dublin wants to walk into a local shop on Tuesday evening and buy just one 250g pack of butter alongside single units of pasta, tomatoes, coffee, and oat milk.",
    "q": "Which three fundamental problems separating production from consumption must the food marketing channel resolve in this scenario?",
    "options": [
      "Scope 1 emissions, Scope 2 emissions, and Extended Producer Responsibility.",
      "Brand equity, advertising reach, and supermarket store design.",
      "Bounded rationality, adverse selection, and moral hazard.",
      "Time (forecasting, financing/inventory, risk), Space (geographical dispersion requiring transport), and the Assortment Bundle (large homogeneous runs vs small varied purchases)."
    ],
    "answer": 3,
    "explanation": "Marketing channels exist to bridge the production–consumption gap across exactly three core problems: Time (production precedes consumption, creating forecasting, inventory/financing, and risk issues), Space (centralised production vs dispersed consumers), and the Assortment Bundle (producers specialise in bulk; consumers buy small lots of wide variety).",
    "trap": "Remember the fourth 'time' consequence in your notes: forecasting over shorter periods is more accurate because uncertainty and risk are lower.",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-4",
    "kind": "scenario",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 Q1b",
    "title": "Channel Evolution: Centrally Prepared Meat (CPM)",
    "scenario": "Thirty years ago, major grocery multiples employed skilled in-store butchers who cut meat carcasses behind a counter upon shopper request. Today, most beef and poultry is cut, weighed, priced, and sealed into modified-atmosphere packs at specialised processing plants before entering the retail chain — despite adding a dedicated packing stage.",
    "q": "Which combination of forces best explains why the meat channel evolved toward Centrally Prepared Meat (CPM)?",
    "options": [
      "Because adding extra intermediaries always reduces consumer retail prices regardless of efficiency.",
      "Consumer demand for convenience and transparent lot size/price combined with retailer cost reduction (in-store space and staff) via processor division of labour.",
      "Government legislation banned all supermarkets from employing in-store butchers across Europe.",
      "Because shoppers preferred waiting longer at counters to evaluate credence attributes personally."
    ],
    "answer": 1,
    "explanation": "CPM emerged from consumer requirements (convenience, exact lot size and known price upfront, utilitarian shopping) and competitive/cost pressures: processors achieved higher meat-cutting productivity through division of labour, freeing valuable retail floor space and labour costs.",
    "trap": "Key maxim from the slides: 'Cost is not a function of the number of intermediaries' — a new intermediary survives only if it adds value or drives efficiency!",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-5",
    "kind": "definition",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 Q1b",
    "title": "The Four Intermediary Sorting Processes",
    "q": "Which list accurately names the four 'sorting processes' through which intermediaries align producer specialisation with consumer demand for variety?",
    "options": [
      "Forecasting, Financing, Transporting, and Promoting",
      "Buying, Selling, Pricing, and Merchandising",
      "Sorting, Accumulation, Allocating, and Assorting",
      "Cross-docking, Pick-by-Line, Backhauling, and Delisting"
    ],
    "answer": 2,
    "explanation": "Intermediaries resolve assortment discrepancies via four distinct sorting processes: Sorting (grading heterogeneous supply into homogeneous grades), Accumulation (bringing similar small supplies together into larger volume), Allocating (breaking bulk into smaller lots), and Assorting (building a diverse mix of products for retail stores/shoppers).",
    "trap": "Don't confuse 'Sorting processes' (the 4 intermediary functions) with 'Cross-docking' (the physical RDC method that executes allocating and assorting).",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-6",
    "kind": "scenario",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1e · Winter 2025 Q1b & 2024 Q2",
    "title": "Centralised RDC Cross-Docking vs Decentralised Drops",
    "scenario": "Before modernising its logistics, a grocery chain received infrequent, large direct-to-store deliveries from dozens of individual manufacturers. Store backrooms overflowed with stock, temperature abuse occurred during multi-drop ambient/chilled deliveries, Head Office had fragmented visibility of real consumer sales, and unsold stock regularly had to be 'flushed out' via deep price promotions. The chain now uses a Regional Distribution Centre (RDC) fed by EPOS scanning data, where full single-product pallets from Suppliers A, B, C, and D are broken, sorted, and sent out the same day as mixed pallets on full multi-temperature trucks.",
    "q": "What specific operational mechanism is occurring inside the RDC, and what key sustainability benefit does it create?",
    "options": [
      "Cross-docking (with Pick by Line for fresh goods); it lowers vehicle mileage, cuts store stockholding/spoilage, and enables closed-loop backhaul of reusable crates and recyclables.",
      "Forward buying; it increases store backroom buffer stock to prevent promotional shortages.",
      "Decentralised wholesaling; it eliminates the need for EPOS scanning data or strict delivery time slots.",
      "Vertical competition; it forces store managers to negotiate separate invoices with each supplier daily."
    ],
    "answer": 0,
    "explanation": "Breaking single-SKU supplier pallets and immediately assembling mixed store pallets is Cross-Docking (and Pick by Line for chilled/fresh goods). Linked with EPOS sales-based ordering, it slashes store stockholding, improves shelf life/freshness, maximises truck fill, and allows trucks returning to the RDC to backhaul reusable Tosca crates and baled cardboard.",
    "trap": "Also remember the downside for Winter 2024 Q2c: centralised distribution can *hinder* sustainability by excluding small local SMEs (hurting SDG 8), lengthening food miles to national hubs, and creating single-node vulnerability!",
    "relatedTutorialId": "tut-1b"
  },
  {
    "id": "fe-mcq-7",
    "kind": "definition",
    "topic": "channels",
    "topicLabel": "Channels & Distribution",
    "examLink": "Tutorial 1 · Winter 2024 Q1b",
    "title": "Contact Efficiency Math (Intermediaries)",
    "q": "If 4 food manufacturers each need to supply 4 separate retail chains, introducing 1 central intermediary reduces the number of required bilateral exchange links from:",
    "options": [
      "12 links down to 6 links (4×3 → 3+3)",
      "16 links down to 4 links (4×4 → 4)",
      "8 links down to 4 links (4+4 → 4)",
      "16 links down to 8 links (4×4 → 4+4)"
    ],
    "answer": 3,
    "explanation": "Without an intermediary, M manufacturers × R retailers = 4 × 4 = 16 separate trading contacts, negotiations, invoices, and deliveries. With 1 central intermediary, contacts fall to M + R = 4 + 4 = 8 — dramatically reducing search, negotiation, and logistics costs via routinisation.",
    "trap": "Draw this exact 4×4 vs 4+4 diagram in Tutorial 1 / Q1b — it takes 45 seconds and immediately earns visual illustration marks!",
    "relatedTutorialId": "tut-1a"
  },
  {
    "id": "fe-mcq-8",
    "kind": "definition",
    "topic": "value",
    "topicLabel": "Value & Utilities",
    "examLink": "Tutorial 2 · Core Exam Pillar",
    "title": "Zeithaml's (1998) Definition of Perceived Value",
    "q": "How does Zeithaml (1998) define 'perceived value' in the context of food marketing channels?",
    "options": [
      "The total manufacturing cost plus a standard 20% markup at each stage of the supply chain.",
      "The consumer's overall assessment of the utility of a product based on perceptions of what is received ('gets') and what is given ('gives').",
      "The retail selling price minus the wholesale cost price expressed as a percentage.",
      "The objective nutritional score printed on front-of-pack food labels."
    ],
    "answer": 1,
    "explanation": "Zeithaml (1998) defines perceived value as the customer's overall assessment of utility based on 'gets' (product benefits, enjoyment, service) versus 'gives' (money, time, cognitive/mental effort). Crucially, value is ALWAYS determined by the customer (both B2B buyer and final consumer).",
    "trap": "Do not confuse Zeithaml's perceived value with the beef 20% stage markup (value added) or the Gross Margin percentage formula.",
    "relatedTutorialId": "tut-2"
  },
  {
    "id": "fe-mcq-9",
    "kind": "scenario",
    "topic": "value",
    "topicLabel": "Value & Utilities",
    "examLink": "Tutorial 2 · Core Exam Pillar",
    "title": "Distinguishing Utilities in a B2B Grocery Supply Scenario",
    "scenario": "An Irish organic oats processor secures a listing with Aldi Ireland. Rather than delivering loose sacks to individual stores whenever convenient, Aldi stipulates that the supplier must: (1) pack the oats in shelf-ready tear-top cardboard cases of 12 units, (2) deliver them strictly to Aldi's Naas or Mitchelstown RDC within a booked 05:30–06:00 window, (3) apply GS1 scannable pallet barcodes with live EDI delivery status, and (4) accept 45-day electronic invoicing terms.",
    "q": "Matching requirements (1), (2), (3), and (4) in exact order, which four utilities is the oats processor creating for its B2B retail customer?",
    "options": [
      "(1) Form & Lot Size, (2) Place & Time, (3) Information, (4) Possession",
      "(1) Place, (2) Possession, (3) Form, (4) Information",
      "(1) Information, (2) Lot Size, (3) Possession, (4) Form",
      "(1) Possession, (2) Form, (3) Time, (4) Place"
    ],
    "answer": 0,
    "explanation": "(1) Shelf-ready tear-top packaging (physical property = Form utility) in cases of 12 (appropriate quantity = Lot Size utility); (2) Naas/Mitchelstown RDC (location = Place utility) at 05:30–06:00 sharp (timing = Time utility); (3) GS1 barcodes & live EDI status (inter-firm data = Information utility); (4) streamlined electronic invoicing & credit terms (ease of acquisition/transfer = Possession utility).",
    "trap": "Tutorial 2 specifically asks how the 6 utilities create value for BOTH consumers AND B2B customers — never give only consumer examples!",
    "relatedTutorialId": "tut-2"
  },
  {
    "id": "fe-mcq-10",
    "kind": "definition",
    "topic": "value",
    "topicLabel": "Value & Utilities",
    "examLink": "Tutorial 2 · Core Exam Pillar",
    "title": "Derived Demand & B2B Value Creation",
    "q": "Why does Dr. Collins warn food entrepreneurs that 'knowing consumers want your product is not enough'?",
    "options": [
      "Because consumer preferences cannot be researched before launching a product.",
      "Because intermediaries are legally prohibited from stocking products requested by consumers.",
      "Because B2C transactions account for a much larger share of total economic value than B2B transactions.",
      "Because a producer's demand is derived demand mediated through channel intermediaries (its immediate B2B customers), who must perceive value before granting access to the final consumer."
    ],
    "answer": 3,
    "explanation": "Your sales are driven by your immediate B2B customer (distributor/retail buyer), who is rarely your final consumer. Because demand is a derived demand mediated through the channel, every upstream seller must create perceived value for the next downstream buyer.",
    "trap": "Remember the slide highlight: 'Business to business accounts for most business' — in the beef example, €172.80 total value add generates €536.80 in total transactions across stages!",
    "relatedTutorialId": "tut-2"
  },
  {
    "id": "fe-mcq-11",
    "kind": "definition",
    "topic": "value",
    "topicLabel": "Value & Utilities",
    "examLink": "Tutorial 2 · Core Exam Pillar",
    "title": "Lot Size Utility vs Possession Utility",
    "q": "A small urban Centra Hi-Convenience store refuses to buy a full 48-unit outer case of shampoo from a wholesaler and instead requests 6-unit split cases, while a student buys a single-serve cereal pot with Apple Pay. Which utilities do the split case / single-serve pot and Apple Pay respectively represent?",
    "options": [
      "Form utility and Time utility",
      "Place utility and Information utility",
      "Lot Size utility and Possession utility",
      "Possession utility and Form utility"
    ],
    "answer": 2,
    "explanation": "Lot Size utility is value created by the *amount* supplied in light of one's needs (6-unit case for a tiny Centra backroom; single pot for one student). Possession utility is value created by making the process of *acquiring and paying for* the product as easy as possible (Apple Pay / contactless / credit terms).",
    "trap": "Your notes explicitly mention Centra not wanting a huge case of shampoo and small cereal boxes as textbook Lot Size utility examples!",
    "relatedTutorialId": "tut-2"
  },
  {
    "id": "fe-mcq-12",
    "kind": "scenario",
    "topic": "service",
    "topicLabel": "Customer Service",
    "examLink": "Winter 2025 Q2 & Winter 2023 Q2a",
    "title": "Qualifiers, Winners & Small Supplier Performance",
    "scenario": "A small West Cork artisan dairy supplies fresh cream and cheeses to 35 independent hotels across Munster. Its wholesale prices are 8% higher than a national foodservice wholesaler and its product catalogue is narrower. However, hotel head chefs remain fiercely loyal because its goods always arrive in spotless chilled condition with exact quantities, and when a hotel had an unexpected wedding banquet surge on Saturday morning, the owner personally ran an emergency delivery within two hours.",
    "q": "Applying O'Connell, Henchion & Collins (2006) and the Qualifiers vs Winners framework, what explains the small dairy's strong customer retention?",
    "options": [
      "Competitive price is the #1 ranked factor for Irish hotel buyers, so the dairy will inevitably lose all accounts.",
      "Condition on arrival (#1), product quality (#2), and exact quantities (#3) are top salient qualifiers where small suppliers excel, while emergency delivery flexibility acts as a differentiating order winner that reduces buyers' Total Cost of Ownership and locks in lifetime value.",
      "Post-transaction invoicing is the only customer service element that matters in foodservice.",
      "Hotels value 'supplier is locally based' above product quality and delivery reliability."
    ],
    "answer": 1,
    "explanation": "In O'Connell, Henchion & Collins (2006), Irish hotel buyers ranked Condition of goods on arrival (6.91), Product quality (6.91), and Correct quantities (6.75) as the top 3 criteria — ahead of Competitive prices (6.68) and far ahead of 'locally based' (#14, 5.29). Small suppliers outperform large rivals on quality, correct quantities, frequency, and emergency deliveries!",
    "trap": "Great exam nuance: 'Supplier is locally based' ranked LAST (#14) in O'Connell, Henchion & Collins (2006) — provenance alone never excuses poor condition, quality, or reliability!",
    "relatedTutorialId": "exam-cs"
  },
  {
    "id": "fe-mcq-13",
    "kind": "definition",
    "topic": "service",
    "topicLabel": "Customer Service",
    "examLink": "Winter 2025 Q2",
    "title": "Customer Service Frameworks (Christopher vs Coyle)",
    "q": "How do Christopher (2011/2016) and Coyle et al. (1996) respectively categorise the dimensions of Customer Service?",
    "options": [
      "Christopher: Search, Selection, Negotiation; Coyle et al.: Planned, Reminded, Suggestion, Pure.",
      "Christopher: Form, Place, Time, Lot Size; Coyle et al.: Monitoring, Incentives, Selection, Socialisation.",
      "Christopher: Reward, Coercive, Expert; Coyle et al.: Upstream, Downstream, Reverse.",
      "Christopher: Pre-transaction, Transaction, Post-transaction; Coyle et al.: Time, Dependability, Communications, Convenience."
    ],
    "answer": 3,
    "explanation": "Christopher (2011/2016) divides customer service temporally into Pre-transaction (policies, ordering convenience, system flexibility), Transaction (stock availability, lead time, OTIF, condition on arrival, order status), and Post-transaction (claims, refunds, tracing, after-sales support). Coyle et al. (1996) group it into Time, Dependability, Communications, and Convenience.",
    "trap": "Citing BOTH Christopher (2016) and Coyle et al. (1996) in Winter 2025 Q2a gives your answer an instant, clean structure.",
    "relatedTutorialId": "exam-cs"
  },
  {
    "id": "fe-mcq-14",
    "kind": "definition",
    "topic": "service",
    "topicLabel": "Customer Service",
    "examLink": "Winter 2025 Q2b",
    "title": "Customer Lifetime Value (CLV) & Service Economics",
    "q": "Using Dr. Collins's Customer Lifetime Value formula, if a loyal weekly grocery shopper spends an average of €150 per visit, shops 52 times a year, and remains loyal for 10 years, what is the cost of losing that customer — and what key trade-off must suppliers manage?",
    "options": [
      "€78,000; service costs rise sharply/exponentially as service levels approach 100%, so firms must cut supply-chain waste rather than blindly over-spending.",
      "€7,800; service costs fall linearly as service levels approach 100%.",
      "€15,000; customer service has no effect on Total Cost of Ownership.",
      "€780,000; all customer segments place identical weights on every service element."
    ],
    "answer": 0,
    "explanation": "Lifetime Value = Average Transaction Value (€150) × Yearly Frequency (52) × Life Expectancy (10) = €78,000. High service locks in buyers and builds commitment, BUT the cost-vs-service curve rises steeply near 100% — pushing firms to take waste out of the supply chain to offer the same service at lower cost (or better service at the same cost).",
    "trap": "Always mention BOTH sides in Q2b ('Why customer service matters'): huge CLV upside/lock-in AND the rising cost curve of service!",
    "relatedTutorialId": "exam-cs"
  },
  {
    "id": "fe-mcq-15",
    "kind": "scenario",
    "topic": "shopper",
    "topicLabel": "Shopper & Space",
    "examLink": "Store Visit Tutorial · Shopper Environment",
    "title": "Signpost Brands & Horizontal vs Vertical Private-Label Placement",
    "scenario": "During a store audit of the pasta sauce aisle, you notice Dolmio (the national brand leader) is vertically blocked right in the centre of the fixture. Immediately beside Dolmio at eye level sits Dunnes Stores' premium 'Simply Better' pasta sauce range, whereas the budget entry-tier sauce is positioned on the bottom shelf directly below Dolmio with a clear gap.",
    "q": "Drawing on class research (including Tofighi & Grohmann, 2024), why is positioning Simply Better *horizontally adjacent* to Dolmio so effective for Dunnes Stores?",
    "options": [
      "Because shoppers ignore brand leaders and always scan from the bottom shelf upward.",
      "Because horizontal placement reduces the store's gross margin to comply with HFSS rules.",
      "Because 70% of category purchases begin by fixating on the central signpost brand (Dolmio), and horizontal proximity enhances both visibility and perceived quality of the private-label brand (whereas placement below triggers negative quality inferences).",
      "Because Dolmio and Simply Better are complementary products that trigger 'buy A and B' transactions."
    ],
    "answer": 2,
    "explanation": "Shoppers act as cognitive misers under hyperchoice and rely on central vertically blocked Signpost Brands (70% of category purchases start by fixating on the signpost). Tofighi & Grohmann (2024) show that placing a private-label brand (PLB) horizontally close to the national brand leader boosts perceived quality and evaluations, whereas placing a PLB *below* on a lower shelf induces negative quality inferences.",
    "trap": "Dolmio and Simply Better are *substitutes* (buy A OR B), not complements! Placing Simply Better next to Dolmio uses Signpost Brand fixation + quality halo + Eye Level is Buy Level.",
    "relatedTutorialId": "tut-4"
  },
  {
    "id": "fe-mcq-16",
    "kind": "scenario",
    "topic": "shopper",
    "topicLabel": "Shopper & Space",
    "examLink": "Store Visit Tutorial · Shopper Environment",
    "title": "Misclassification vs Logical Adjacencies & Impulse Buying",
    "scenario": "Consider three real supermarket scenarios discussed in class: (I) St. Dalfour no-added-sugar raspberry jam is shelved in a distant 'Free-From / Health' bay instead of the main Jam aisle; (II) Kids' organic vitamin gummies are clip-stripped right next to family breakfast cereals; (III) A shopper waiting at the till grabs a bar of chocolate that wasn't on their list purely for pleasure.",
    "q": "Which statement accurately diagnoses all three scenarios?",
    "options": [
      "(I) assists 'Looking for' via segmentation; (II) is Pure impulse buying; (III) is Reminded impulse buying.",
      "(I) is Category Misclassification hindering 'Looking for' sales; (II) is a Logical Adjacency (complement) triggering Suggestion Impulse Buying ('Looking at'); (III) is hedonic Pure Impulse Buying.",
      "(I) is Planned impulse buying; (II) is a Substitute adjacency; (III) is Goal-driven 'Looking for' attention.",
      "All three scenarios demonstrate vertical merchandising of signpost brands."
    ],
    "answer": 1,
    "explanation": "(I) St. Dalfour is a textbook case of Misclassification — shoppers 'looking for' jam never visit the health bay, hindering sales ('Unseen is Unsold'). (II) Cereal (primary purchase) + vitamin gummies (secondary complement) is a Logical Adjacency driving Suggestion Impulse Buying (buy A AND B). (III) Chocolate at checkout is hedonic Pure Impulse Buying.",
    "trap": "Remember the SuperValu 'Small Producers' fixture critique too: isolating artisan products in a separate 'local' bay instead of their functional category can hinder goal-directed 'looking for' shoppers!",
    "relatedTutorialId": "tut-4"
  },
  {
    "id": "fe-mcq-17",
    "kind": "scenario",
    "topic": "shopper",
    "topicLabel": "Shopper & Space",
    "examLink": "Store Visit Tutorial · Shopper Environment",
    "title": "Customer Path, Field of Vision & Discontinuities",
    "scenario": "Walking through Dunnes Stores on the Bandon Road, you notice the store uses a wide perimeter racetrack flow guiding shoppers past fresh bakery, Sheridan's cheese, and Whelan's butcher before entering ambient grid aisles. Along the aisles, angled curved fixtures, dramatic spotlighting shifts, colourful shelf trays, and freestanding 'spider wells' break the straight-line uniformity, while Grab & Go drinks sit both near the entrance and beside the checkouts.",
    "q": "What psychological principle explains why spider wells, curved shelving, and lighting changes capture shopper attention, and what is the Grab & Go tactic called?",
    "options": [
      "Goal-driven 'Looking for' attention; the Grab & Go tactic is called category misclassification.",
      "Hyperchoice reduction; the Grab & Go tactic is called vertical blocking.",
      "Bounded rationality; the Grab & Go tactic is called cross-docking.",
      "Stimulus-driven ('Looking at' / exogenous) attention triggered by Visual Discontinuities (the mind discounts uniform norms and focuses on differences); the Grab & Go tactic is Dual Merchandising along the customer path."
    ],
    "answer": 3,
    "explanation": "Because shoppers operate on System 1 autopilot, the brain discounts uniform patterns and snaps onto differences — Visual Discontinuities / Disruptors (spider wells, curves, angles, lighting/colour shifts, shelf trays) create bottom-up ('Looking at') attention. Placing high-margin impulse lines in two path locations (entrance + checkout) is Dual Merchandising.",
    "trap": "Keep the two attention systems razor-sharp: 'Looking for' = top-down, goal-driven (categorisation + signposts); 'Looking at' = bottom-up, stimulus-driven (path, eye level, adjacencies, discontinuities).",
    "relatedTutorialId": "tut-4"
  },
  {
    "id": "fe-mcq-18",
    "kind": "definition",
    "topic": "shopper",
    "topicLabel": "Shopper & Space",
    "examLink": "Store Visit Tutorial · Shopper Environment",
    "title": "Hyperchoice & Shoppers as Cognitive Misers",
    "q": "What does 'Hyperchoice' (Mick et al., 2004) refer to, and what percentage of the brain's sensory information comes from sight (Norfladt, 2011)?",
    "options": [
      "Hyperchoice is cognitive strain and lower decision satisfaction from a surplus of competing product information, making shoppers 'cognitive misers' (System 1 thinkers); sight provides 83% of brain information.",
      "Hyperchoice is excessive retailer store expansion; sight provides 50% of brain information.",
      "Hyperchoice is buying only planned shopping-list items; sight provides 35% of brain information.",
      "Hyperchoice is choosing between supermarkets and foodservice; sight provides 98% of brain information."
    ],
    "answer": 0,
    "explanation": "Mick et al. (2004) define Hyperchoice as the detrimental confusion, cognitive strain, and lower satisfaction from surplus product options/information. Shoppers therefore act as System 1 cognitive misers who minimise mental effort — and because Sight supplies 83% of brain information (Norfladt, 2011; Hearing 11%, Taste 3.5%, Touch 1.5%, Smell 1%), 'Unseen is Unsold' governs retail sales.",
    "trap": "That 83% sight statistic + 'Unseen is Unsold' is an unforgettable 2-sentence opener for the Shopper Behaviour tutorial essay.",
    "relatedTutorialId": "tut-4"
  },
  {
    "id": "fe-mcq-19",
    "kind": "definition",
    "topic": "shopper",
    "topicLabel": "Shopper & Space",
    "examLink": "Store Visit Tutorial · Shopper Environment",
    "title": "Distinguishing the Five Types of Buying Behaviour",
    "q": "A shopper writes simply 'fish' on their shopping list (knowing the broad category, but deciding on salmon vs cod only when viewing the counter) and then sees tin foil in the aisle and suddenly remembers they ran out at home. According to Muruganantham & Bhakat (2013), which two purchase types occurred?",
    "options": [
      "Planned Purchase and Pure Impulse Buying",
      "Planned Impulse Buying ('fish') and Reminded Impulse Buying (tin foil)",
      "Suggestion Impulse Buying ('fish') and Planned Purchase (tin foil)",
      "Pure Impulse Buying ('fish') and Suggestion Impulse Buying (tin foil)"
    ],
    "answer": 1,
    "explanation": "Muruganantham & Bhakat (2013) identify 5 types: (1) Planned Purchase (exact brand/item fixed), (2) Planned Impulse Buying (broad need like 'fish', exact item decided in-store), (3) Reminded Impulse Buying (seeing a forgotten staple like tin foil/light bulb), (4) Suggestion Impulse Buying (logical complement like rice + soy sauce), and (5) Pure Impulse Buying (hedonic treat like chocolate at checkout).",
    "trap": "Your handwritten notes specifically highlighted 'fish' on a shopping list as Planned Impulse and 'tin foil' as Reminded Impulse!",
    "relatedTutorialId": "tut-4"
  },
  {
    "id": "fe-mcq-20",
    "kind": "scenario",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Winter 2024 Q3a & Winter 2025 Q3a",
    "title": "Identifying French & Raven's (1959) Power Bases",
    "scenario": "An Irish bakery negotiates with Marks & Spencer. The bakery is eager to supply M&S because (1) being an approved M&S supplier boosts its reputation for quality when pitching export retailers in France; (2) M&S's food technologists and EPOS data insights help the bakery reformulate products faster; and (3) the bakery fears that missing a single quality audit could result in M&S delisting its entire range overnight.",
    "q": "Which three of French & Raven's (1959) sources of power are illustrated in (1), (2), and (3) respectively?",
    "options": [
      "(1) Reward Power, (2) Legitimate Power, (3) Referent Power",
      "(1) Expert Power, (2) Referent Power, (3) Legitimate Power",
      "(1) Referent Power, (2) Expert Power, (3) Coercive Power",
      "(1) Legitimate Power, (2) Reward Power, (3) Coercive Power"
    ],
    "answer": 2,
    "explanation": "(1) Seeking prestige/brand association with M&S = Referent Power; (2) valuing M&S's technical knowledge and scanning data = Expert Power; (3) fearing punishment such as delisting or shelf demotion = Coercive Power. (The remaining two bases are Reward Power — e.g. extra stores/own-brand contracts — and Legitimate Power — accepted right to set standards.)",
    "trap": "Students frequently mix up Referent vs Expert power: Referent = reputation/identification ('I want to be associated with M&S'); Expert = specialised knowledge/technology/EPOS data.",
    "relatedTutorialId": "exam-power"
  },
  {
    "id": "fe-mcq-21",
    "kind": "scenario",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Winter 2024 Q3 & Winter 2025 Q3b",
    "title": "Steiner's Brand Power & Determinants of Margin Power",
    "scenario": "Compare two Irish suppliers negotiating annual wholesale terms with Tesco Ireland (part of a highly concentrated ROI grocery market where the top 3 multiples hold ~65–70% share). Supplier X manufactures a generic canned vegetable with high factory fixed costs (steep Average Total Cost curve), substantial spare capacity, and 50% supermarket own-brand penetration in the aisle. Supplier Y owns an iconic Irish soft-drink/snack brand (like Coca-Cola or Tayto) that shoppers routinely leave a store to buy elsewhere if it is out of stock.",
    "q": "Why can Tesco extract far higher margin concessions from Supplier X than from Supplier Y?",
    "options": [
      "Supplier X faces high retail concentration, high own-brand penetration, excess capacity, and steep economies of scale (losing volume sharply raises unit ATC), whereas Supplier Y benefits from Steiner's (1984) Brand Power because shoppers switch *stores within brand* rather than *brands within store*.",
      "Supplier X has stronger Referent Power, while Supplier Y suffers from excessive store-brand substitution.",
      "Steep Average Total Cost curves protect Supplier X from delisting threats.",
      "High retail concentration reduces retailer bargaining power over generic suppliers."
    ],
    "answer": 0,
    "explanation": "Collins's model of retailers' margin-related power shows retail power rises with retail concentration, own-brand penetration, manufacturing economies of scale (steep ATC makes losing a major retailer catastrophic), excess capacity, and longer shelf life. Conversely, Steiner (1984) shows strong brands retain power when shoppers switch *stores within brand* rather than *brands within store*.",
    "trap": "Double-check Steiner's wording! Shoppers switch 'stores within brand' = Manufacturer dominates; 'brands within store' = Retailer dominates.",
    "relatedTutorialId": "exam-power"
  },
  {
    "id": "fe-mcq-22",
    "kind": "definition",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Winter 2024 Q3a & Winter 2025 Q3a",
    "title": "Power vs Exercised Power & Emerson's Dependency Law",
    "q": "How do Emerson (1962) and Gaski (1984) clarify the nature of channel power?",
    "options": [
      "Power is an absolute trait owned by a firm regardless of partners, and Power is identical to Exercised Power.",
      "Dependency decreases power (P_AB = 1 / D_BA), so dependent suppliers hold the strongest bargaining position.",
      "Power only exists when written into a legal contract, and Exercised Power refers only to government regulation.",
      "Power is relational and resides implicitly in the other's dependency (P_AB = D_BA — Emerson, 1962), while Power is the *ability* to alter behaviour whereas Exercised Power is the *actual alteration* of behaviour (Gaski, 1984)."
    ],
    "answer": 3,
    "explanation": "Emerson (1962) established that power is inherent to a social relation — B's power over A equals A's dependency on B ($P_{BA} = D_{AB}$). Gaski (1984) separates latent Power (potential ability to influence) from Exercised Power (actually changing the other firm's behaviour).",
    "trap": "Remember the 4 Dependency Balancing moves too: (1) reduce motivational investment in B, (2) develop alternative outlets, (3) increase B's reliance on A, (4) exclude B from alternatives (e.g. M&S needing NF's NPD).",
    "relatedTutorialId": "exam-power"
  },
  {
    "id": "fe-mcq-23",
    "kind": "scenario",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Store Visit Tutorial · Winter 2024 Q3b",
    "title": "Mapping Retailer Initiatives to Specific UN SDGs & HFSS",
    "scenario": "An Irish grocery group rolls out four sustainability initiatives across its stores: (1) partnering with FoodCloud to redistribute unsold edible surplus to charities; (2) introducing weekly autism-friendly quiet shopping hours (inspired by Scally's SuperValu Clonakilty) plus an in-store Café Sol community seating area; (3) running a supplier incubator like SuperValu Food Academy for 300 local start-ups using a non-conforming direct-to-store flow; and (4) cutting unnecessary plastic trays while installing Re-turn Deposit Return Scheme machines.",
    "q": "Which set of UN Sustainable Development Goals (SDGs) correctly maps to initiatives (1), (2), (3), and (4)?",
    "options": [
      "(1) SDG 15, (2) SDG 8, (3) SDG 14, (4) SDG 2",
      "(1) SDG 2 (Zero Hunger) & SDG 12.3 (Food Waste), (2) SDG 3 (Healthy Lives & Mental Wellbeing), (3) SDG 8.3 (Inclusive Growth & SMEs), (4) SDG 14 (Marine Pollution / Plastics)",
      "(1) SDG 13 only, (2) SDG 14, (3) SDG 2, (4) SDG 3",
      "(1) SDG 8, (2) SDG 12, (3) SDG 15, (4) SDG 3"
    ],
    "answer": 1,
    "explanation": "Every initiative maps cleanly to Dr. Collins's Sustainability slides: FoodCloud tackles SDG 2 (food poverty/hunger) & SDG 12.3 (halving food waste by 2030); quiet hours & Café Sol tackle SDG 3 (mental health & social inclusion); Food Academy tackles SDG 8.3 (SME entrepreneurship & jobs); plastic removal & Re-turn DRS tackle SDG 14 (reducing marine plastic pollution).",
    "trap": "Also remember critical evaluation for SDG 3: the UK had to pass the 2021 HFSS Regulations restricting BOGOF/3-for-2 volume deals and checkout/aisle-end placement (within 2m of tills) because voluntary retailer action wasn't enough!",
    "relatedTutorialId": "tut-5"
  },
  {
    "id": "fe-mcq-24",
    "kind": "definition",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Store Visit Tutorial · Winter 2024 Q3b",
    "title": "Scope 1, Scope 2 & Scope 3 Emissions (SDG 13)",
    "q": "Under SDG 13 (Climate Action), why is a grocery retailer's influence over *Scope 3 emissions* considered its biggest climate lever?",
    "options": [
      "Scope 3 covers only the fuel burned by the retailer's own delivery vans.",
      "Scope 3 covers only the electricity used to power supermarket refrigeration units.",
      "Scope 3 covers indirect emissions across the wider upstream and downstream value chain (farming, processing, packaging, supplier transport, consumer waste), which far exceed a retailer's direct store/fleet emissions (Scope 1) and purchased electricity (Scope 2).",
      "Scope 3 emissions are completely outside a retailer's span of conformance and cannot be influenced by sourcing specifications."
    ],
    "answer": 2,
    "explanation": "Scope 1 = direct emissions from owned operations/fleets; Scope 2 = indirect emissions from purchased electricity/heating; Scope 3 = all upstream and downstream supply-chain emissions. Because retailers sit as powerful gatekeepers with a system-wide span of conformance, they can mandate lower-carbon farming, packaging, and logistics across their entire supplier base (Scope 3).",
    "trap": "Don't swap Scope 1, 2, and 3! 1 = Direct owned, 2 = Purchased energy, 3 = Value-chain upstream & downstream.",
    "relatedTutorialId": "tut-5"
  },
  {
    "id": "fe-mcq-25",
    "kind": "definition",
    "topic": "power",
    "topicLabel": "Power & SDGs",
    "examLink": "Winter 2024 Q3b & Winter 2025 Q3b",
    "title": "Own-Brand Penetration Peak & Four Generations",
    "q": "According to the lecture slides on own-brand evolution, around what category share do store brands typically peak before perceived assortment variety falls, and what defines a '4th Generation' private label?",
    "options": [
      "Peak around 15–20%; 4th Generation is basic unbranded generic staples.",
      "There is no peak; 4th Generation requires zero monitoring or specific investments.",
      "Peak around 85–90%; 4th Generation is cheapest-price 'me-too' copycats governed by spot markets.",
      "Peak around 45–50%; 4th Generation is extended, segmented, value-added own brands (e.g. Tesco Finest, Dunnes Simply Better) using innovative technology, high specific investments, and relational contracting."
    ],
    "answer": 3,
    "explanation": "Store brands typically peak around 45–50% penetration (too high and shoppers perceive reduced variety). Table 1 ('The Strategic Use of Private Labels') shows 4th-Generation own brands are segmented, innovative, image-forming, value-added lines requiring HIGH retailer/manufacturer specific investments, HIGH monitoring, and Relational Contracting.",
    "trap": "Connecting 4th-Generation own brands (e.g. M&S chilled ready meals / Dunnes Simply Better) to Relational Contracting bridges the Power lecture and the TCE lecture seamlessly!",
    "relatedTutorialId": "exam-power"
  },
  {
    "id": "fe-mcq-26",
    "kind": "scenario",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2023, 2024 & 2025 Q4",
    "title": "Adverse Selection vs Moral Hazard in Grocery Supply",
    "scenario": "A chilled food processor pitches to supply a supermarket's new premium beef lasagne range. During tendering (before signing), the processor deliberately hides three recent cold-chain hygiene warnings from its food safety dossier so it wins the contract. Six months after the contract begins, facing rising Irish beef prices, factory managers secretly substitute cheaper unapproved imported meat trimmings while keeping the original '100% Irish Beef' label (echoing the 2013 Tesco–Silvercrest–ABP horsemeat scandal).",
    "q": "How does Transaction Cost Economics classify the processor's behaviour *before* signing versus *after* signing, and what product characteristic enabled the post-contractual cheat?",
    "options": [
      "Before signing = Adverse Selection (pre-contractual failure to self-disclose); After signing = Moral Hazard (post-contractual deliberate failure to perform); enabled by Asymmetric Information and Credence Attributes.",
      "Before signing = Moral Hazard; After signing = Adverse Selection; enabled by low complexity.",
      "Before signing = Hard Bargaining; After signing = Bounded Rationality; enabled by Information Symmetry.",
      "Before signing = Specific Investment; After signing = Dependency Balancing; enabled by high frequency."
    ],
    "answer": 0,
    "explanation": "Opportunism ('self-interest seeking with guile', Williamson 1985) splits by time: Adverse Selection is pre-contractual (deliberate failure to self-disclose to win the deal), while Moral Hazard is post-contractual (deliberate failure to perform/cheating after signing). Because origin/meat composition is a Credence Attribute (unverifiable by sight or taste), high complexity and Asymmetric Information allowed the cheat until DNA testing/monitoring exposed it.",
    "trap": "This distinction appeared in ALL THREE past papers (2023, 2024, 2025 Q4)! Never mix up Pre-contractual (Adverse Selection) vs Post-contractual (Moral Hazard).",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-27",
    "kind": "scenario",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2024 & 2025 Q4",
    "title": "Specific Investments, Bilateral Lock-In & Safeguarding (M&S)",
    "scenario": "Northern Foods builds a state-of-the-art chilled ready-meal factory dedicated exclusively to Marks & Spencer, hires specialist food technologists to work in project teams with M&S's Baker Street staff, and cannot legally use the plant for Tesco or Sainsbury's without M&S permission. Meanwhile, M&S invests heavily in its trusted food brand reputation, rationalises its chilled ready-meal supply base to just 3 key suppliers, and relies on Northern Foods' 100→50→30→25% NPD pipeline (rotating ~150 of 300 dishes annually) to differentiate itself from rivals.",
    "q": "Why does this create a 'safeguarding problem' for BOTH parties — yet still result in what Northern Foods describes as a 'balanced' relationship?",
    "options": [
      "Only Northern Foods faces risk because M&S makes zero specific investments in the partnership.",
      "Northern Foods risks M&S engaging in price hold-up after the dedicated plant is sunk, while M&S risks Northern Foods cutting ingredient quality or leaking exclusive NPD to rivals; however, because BOTH parties have high partner-specific investments and mutual dependence (bilateral lock-in), each holds a productive 'hostage' that discourages opportunism.",
      "Because tight legal contracts cover 100% of future contingencies and eliminate bounded rationality.",
      "Because Northern Foods' factories are generalised assets easily redeployed to budget retailers with zero loss of value."
    ],
    "answer": 1,
    "explanation": "Specific investments create mutual safeguarding risks: M&S could expropriate Northern Foods' return by squeezing prices once the dedicated plant is built; Northern Foods could expropriate M&S's brand equity by using below-spec ingredients or sharing exclusive recipes with Tesco. Yet because M&S depends heavily on Northern Foods' exclusive NPD/centres of excellence while NF depends on M&S's dedicated volume and premium returns, they achieve bilateral dependency ('balanced lock-in').",
    "trap": "Remember Winter 2025 Q4b asks for the *distinct benefits* of specific investments for BOTH M&S (differentiation, 600 new SKUs/yr, no rival technologists in plant, premium price) AND Northern Foods (long-term demand certainty, strategic board visibility, premium returns, M&S halo/referent power)!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-28",
    "kind": "scenario",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2025 Q4c & 2024 Q4b",
    "title": "Applying Wathne & Heide's Four Opportunism Controls (M&S)",
    "scenario": "To protect its brand from Moral Hazard by Northern Foods without vertically integrating all food manufacturing, M&S uses four interlocking mechanisms: (A) vetting ideas rigorously at Baker Street, running 6-week trial launches, and working with just 3 core suppliers; (B) sending M&S technologists into Northern Foods factories up to 3 times per week; (C) offering premium returns over a 25+ year relationship so the present value of honest trade exceeds any one-off cheat; and (D) holding twice-yearly strategic board reviews and daily joint project teams to align culture and goals.",
    "q": "Which exact pairing of Wathne & Heide's four strategies for managing opportunism matches (A), (B), (C), and (D)?",
    "options": [
      "(A) Monitoring, (B) Socialisation, (C) Selection, (D) Incentives",
      "(A) Incentives, (B) Selection, (C) Monitoring, (D) Socialisation",
      "(A) Selection, (B) Monitoring, (C) Incentives, (D) Socialisation",
      "(A) Socialisation, (B) Incentives, (C) Selection, (D) Monitoring"
    ],
    "answer": 2,
    "explanation": "(A) Rigorous vetting, trials & rationalising to 3 elite suppliers = Selection (reduces ex-ante asymmetry); (B) up to 3 factory visits/week = Monitoring (reduces ex-post asymmetry); (C) long-term premium returns & mutual hostages = Incentives (reduces payoff from cheating); (D) board reviews & joint teams building shared norms/goal convergence = Socialisation.",
    "trap": "Notice the slide's NPV/Present Value table under Incentives: €100/yr premium over 20 years at 5% has a present value of €1,346 — making long-term honesty vastly more lucrative than a short-term cheat!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-29",
    "kind": "scenario",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · TCE Governance Continuum",
    "title": "Discriminating Alignment Along the Governance Continuum",
    "scenario": "A supermarket group procures three very different items: (1) standard block mild cheddar cheese with an easily verified specification; (2) innovative 4th-generation premium chilled ready meals containing expensive bespoke ingredients like saffron and 28-day matured beef; and (3) its core national chilled Regional Distribution Centre (RDC) network where any operational breakdown immediately halts every store.",
    "q": "Applying Williamson's principle of 'discriminating alignment', which governance structures best match (1), (2), and (3)?",
    "options": [
      "(1) Hierarchy (Make), (2) Market (Online Auction), (3) Relational Contracting",
      "All three should be governed identically through rigid short-term spot-market tenders.",
      "(1) Relational Contracting, (2) Hierarchy, (3) Spot Market",
      "(1) Market-oriented relationship / online auction (Buy), (2) Relational Contracting / Strategic Alliance (Collaborate), (3) Hierarchy / Vertical Integration (Make)"
    ],
    "answer": 3,
    "explanation": "Discriminating alignment matches governance to transaction costs (complexity, asset specificity, frequency): low transaction costs & easy specification (standard cheddar) → Market/Buy (e.g. Sainsbury's GNX online auctions); high complexity & mutual specific assets (premium chilled ready meals) → Relational Contracting/Collaborate (M&S–NF); extreme specificity/control risk (core RDC logistics like Tesco) → Hierarchy/Make.",
    "trap": "Remember the 3 trade-off dimensions across Market → Relational → Hierarchy: Incentive Intensity (highest in Market), Control (highest in Hierarchy), and Adaptability!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-30",
    "kind": "definition",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2024 Q4a",
    "title": "Specific Investment vs Specialised Investment",
    "q": "What is the critical exam distinction between a 'Specific Investment' and a 'Specialised Investment'?",
    "options": [
      "A Specific Investment's value is tied to the identity of a particular trading partner and suffers substantial value loss if redeployed, whereas a Specialised Investment (even if high-tech) can easily serve multiple other customers without major value loss.",
      "There is no difference; both terms refer to any expensive piece of modern food-processing machinery.",
      "Specific investments are always intangible brand names, whereas specialised investments are always physical buildings.",
      "Specific investments reduce transaction costs to zero, whereas specialised investments cause adverse selection."
    ],
    "answer": 0,
    "explanation": "Dr. Collins's acid test: 'If I invest in an asset to serve a customer, what happens to its value if that customer leaves?' A specialised high-speed bottling line that can bottle for Tesco, Dunnes, and Aldi equally is NOT specific. A dedicated M&S plant or bespoke M&S product-development team that loses huge value without M&S IS specific!",
    "trap": "Your handwritten notes explicitly wrote: 'Specific ≠ Specialised Investment (not specific as it is not in a relationship and can supply everyone)' — examiners LOVE seeing this distinction!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-31",
    "kind": "definition",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2024 Q4a",
    "title": "Bounded Rationality & Incomplete Contracts",
    "q": "What is 'Bounded Rationality', and why does it prevent firms from eliminating opportunism purely through tighter legal contracts?",
    "options": [
      "It means managers act irrationally out of emotion and refuse to sign written agreements.",
      "Individuals are intendedly rational, but constrained by cognitive limits, incomplete/overloaded information, and time — making it impossible and prohibitively costly to foresee and write clauses covering every future contingency.",
      "It means buyers always have more information than sellers before signing a contract.",
      "It refers only to shoppers suffering hyperchoice in supermarket aisles."
    ],
    "answer": 1,
    "explanation": "Because of Bounded Rationality (limited cognition, info gaps/overload, time constraints), contracts are inevitably incomplete (like a marriage contract — 'for better or worse'). Writing exhaustive contingencies is impossible and enforcement is costly, leaving gaps that opportunistic partners can exploit.",
    "trap": "Always link Bounded Rationality directly to *incomplete contracts* and *risk exposure* — that's the exact bridge Dr. Collins looks for in Q4a!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-32",
    "kind": "definition",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · TCE Fundamentals",
    "title": "Ex Ante vs Ex Post Transaction Costs",
    "q": "Which classification correctly groups Transaction Costs into Ex Ante (before the transaction) and Ex Post (after the transaction)?",
    "options": [
      "Ex Ante: Enforcement & Legal Disputes; Ex Post: Search, Selection & Negotiation.",
      "Ex Ante: Raw material cost & factory wages; Ex Post: Retail shelf price & VAT.",
      "Ex Ante: Search costs (prices), Selection costs (capabilities), and Negotiation costs (drafting contracts); Ex Post: Enforcement/monitoring costs (ensuring contracts are upheld).",
      "Ex Ante: Adverse Selection; Ex Post: Specific Investments."
    ],
    "answer": 2,
    "explanation": "Transaction costs are the expenses of participating in an exchange *over and above the monetary price paid*. Before trading (Ex Ante): Search, Selection, and Negotiation costs. After agreeing (Ex Post): Enforcement and monitoring costs to ensure the partner stays honest and delivers on the contract.",
    "trap": "Remember the 3 *determinants* of how high transaction costs get: Complexity, Specific Investments, and Frequency of transactions.",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-33",
    "kind": "definition",
    "topic": "tce",
    "topicLabel": "TCE & M&S Case",
    "examLink": "Tutorial 3 · Winter 2024 & 2025 Q4a",
    "title": "Information Symmetry vs Information Asymmetry",
    "q": "Notice that Dr. Collins's past exam papers ask you to explain 'Information Symmetry' (or 'Asymmetric Information'). Which explanation accurately covers both?",
    "options": [
      "Information symmetry is the condition where both trading parties share equal access to relevant material facts; information asymmetry occurs when one party (typically the seller) knows a material fact the other does not — creating space for opportunism unless redressed (e.g. via audits/visits).",
      "Information symmetry occurs when only the seller knows product flaws; information asymmetry occurs when both buyer and seller share identical scanning data.",
      "Information symmetry means neither party has bounded rationality.",
      "Information symmetry only applies to consumer nutritional labelling under EU law."
    ],
    "answer": 0,
    "explanation": "In Winter 2024 Q4a and Winter 2025 Q4a (and Tutorial 3), the paper lists 'Information Symmetry', whereas Winter 2023 Q4a lists 'Asymmetric Information'. Define Information Symmetry (equal access to material facts) AND immediately explain Asymmetric Information (one party — e.g. a second-hand car seller or rogue meat factory — knows a material fact the buyer does not) and how M&S redresses asymmetry through frequent factory visits!",
    "trap": "Catching that exam wording quirk ('Information Symmetry' vs 'Asymmetric Information') ensures you score 100% no matter which phrasing appears on the day!",
    "relatedTutorialId": "tut-3"
  },
  {
    "id": "fe-mcq-34",
    "kind": "scenario",
    "topic": "rtm",
    "topicLabel": "Route to Market",
    "examLink": "Winter 2023 Q1 & Q2b",
    "title": "Distribution Choice, Margin Math & Avoiding the 'Busy Fool' Trap",
    "scenario": "A small Kildare sauce producer makes its product for €4/kg. Selling directly to independent delis at €10/kg using her own van earns a 60% gross margin, but she spends three days a week driving across Leinster with half-empty loads, leaving little time for production or sales growth. A national distributor (like Richmond or Stafford Lynch) offers to buy the sauce at €7/kg (taking legal title), sell it into 250 stores nationwide, and handle all delivery and invoicing — cutting her gross margin percentage to 43%.",
    "q": "How should the entrepreneur evaluate this distributor option based on FE1200 route-to-market principles?",
    "options": [
      "Always reject the distributor because a drop from 60% to 43% gross margin automatically guarantees lower net profit.",
      "Keep using her own van because multiple supermarkets strongly prefer direct van drops from individual small producers.",
      "Treat the offer as an Agency Agreement because the distributor takes legal title and earns a margin.",
      "Evaluate whether the distributor builds total sales volume, net profitability (via superior logistics efficiency and freeing the founder from being a 'busy fool' on non-core driving), and brand reputation — while managing risks like losing direct customer feedback and portfolio competition."
    ],
    "answer": 3,
    "explanation": "This mirrors Dr. Collins's exact €4/€10 (60% GM) vs €4/€7 (43% GM) slide! Own distribution gives control and immediate feedback, but risks turning the founder into a 'busy fool' with poor vehicle utilisation, sunk van costs, and zero appeal to multiples. A Distributor Agreement (taking title) lowers gross margin %, yet can raise *net profit* if it scales sales, distribution efficiency, and brand reach!",
    "trap": "Check the math too: Direct GM = (10−4)/10 × 100 = 60%; Via Distributor GM = (7−4)/7 × 100 = 42.9% (~43%). Always divide by *selling price*, NOT cost!",
    "relatedTutorialId": "exam-rtm"
  },
  {
    "id": "fe-mcq-35",
    "kind": "definition",
    "topic": "rtm",
    "topicLabel": "Route to Market",
    "examLink": "Winter 2023 Q1b",
    "title": "Agency Agreement vs Distributor Agreement",
    "q": "What is the key legal and commercial difference between an Agency Agreement and a Distributor Agreement?",
    "options": [
      "An agent takes legal title to the stock and profits from a buy–sell margin; a distributor never takes title and earns a commission.",
      "An agent does NOT take legal title to the products and is paid a commission, salary, or retainer; a distributor DOES take legal title, buying at one price and reselling at a higher price to earn a margin.",
      "Agencies only operate in grocery multiples, whereas distributors only operate in farmers' markets.",
      "Distributors provide immediate direct consumer feedback, whereas agencies handle chilled warehousing."
    ],
    "answer": 1,
    "explanation": "Exact slide definition: within an Agency Agreement, the agent does NOT take title and earns a percentage commission, salary, or retainer. Within a Distributor Agreement, the distributor TAKES title, buying at one price and selling onward at a higher price for a margin.",
    "trap": "Simple memory anchor: Distributor = Deals in stock (Takes Title + Margin); Agent = Acts on your behalf (No Title + Commission).",
    "relatedTutorialId": "exam-rtm"
  },
  {
    "id": "fe-mcq-36",
    "kind": "definition",
    "topic": "rtm",
    "topicLabel": "Route to Market",
    "examLink": "Winter 2023 Q1 & Q2b",
    "title": "The Grocery Learning Ladder & Foodservice Trends",
    "q": "Which sequence correctly reflects the 'Grocery Learning Ladder' from lowest to highest buyer/service demands for an emergent Irish food entrepreneur?",
    "options": [
      "Multiple Central Distribution → Farmers' Markets → Local Independents → Specialist Delis",
      "Foodservice Chains → Couriers → Multiple Central Distribution → Farmers' Markets",
      "Farmers' Markets → Local Independents (e.g. local SuperValu/Centra) → Specialist Stores/Delis → Multiples (Central Billing, not Central Distribution) → Multiples (Central Distribution)",
      "Online Auctions → Strategic Alliances → Farmers' Markets → Hierarchy"
    ],
    "answer": 2,
    "explanation": "As an entrepreneur climbs the Grocery Learning Ladder (e.g., Macroom Mozzarella starting at farmers' markets), buyer requirements for volume, packaging, credit terms, food safety, and RDC compliance intensify step-by-step — supported today by programmes like SuperValu Food Academy (~300 producers), Lidl Kickstart, and Grow with Aldi.",
    "trap": "Remember the 1997 vs Today contrast: legacy chains like Superquinn and Roches Stores gave small suppliers easier local entry, so modern Supplier Development Programmes now fill that vital gap!",
    "relatedTutorialId": "exam-rtm"
  }
];
