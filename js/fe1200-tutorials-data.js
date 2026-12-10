/* ==========================================================================
   FE1200 Tutorial & Past-Exam 45-Minute Model Answer Studio + Exam Notes
   Every model answer is strictly calibrated to the UCC FE1200 exam:
     • 1.5 Hours (90 mins) · Attempt 2 of 4 Questions · 45 mins per question
     • ~4 mins planning + 41 mins writing (~750–900 handwritten words + quick
       hand-drawable diagrams where asked to "illustrate")
   ========================================================================== */

window.FE1200_DIAGRAMS = {
  channelVerticalHorizontal: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Vertical &amp; Horizontal Food Marketing Channel (with Reverse Flow)</span>
      </div>
      <svg viewBox="0 0 680 235" class="fe-svg" role="img" aria-label="Vertical food marketing channel from Farmer to Consumer with horizontal retail and foodservice branches and reverse circular flow">
        <!-- Upstream / Downstream arrow -->
        <line x1="36" y1="24" x2="644" y2="24" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <polygon points="644,24 635,19 635,29" fill="var(--accent)"/>
        <text x="36" y="16" fill="var(--ink-muted)" font-size="11" font-weight="600">UPSTREAM (Supply)</text>
        <text x="530" y="16" fill="var(--ink-muted)" font-size="11" font-weight="600">DOWNSTREAM (Market)</text>

        <!-- Vertical Stages -->
        <rect x="24" y="44" width="96" height="44" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="72" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Producer</text>
        <text x="72" y="78" text-anchor="middle" fill="var(--ink-muted)" font-size="10">(e.g. Dairy Farm)</text>

        <line x1="120" y1="66" x2="148" y2="66" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="148,66 140,62 140,70" fill="var(--ink-muted)"/>

        <rect x="150" y="44" width="104" height="44" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="202" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Processor</text>
        <text x="202" y="78" text-anchor="middle" fill="var(--ink-muted)" font-size="10">(e.g. Glanbia/ABP)</text>

        <line x1="254" y1="66" x2="282" y2="66" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="282,66 274,62 274,70" fill="var(--ink-muted)"/>

        <rect x="284" y="44" width="108" height="44" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="338" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Distributor</text>
        <text x="338" y="78" text-anchor="middle" fill="var(--ink-muted)" font-size="10">(Musgrave / RDC)</text>

        <line x1="392" y1="66" x2="420" y2="66" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="420,66 412,62 412,70" fill="var(--ink-muted)"/>

        <rect x="422" y="44" width="114" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="479" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Retail / Foodsvc</text>
        <text x="479" y="78" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600">Horizontal Split &darr;</text>

        <line x1="536" y1="66" x2="564" y2="66" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="564,66 556,62 556,70" fill="var(--ink-muted)"/>

        <rect x="566" y="44" width="92" height="44" rx="7" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="612" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Consumer</text>
        <text x="612" y="78" text-anchor="middle" fill="var(--ink-muted)" font-size="10">(End User)</text>

        <!-- Horizontal Elements Bracket -->
        <line x1="479" y1="88" x2="479" y2="112" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="330" y1="112" x2="624" y2="112" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="330" y1="112" x2="330" y2="122" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="624" y1="112" x2="624" y2="122" stroke="var(--accent)" stroke-width="1.5"/>

        <rect x="266" y="122" width="184" height="58" rx="7" fill="var(--surface-soft)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="358" y="140" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Grocery (Consumed at Home)</text>
        <text x="358" y="155" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Supermarkets (Dunnes, Tesco)</text>
        <text x="358" y="169" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Convenience (Centra) &middot; Discounters</text>

        <rect x="466" y="122" width="192" height="58" rx="7" fill="var(--surface-soft)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="562" y="140" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Foodservice (Out of Home)</text>
        <text x="562" y="155" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Full-Service Restaurants &middot; Hotels</text>
        <text x="562" y="169" text-anchor="middle" fill="var(--ink-muted)" font-size="10">QSR (McDonald's) &middot; Cafes &middot; Catering</text>

        <!-- Reverse Supply Chain / Circular Economy Arrow -->
        <path d="M 612 88 L 612 204 L 72 204 L 72 94" fill="none" stroke="var(--warm)" stroke-width="1.6" stroke-dasharray="5 3"/>
        <polygon points="72,91 67,100 77,100" fill="var(--warm)"/>
        <rect x="146" y="192" width="392" height="24" rx="12" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1"/>
        <text x="342" y="208" text-anchor="middle" fill="var(--ink)" font-size="10.2" font-weight="600">Reverse / Circular Flow: Reuse (Tosca), DRS Recycle, FoodCloud</text>
      </svg>
    </figure>`,

  intermediaryContacts: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1 min</span>
        <span class="fe-diagram-cap">Intermediary Contact Efficiency: 4 &times; 4 = 16 Links vs 4 + 4 = 8 Links</span>
      </div>
      <svg viewBox="0 0 680 185" class="fe-svg" role="img" aria-label="Comparison showing 4 manufacturers and 4 retailers requiring 16 direct links without an intermediary versus 8 links with 1 intermediary">
        <!-- Left side: 4x4 = 16 -->
        <text x="155" y="20" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Without Intermediary: 4 &times; 4 = 16 Contacts</text>
        <text x="64" y="38" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4 Producers</text>
        <text x="246" y="38" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4 Retailers</text>

        <!-- 16 crossing lines -->
        <g stroke="var(--err)" stroke-opacity="0.45" stroke-width="1.2">
          <line x1="88" y1="58" x2="222" y2="58"/><line x1="88" y1="58" x2="222" y2="92"/><line x1="88" y1="58" x2="222" y2="126"/><line x1="88" y1="58" x2="222" y2="160"/>
          <line x1="88" y1="92" x2="222" y2="58"/><line x1="88" y1="92" x2="222" y2="92"/><line x1="88" y1="92" x2="222" y2="126"/><line x1="88" y1="92" x2="222" y2="160"/>
          <line x1="88" y1="126" x2="222" y2="58"/><line x1="88" y1="126" x2="222" y2="92"/><line x1="88" y1="126" x2="222" y2="126"/><line x1="88" y1="126" x2="222" y2="160"/>
          <line x1="88" y1="160" x2="222" y2="58"/><line x1="88" y1="160" x2="222" y2="92"/><line x1="88" y1="160" x2="222" y2="126"/><line x1="88" y1="160" x2="222" y2="160"/>
        </g>
        <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4">
          <rect x="40" y="46" width="48" height="24" rx="4"/><rect x="40" y="80" width="48" height="24" rx="4"/><rect x="40" y="114" width="48" height="24" rx="4"/><rect x="40" y="148" width="48" height="24" rx="4"/>
          <rect x="222" y="46" width="48" height="24" rx="4"/><rect x="222" y="80" width="48" height="24" rx="4"/><rect x="222" y="114" width="48" height="24" rx="4"/><rect x="222" y="148" width="48" height="24" rx="4"/>
        </g>
        <g fill="var(--ink)" font-size="10" font-weight="600" text-anchor="middle">
          <text x="64" y="62">M1</text><text x="64" y="96">M2</text><text x="64" y="130">M3</text><text x="64" y="164">M4</text>
          <text x="246" y="62">R1</text><text x="246" y="96">R2</text><text x="246" y="130">R3</text><text x="246" y="164">R4</text>
        </g>

        <!-- Divider -->
        <line x1="330" y1="18" x2="330" y2="174" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>

        <!-- Right side: 4+4 = 8 -->
        <text x="508" y="20" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700">With 1 Intermediary: 4 + 4 = 8 Contacts</text>
        <text x="386" y="38" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4 Producers</text>
        <text x="626" y="38" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4 Retailers</text>

        <g stroke="var(--accent)" stroke-width="1.6">
          <line x1="410" y1="58" x2="462" y2="96"/><line x1="410" y1="92" x2="462" y2="104"/><line x1="410" y1="126" x2="462" y2="114"/><line x1="410" y1="160" x2="462" y2="122"/>
          <line x1="550" y1="96" x2="602" y2="58"/><line x1="550" y1="104" x2="602" y2="92"/><line x1="550" y1="114" x2="602" y2="126"/><line x1="550" y1="122" x2="602" y2="160"/>
        </g>
        <rect x="462" y="80" width="88" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.7"/>
        <text x="506" y="104" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Intermediary</text>
        <text x="506" y="120" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="600">(e.g. Musgrave)</text>

        <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4">
          <rect x="362" y="46" width="48" height="24" rx="4"/><rect x="362" y="80" width="48" height="24" rx="4"/><rect x="362" y="114" width="48" height="24" rx="4"/><rect x="362" y="148" width="48" height="24" rx="4"/>
          <rect x="602" y="46" width="48" height="24" rx="4"/><rect x="602" y="80" width="48" height="24" rx="4"/><rect x="602" y="114" width="48" height="24" rx="4"/><rect x="602" y="148" width="48" height="24" rx="4"/>
        </g>
        <g fill="var(--ink)" font-size="10" font-weight="600" text-anchor="middle">
          <text x="386" y="62">M1</text><text x="386" y="96">M2</text><text x="386" y="130">M3</text><text x="386" y="164">M4</text>
          <text x="626" y="62">R1</text><text x="626" y="96">R2</text><text x="626" y="130">R3</text><text x="626" y="164">R4</text>
        </g>
      </svg>
    </figure>`,

  centralisedCrossDocking: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Centralised Distribution: RDC Cross-Docking + EPOS Information Loop</span>
      </div>
      <svg viewBox="0 0 680 225" class="fe-svg" role="img" aria-label="Diagram of Centralised Distribution showing single-product supplier pallets entering an RDC for cross-docking into mixed pallets for retail stores, with integrated EPOS sales data flowing back">
        <!-- Suppliers -->
        <text x="86" y="20" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Full Single-SKU Pallets</text>
        <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4">
          <rect x="26" y="32" width="120" height="28" rx="6"/>
          <rect x="26" y="70" width="120" height="28" rx="6"/>
          <rect x="26" y="108" width="120" height="28" rx="6"/>
          <rect x="26" y="146" width="120" height="28" rx="6"/>
        </g>
        <g fill="var(--ink)" font-size="11" font-weight="600" text-anchor="middle">
          <text x="86" y="50">Supplier A (Dairy)</text>
          <text x="86" y="88">Supplier B (Meat)</text>
          <text x="86" y="126">Supplier C (Bakery)</text>
          <text x="86" y="164">Supplier D (Produce)</text>
        </g>

        <!-- Arrows into RDC -->
        <g stroke="var(--ink-muted)" stroke-width="1.6">
          <line x1="146" y1="46" x2="226" y2="76"/>
          <line x1="146" y1="84" x2="226" y2="96"/>
          <line x1="146" y1="122" x2="226" y2="112"/>
          <line x1="146" y1="160" x2="226" y2="132"/>
        </g>

        <!-- Central RDC Box -->
        <rect x="228" y="42" width="214" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="335" y="68" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="700">Retailer RDC (e.g. ASDA / Tesco)</text>
        <rect x="244" y="80" width="182" height="44" rx="6" fill="var(--surface)" stroke="var(--accent-border)" stroke-width="1.2"/>
        <text x="335" y="99" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">CROSS-DOCKING / PICK BY LINE</text>
        <text x="335" y="114" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Pallet breaking, sorting &amp; assembly</text>
        <text x="335" y="146" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Low stockholding &middot; Multi-temp trucks</text>

        <!-- Arrows out to Stores -->
        <g stroke="var(--accent)" stroke-width="1.7">
          <line x1="442" y1="76" x2="520" y2="46"/>
          <line x1="442" y1="96" x2="520" y2="84"/>
          <line x1="442" y1="112" x2="520" y2="122"/>
          <line x1="442" y1="132" x2="520" y2="160"/>
        </g>

        <!-- Stores -->
        <text x="588" y="20" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Mixed Pallets (A+B+C+D)</text>
        <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4">
          <rect x="522" y="32" width="132" height="28" rx="6"/>
          <rect x="522" y="70" width="132" height="28" rx="6"/>
          <rect x="522" y="108" width="132" height="28" rx="6"/>
          <rect x="522" y="146" width="132" height="28" rx="6"/>
        </g>
        <g fill="var(--ink)" font-size="11" font-weight="600" text-anchor="middle">
          <text x="588" y="50">Store 1 (Daily Full Load)</text>
          <text x="588" y="88">Store 2 (Daily Full Load)</text>
          <text x="588" y="126">Store 3 (Daily Full Load)</text>
          <text x="588" y="164">Store 4 (Daily Full Load)</text>
        </g>

        <!-- EPOS Feedback Loop + Backhaul -->
        <path d="M 588 174 L 588 205 L 86 205 L 86 178" fill="none" stroke="var(--warm)" stroke-width="1.7"/>
        <polygon points="86,174 81,183 91,183" fill="var(--warm)"/>
        <line x1="335" y1="205" x2="335" y2="168" stroke="var(--warm)" stroke-width="1.7"/>
        <polygon points="335,164 330,173 340,173" fill="var(--warm)"/>
        <rect x="130" y="193" width="430" height="22" rx="11" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1"/>
        <text x="345" y="208" text-anchor="middle" fill="var(--ink)" font-size="10.2" font-weight="600">Integrated EPOS Sales-Based Ordering + Backhaul (Tosca Crates / Cardboard)</text>
      </svg>
    </figure>`,

  valueAddedChain: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">Derived Demand &amp; B2B Value Creation Chain (Beef 20% Markup Example)</span>
      </div>
      <svg viewBox="0 0 680 148" class="fe-svg" role="img" aria-label="Chain showing Farmer, Processor, Distributor, Retailer, and Consumer with Seller-Buyer value exchange and 20% value added per stage">
        <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4">
          <rect x="16" y="22" width="112" height="58" rx="7"/>
          <rect x="150" y="22" width="112" height="58" rx="7"/>
          <rect x="284" y="22" width="112" height="58" rx="7"/>
          <rect x="418" y="22" width="112" height="58" rx="7"/>
          <rect x="552" y="22" width="112" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)"/>
        </g>
        <g text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">
          <text x="72" y="42">Farmer</text>
          <text x="206" y="42">Processor</text>
          <text x="340" y="42">Distributor</text>
          <text x="474" y="42">Retailer</text>
          <text x="608" y="42">Consumer</text>
        </g>
        <g text-anchor="middle" fill="var(--ink-muted)" font-size="10">
          <text x="72" y="59">Rev: &euro;100</text><text x="72" y="72">Val Add: &euro;100</text>
          <text x="206" y="59">Rev: &euro;120</text><text x="206" y="72">+&euro;20 (20%)</text>
          <text x="340" y="59">Rev: &euro;144</text><text x="340" y="72">+&euro;24 (20%)</text>
          <text x="474" y="59">Rev: &euro;172.80</text><text x="474" y="72">+&euro;28.80</text>
          <text x="608" y="59">Pays &euro;172.80</text><text x="608" y="72" fill="var(--accent)" font-weight="600">Judges Value</text>
        </g>
        <g stroke="var(--accent)" stroke-width="1.6">
          <line x1="128" y1="51" x2="148" y2="51"/><line x1="262" y1="51" x2="282" y2="51"/>
          <line x1="396" y1="51" x2="416" y2="51"/><line x1="530" y1="51" x2="550" y2="51"/>
        </g>
        <path d="M 608 86 L 608 118 L 72 118 L 72 86" fill="none" stroke="var(--warm)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="72,82 67,91 77,91" fill="var(--warm)"/>
        <rect x="146" y="106" width="388" height="22" rx="11" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1"/>
        <text x="340" y="121" text-anchor="middle" fill="var(--ink)" font-size="10.2" font-weight="600">Derived Demand Mediated Upstream &middot; Total Txns = &euro;536.80 (Mostly B2B!)</text>
      </svg>
    </figure>`,

  tceContinuum: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">TCE Governance Continuum (Discriminating Alignment) &amp; Opportunism Controls</span>
      </div>
      <svg viewBox="0 0 680 175" class="fe-svg" role="img" aria-label="Transaction Cost Economics governance continuum from Market (Buy) to Relational Contracting (Collaborate, M&S and Northern Foods) to Hierarchy (Make, Tesco RDC)">
        <!-- Top gradient-like continuum bar -->
        <line x1="48" y1="28" x2="632" y2="28" stroke="var(--accent)" stroke-width="2.5"/>
        <polygon points="636,28 625,22 625,34" fill="var(--accent)"/>
        <text x="48" y="18" fill="var(--ink-muted)" font-size="10.5" font-weight="700">LOW Transaction Costs / Simple Specs</text>
        <text x="425" y="18" fill="var(--ink-muted)" font-size="10.5" font-weight="700">HIGH Complexity &amp; Specific Investments</text>

        <!-- 3 Governance Boxes -->
        <rect x="18" y="44" width="198" height="114" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="117" y="66" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">1. Market (&ldquo;BUY&rdquo;)</text>
        <text x="117" y="84" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Once-off, price-driven</text>
        <text x="117" y="100" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">e.g. Standard Cheddar /</text>
        <text x="117" y="114" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Sainsbury GNX Auctions</text>
        <text x="117" y="142" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600">High Incentive Intensity</text>

        <rect x="234" y="44" width="212" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="340" y="66" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">2. Relational (&ldquo;COLLABORATE&rdquo;)</text>
        <text x="340" y="84" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="600">M&amp;S &harr; Northern Foods</text>
        <text x="340" y="100" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Dedicated Plants &middot; Mutual Lock-in</text>
        <text x="340" y="116" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4 Controls (Wathne &amp; Heide):</text>
        <text x="340" y="132" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">Selection &middot; Monitoring &middot; Incentives</text>
        <text x="340" y="146" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">&amp; Socialisation</text>

        <rect x="464" y="44" width="198" height="114" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="563" y="66" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">3. Hierarchy (&ldquo;MAKE&rdquo;)</text>
        <text x="563" y="84" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Vertical Integration</text>
        <text x="563" y="100" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">e.g. Tesco owning buying,</text>
        <text x="563" y="114" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">RDC distribution &amp; retail</text>
        <text x="563" y="142" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600">High Co-ordinated Control</text>
      </svg>
    </figure>`,

  shelfMerchandising: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">Retail Fixture: Eye Level, Vertical Signpost Block &amp; Horizontal PLB Quality Halo</span>
      </div>
      <svg viewBox="0 0 680 180" class="fe-svg" role="img" aria-label="Supermarket shelf fixture illustrating eye-level buy zone, central vertical signpost brand Dolmio, horizontal adjacent private label Simply Better, and lower shelf budget tier">
        <!-- Fixture frame -->
        <rect x="130" y="16" width="420" height="148" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <!-- Shelves -->
        <line x1="130" y1="52" x2="550" y2="52" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="130" y1="96" x2="550" y2="96" stroke="var(--accent)" stroke-width="2"/>
        <line x1="130" y1="132" x2="550" y2="132" stroke="var(--border-strong)" stroke-width="1.2"/>

        <!-- Eye Level Band Highlight -->
        <rect x="132" y="53" width="416" height="42" fill="var(--accent-soft)" opacity="0.55"/>
        <text x="16" y="78" fill="var(--accent)" font-size="11" font-weight="700">EYE LEVEL &rarr;</text>
        <text x="16" y="91" fill="var(--ink-muted)" font-size="9.5">(Buy Level)</text>

        <!-- Central Vertical Signpost Block -->
        <rect x="285" y="22" width="110" height="136" rx="5" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.6"/>
        <text x="340" y="41" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">SIGNPOST</text>
        <text x="340" y="72" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Dolmio</text>
        <text x="340" y="86" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">(Vertically Blocked)</text>
        <text x="340" y="116" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">70% first fixate</text>
        <text x="340" y="148" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">Central Anchor</text>

        <!-- Horizontal Adjacent Premium PLB -->
        <rect x="405" y="58" width="134" height="32" rx="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="472" y="73" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">Simply Better (PLB)</text>
        <text x="472" y="85" text-anchor="middle" fill="var(--ink-muted)" font-size="9">Horizontal = Quality Halo</text>

        <!-- Left Adjacent Complement / Rival -->
        <rect x="142" y="58" width="132" height="32" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="208" y="73" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="600">Ballymaloe / Rival</text>
        <text x="208" y="85" text-anchor="middle" fill="var(--ink-muted)" font-size="9">High Visibility Zone</text>

        <!-- Bottom Shelf -->
        <text x="208" y="151" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">Value / Entry Tier (Low Margin)</text>
        <text x="472" y="151" text-anchor="middle" fill="var(--err)" font-size="9.5">Below Signpost = Lower Quality Cue</text>

        <!-- Right-side Disruptor / Clip Strip -->
        <rect x="562" y="42" width="102" height="86" rx="6" fill="var(--surface-soft)" stroke="var(--border-strong)" stroke-dasharray="4 2"/>
        <text x="613" y="64" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Disruptor /</text>
        <text x="613" y="78" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Complement</text>
        <text x="613" y="96" text-anchor="middle" fill="var(--ink-muted)" font-size="9">Clip strip /</text>
        <text x="613" y="109" text-anchor="middle" fill="var(--ink-muted)" font-size="9">Spider well</text>
        <text x="613" y="122" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600">(Buy A &amp; B)</text>
      </svg>
    </figure>`
};

window.FE1200_TUTORIALS = [
  /* ========================================================================
     CORE TUTORIAL 1A — MARKETING CHANNELS & INTERMEDIARIES (WINTER 2024 Q1)
     ======================================================================== */
  {
    id: "tut-1a",
    group: "core",
    shortLabel: "Tutorial 1 · Channels & Intermediaries",
    sourceBadge: "Tutorial 1 (a–d, f, g)",
    pastPaperBadge: "Exact Match: Winter 2024 Q1",
    title: "Marketing Channels, Why They Exist & Role of Intermediaries",
    questionParts: [
      {
        label: "Part (a)",
        marks: "40% of Marks",
        mins: 17,
        text: "Define and illustrate a “marketing channel” (showing vertical and horizontal elements) and explain why marketing channels exist."
      },
      {
        label: "Part (b)",
        marks: "60% of Marks",
        mins: 24,
        text: "Explain the contribution of intermediaries to the effective workings and evolution of the marketing channel. Support your answer with examples."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~760 words + 2 quick sketches",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 40%", mins: 17, kind: "primary" },
        { label: "Part (b) · 60%", mins: 24, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Cite Stern, El-Ansary & Coughlan (1996) for marketing channel and contrast briefly with Christopher's (1998) supply chain.",
      "Sketch the vertical (Producer → Processor → Distributor → Retailer → Consumer + Reverse circular flow) and horizontal (Grocery vs Foodservice) food channel.",
      "Explain Keynes (1936) and the 3 production–consumption gaps: Time (forecast, inventory/finance, risk), Space (transport), and Assortment Bundle.",
      "Sketch the 4×4 = 16 vs 4+4 = 8 contact-efficiency diagram and state 'cost is not a function of the number of intermediaries'.",
      "Cover all 4 intermediary contributions: division of labour, routinisation, reduced search costs, and the 4 sorting processes (Sorting, Accumulation, Allocating, Assorting).",
      "Illustrate channel evolution using Centrally Prepared Meat (CPM), beef channel shifts, and Irish examples (Musgrave/SuperValu vs Tesco, Largo/Keogh's)."
    ],
    answerSections: [
      {
        heading: "Part (a) — Defining, Illustrating & Explaining Why Marketing Channels Exist",
        meta: "40% of Marks · Write in ~17 mins (~330 words + 2-min sketch)",
        diagramKey: "channelVerticalHorizontal",
        blocks: [
          {
            subhead: "Definition & Distinction from Supply Chains",
            text: "A marketing channel is defined by Stern, El-Ansary and Coughlan (1996) as a “system of relationships that exists among institutions involved in the process of buying and selling — a set of interdependent organisations involved in the process of making a product or service available for consumption or use.” While Christopher (1998) defines a supply chain as the upstream and downstream network of processes creating physical value efficiently, marketing channel strategy focuses specifically on the target customer (e.g., grocery versus foodservice) and the buying-and-selling relationships required to reach that market. Because food demand is a derived demand, a producer’s sales depend on creating value for its immediate B2B channel customer as well as the final consumer."
          },
          {
            subhead: "Illustration: Vertical, Horizontal & Circular Structure",
            text: "As sketched above, a food marketing channel has both a vertical structure (upstream farm producers → processors → distributors/wholesalers → retailers → final consumers) and a horizontal structure representing competing formats at the retail interface — notably Grocery (food prepared at home: supermarkets like Dunnes/Tesco, convenience stores like Centra, discounters like Aldi/Lidl, and farmers’ markets) versus Foodservice (food prepared and consumed out-of-home: full-service restaurants, QSRs like McDonald’s, cafes, and catering). Modern sustainable channels also incorporate a reverse supply chain (circular economy), returning reusable crates, DRS bottles, and surplus food (e.g., FoodCloud) upstream instead of sending waste linearly to the dump."
          },
          {
            subhead: "Why Marketing Channels Exist (The Production–Consumption Gap)",
            text: "As J.M. Keynes (1936) noted, “consumption is the sole end of all economic activity.” Marketing channels exist to bridge the production–consumption gap across three fundamental discrepancies:"
          },
          {
            type: "bullets",
            items: [
              "Time: Production occurs before consumption (often months ahead in seasonal agriculture). Bridging time requires demand forecasting (shorter horizons carry lower uncertainty), holding inventory, financing working capital, and absorbing risk.",
              "Space: Food production is typically centralised or imported, whereas consumers are geographically dispersed. Channels organise physical distribution and cold-chain transport from Point A to Point B.",
              "The Assortment Bundle: Producers specialise in large quantities of similar products to achieve economies of scale (e.g., a dairy producing millions of identical butter packs), whereas consumers buy small quantities of a wide variety of products during a single shopping trip."
            ]
          }
        ]
      },
      {
        heading: "Part (b) — Contribution of Intermediaries to Channel Efficiency & Evolution",
        meta: "60% of Marks · Write in ~24 mins (~425 words + 1-min sketch)",
        diagramKey: "intermediaryContacts",
        blocks: [
          {
            subhead: "Justifying Inclusion: Efficiency Over Number of Middlemen",
            text: "A core principle of food marketing channels is that cost is not a function of the number of intermediaries. An intermediary (wholesaler, distributor, RDC, or retailer) only survives in a channel if it justifies its inclusion by creating value (‘gets’ exceeding ‘gives’) or enhancing efficiency. Intermediaries improve channel functioning in four major ways:"
          },
          {
            type: "bullets",
            items: [
              "Reducing Exchange Contacts & Search Costs: As illustrated above, 4 food manufacturers supplying 4 retailers directly require 4 × 4 = 16 separate trading, delivery, and invoicing relationships. Introducing 1 central intermediary (e.g., Musgrave supplying SuperValu/Centra stores) cuts contacts in half to 4 + 4 = 8, slashing search and transaction costs.",
              "Routinisation of Transactions: Intermediaries standardise ordering formats (EDI/EPOS), delivery windows, pallet specs, and invoicing so terms do not have to be renegotiated on every order.",
              "Division of Labour & Specialisation: Intermediaries allow producers to focus on core manufacturing while distributors and retailers specialise in logistics, merchandising, and shopper access. For example, brand owners like Largo Foods/Intersnack (Tayto) or contract-manufactured brands separate production from branding and distribution, whereas Tesco vertically integrates buying, distribution, and retailing.",
              "The Four Sorting Processes: Intermediaries resolve the assortment bundle via (1) Sorting (grading heterogeneous farm produce into uniform quality tiers), (2) Accumulation (aggregating output from many small farms into commercial volumes), (3) Allocating (breaking bulk pallets into store-sized lots, e.g., cross-docking), and (4) Assorting (assembling thousands of SKUs onto supermarket shelves so shoppers make one-stop trips)."
            ]
          },
          {
            subhead: "Intermediaries & Channel Evolution (Driving Forces & Examples)",
            text: "Food marketing channels are not static; they continuously evolve under four driving forces: competitive forces, changing consumer requirements (convenience), technology, and regulation. As channels evolve, some intermediaries emerge while others are bypassed or removed."
          },
          {
            text: "A classic food example is the evolution of the beef marketing channel and the rise of Centrally Prepared Meat (CPM). Traditionally, beef flowed from farmer → livestock auction mart → abattoir → wholesaler → in-store retail butcher → consumer. Driven by consumer demand for convenience, exact lot size, and upfront price transparency — alongside retailer pressure to cut in-store labour and floor-space costs — specialised central meat packers emerged. By applying factory division of labour, CPM boosted meat-cutting productivity and replaced many in-store butchers, while direct farm-to-abattoir linkages simultaneously bypassed auction marts and wholesalers (creating competing co-existing beef channels)."
          },
          {
            text: "Similarly, technology (EPOS scanning, online click-and-collect, and Regional Distribution Centres) enabled multiples like Tesco and Dunnes to bypass traditional local wholesalers, while specialist distributors like Sysco (formerly Pallas) and Richmond emerged to serve fragmented foodservice and emergent Irish brands. Ultimately, intermediaries continually reshape food channels wherever they deliver superior convenience, assortment, and lower total system cost."
          }
        ]
      }
    ],
    examinerRubric: [
      "Always give food-related examples in your diagrams (Dairy Farm → Glanbia → Musgrave → SuperValu/Centra → Consumer), as explicitly noted in your class reminders!",
      "Sketch BOTH diagrams cleanly with a ruler/pen in under 3 minutes total — 'illustrate' carries explicit marks in Q1a.",
      "Do not forget all four Sorting Processes (Sorting, Accumulation, Allocating, Assorting) — many students only mention bulk-breaking.",
      "Watch your 17m / 24m split: Part (b) carries 60% of the marks, so keep Part (a) tight and punchy so you don't rush channel evolution and CPM!"
    ]
  },

  /* ========================================================================
     CORE TUTORIAL 1B — CENTRALISED VS DECENTRALISED DISTRIBUTION (WINTER 2025 Q1)
     ======================================================================== */
  {
    id: "tut-1b",
    group: "core",
    shortLabel: "Tutorial 1e · Central Distribution",
    sourceBadge: "Tutorial 1 (d & e)",
    pastPaperBadge: "Exact Match: Winter 2025 Q1",
    title: "Marketing Channels & Centralised vs Decentralised Distribution",
    questionParts: [
      {
        label: "Part (a)",
        marks: "40% of Marks",
        mins: 17,
        text: "Define and illustrate a “marketing channel” and explain why marketing channels exist."
      },
      {
        label: "Part (b)",
        marks: "60% of Marks",
        mins: 24,
        text: "Illustrate and explain how central distribution works to bring efficiencies to the grocery supply chain when compared to decentralised distribution."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~625 words + 2 sketches",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 40%", mins: 17, kind: "primary" },
        { label: "Part (b) · 60%", mins: 24, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Part (a): Stern, El-Ansary & Coughlan (1996) definition + vertical/horizontal food diagram + Keynes (1936) Time, Space, and Assortment Bundle gaps.",
      "Sketch Decentralised (multi-drop store deliveries + fragmented info flow) vs Centralised RDC Cross-Docking (single pallets A–D in → mixed pallets out to Stores 1–5 + integrated EPOS loop).",
      "Contrast Decentralised weaknesses: infrequent large deliveries, high backroom stock, 'flush-out' promotions, partial truck loads, temperature abuse, fragmented information.",
      "Explain Centralised mechanics: EPOS sales-based ordering, Cross-Docking, Pick by Line (for fresh food), multi-temperature full trucks, and backhaul.",
      "Conclude with the concrete efficiency gains (lower inventory/spoilage, faster shelf turn, freed retail selling space, transport utilisation) plus a brief nod to single-node vulnerability."
    ],
    answerSections: [
      {
        heading: "Part (a) — Defining, Illustrating & Explaining Why Marketing Channels Exist",
        meta: "40% of Marks · Write in ~17 mins (~185 words + 1.5-min sketch)",
        diagramKey: "channelVerticalHorizontal",
        blocks: [
          {
            subhead: "Definition & Illustration",
            text: "Stern, El-Ansary and Coughlan (1996) define a marketing channel as a “system of relationships that exists among institutions involved in the process of buying and selling — a set of interdependent organisations involved in making a product or service available for consumption or use.” Distinct from a supply chain’s emphasis on physical logistics efficiency (Christopher, 1998), marketing channel strategy focuses on reaching the target customer. Vertically, a food channel connects producers (farms), processors, distributors, retailers, and final consumers — increasingly with a reverse circular flow for reusable packaging and surplus redistribution. Horizontally, it splits into competing Grocery (supermarkets, discounters, convenience) and Foodservice (restaurants, QSRs, cafes) outlets."
          },
          {
            subhead: "Why Channels Exist",
            text: "Following Keynes’s (1936) observation that consumption is the sole end of all economic activity, marketing channels exist to bridge three core production–consumption gaps:"
          },
          {
            type: "bullets",
            items: [
              "Time: Production precedes consumption, creating needs for demand forecasting, inventory financing, and risk management.",
              "Space: Centralised or imported food production is physically separated from dispersed households, requiring organised transport and cold-chain distribution.",
              "Assortment Bundle: Producers gain scale by making large volumes of identical products, whereas shoppers demand small quantities of a wide assortment in one visit."
            ]
          }
        ]
      },
      {
        heading: "Part (b) — How Centralised Distribution Brings Efficiencies vs Decentralised Distribution",
        meta: "60% of Marks · Write in ~24 mins (~440 words + 2-min sketch)",
        diagramKey: "centralisedCrossDocking",
        blocks: [
          {
            subhead: "Limitations of Traditional Decentralised Distribution",
            text: "Under traditional decentralised distribution, manufacturers delivered directly from their factories or national/local warehouses straight to individual retail outlets. This created severe structural inefficiencies: deliveries were infrequent and relatively large, forcing stores to maintain huge backroom stockholdings (tying up working capital and valuable selling space). Information flow was fragmented — before EPOS scanning, Head Office could not see true consumer demand and relied on store orders that managers distorted (e.g., over-ordering discounted promotional stock to resell post-promotion). Unsold overstock then had to be ‘flushed out’ through costly markdowns, while multi-drop part-loaded vans caused poor vehicle utilisation, back-door congestion, and a high risk of temperature abuse for chilled foods."
          },
          {
            subhead: "How Centralised Distribution Works (RDC, EPOS & Cross-Docking)",
            text: "Enabled by EPOS checkout scanning and integrated IT (pioneered by Walmart and UK/Irish multiples like ASDA, Tesco, Dunnes, and Musgrave), centralised distribution places a retailer-controlled Regional Distribution Centre (RDC) between suppliers and stores. As illustrated above, Suppliers A, B, C, and D deliver full, single-product pallets to one central RDC rather than hundreds of stores. Inside the RDC, goods undergo Cross-Docking — immediate pallet breaking, sorting, and reassembly into mixed store-specific pallets — or Pick by Line for perishable chilled produce (where incoming pallets are distributed straight across store lanes without rack storage). Daily sales-based orders triggered automatically by EPOS scanning flow directly to the RDC and upstream suppliers."
          },
          {
            subhead: "Five Core Efficiencies Created in the Grocery Supply Chain",
            type: "bullets",
            items: [
              "Transport & Fleet Utilisation: Remember that a truck only earns money when moving and full. Suppliers send consolidated full loads to one RDC instead of hundreds of partial store drops, while retailers dispatch full, compartmented multi-temperature vehicles (ambient, chilled, frozen) on optimised daily store routes — plus profitable backhaul of reusable crates or supplier pickups.",
              "Lower Store Stockholding & Better Use of Space: Inventory is held centrally (or flows straight through via cross-docking) rather than sitting in hundreds of store backrooms, allowing retailers to convert storage areas into revenue-generating selling space.",
              "Freshness, Faster Product Movement & Lower Waste: Frequent daily mixed deliveries shorten lead times, prevent temperature abuse, extend consumer shelf life on fresh goods, and eliminate ‘flush-out’ promotional waste.",
              "Greater Assortment Variety & Responsiveness: Because each store receives mixed pallets calibrated to live EPOS demand, supermarkets can stock a much wider variety of SKUs without running out of space or suffering stockouts.",
              "Routinised Administration & Lower Contact Costs: Consolidating deliveries to a single hub simplifies receiving bays, quality inspection, and electronic invoicing (reducing the 4×4 = 16 drop complexity to 4+4 = 8)."
            ]
          },
          {
            subhead: "Brief Critical Note (Resilience)",
            text: "Despite these major efficiencies, centralised networks carry a structural vulnerability: because all stores rely on a single RDC hub, any IT failure, strike, or severe weather disruption at the depot immediately threatens stock availability across the entire store network."
          }
        ]
      }
    ],
    examinerRubric: [
      "Winter 2025 Q1 explicitly asked to compare centralised vs decentralised distribution — dedicate a crisp opening paragraph to decentralised flaws ('flush-out', fragmented info, temperature abuse, partial loads) before explaining the RDC!",
      "Always name BOTH Cross-Docking AND Pick by Line, and link them explicitly to EPOS sales-based ordering.",
      "Including the brief 2-line resilience caveat (single-node failure from your handwritten notes!) shows balanced 1H1 critical thinking."
    ]
  },

  /* ========================================================================
     CORE TUTORIAL 2 — VALUE & THE SIX UTILITIES
     ======================================================================== */
  {
    id: "tut-2",
    group: "core",
    shortLabel: "Tutorial 2 · Value & 6 Utilities",
    sourceBadge: "Tutorial 2 (All Variations)",
    pastPaperBadge: "High-Yield Exam Pillar",
    title: "Perceived Value & How the Six Utilities Create Value (Consumer & B2B)",
    questionParts: [
      {
        label: "Full Question",
        marks: "100% (45 mins)",
        mins: 41,
        text: "Define and explain the concept of “value” based on material discussed in class. List the 6 utilities and explain how each helps underpin value creation for both consumers and customers alike. Support your answer with food-related examples."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~675 words + 1 quick sketch",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Define Value & Derived Demand", mins: 11, kind: "primary" },
        { label: "All 6 Utilities (Consumer + B2B)", mins: 30, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Quote Zeithaml (1998): perceived value = overall assessment of utility based on 'gets' (benefits) vs 'gives' (money, time, mental effort).",
      "Explain that value is always determined by the customer, and distinguish B2B Customers (retailers/distributors) from final Consumers (derived demand + beef 20% markup chain).",
      "State the core utility maxim: 'What I want, how I want it, where I want it, when I want it, in the right quantity, with the right information, so I can buy it easily.'",
      "Explain all 6 utilities — Form, Place, Time, Lot Size, Information, Possession — giving BOTH a consumer food example AND a B2B retail customer example for EVERY single one!"
    ],
    answerSections: [
      {
        heading: "Section 1 — Defining Value & The B2B / Consumer Perspective",
        meta: "~11 mins (~195 words + 1.5-min sketch)",
        diagramKey: "valueAddedChain",
        blocks: [
          {
            subhead: "Perceived Value (‘Gets’ vs ‘Gives’)",
            text: "Based on Zeithaml (1998), perceived value is defined as “the consumer’s overall assessment of the utility of a product based on perceptions of what is received and what is given.” In practical terms, customers weigh the ‘gets’ (product quality, enjoyment, convenience, reliability) against the ‘gives’ (monetary price, time spent shopping, physical and mental effort). Crucially, value is always subjective and determined by the buyer — never unilaterally declared by the producer."
          },
          {
            subhead: "Creating Value for BOTH Customers (B2B) and Consumers (B2C)",
            text: "In food marketing channels, business-to-business (B2B) exchange accounts for the majority of total transaction volume (for example, in the beef value chain shown above, a 20% markup at processor, distributor, and retailer stages produces €172.80 in total value added across €536.80 of transactions). Because a food producer’s demand is a derived demand mediated through channel gatekeepers, knowing that final consumers like a product is insufficient: every upstream seller must create perceived value for its immediate B2B customer (e.g., Tesco, Aldi, or Musgrave), who in turn creates value for the final shopper. Marketing channels accomplish this by combining six distinct types of utility: delivering the right product, in the right form, place, time, and quantity, with the right information, so it can be acquired easily."
          }
        ]
      },
      {
        heading: "Section 2 — How the Six Utilities Create Value (Consumer & B2B Examples)",
        meta: "~30 mins (~480 words · ~5 mins per utility)",
        blocks: [
          {
            subhead: "1. Form Utility (Physical Properties)",
            text: "Form utility relates to the value created by the physical properties, processing, and packaging of a food product. For the consumer, turning raw potatoes into washed, pre-sliced ready-to-cook wedges or centrally prepared pre-packed beef steaks saves preparation time and guarantees consistent quality. For the B2B retail customer (e.g., Aldi or Lidl), supplying those products in sturdy, tear-top shelf-ready cardboard trays reduces in-store shelf-stacking labour and transit damage."
          },
          {
            subhead: "2. Place Utility (Location of Receipt)",
            text: "Place utility is the value created by making the product available at the exact location where the buyer wants to receive it. For the consumer, buying a Glenilen Kefir pouch at a local campus Centra or via Tesco home delivery removes travel effort. For the B2B customer, place utility means delivering where the retailer’s logistics system requires — for instance, delivering consolidated pallets directly to Aldi’s Naas or Mitchelstown RDC rather than to individual high-street stores."
          },
          {
            subhead: "3. Time Utility (Temporal Availability)",
            text: "Time utility arises from delivering the product at the exact time it is needed: as emphasised in class, too early is no good (creating storage and spoilage costs), too late is no good (causing stockouts and lost sales), and on-time is expected. For the consumer, chilled ready meals being in stock at 18:00 after work or fresh strawberries arriving in summer creates time utility. For the B2B customer, arriving within a strict 30-minute RDC booking slot enables Pick-by-Line cross-docking so fresh goods hit store shelves before morning opening."
          },
          {
            subhead: "4. Lot Size Utility (Quantity Matched to Need)",
            text: "Lot size utility is created by providing the exact amount of product suited to the buyer’s consumption or storage capacity. For the consumer, single-serve cereal boxes or a 45g Tayto impulse bag serve a student or commuter far better than a family 12-pack (minimising food waste and cost). For the B2B customer, lot size varies starkly by retail format: a space-constrained urban Centra Hi-Convenience store values small 6-unit split cases of shampoo or sauces, whereas a high-volume SuperValu superstore requires full pallet loads."
          },
          {
            subhead: "5. Information Utility (Accompanying Knowledge & Data)",
            text: "Information utility is the value created by information accompanying the product or service, spanning both consumer and inter-firm layers. For the consumer, this includes firm-generated cues (Irish provenance, cooking instructions), regulation-generated data (nutritional panels, allergen/use-by dates), and consumer-generated reviews (positive reviews can even justify higher price points). For the B2B customer, inter-firm information — GS1 barcodes, QR/RFID tags, live delivery status tracking, product specifications, and EPOS inventory data — lowers ordering uncertainty and supports traceability."
          },
          {
            subhead: "6. Possession Utility (Ease of Acquisition & Ownership Transfer)",
            text: "Possession utility is created by making the physical and financial process of acquiring the product as frictionless as possible. For the consumer, contactless/Apple Pay checkouts, self-scanners, click-and-collect apps, and clear pricing minimise checkout ‘gives’. For the B2B customer, possession utility comes from streamlined electronic EDI invoicing, flexible credit terms (e.g., 30–60 day payment terms), simple ordering portals, and hassle-free returns/claims procedures."
          },
          {
            subhead: "Conclusion",
            text: "In summary, competitive success in food channels relies on aligning all six utilities simultaneously so that perceived ‘gets’ outweigh perceived ‘gives’ at every B2B and B2C handover along the chain."
          }
        ]
      }
    ],
    examinerRubric: [
      "The #1 mark-winner in Tutorial 2 is giving BOTH a consumer example AND a B2B customer (retailer/RDC) example under ALL SIX utilities!",
      "Don't miss Information Utility's 3 consumer sources (firm-generated, regulation-generated, consumer-generated) plus inter-firm B2B data (QR/RFID, delivery status, specs).",
      "Mention 'Too early — no good, Too late — no good, On-time is expected' under Time Utility — straight from Dr. Collins's slide!"
    ]
  },

  /* ========================================================================
     CORE TUTORIAL 3 — TCE, OPPORTUNISM & M&S CASE STUDY (2023, 2024 & 2025 Q4!)
     ======================================================================== */
  {
    id: "tut-3",
    group: "core",
    shortLabel: "Tutorial 3 · TCE & M&S Case",
    sourceBadge: "Tutorial 3 (a & b)",
    pastPaperBadge: "3/3 Years: 2023, 2024 & 2025 Q4!",
    title: "Transaction Cost Concepts, Specific Investments & M&S–Northern Foods",
    questionParts: [
      {
        label: "Part (a)",
        marks: "50% of Marks (10% each)",
        mins: 20,
        text: "Using examples from the grocery industry / M&S case study, explain the following concepts: (1) Bounded Rationality, (2) Information Symmetry / Asymmetry, (3) Adverse Selection, (4) Moral Hazard, (5) Specific Investments."
      },
      {
        label: "Part (b)",
        marks: "50% of Marks",
        mins: 21,
        text: "Using the M&S and Northern Foods case study discussed in class, explain the distinct benefits of specific investments for both parties, how they expose trading partners to moral hazard/risk, and outline the strategies employed to reduce these risks."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~780 words + 1 quick sketch",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 5 Concepts (4m each)", mins: 20, kind: "primary" },
        { label: "Part (b) · M&S Benefits, Risk & Controls", mins: 21, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Define all 5 concepts tightly (~4 mins each) WITH a grocery/M&S example for every single one.",
      "Under Information Symmetry: define symmetry (equal facts) AND asymmetry (seller knows material fact buyer doesn't — e.g. horsemeat / chilled ingredients) and why redressing it matters.",
      "Under Opportunism: distinguish Adverse Selection (pre-contractual failure to self-disclose) vs Moral Hazard (post-contractual failure to perform / cheating — Williamson 1985).",
      "Under Specific Investments: give the acid test ('value loss if customer leaves') AND state Specific ≠ Specialised!",
      "Part (b): Distinct benefits for M&S (differentiation, 600 new SKUs/yr, exclusive dedicated plants) AND Northern Foods (long-term demand certainty, board visibility, premium returns).",
      "Part (b): Mutual safeguarding risks (NF price hold-up vs M&S brand/spec/NPD expropriation) + why tight contracts fail (bounded rationality) + ALL 4 Wathne & Heide strategies (Selection, Monitoring, Incentives, Socialisation) mapped to M&S!"
    ],
    answerSections: [
      {
        heading: "Part (a) — Five Core Transaction Cost Economics (TCE) Concepts",
        meta: "50% of Marks · Write in ~20 mins (~4 mins & ~75 words per concept)",
        blocks: [
          {
            subhead: "1. Bounded Rationality",
            text: "Bounded rationality recognises that decision-makers are intendedly rational but constrained by limited cognitive capacity, time constraints, and incomplete or overloaded information. In the grocery industry, a retailer like M&S or Tesco cannot foresee every future raw-material price shock, food-safety threat, or consumer trend when signing a supplier deal. Consequently, it is impossible and prohibitively costly to draft a ‘complete’ legal contract covering every eventuality — leaving contractual gaps that expose trading partners to risk."
          },
          {
            subhead: "2. Information Symmetry (and Asymmetric Information)",
            text: "Information symmetry exists when both parties to a transaction possess equal access to relevant material facts. In reality, grocery chains frequently suffer from asymmetric information, where one party (typically the upstream supplier) knows a material fact about ingredients or factory hygiene that the buyer does not — especially for complex credence attributes like ‘28-day matured beef’ or chilled ready meals with saffron. In the 2013 horsemeat scandal, rogue Silvercrest/ABP factory managers exploited information asymmetry over Tesco’s buying team. Conversely, M&S actively works to restore information symmetry through up to three weekly factory visits to Northern Foods."
          },
          {
            subhead: "3. Adverse Selection",
            text: "Adverse selection is pre-contractual opportunism (‘self-interest seeking with guile’, Williamson 1985): deliberately withholding, distorting, or exaggerating true capabilities or quality standards before signing a contract in order to win the business. In grocery retail, an applicant supplier might conceal weak cold-chain compliance or overstate its NPD kitchen capabilities during an M&S tender to secure a lucrative own-label listing."
          },
          {
            subhead: "4. Moral Hazard",
            text: "Moral hazard is post-contractual opportunism: deliberately shirking obligations or cheating after the contract has been agreed. Grocery examples include a processor secretly substituting cheaper, below-specification ingredients (such as unapproved horsemeat trimmings in beef burgers), cutting food-safety checks, or Northern Foods leaking exclusive M&S ready-meal recipes to rival supermarkets like Tesco or Sainsbury’s."
          },
          {
            subhead: "5. Specific Investments",
            text: "Specific investments are assets (physical plants, site locations, human capital, tailored procedures, or brand equity) whose value depends on the identity of the specific trading partner and cannot be redeployed elsewhere without substantial value loss. Crucially, a specific investment is distinct from a specialised investment: a specialised bottling machine that can supply Tesco, Dunnes, and Aldi equally is not specific. By contrast, Northern Foods’ M&S-dedicated chilled ready-meal factories (built to superior specs and restricted from serving rivals without M&S consent) and M&S’s dedicated project teams are textbook specific investments."
          }
        ]
      },
      {
        heading: "Part (b) — Specific Investments, Risk & Risk-Reduction Strategies in M&S–Northern Foods",
        meta: "50% of Marks · Write in ~21 mins (~410 words + 1.5-min sketch)",
        diagramKey: "tceContinuum",
        blocks: [
          {
            subhead: "Distinct Benefits of Specific Investments (Fearne, 1996)",
            text: "Moving from adversarial vertical competition to a co-opetitive partnership (‘increasing the size of the margin pizza’), specific investments delivered major distinct gains for both firms:"
          },
          {
            type: "bullets",
            items: [
              "Benefits for M&S: Dedicated Northern Foods plants and joint NPD teams enabled rapid, exclusive innovation (100 brainstormed ideas refined to 50, benchmarked to 30, 25% trialled over 6 weeks; rotating ~150 of 300 chilled dishes and 600 of 2,300 store SKUs annually). Dedicated facilities prevented rival technologists (Tesco/Sainsbury’s) from seeing technical processes, protecting M&S’s premium quality reputation and ability to charge higher margins.",
              "Benefits for Northern Foods: Twice-yearly strategic board reviews sharing M&S’s category growth plans gave Northern Foods high demand certainty when investing in factories, technology, and talent. It earned premium returns over a 25+ year relationship and gained valuable referent reputation as an elite M&S ‘centre of excellence’."
            ]
          },
          {
            subhead: "How Specific Investments Expose Both Partners to Moral Hazard (Safeguarding Problem)",
            text: "Combining specific investments with bounded rationality, asymmetric information, and opportunism creates a safeguarding problem. Once Northern Foods sinks capital into an M&S-dedicated factory, it cannot easily redeploy it without heavy loss, exposing it to retailer hold-up (M&S squeezing prices or transferring Northern Foods’ NPD insights to another supplier). Simultaneously, M&S risks supplier moral hazard: Northern Foods could expropriate M&S’s valuable brand equity by using below-spec ingredients, neglecting chilled hygiene, or quietly copying exclusive M&S concepts for Tesco. Relying on ultra-tight legal contracts alone fails because bounded rationality makes covering every contingency impossible and enforcement costly."
          },
          {
            subhead: "Governance Strategies to Reduce Risk (Wathne & Heide, 2000)",
            text: "Applying Williamson’s (1979) discriminating alignment, M&S governed complex 4th-generation own-brand ready meals through Relational Contracting (between Spot Markets and Hierarchy), deploying four interlocking safeguards:"
          },
          {
            type: "bullets",
            items: [
              "Selection (Reducing Ex-Ante Asymmetry): M&S rationalised its chilled ready-meal supply base to just 3 core and 6 fringe ‘centres of excellence’, imposing rigorous Baker Street vetting and 6-week trial launches so uncommitted suppliers self-select out.",
              "Monitoring (Redressing Ex-Post Asymmetry): M&S personnel conducted frequent informal visits — up to 3 factory visits per week — giving direct operational visibility over ingredient specs, hygiene, and manufacturing environments.",
              "Incentives & Mutual Hostages (Lowering Cheating Payoffs): Paying ongoing premium margins over 25+ years ensured the present value of honest long-term trade far outweighed any one-off cheating gain (e.g., €100/yr at 5% over 20 years ≈ €1,346 PV). Furthermore, bilateral dependency acted as mutual hostages: NF was locked in by dedicated plants, while M&S relied heavily on NF’s irreplaceable NPD pipeline.",
              "Socialisation (Goal Convergence): Twice-yearly board reviews and direct operational contact between M&S’s centralised Baker Street project teams and Northern Foods’ five decentralised profit centres cultivated shared norms, trust, and aligned long-term objectives."
            ]
          }
        ]
      }
    ],
    examinerRubric: [
      "This question has appeared in 2023 Q4, 2024 Q4, AND 2025 Q4 — mastering it practically guarantees one of your two exam questions!",
      "Watch the 2025 Q4 variation: it split Part (b) into (b) Distinct benefits for BOTH M&S and NF (25%) and (c) Strategies to reduce moral hazard (25%) — the structure above adapts seamlessly to both layouts!",
      "Always include exact M&S case numbers (25+ years, 3 core + 6 fringe suppliers, 100→50→30→25% NPD funnel, 6-week trials, 600 of 2,300 SKUs/yr, 5 NF profit centres, up to 3 visits/week) — they scream 1H1."
    ]
  },

  /* ========================================================================
     CORE TUTORIAL 4 — SHOPPER BEHAVIOUR & SHELF SPACE (STORE VISIT TUTORIAL)
     ======================================================================== */
  {
    id: "tut-4",
    group: "core",
    shortLabel: "Store Visit · Shopper & Space",
    sourceBadge: "Retailer & Shopper Tutorial",
    pastPaperBadge: "Core Lecture & Store Visit Sheet",
    title: "How Retailers Use Shopper Understanding to Help or Hinder Product Sales",
    questionParts: [
      {
        label: "Full Question",
        marks: "100% (45 mins)",
        mins: 41,
        text: "How can retailers use their understanding of how shoppers shop within their stores to help or hinder a particular product’s sales? Support your answer with examples from the store visit and those discussed in class."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~700 words + 1 quick sketch",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Context & Impulse Types", mins: 10, kind: "primary" },
        { label: "‘Looking For’ Tactics", mins: 14, kind: "secondary" },
        { label: "‘Looking At’ Tactics & Wrap-Up", mins: 17, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Frame retailers as gatekeepers: 'being listed is necessary but not sufficient'; 'Unseen is Unsold'; Norfladt (2011) Sight = 83%.",
      "Explain Hyperchoice (Mick et al., 2004), System 1 cognitive misers, and Muruganantham & Bhakat's (2013) 5 purchase/impulse types.",
      "Explain 'Looking For' (goal-driven): Categorisation vs Misclassification (St. Dalfour jam; SuperValu Food Academy critique) + Signpost Brands (70% fixation; Tofighi & Grohmann 2024 horizontal Simply Better next to Dolmio vs below).",
      "Explain 'Looking At' (stimulus-driven): Logical Adjacencies/complements (cereal + vitamin gummies; rice + soy sauce — buy A AND B), Eye Level is Buy Level (Dunnes Simply Better sauces), Customer Path/Racetrack & Dual Merchandising (Dunnes Bandon Road Grab & Go), and Discontinuities (spider wells, curved shelving, lighting).",
      "Explicitly show BOTH how retailers HELP sales AND how they HINDER sales!"
    ],
    answerSections: [
      {
        heading: "1. Gatekeepers, Hyperchoice & How Shoppers Decide",
        meta: "~10 mins (~200 words)",
        blocks: [
          {
            text: "Grocery retailers act as powerful gatekeepers controlling access to the final consumer. Because the shelf (or web page) is where the purchase decision happens, merely securing a supermarket listing is a necessary but not sufficient condition for success — as the retail maxim states, “Unseen is Unsold.” Since Sight accounts for 83% of the brain’s sensory information (Norfladt, 2011), controlling visibility directly controls sales."
          },
          {
            text: "Modern supermarkets expose shoppers to Hyperchoice — cognitive strain and confusion caused by a surplus of competing SKUs and product information (Mick et al., 2004). Consequently, shoppers behave as utilitarian ‘cognitive misers’ (System 1 thinkers) who minimise mental effort. As Muruganantham and Bhakat (2013) show, most in-store decisions are not fully pre-specified across five purchase types: (1) Planned purchases (exact brand fixed), (2) Planned impulse buying (broad need like ‘fish’ on a list, exact item chosen at the counter), (3) Reminded impulse buying (seeing a forgotten staple like tin foil), (4) Suggestion impulse buying (triggered by logical complements like rice and soy sauce), and (5) Pure impulse buying (hedonic treats like chocolate at the checkout). Retailers help or hinder a product’s sales by managing two attentional systems: goal-driven (‘Looking for’) and stimulus-driven (‘Looking at’)."
          }
        ]
      },
      {
        heading: "2. Managing ‘Looking For’ (Goal-Driven Attention)",
        meta: "~14 mins (~215 words + 1.5-min sketch)",
        diagramKey: "shelfMerchandising",
        blocks: [
          {
            subhead: "Need-Based Categorisation vs Misclassification",
            text: "When a shopper enters an aisle looking for a specific need, retailers help sales by placing the product inside its logical functional category alongside substitutes meeting the same need. Conversely, retailers severely hinder sales through misclassification. A classic class example is St. Dalfour no-added-sugar raspberry spread being placed in a separate ‘Health/Free-From’ bay instead of the main Jam aisle — shoppers looking for jam never see it. Similarly, SuperValu’s ‘Giving Small Producers a Big Chance’ Food Academy bay warrants critical evaluation: while it signals local provenance, isolating a small producer’s chutney or jam away from the main condiment aisle can hinder goal-directed ‘looking for’ sales."
          },
          {
            subhead: "Signpost Brands & Horizontal vs Vertical Placement",
            text: "Cognitive misers navigate cluttered aisles via Signpost Brands — well-known category leaders (e.g., Dolmio, Kellogg’s) vertically blocked in the centre of a fixture. Research shows 70% of category purchases begin by first fixating on the signpost brand. Retailers actively help a product (especially their own high-margin private label) by placing it horizontally adjacent to the signpost brand at eye level. As Tofighi and Grohmann (2024) demonstrated — and as seen with Dunnes Stores’ Simply Better pasta sauces beside Dolmio — horizontal proximity boosts both visibility and perceived quality. Conversely, demoting a competing brand below the signpost on a bottom shelf induces negative quality inferences and sharply hinders sales."
          }
        ]
      },
      {
        heading: "3. Managing ‘Looking At’ (Stimulus-Driven / Exogenous Attention)",
        meta: "~17 mins (~285 words)",
        blocks: [
          {
            type: "bullets",
            items: [
              "Eye Level is Buy Level: Not all shelf space is equal. Placing Dunnes Simply Better dressings or Ballymaloe at eye level with prominent ‘3 for 2’ shelf barkers captures natural sightlines and accelerates sales, whereas banishing a rival supplier’s SKU to top or bottom shelves (stoop-and-stretch level) quietly kills volume without formally delisting it.",
              "Logical Adjacencies (Complements): Retailers favour complements over substitutes because complements expand basket size (‘buy A AND B’) rather than cannibalising sales (‘buy A OR B’). Clip-stripping kids’ vitamin gummies beside breakfast cereal, kitchen scissors beside salad dressings, or soy sauce beside rice exposes a secondary brand to shoppers already ‘looking for’ a primary staple, triggering suggestion impulse sales.",
              "Customer Path Design & Dual Merchandising: During the Dunnes Stores Bandon Road visit, the perimeter racetrack layout guided shoppers past high-margin sensory anchors (fresh bakery, Sheridan’s Cheese, Whelan’s Butchers) before entering ambient grid aisles. Retailers also use dual merchandising — positioning Grab & Go drinks and snacks both at the store entrance and beside checkouts — to multiply ‘looking at’ exposure across the path to purchase.",
              "Visual Discontinuities (Disruptors): Because the autopilot brain discounts uniform aisles and locks onto contrast, retailers engineer discontinuities — spider wells, curved or angled shelving, bold colour/lighting shifts, end-of-aisle cap ends, and branded shelf trays — to pull attention onto promoted brands. Withholding end-cap or disruptor access hinders challenger brands relative to featured rivals."
            ]
          },
          {
            subhead: "Conclusion for Food Producers",
            text: "Ultimately, a retailer can make or break a listed food product purely through spatial control — helping it via accurate categorisation, horizontal signpost adjacency, eye-level placement, complementary cross-merchandising, and disruptors, or hindering it through misclassification and bottom-shelf demotion. Food producers must therefore understand shopper attention so they know exactly what space they are negotiating for."
          }
        ]
      }
    ],
    examinerRubric: [
      "The prompt explicitly says 'help OR hinder' — ensure you highlight hindering tactics (St. Dalfour misclassification, Food Academy isolation critique, bottom-shelf demotion below signpost brand) alongside helping tactics!",
      "Always name BOTH attention mechanisms ('Looking for' = goal-driven vs 'Looking at' = stimulus-driven/exogenous) — that is the structural backbone of the entire lecture.",
      "Reference specific Dunnes Stores Bandon Road store-visit observations (racetrack perimeter with Sheridan's/Whelan's/bakery, Simply Better beside Dolmio, spider wells, curved shelving, Grab & Go dual merchandising)."
    ]
  },

  /* ========================================================================
     CORE TUTORIAL 5 — RETAILER POWER & UN SDGs (STORE VISIT & WINTER 2024 Q3b)
     ======================================================================== */
  {
    id: "tut-5",
    group: "core",
    shortLabel: "Store Visit · Retailer & SDGs",
    sourceBadge: "Sustainability Tutorial Sheet",
    pastPaperBadge: "Also Winter 2024 Q3b (30%)",
    title: "How Grocery Retailers Support the Sustainable Development Goals (SDGs)",
    questionParts: [
      {
        label: "Full Question",
        marks: "100% (45 mins) · or 30% Q3b (~14 mins)",
        mins: 41,
        text: "In addition to influencing how shoppers shop, how might grocery retailers exercise their power within the food marketing channel to support the achievement of the UN Sustainable Development Goals (SDGs)? Support your answer with examples highlighted during the store visit and in class."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~575 words (Trim to 3–4 SDGs if asked as a 30% Q3b)",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Gatekeeper Span of Conformance", mins: 7, kind: "primary" },
        { label: "SDGs 2, 3, 8, 12, 13, 14 & 15", mins: 27, kind: "secondary" },
        { label: "Critical Evaluation (HFSS)", mins: 7, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Frame why retailers are uniquely powerful: gatekeeper role + system-wide 'span of conformance' (sourcing specs, store brands, pricing, merchandising, food redistribution).",
      "SDG 2 (Zero Hunger): FoodCloud redistribution, value store-brand tiers & targeted pricing for vulnerable households.",
      "SDG 3 (Health & Wellbeing): Café Sol community space (mental health), Scally's SuperValu Clonakilty autism-friendly evenings, healthy store-brand reformulation, fruit/veg promos.",
      "SDG 8.3 (Inclusive Growth & SMEs): SuperValu Food Academy (~300 producers via non-conforming direct local product flow), Lidl Kickstart, Grow with Aldi.",
      "SDG 12.3 (Halve Food Waste) & SDG 13 (Climate / Scope 1, 2 & especially Scope 3 emissions): Tesco forecasting/waste reporting & supplier emission standards.",
      "SDG 14 (Marine/Plastics) & SDG 15 (Biodiversity): Remove/Reduce (Aldi/Lidl cutting plastic trays, loose produce), Reuse (Ocado, Tosca crates, M&S Fill Your Own), Recycle (Re-turn DRS, Arla Cravendale rPET), sustainable origin sourcing.",
      "Critical evaluation: Are retailers doing enough? Cite UK 2021 HFSS Regulations restricting volume promos (BOGOF/3-for-2) and 2m checkout/aisle-end placement!"
    ],
    answerSections: [
      {
        heading: "1. Retailers’ Unique Channel Position & Span of Conformance",
        meta: "~7 mins (~85 words)",
        blocks: [
          {
            text: "Occupying the pivotal gatekeeper interface between upstream food supply bases and millions of weekly households, centralised grocery multiples (e.g., Tesco, Dunnes, Musgrave/SuperValu, Lidl, Aldi) wield an exceptional system-wide span of conformance. Through French and Raven’s (1959) reward, coercive, legitimate, and expert power, retailers can drive sustainability both upstream — via sourcing policies, product specifications, service level agreements, and private-label design — and downstream — via pricing, assortment building, merchandising, and food redistribution. This allows them to directly support seven priority UN Sustainable Development Goals (SDGs)."
          }
        ]
      },
      {
        heading: "2. Concrete Contributions Across Priority SDGs (Class & Store-Visit Examples)",
        meta: "~27 mins (~380 words · Note: pick the top 4 SDGs if answering a 30% Q3b!)",
        blocks: [
          {
            type: "bullets",
            items: [
              "SDG 2 — Zero Hunger (Target 2.1): Retailers help vulnerable households access safe, nutritious food year-round through affordable own-brand value tiers, targeted promotions on staples, and partnerships with surplus redistribution platforms such as FoodCloud (which redirects unsold edible store surplus to local charities instead of landfill).",
              "SDG 3 — Healthy Lives & Mental Wellbeing (Target 3.4): Beyond cutting salt, fat, and sugar in their own store brands and promoting affordable fresh fruit and vegetables, supermarkets combat social isolation and support mental health by creating inclusive community spaces. Class and store-visit examples include Dunnes Stores’ Café Sol seating areas encouraging social interaction, and Scally’s SuperValu in Clonakilty pioneering world-first weekly autism-friendly quiet shopping evenings (dimming lights and turning off music/PA systems — later replicated by ASDA and others).",
              "SDG 8 — Inclusive Economic Growth & Entrepreneurship (Target 8.3): While centralised distribution normally favours large scale, retailers support local SMEs and job creation via structured supplier development programmes. Notably, Musgrave/SuperValu’s Food Academy supports ~300 small Irish producers by allowing a ‘non-conforming product flow’ directly into local stores alongside in-store food production and origin merchandising, mirrored by Lidl Kickstart and Grow with Aldi.",
              "SDG 12 — Sustainable Consumption & Production (Target 12.3: Halve Food Waste by 2030): Retailers tackle retail and household waste by improving EPOS demand forecasting, redesigning promotional tactics away from waste-inducing multipacks, selling loose produce, and publishing transparent waste data (e.g., Tesco’s Food Waste & Redistribution Factsheets).",
              "SDG 13 — Climate Action: Retailers reduce direct Scope 1 (owned fleet/refrigeration) and Scope 2 (purchased store electricity) emissions, but their biggest leverage lies in using purchasing power to curb suppliers’ Scope 3 emissions across upstream agriculture, processing, and transport.",
              "SDG 14 — Life Below Water (Plastics & Circularity): Applying the ‘Reduce, Reuse, Recycle’ hierarchy, retailers cut marine plastic pollution through Remove/Reduce (Aldi removing plastic trays/windows from savoury lines; Lidl’s ‘A Better Tomorrow’ plastic targets and loose produce), Reuse (Ocado’s reusable online packaging, M&S ‘Fill Your Own’ refill stations offering 10% savings, and Tosca reusable transit crates — though standardisation remains a key hurdle), and Recycle (Ireland’s Re-turn Deposit Return Scheme and Arla Cravendale’s recycled rPET bottles).",
              "SDG 15 — Life on Land & Biodiversity: Through strict sourcing specifications, sustainable agriculture schemes, and impactful origin merchandising, retailers protect terrestrial ecosystems and reverse biodiversity loss."
            ]
          }
        ]
      },
      {
        heading: "3. Critical Evaluation — Are Retailers Doing Enough?",
        meta: "~7 mins (~110 words)",
        blocks: [
          {
            text: "Despite impressive initiatives, commercial profit motives often conflict with sustainability — particularly regarding high-margin impulse foods and plastic packaging standardisation. A telling critique under SDG 3 is that the UK government had to introduce the HFSS (Promotion and Placement) Regulations 2021, legally banning volume promotions (such as BOGOF, ‘3 for 2’, and ‘50% extra free’) and restricting prime impulse placement (within 2 metres of checkouts/queues and at aisle ends, both in-store and online) for foods high in fat, sugar, or salt. The need for statutory intervention demonstrates that while retailers hold unmatched power to advance the SDGs, voluntary action must be backed by smart regulation and industry-wide standardisation."
          }
        ]
      }
    ],
    examinerRubric: [
      "Adaptable timing! If asked as a full 45-min tutorial essay, write all 7 SDGs + HFSS evaluation. If asked as a 30% Q3b (like Winter 2024 Q3b = ~13 mins), write the Gatekeeper opener + 4 sharp SDGs (SDG 2/12 FoodCloud, SDG 3 Scally's/Café Sol + HFSS, SDG 8 Food Academy, SDG 14 Lidl/M&S/Re-turn) + brief conclusion!",
      "Mentioning 'non-conforming product flow' for SuperValu Food Academy and 'Scope 1, 2 & 3' for SDG 13 hits exact slide terminology."
    ]
  },

  /* ========================================================================
     PAST EXAM COMPANION 1 — CENTRALISED DISTRIBUTION & SUSTAINABILITY (2024 Q2 / 2023 Q3)
     ======================================================================== */
  {
    id: "exam-cd-sus",
    group: "companion",
    shortLabel: "2024 Q2 · Central Dist. & Sustainability",
    sourceBadge: "Past Exam Paper",
    pastPaperBadge: "Winter 2024 Q2 & Winter 2023 Q3",
    title: "Centralised Distribution: Reduce, Reuse, Recycle & Sustainability Limits",
    questionParts: [
      {
        label: "Part (a)",
        marks: "25% of Marks",
        mins: 10,
        text: "In the context of grocery retailing, illustrate and explain how centralised distribution works."
      },
      {
        label: "Part (b)",
        marks: "50% of Marks",
        mins: 21,
        text: "Discuss how centralised distribution can support sustainability through “reduce, reuse and recycle” initiatives. Support your answer with examples."
      },
      {
        label: "Part (c)",
        marks: "25% of Marks",
        mins: 10,
        text: "Outline how central distribution might also hinder certain sustainability goals."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~540 words + 1 quick sketch",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 25%", mins: 10, kind: "primary" },
        { label: "Part (b) · 50%", mins: 21, kind: "secondary" },
        { label: "Part (c) · 25%", mins: 10, kind: "tertiary" }
      ]
    },
    recallChecklist: [
      "Part (a) (10 mins!): Tight RDC + Cross-Docking + EPOS sketch and explanation — do NOT over-write a 25% part!",
      "Part (b) (21 mins!): Structure cleanly under 3 explicit headings: REDUCE (truck miles, fuel/Scope 1&3, store inventory & food waste/spoilage), REUSE (Tosca closed-loop plastic crates, roll-cages & pallets via backhaul + standardisation), RECYCLE (backhaul baled cardboard, shrink-wrap, Re-turn DRS consolidation).",
      "Part (c) (10 mins!): Give 4 distinct ways it HINDERS sustainability: (1) excludes small local SMEs (hurting SDG 8), (2) adds long-distance hub-and-spoke food miles for local food, (3) single-node vulnerability/low resilience, (4) high packaging/standardisation & chilled hub energy intensity."
    ],
    answerSections: [
      {
        heading: "Part (a) — How Centralised Distribution Works",
        meta: "25% of Marks · Write in ~10 mins (~105 words + 1.5-min sketch)",
        diagramKey: "centralisedCrossDocking",
        blocks: [
          {
            text: "In modern grocery retailing (e.g., Tesco, ASDA, Dunnes, Musgrave), centralised distribution replaces fragmented supplier-to-store drops with a retailer-controlled Regional Distribution Centre (RDC). Driven by live EPOS checkout scanning data (sales-based ordering), suppliers deliver full, single-product pallets (A, B, C, D) to the RDC within strict booking slots. Inside the RDC, goods are rapidly processed via Cross-Docking (or Pick by Line for chilled perishables) — breaking single-SKU pallets, sorting, and assembling mixed store-specific pallets with minimal storage. Full, multi-temperature trucks (ambient, chilled, frozen) then deliver frequent consolidated loads directly to retail outlets, while returning vehicles backhaul empty packaging and recyclables to the hub."
          }
        ]
      },
      {
        heading: "Part (b) — Supporting Sustainability via Reduce, Reuse & Recycle",
        meta: "50% of Marks · Write in ~21 mins (~280 words)",
        blocks: [
          {
            subhead: "1. Reduce (Transport Emissions, Food Waste & Primary Packaging)",
            text: "Centralised distribution directly supports SDG 12 (halving food waste) and SDG 13 (climate action) by stripping waste from logistics. First, consolidating supplier drops into full inbound loads and full multi-temperature outbound store trucks drastically cuts total vehicle journeys, fuel burn, urban traffic congestion, and Scope 1/Scope 3 transport emissions compared to dozens of half-empty decentralised vans. Second, EPOS sales-based ordering and rapid Pick-by-Line cross-docking lower store stockholding, prevent cold-chain temperature abuse, extend product shelf life, and eliminate ‘flush-out’ overstock — slashing retail food waste (e.g., Tesco’s waste reduction tracking). Third, centralised control lets multiples mandate packaging reduction across suppliers (e.g., Aldi cutting plastic trays and windows; Lidl shifting to loose produce)."
          },
          {
            subhead: "2. Reuse (Closed-Loop Backhaul of Standardised Transit Packaging)",
            text: "Because retailer trucks return daily from stores to the RDC anyway (‘empty running’), centralised distribution creates an ideal reverse-logistics infrastructure for reusable transit assets. Instead of single-use cardboard boxes, multiples like Tesco, Dunnes, and M&S deploy pooled, standardised returnable plastic crates, dollies, roll-cages, and pallets (e.g., Tosca reusable systems). Crates travel from supplier → RDC → store shelf → backhauled to RDC wash facilities → back to suppliers, eliminating thousands of tonnes of single-use cardboard while maintaining high stack stability. Standardised containers also enable emerging consumer reuse trials (such as Ocado’s reusable online bags and M&S’s refill/return loops)."
          },
          {
            subhead: "3. Recycle (Concentrated Reverse Consolidation)",
            text: "Where packaging cannot be eliminated or reused, RDCs act as high-volume recycling consolidation hubs. Stores compact and bale transit cardboard, stretch-wrap plastics, and collected consumer recyclables (including Ireland’s Re-turn Deposit Return Scheme bottles and cans), loading them onto returning RDC backhaul trucks at near-zero extra transport emissions. Centralising bales at the RDC achieves commercial scale, cleaner material segregation, and higher-grade closed-loop recycling (such as Arla Cravendale’s recycled rPET milk bottles)."
          }
        ]
      },
      {
        heading: "Part (c) — How Centralised Distribution Can Hinder Sustainability Goals",
        meta: "25% of Marks · Write in ~10 mins (~155 words)",
        blocks: [
          {
            type: "bullets",
            items: [
              "Exclusion of Local SMEs & Entrepreneurship (Hinders SDG 8): Strict RDC volume minimums, narrow 30-minute booking slots, GS1/EDI IT requirements, and pallet standardisation create high barriers to entry for small local Irish food producers — which is precisely why Musgrave had to design a ‘non-conforming direct-to-store flow’ for SuperValu Food Academy.",
              "Excessive Hub-and-Spoke ‘Food Miles’ (SDG 13): Local produce grown near a Cork supermarket may be trucked to a national RDC in Dublin or Kildare and hauled all the way back to Cork simply to conform to central billing and cross-docking rules.",
              "Supply Chain Vulnerability & Low Resilience: Concentrating national food flow through a handful of giant hubs exposes communities to severe food-access disruption (SDG 2) if an RDC suffers an IT attack, strike, or extreme weather event.",
              "Standardised Packaging & Hub Energy Demands: Automated chilled RDCs consume large continuous electricity loads, while strict mechanical handling tolerances can discourage delicate, minimally packaged, or non-standard eco-packaging innovations."
            ]
          }
        ]
      }
    ],
    examinerRubric: [
      "Respect the 25% / 50% / 25% mark weighting strictly! Do NOT spend 25 minutes on Part (a) — spend half your writing time on Part (b) (Reduce, Reuse, Recycle).",
      "Backhaul is the magic word linking centralised distribution to Reuse (Tosca crates) and Recycle (baled cardboard / DRS) — make sure it appears explicitly!"
    ]
  },

  /* ========================================================================
     PAST EXAM COMPANION 2 — FRENCH & RAVEN POWER & MARGINS (2024 Q3 & 2025 Q3!)
     ======================================================================== */
  {
    id: "exam-power",
    group: "companion",
    shortLabel: "2024/25 Q3 · Power & Margins",
    sourceBadge: "Past Exam Paper",
    pastPaperBadge: "2 Years Running: Winter 2024 Q3 & 2025 Q3",
    title: "French & Raven’s (1959) Sources of Power & Retailer Margin Extraction",
    questionParts: [
      {
        label: "Part (a)",
        marks: "70% of Marks",
        mins: 29,
        text: "List and explain French and Raven’s (1959) sources of power, and support with examples from the grocery market."
      },
      {
        label: "Part (b)",
        marks: "30% of Marks",
        mins: 12,
        text: "Outline how grocery retailers might exercise their power within the food marketing channel to improve their margins. Support your answer with examples."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~660 words",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 70% (Power + 5 Bases)", mins: 29, kind: "primary" },
        { label: "Part (b) · 30% (Margin Extraction)", mins: 12, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Open Part (a) with crisp theory: El-Ansary & Stern (1972) / Dawson & Shaw (1990) definition of Power, Emerson's (1962) P_AB = D_BA (relational dependency), and Gaski's (1984) Power vs Exercised Power.",
      "Explain ALL FIVE French & Raven (1959) bases thoroughly with grocery examples: Reward, Coercive, Referent, Expert, and Legitimate Power.",
      "Part (b): State the Gross Margin formula ((Retail − Cost) / Retail × 100) and explain vertical competition.",
      "Cite Collins's margin power determinants (CR3/CR4 ~70% ROI, Own-brand penetration 45–50% peak & 4 generations, steep ATC/economies of scale, excess capacity, manufacturer specific investments²).",
      "Give concrete margin-enhancing practices (UK Competition Commission Table 2: slotting fees, retrospective term changes, transferring costs, own-brand shelf favouritism) + Steiner's (1984) Brand Power limit (Coca-Cola/Tayto)!"
    ],
    answerSections: [
      {
        heading: "Part (a) — Defining Power & French and Raven’s (1959) Five Sources of Power",
        meta: "70% of Marks · Write in ~29 mins (~435 words)",
        blocks: [
          {
            subhead: "Conceptual Foundation: Power, Dependency & Exercised Power",
            text: "In marketing channels, power is defined as the ability to institute change in another channel member’s behaviour in a direction it would not freely tend and in favour of the influencer’s utility (El-Ansary & Stern, 1972; Dawson & Shaw, 1990). Crucially, Emerson (1962) established that power is relational rather than an isolated firm attribute: power resides implicitly in the other’s dependency (P_AB = D_BA; Pfeffer & Salancik, 1978). Furthermore, Gaski (1984) distinguishes latent Power (the potential ability to alter behaviour) from Exercised Power (the actual alteration of behaviour). French and Raven (1959) classify power into five distinct bases:"
          },
          {
            type: "bullets",
            items: [
              "1. Reward Power: Agent A’s perception that Agent B can mediate valuable rewards. In grocery retailing, a multiple with strong market share growth or store expansion plans (e.g., Dunnes or Lidl) commands reward power because suppliers anticipate higher future volumes. Retailers also mediate rewards by granting prime eye-level shelf space, end-cap promotions, prompt full payment, premium margins, or lucrative own-brand manufacturing contracts.",
              "2. Coercive Power: Agent A’s perception that Agent B can impose punishments for non-compliance. Grocery multiples hold formidable coercive power as gatekeepers: they can delist a supplier’s SKUs entirely, cut the number of stores stocking a product, demote a brand from eye level to the bottom shelf, or withhold critical market data. Coercive threats are particularly painful when a manufacturer has high fixed costs (steep Average Total Cost curve), meaning lost volume severely inflates unit production costs.",
              "3. Referent Power: Arises when Agent A desires to be identified or associated with Agent B. In food channels, supplying prestigious retailers such as Marks & Spencer or Harrods acts as an immediate signal of quality, food safety, and innovation. Suppliers willingly meet M&S’s exacting specifications because that brand association enhances their reputation and helps them win new retail customers elsewhere.",
              "4. Expert Power: Arises when Agent A perceives Agent B to hold valuable specialised knowledge or technical expertise. Tesco’s vast EPOS and Clubcard scanning data (enabling granular shopper insight and category management) and M&S’s advanced food-technology specialists give both retailers strong expert power over smaller suppliers who lack comparable analytics or R&D.",
              "5. Legitimate Power: Arises when Agent A accepts that Agent B has a recognised right to prescribe its behaviour (through contractual authority or accepted channel role). Retailers routinely exercise legitimate power by mandating food-safety standards, BRC audits, ethical sourcing codes, packaging specs, and RDC delivery compliance across their supplier base."
            ]
          },
          {
            subhead: "Dependency Balancing (Nuance)",
            text: "Importantly, power is not one-way. Suppliers can reduce retailer power via dependency balancing — developing alternative export/foodservice outlets, or building irreplaceable brand equity (e.g., Coca-Cola, Tayto, Avonmore) or exclusive NPD capabilities (like Northern Foods for M&S)."
          }
        ]
      },
      {
        heading: "Part (b) — Exercising Channel Power to Improve Retail Margins",
        meta: "30% of Marks · Write in ~12 mins (~220 words)",
        blocks: [
          {
            text: "A retailer’s Gross Margin equals ((Retail Price − Cost Price) / Retail Price) × 100. Retailers can expand margins either by lowering wholesale cost prices through vertical competition or by capturing higher-margin sales mix. Collins’s empirical model identifies key structural drivers magnifying retailers’ margin-related power: high retail concentration (in Ireland, CR3 — Dunnes, Tesco, SuperValu — holds ~65–70% including Centra, restricting suppliers’ outside options), high own-brand penetration (peaking around 45–50%), high manufacturing economies of scale (steep ATC), excess factory capacity, and heavy sunk manufacturer specific investments."
          },
          {
            subhead: "Concrete Margin-Enhancing Tactics & Limits",
            type: "bullets",
            items: [
              "Own-Brand Substitution & Shelf Allocation: Retailers launch multi-tiered private labels (budget → standard → 4th-generation premium like Dunnes Simply Better or Tesco Finest) which generate higher percentage margins than national brands, and position them at prime eye level beside signpost brands to capture share.",
              "Direct Cost Pressure & Margin Extraction (UK Competition Commission Table 2): Powerful multiples intensify bidding among suppliers, demand listing/slotting payments for shelf access, impose retrospective price/term adjustments, or transfer promotional and wastage costs upstream — abuses significant enough to prompt creation of the UK Grocery Code Adjudicator (GCA).",
              "The Counter-Limit (Steiner, 1984): Retailer margin power is constrained by Brand Power. Where shoppers are willing to switch *stores within brand* (must-stock leaders like Coca-Cola, Brennans, or Tayto), manufacturers protect their margins; where shoppers readily switch *brands within store*, the retailer holds sway."
            ]
          }
        ]
      }
    ],
    examinerRubric: [
      "Notice the 70% / 30% weighting! Spend nearly 30 minutes making Part (a) rock-solid (definition + Emerson + Gaski + all 5 bases with crisp grocery examples + dependency balancing), then 12 punchy minutes on Part (b).",
      "Always write out the Gross Margin formula ((Retail − Cost) / Retail × 100) and cite Steiner (1984) in Part (b) — instant 1H1 differentiators!"
    ]
  },

  /* ========================================================================
     PAST EXAM COMPANION 3 — CUSTOMER SERVICE IN GROCERY (2025 Q2 & 2023 Q2a)
     ======================================================================== */
  {
    id: "exam-cs",
    group: "companion",
    shortLabel: "2025 Q2 · Customer Service",
    sourceBadge: "Past Exam Paper",
    pastPaperBadge: "Winter 2025 Q2 & Winter 2023 Q2a",
    title: "Customer Service Elements in Grocery & Why Customer Service Matters",
    questionParts: [
      {
        label: "Part (a)",
        marks: "80% of Marks",
        mins: 33,
        text: "List and explain the various elements of customer service relevant when supplying to the grocery market."
      },
      {
        label: "Part (b)",
        marks: "20% of Marks",
        mins: 8,
        text: "Explain why customer service matters."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~650 words",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 80% (Frameworks + Elements + Evidence)", mins: 33, kind: "primary" },
        { label: "Part (b) · 20% (CLV + Cost Curve)", mins: 8, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Part (a) (80% = 33 mins!): Define Customer Service as a bundle surrounding the core product creating Time & Place utility and mitigating Total Cost of Ownership (Christopher, 2011/2016).",
      "Organise elements cleanly using Christopher's Pre-Transaction, Transaction, and Post-Transaction framework (and mention Coyle et al.'s 1996 Time, Dependability, Communications, Convenience).",
      "Cover concrete grocery elements: ordering convenience & order-size constraints, lead times & emergency flexibility, OTIF (on-time, in-full, error-free), condition on arrival (Tesco apple crunch test!), packing/labelling for Pick-by-Line, inventory availability, order status tracking, invoicing accuracy, claims/tracing, sales rep data quality, merchandising support (e.g. Avonmore shelf staff), credit terms.",
      "Explain Qualifiers vs Winners + segment differences (fresh vs ambient; grocery vs foodservice) + cite O'Connell, Henchion & Collins (2006) & Joseph (2023).",
      "Part (b) (20% = 8 mins!): Concise punchy finish — Total Cost of Ownership, Customer Lifetime Value formula (€150 × 52 × 10 = €78,000), buyer lock-in/commitment, AND the steeply rising service cost curve!"
    ],
    answerSections: [
      {
        heading: "Part (a) — Elements of Customer Service When Supplying the Grocery Market",
        meta: "80% of Marks · Write in ~33 mins (~490 words)",
        blocks: [
          {
            subhead: "Conceptual Framing & Service Frameworks",
            text: "In B2B food channels, customer value equals Perceived Benefits divided by Total Cost of Ownership (‘gets’ versus ‘gives’, Christopher 2011). Customer service represents the logistics and relationship bundle surrounding the core physical food product — primarily creating Time and Place utility. To organise its elements systematically, Christopher (2016) divides customer service into Pre-Transaction, Transaction, and Post-Transaction stages, while Coyle et al. (1996) group it into four core dimensions: Time, Dependability, Communications, and Convenience."
          },
          {
            subhead: "1. Pre-Transaction Elements (Setting the Stage for Smooth Trade)",
            type: "bullets",
            items: [
              "Ordering Convenience & Order-Size Constraints: Easy EDI/portal ordering and sensible minimum order quantities (MOQs) matched to buyer format (e.g., smaller cases for convenience stores vs full pallets for multiples).",
              "Credit Terms Offered: Competitive payment windows (e.g., 30–60 days) that support the retailer’s working capital.",
              "Quality of Sales Representation & Merchandising Support: Knowledgeable account managers who bring category trend data, plus practical in-store merchandising assistance (e.g., Avonmore providing dedicated staff for chilled shelf replenishment, or fridge/fixture support for independent stores)."
            ]
          },
          {
            subhead: "2. Transaction Elements (Core Operational Execution — Crucial for RDCs)",
            type: "bullets",
            items: [
              "Consistency & Reliability of Delivery (OTIF): Delivering On-Time, In-Full, and Error-Free is the non-negotiable backbone of modern grocery supply. In a Pick-by-Line RDC where supplier pallets are split straight onto outgoing store trucks, one late or short delivery disrupts hundreds of stores.",
              "Product / Inventory Availability: Maintaining sufficient stock so retail buyers avoid costly store stockouts (e.g., when Batchelors beans go out of stock, shoppers switch brands or stores).",
              "Lead Times & Emergency Flexibility: Short, predictable gaps between ordering and receipt, plus agility during demand spikes or emergencies (e.g., sudden warm-weather barbecue surges or hospitality emergencies).",
              "Condition of Goods on Arrival: Ensuring intact cold chains, zero transit crushing, and full remaining shelf life (illustrated in class by Tesco physically testing apple crunch on arrival at depots).",
              "Packing, Labelling Accuracy & Substitution Ability: Correct GS1 barcodes, shelf-ready cases, accurate use-by labelling, and proactive communication/ability to substitute if an item runs short.",
              "Order Status Information: Real-time tracking visibility between dispatch and arrival, creating operational calm and predictability for retail buyers."
            ]
          },
          {
            subhead: "3. Post-Transaction Elements (Dealing with Failure & Building Trust)",
            type: "bullets",
            items: [
              "Invoicing Procedures & Accuracy: Clean, error-free electronic invoices that eliminate costly administrative disputes.",
              "Claims Procedure, Refunds & Product Tracing: Fast, fair handling of damaged/spoiled stock (e.g., immediate credit or replacement for rotten produce) and robust batch traceability for food-safety recalls.",
              "Post-Sale Product Support: Ongoing review of EPOS sell-through, shelf-life performance, and consumer feedback."
            ]
          },
          {
            subhead: "Optimising the Service Mix: Qualifiers, Winners & Empirical Evidence",
            text: "Not every element carries equal weight across sectors (grocery vs foodservice) or categories (fresh vs ambient). Suppliers must distinguish salient Order Qualifiers (minimum standards required to stay listed — e.g., quality, condition on arrival, OTIF) from differentiating Order Winners (e.g., emergency flexibility, merchandising support, market data). Empirical Irish evidence confirms this hierarchy: O’Connell, Henchion and Collins (2006) found hospitality buyers ranked condition on arrival (6.91/7), product quality (6.91), and correct quantities (6.75) ahead of price (6.68) and far ahead of being locally based (#14, 5.29), with small suppliers outperforming large rivals on quality, accuracy, and emergency deliveries. Similarly, Joseph (2023) found 60% of foodservice buyers ranked product quality #1, followed by availability (16%) and delivery reliability (52% top 3)."
          }
        ]
      },
      {
        heading: "Part (b) — Why Customer Service Matters",
        meta: "20% of Marks · Write in ~8 mins (~155 words — keep tight!)",
        blocks: [
          {
            text: "Customer service matters for three commercial reasons. First, high and appropriate service directly lowers the buyer’s Total Cost of Ownership (eliminating stockouts, late-truck penalties, administrative rework, and spoilage), thereby expanding perceived customer value beyond the core food product. Second, superior service protects massive Customer Lifetime Value (CLV): using Dr. Collins’s formula (Average Transaction Value × Yearly Purchase Frequency × Life Expectancy), a single weekly grocery shopper spending €150/week for 10 years is worth €150 × 52 × 10 = €78,000 — and losing a major B2B retail account costs millions. Consistent service locks in buyers, builds commitment, and anchors Customer Relationship Management (CRM)."
          },
          {
            text: "Finally, however, the cost of providing customer service rises sharply as service levels approach 100%. Smart suppliers therefore do not blindly overspend on every element; instead, they target resources onto buyer-valued qualifiers and winners while removing supply-chain waste to deliver higher service at the same cost (or the same service at lower cost)."
          }
        ]
      }
    ],
    examinerRubric: [
      "Look closely at the 80% / 20% mark split from Winter 2025 Q2: spend ~33 mins on Part (a) and just ~8 mins on Part (b)!",
      "Citing Dr. Alan Collins's own co-authored study (O'Connell, Henchion & Collins, 2006) PLUS the exact €150 × 52 × 10 = €78,000 CLV example directly hits his lecture highlights."
    ]
  },

  /* ========================================================================
     PAST EXAM COMPANION 4 — ROUTE TO MARKET & FOOD ENTREPRENEURS (WINTER 2023 Q1)
     ======================================================================== */
  {
    id: "exam-rtm",
    group: "companion",
    shortLabel: "2023 Q1 · Route to Market & SMEs",
    sourceBadge: "Past Exam Paper",
    pastPaperBadge: "Winter 2023 Q1 & Q2b",
    title: "Grocery vs Foodservice Evolution & Sustainable Entrepreneur Growth",
    questionParts: [
      {
        label: "Part (a)",
        marks: "40% of Marks",
        mins: 17,
        text: "The food marketing channel is often broken down into the grocery and foodservice channels. Provide an overview of both channels, describing and explaining how each has evolved recently."
      },
      {
        label: "Part (b)",
        marks: "60% of Marks",
        mins: 24,
        text: "Outline what strategies might be followed by emergent food entrepreneurs to grow in a sustainable manner in the Republic of Ireland."
      }
    ],
    timeBudget: {
      totalMins: 45,
      planMins: 4,
      targetWords: "~620 words",
      segments: [
        { label: "Plan", mins: 4, kind: "plan" },
        { label: "Part (a) · 40% (Grocery vs Foodservice)", mins: 17, kind: "primary" },
        { label: "Part (b) · 60% (Ladder, Programmes & Dist.)", mins: 24, kind: "secondary" }
      ]
    },
    recallChecklist: [
      "Part (a): Grocery (consumed at home; €17B ROI market, ~€11B operator purchases at 35% GM; CR3 ~65–70% + Discounters 25%; store expansion e.g. Aldi/Lidl/Tesco 2016–2024; own-brand surge during cost-of-living crisis; online/click-and-collect).",
      "Part (a): Foodservice (prepared & consumed out-of-home; fragmented; ~1/3 revenue spent on ingredients; chef shortages & rising labour/energy costs; polarisation between SOP chains like McDonald's vs provenance/local cafes; blurring with grocery).",
      "Part (b): Grocery Learning Ladder (Farmers' Markets e.g. Macroom Mozzarella → Local Independents → Specialists → Multiples Central Billing → Multiples Central Distribution).",
      "Part (b): Supplier Development Programmes (SuperValu Food Academy ~300 producers, Lidl Kickstart, Grow with Aldi) + Foodservice alternative entry.",
      "Part (b): Distribution choices (Own Distribution & 'busy fool' risk vs Couriers vs Agency [no title, commission] vs Distributor [takes title, margin — e.g. Richmond, Sysco, Stafford Lynch]) + €10/€4 (60% GM) vs €7/€4 (43% GM) net-profit evaluation!"
    ],
    answerSections: [
      {
        heading: "Part (a) — Overview & Recent Evolution of Grocery vs Foodservice in Ireland",
        meta: "40% of Marks · Write in ~17 mins (~225 words)",
        blocks: [
          {
            subhead: "The Irish Grocery Channel (Food Consumed at Home)",
            text: "The Republic of Ireland grocery market is valued at roughly €17 billion (representing ~€11 billion in supplier purchases assuming an average 35% retail gross margin). Structurally, it is highly concentrated: the ‘Big Three’ (Dunnes Stores, Tesco, SuperValu) hold ~65% share (~70% including Centra), while German discounters Aldi and Lidl have expanded rapidly to capture ~25% (between 2016 and 2024 alone, Aldi grew from 117 to 159 stores, Lidl 146 to 160, and Tesco 147 to 177). Recent evolution has been defined by intense spatial competition (e.g., Ballincollig), the disappearance of traditional regional chains (Superquinn, Roches Stores) that once gave small producers easy entry, a cost-of-living surge in own-brand penetration (from value lines to 4th-generation premium ranges like Simply Better), stricter centralised RDC demands, and omnichannel click-and-collect/delivery."
          },
          {
            subhead: "The Foodservice Channel (Food Prepared & Consumed Out-of-Home)",
            text: "In contrast to concentrated grocery, foodservice is far more fragmented across hotels, full-service restaurants, QSRs, cafes, and catering, with operators spending roughly one-third of revenue on ingredients. Sophistication ranges from highly centralised SOP-driven chains (e.g., McDonald’s) to independent hotels and artisan coffee shops. Recently, foodservice has faced acute chef recruitment shortages, soaring labour, energy, and ingredient costs, and consumers seeking provenance and authentic food stories. Consequently, the sector is experiencing consolidation alongside polarisation (standardised SOP chains vs local creative cafes) and growing blurring with grocery (e.g., supermarket deli/food-to-go counters and in-store cafés competing for the same share of wallet)."
          }
        ]
      },
      {
        heading: "Part (b) — Sustainable Growth Strategies for Emergent Irish Food Entrepreneurs",
        meta: "60% of Marks · Write in ~24 mins (~395 words)",
        blocks: [
          {
            subhead: "1. Climb the Grocery Learning Ladder Progressively",
            text: "Because national multiples impose demanding EPOS, packaging, credit, and RDC standards, emergent food entrepreneurs should build operational capability stepwise along the Grocery Learning Ladder (as achieved by Irish brands like Macroom Mozzarella): (1) Farmers’ Markets (testing product, pricing, and direct feedback), (2) Local Independent Retailers (e.g., local SuperValu/Centra stores where owners hold ~5% local buying discretion), (3) Specialist Delis & Foodhalls, (4) Multiples via Central Billing (direct store delivery without full RDC demands), and finally (5) National Multiples via Central Distribution."
          },
          {
            subhead: "2. Leverage Retail Supplier Development Programmes & Foodservice Entry",
            text: "To overcome high retail concentration barriers, start-ups should apply to structured Irish incubators — notably Musgrave/SuperValu’s Food Academy (~300 producers supported via non-conforming direct-to-store entry), Lidl Kickstart, and Grow with Aldi — which provide mentorship on packaging, food safety, margins, and route-to-market readiness. Alternatively, entrepreneurs can target foodservice (independent cafes and hotels), which offers more flexible delivery terms and actively seeks labour-saving, locally sourced ingredients with strong provenance stories."
          },
          {
            subhead: "3. Choose the Right Distribution Model & Avoid Being a ‘Busy Fool’",
            text: "A pivotal strategic choice is how to physically get the product to customers without burning founder time on non-core driving (becoming a ‘busy fool’). Entrepreneurs evaluate four models:"
          },
          {
            type: "bullets",
            items: [
              "Own Distribution: Simple, flexible, and provides immediate customer feedback, but creates sunk van costs, poor vehicle utilisation, high geographic cost, zero appeal to multiples, and severe distraction from core production and brand building.",
              "Couriers: Useful for small, high-value niche orders while retaining direct customer contact, but expensive and risks losing cold-chain control.",
              "Agency Agreement: An agent sells on the producer’s behalf without taking legal title to stock, earning a commission, salary, or retainer — preserving ownership while buying sales expertise.",
              "Full-Service Distributor Agreement (e.g., Richmond, Sysco/Pallas, Stafford Lynch): The distributor takes legal title, buying at a wholesale price and reselling at a margin across a national network with strong buyer contacts. While gross margin % falls — e.g., on a €4/kg product, selling direct at €10/kg yields 60% GM, whereas selling to a distributor at €7/kg yields 43% GM — the entrepreneur must judge whether the distributor grows total sales volume, net profitability (via logistics scale), and brand reach, while carefully vetting its portfolio to avoid internal brand conflict and loss of customer feedback."
            ]
          },
          {
            subhead: "4. Align Channel Strategy with Target Purchase Occasions",
            text: "Finally, sustainable growth requires matching channel choice to where target consumers actually buy (e.g., All Real protein bars targeting gyms and convenience stores rather than only weekly grocery aisles) and delivering all six utilities for B2B buyers as well as end consumers."
          }
        ]
      }
    ],
    examinerRubric: [
      "Including the exact €17B / €11B ROI grocery figures, Big 3 ~65–70%, Discounters 25%, and foodservice 1/3 ingredient cost immediately proves command of Dr. Collins's slides.",
      "Always distinguish Agency Agreement (no title, commission) vs Distributor Agreement (takes title, margin) AND show the €4/€10 (60%) vs €4/€7 (43%) margin math!"
    ]
  }
];

/* ==========================================================================
   FE1200 Exam Notes / Cheat Sheet Modal (4 Tabs)
   ========================================================================== */
window.FE1200_CHEATSHEET = {
  format: `
    <div class="cs-section">
      <h3>UCC FE1200 Exam Format &amp; 90-Minute Pacing</h3>
      <div class="cs-grid">
        <div class="cs-card">
          <h4>Structure (2023, 2024 &amp; 2025 Papers)</h4>
          <ul>
            <li><strong>Duration:</strong> 1.5 Hours (90 minutes total)</li>
            <li><strong>Requirement:</strong> Attempt <strong>2 Questions</strong> out of 4 (equal marks)</li>
            <li><strong>Time per Question:</strong> <strong>45 minutes</strong> (4 mins plan + 41 mins writing)</li>
            <li><strong>Target Length:</strong> ~750&ndash;900 handwritten words + 1&ndash;2 quick labelled diagrams where asked to &ldquo;illustrate&rdquo;</li>
            <li><strong>Explicitly Excluded (per your notes):</strong> Inventory Management (Cycle/Safety Stock, Square Root Law, Carrying Costs) is <strong>NOT on the exam</strong>.</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>Exact Minute Split by Part Weighting</h4>
          <ul>
            <li><strong>40% / 60%:</strong> 4m Plan &middot; 17m Part (a) &middot; 24m Part (b)</li>
            <li><strong>50% / 50%:</strong> 4m Plan &middot; 20m Part (a) &middot; 21m Part (b)</li>
            <li><strong>70% / 30%:</strong> 4m Plan &middot; 29m Part (a) &middot; 12m Part (b)</li>
            <li><strong>80% / 20%:</strong> 4m Plan &middot; 33m Part (a) &middot; 8m Part (b)</li>
            <li><strong>25% / 50% / 25%:</strong> 4m Plan &middot; 10m (a) &middot; 21m (b) &middot; 10m (c)</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cs-section">
      <h3>Tutorial-to-Past-Paper Hit Map (Why Lecturer Said Focus on Tutorials!)</h3>
      <ul>
        <li><strong>Tutorial 1 (Channels, Intermediaries, Central Dist.):</strong> Literally became <strong>Winter 2024 Q1</strong> &amp; <strong>Winter 2025 Q1</strong>!</li>
        <li><strong>Tutorial 2 (Value &amp; 6 Utilities):</strong> High-probability standalone question &mdash; always give <em>both</em> Consumer &amp; B2B Customer examples.</li>
        <li><strong>Tutorial 3 (TCE Concepts &amp; M&amp;S&ndash;Northern Foods):</strong> Appeared in <strong>ALL THREE papers</strong> (Winter 2023 Q4, 2024 Q4 &amp; 2025 Q4)!</li>
        <li><strong>Store Visit Sheets (Shopper/Space &amp; Retailer SDGs):</strong> Appeared in <strong>Winter 2024 Q3b</strong> &amp; directly underpins sustainability/retailer questions.</li>
        <li><strong>Also High-Yield Past Papers:</strong> French &amp; Raven Power (2024 Q3 &amp; 2025 Q3), Central Dist. &amp; Sustainability (2024 Q2 &amp; 2023 Q3), Customer Service (2025 Q2 &amp; 2023 Q2a).</li>
      </ul>
    </div>`,

  frameworks: `
    <div class="cs-section">
      <h3>Essential Theorists, Definitions &amp; Formulas (1H1 Citations)</h3>
      <div class="cs-grid">
        <div class="cs-card">
          <h4>Channels, Value &amp; Service</h4>
          <ul>
            <li><strong>Stern, El-Ansary &amp; Coughlan (1996):</strong> Marketing Channel definition.</li>
            <li><strong>Christopher (1998 / 2016):</strong> Supply Chain definition; Pre-, Transaction &amp; Post-Transaction Customer Service.</li>
            <li><strong>Keynes (1936):</strong> &ldquo;Consumption is the sole end of all economic activity.&rdquo;</li>
            <li><strong>Zeithaml (1998):</strong> Perceived Value (&ldquo;gets&rdquo; vs &ldquo;gives&rdquo;).</li>
            <li><strong>Coyle et al. (1996):</strong> Time, Dependability, Communications, Convenience.</li>
            <li><strong>O&rsquo;Connell, Henchion &amp; Collins (2006):</strong> Hotel buyer service rankings (#1 Condition, #2 Quality, #3 Quantities; #14 Locally based).</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>Shopper, Power &amp; TCE</h4>
          <ul>
            <li><strong>Mick et al. (2004):</strong> Hyperchoice &rarr; cognitive misers (System 1).</li>
            <li><strong>Norfladt (2011):</strong> Sight = 83% of brain info (&ldquo;Unseen is Unsold&rdquo;).</li>
            <li><strong>Muruganantham &amp; Bhakat (2013):</strong> 5 Planned/Impulse buying types.</li>
            <li><strong>Tofighi &amp; Grohmann (2024):</strong> Horizontal PLB beside signpost boosts perceived quality; below hurts quality.</li>
            <li><strong>French &amp; Raven (1959):</strong> Reward, Coercive, Referent, Expert, Legitimate power.</li>
            <li><strong>Emerson (1962) / Gaski (1984) / Steiner (1984):</strong> P<sub>AB</sub>=D<sub>BA</sub>; Power vs Exercised Power; Brand vs Store switching.</li>
            <li><strong>Williamson (1979/85), Fearne (1996), Wathne &amp; Heide (2000):</strong> TCE, Opportunism, M&amp;S&ndash;NF case, 4 Controls (Selection, Monitoring, Incentives, Socialisation).</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cs-section">
      <h3>Key Formulas to Quote</h3>
      <ul>
        <li><strong>Gross Margin %</strong> = <code>((Retail Price &minus; Cost Price) / Retail Price) &times; 100</code> (e.g. Direct &euro;10/&euro;4 = 60%; Distributor &euro;7/&euro;4 = 43%; Tesco Quinlans Fish &euro;18/&euro;6 = 66.7%)</li>
        <li><strong>Customer Lifetime Value (CLV)</strong> = <code>Avg Transaction &times; Yearly Frequency &times; Life Expectancy</code> (e.g. &euro;150 &times; 52 &times; 10 = &euro;78,000)</li>
        <li><strong>Intermediary Contact Reduction:</strong> Direct <code>M &times; R</code> (4&times;4 = 16) vs With Intermediary <code>M + R</code> (4+4 = 8)</li>
      </ul>
    </div>`,

  examples: `
    <div class="cs-section">
      <h3>Irish &amp; UK Food Examples Bank (Drop Straight into Any Essay)</h3>
      <div class="cs-grid">
        <div class="cs-card">
          <h4>Channels, Distribution &amp; Utilities</h4>
          <ul>
            <li><strong>Channel Evolution:</strong> Centrally Prepared Meat (CPM) replacing in-store butchers; Beef channels bypassing auctions.</li>
            <li><strong>Intermediaries &amp; Margins:</strong> Quinlans Fish (&euro;6 &rarr; Musgrave &euro;12 &rarr; Centra &euro;18 vs Tesco &euro;6 &rarr; &euro;18); Largo/Tayto vs Keogh&rsquo;s.</li>
            <li><strong>Centralised Dist.:</strong> ASDA / Tesco / Musgrave RDCs; Cross-Docking; Pick by Line; Tosca reusable crates.</li>
            <li><strong>6 Utilities:</strong> Aldi Naas/Mitchelstown RDC (Place/Time/Form), Centra 6-unit split cases (Lot Size), GS1/RFID (Info), EDI/Apple Pay (Possession).</li>
            <li><strong>Customer Service:</strong> Tesco apple crunch test; Avonmore shelf-replenishment staff; Batchelors beans stockout.</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>Shopper, Power, SDGs &amp; TCE</h4>
          <ul>
            <li><strong>Shopper &amp; Space:</strong> Dunnes Bandon Rd racetrack (Sheridan&rsquo;s/Whelan&rsquo;s/bakery), Simply Better beside Dolmio, St. Dalfour misclassification, Food Academy isolation critique, cereal + vitamin gummies, spider wells.</li>
            <li><strong>Power &amp; Brands:</strong> Top Irish brands (Coca-Cola, Cadbury, Brennans, Avonmore, Tayto); M&amp;S Referent &amp; Expert power; UK GCA.</li>
            <li><strong>SDGs:</strong> FoodCloud (SDG 2/12), Dunnes Caf&eacute; Sol &amp; Scally&rsquo;s SuperValu Clonakilty quiet evenings (SDG 3), Food Academy ~300 SMEs / Lidl Kickstart / Grow with Aldi (SDG 8), UK HFSS 2021 (SDG 3 critique), M&amp;S Fill Your Own &amp; Re-turn DRS (SDG 14).</li>
            <li><strong>TCE &amp; M&amp;S:</strong> Northern Foods dedicated plants, 100&rarr;50&rarr;30&rarr;25% NPD, 3 visits/wk, 6-wk trials; Tesco&ndash;Silvercrest&ndash;ABP Horsemeat Scandal; Sainsbury GNX auctions.</li>
          </ul>
        </div>
      </div>
    </div>`,

  diagrams: `
    <div class="cs-section">
      <h3>4 High-Scoring Hand-Drawable Exam Diagrams</h3>
      <p style="color:var(--ink-muted); margin-bottom:1rem;">Whenever Dr. Collins writes <strong>&ldquo;illustrate&rdquo;</strong>, sketch the matching diagram cleanly in 1.5&ndash;2 minutes with labelled arrows and food examples.</p>
      ${window.FE1200_DIAGRAMS.channelVerticalHorizontal}
      ${window.FE1200_DIAGRAMS.intermediaryContacts}
      ${window.FE1200_DIAGRAMS.centralisedCrossDocking}
      ${window.FE1200_DIAGRAMS.tceContinuum}
    </div>`
};
