/* ==========================================================================
   EC2204 Business Economics 1 — Hand-Drawable SVG Diagrams & Exam Guide Tabs
   All 8 diagrams use semantic CSS tokens (light/dark safe) and match Dr.
   McElroy's lectures, tutorials, and handwritten notes.
   ========================================================================== */

window.EC2204_DIAGRAMS = {
  butterMarket2014_2017: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Tutorial 1: European Butter Market &mdash; 2014 Collapse vs 2017 Simultaneous Shock</span>
      </div>
      <svg viewBox="0 0 680 235" class="fe-svg" role="img" aria-label="Side by side supply and demand diagrams for European butter in 2014 showing leftward demand shift and lower price, versus 2017 showing simultaneous rightward demand shift and leftward supply shift causing sharply higher price">
        <!-- LEFT PANEL: 2014 -->
        <text x="165" y="18" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">2014: Russian Embargo (Demand Collapse)</text>
        <line x1="48" y1="32" x2="48" y2="195" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="48" y1="195" x2="296" y2="195" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="38" y="38" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P</text>
        <text x="296" y="211" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Q (Butter)</text>

        <!-- Supply 2014 (steep SR) -->
        <line x1="82" y1="184" x2="258" y2="48" stroke="var(--ink-muted)" stroke-width="2"/>
        <text x="262" y="50" fill="var(--ink-muted)" font-size="11" font-weight="700">S (SR)</text>

        <!-- D0 and D1 -->
        <line x1="92" y1="46" x2="274" y2="176" stroke="var(--accent)" stroke-width="2"/>
        <text x="276" y="176" fill="var(--accent)" font-size="11" font-weight="700">D&#8320;</text>
        <line x1="60" y1="74" x2="222" y2="188" stroke="var(--err)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="225" y="189" fill="var(--err)" font-size="11" font-weight="700">D&#8321;</text>

        <!-- Shift arrow D0->D1 -->
        <line x1="158" y1="90" x2="124" y2="112" stroke="var(--err)" stroke-width="1.6"/>
        <polygon points="121,114 130,113 125,106" fill="var(--err)"/>

        <!-- Equilibria E0 and E1 -->
        <circle cx="179" cy="109" r="3.5" fill="var(--accent)"/>
        <line x1="48" y1="109" x2="179" y2="109" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="179" y1="109" x2="179" y2="195" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="42" y="113" text-anchor="end" fill="var(--accent)" font-size="10" font-weight="700">P&#8320;</text>
        <text x="179" y="208" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">Q&#8320;</text>

        <circle cx="144" cy="136" r="3.5" fill="var(--err)"/>
        <line x1="48" y1="136" x2="144" y2="136" stroke="var(--err)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="144" y1="136" x2="144" y2="195" stroke="var(--err)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="42" y="140" text-anchor="end" fill="var(--err)" font-size="10" font-weight="700">P&#8321;</text>
        <text x="144" y="208" text-anchor="middle" fill="var(--err)" font-size="10" font-weight="700">Q&#8321;</text>

        <text x="165" y="226" text-anchor="middle" fill="var(--ink-muted)" font-size="10">24% EU exports lost &rarr; D shifts left &rarr; P &darr;&darr;, Q &darr;</text>

        <!-- Divider -->
        <line x1="340" y1="16" x2="340" y2="225" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4 4"/>

        <!-- RIGHT PANEL: 2017 -->
        <text x="515" y="18" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">2017: China/Tastes (D&uarr;) + Exits (S&darr;)</text>
        <line x1="392" y1="32" x2="392" y2="195" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="392" y1="195" x2="646" y2="195" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="382" y="38" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P</text>
        <text x="646" y="211" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Q (Butter)</text>

        <!-- S0 and S1 (left shift) -->
        <line x1="454" y1="186" x2="606" y2="56" stroke="var(--ink-muted)" stroke-width="2"/>
        <text x="610" y="58" fill="var(--ink-muted)" font-size="11" font-weight="700">S&#8320;</text>
        <line x1="414" y1="168" x2="554" y2="46" stroke="var(--warm)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="558" y="48" fill="var(--warm)" font-size="11" font-weight="700">S&#8321;</text>

        <!-- D0 and D1 (right shift) -->
        <line x1="416" y1="78" x2="574" y2="184" stroke="var(--ink-muted)" stroke-width="2"/>
        <text x="577" y="185" fill="var(--ink-muted)" font-size="11" font-weight="700">D&#8320;</text>
        <line x1="460" y1="42" x2="626" y2="162" stroke="var(--accent)" stroke-width="2"/>
        <text x="628" y="164" fill="var(--accent)" font-size="11" font-weight="700">D&#8321;</text>

        <!-- Equilibria E0 and E2 -->
        <circle cx="513" cy="136" r="3.5" fill="var(--ink-muted)"/>
        <line x1="392" y1="136" x2="513" y2="136" stroke="var(--ink-muted)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="386" y="140" text-anchor="end" fill="var(--ink-muted)" font-size="10" font-weight="700">P&#8320;</text>

        <circle cx="514" cy="81" r="4" fill="var(--accent)"/>
        <line x1="392" y1="81" x2="514" y2="81" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <line x1="514" y1="81" x2="514" y2="195" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="386" y="85" text-anchor="end" fill="var(--accent)" font-size="10" font-weight="700">P&#8321;&uarr;&uarr;</text>
        <text x="514" y="208" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">Q? (ambig.)</text>

        <text x="518" y="226" text-anchor="middle" fill="var(--ink-muted)" font-size="10">D&uarr; + S&darr; &rarr; P skyrockets unambiguously; Q ambiguous</text>
      </svg>
    </figure>`,

  supplyDemandShift: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">Supply Cost Shock (Coffee Beans) vs Movement Along vs Shift (Student Labour)</span>
      </div>
      <svg viewBox="0 0 680 225" class="fe-svg" role="img" aria-label="Left panel shows coffee equilibrium at P equals 4 and Q equals 120 shifting left due to bean costs to higher P and lower Q; right panel contrasts movement along labour supply from 14 to 17 euros versus leftward supply shift from compulsory Friday classes">
        <!-- Left: Coffee Market -->
        <text x="165" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Coffee Market: Bean Cost Rise (S&#8320; &rarr; S&#8321;)</text>
        <line x1="50" y1="32" x2="50" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="50" y1="188" x2="294" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="40" y="38" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P (&euro;)</text>
        <text x="294" y="204" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Q (Coffees)</text>

        <line x1="76" y1="48" x2="270" y2="178" stroke="var(--accent)" stroke-width="2"/>
        <text x="273" y="179" fill="var(--accent)" font-size="11" font-weight="700">D</text>

        <line x1="94" y1="182" x2="264" y2="54" stroke="var(--ink-muted)" stroke-width="2"/>
        <text x="268" y="56" fill="var(--ink-muted)" font-size="11" font-weight="700">S&#8320;</text>

        <line x1="66" y1="158" x2="220" y2="42" stroke="var(--err)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="224" y="45" fill="var(--err)" font-size="11" font-weight="700">S&#8321;</text>

        <!-- E0 (4, 120) -->
        <circle cx="177" cy="116" r="3.5" fill="var(--accent)"/>
        <line x1="50" y1="116" x2="177" y2="116" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="177" y1="116" x2="177" y2="188" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="44" y="120" text-anchor="end" fill="var(--accent)" font-size="10" font-weight="700">&euro;4</text>
        <text x="177" y="202" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">120</text>

        <!-- E1 -->
        <circle cx="149" cy="97" r="3.5" fill="var(--err)"/>
        <line x1="50" y1="97" x2="149" y2="97" stroke="var(--err)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="149" y1="97" x2="149" y2="188" stroke="var(--err)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <text x="44" y="100" text-anchor="end" fill="var(--err)" font-size="10" font-weight="700">P&#8321;&uarr;</text>
        <text x="149" y="202" text-anchor="middle" fill="var(--err)" font-size="10" font-weight="700">Q&#8321;&darr;</text>

        <text x="165" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Higher bean cost shifts S left &rarr; Movement ALONG D</text>

        <!-- Divider -->
        <line x1="340" y1="16" x2="340" y2="215" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4 4"/>

        <!-- Right: Student Labour -->
        <text x="515" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Student Labour: Movement (&euro;14&rarr;&euro;17) vs Shift</text>
        <line x1="396" y1="32" x2="396" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="396" y1="188" x2="646" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="386" y="38" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Wage</text>
        <text x="646" y="204" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Hours (L)</text>

        <!-- S0 and S1 -->
        <line x1="448" y1="180" x2="616" y2="54" stroke="var(--accent)" stroke-width="2"/>
        <text x="620" y="56" fill="var(--accent)" font-size="11" font-weight="700">S&#8320;</text>
        <line x1="408" y1="158" x2="556" y2="46" stroke="var(--warm)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="560" y="48" fill="var(--warm)" font-size="11" font-weight="700">S&#8321; (Fri classes)</text>

        <!-- Movement points A (€14) to B (€17) -->
        <circle cx="508" cy="135" r="3.8" fill="var(--ink)"/>
        <circle cx="556" cy="99" r="3.8" fill="var(--accent)"/>
        <line x1="396" y1="135" x2="508" y2="135" stroke="var(--ink-muted)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="396" y1="99" x2="556" y2="99" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="390" y="139" text-anchor="end" fill="var(--ink-muted)" font-size="10">&euro;14</text>
        <text x="390" y="103" text-anchor="end" fill="var(--accent)" font-size="10" font-weight="700">&euro;17</text>

        <!-- Shift arrow -->
        <line x1="550" y1="99" x2="492" y2="99" stroke="var(--warm)" stroke-width="1.6"/>
        <polygon points="488,99 496,95 496,103" fill="var(--warm)"/>
        <circle cx="486" cy="99" r="3.8" fill="var(--warm)"/>

        <text x="518" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Own wage &rarr; move along S&#8320; | Friday classes &rarr; shift left to S&#8321;</text>
      </svg>
    </figure>`,

  elasticityRevenue: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">PED &amp; Total Revenue (TR = P &times; Q): Inelastic (P&uarr; &rArr; TR&uarr;) vs Elastic (P&uarr; &rArr; TR&darr;)</span>
      </div>
      <svg viewBox="0 0 680 220" class="fe-svg" role="img" aria-label="Comparison of inelastic demand where raising price increases total revenue because price gain rectangle exceeds quantity loss rectangle, versus elastic demand where raising price reduces total revenue">
        <!-- Left: Inelastic (Nightclub €10->€12) -->
        <text x="165" y="18" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">Inelastic Demand (|PED| = 0.80 &lt; 1)</text>
        <line x1="52" y1="30" x2="52" y2="184" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="52" y1="184" x2="294" y2="184" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="42" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P</text>
        <text x="294" y="199" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Q</text>

        <!-- Gain rectangle (tall/wide) -->
        <rect x="52" y="74" width="118" height="44" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
        <text x="111" y="100" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">+Price Gain (+&euro;840)</text>
        <!-- Loss rectangle (narrow) -->
        <rect x="170" y="118" width="26" height="66" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1"/>
        <text x="218" y="156" text-anchor="start" fill="var(--err)" font-size="9.5" font-weight="700">&minus;Vol (&minus;&euro;800)</text>

        <!-- Steep Demand -->
        <line x1="146" y1="34" x2="226" y2="178" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="230" y="178" fill="var(--ink)" font-size="11" font-weight="700">D</text>
        <text x="46" y="78" text-anchor="end" fill="var(--accent)" font-size="10" font-weight="700">&euro;12</text>
        <text x="46" y="122" text-anchor="end" fill="var(--ink-muted)" font-size="10">&euro;10</text>
        <text x="168" y="198" text-anchor="middle" fill="var(--accent)" font-size="9.5">420</text>
        <text x="198" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">500</text>
        <text x="165" y="213" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="600">Price Gain &gt; Volume Loss &rArr; TR rises (&euro;5,000 &rarr; &euro;5,040)</text>

        <!-- Divider -->
        <line x1="340" y1="16" x2="340" y2="210" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4 4"/>

        <!-- Right: Elastic -->
        <text x="515" y="18" text-anchor="middle" fill="var(--warm)" font-size="11.5" font-weight="700">Elastic Demand (|PED| &gt; 1)</text>
        <line x1="392" y1="30" x2="392" y2="184" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="392" y1="184" x2="646" y2="184" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="382" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P</text>
        <text x="646" y="199" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">Q</text>

        <!-- Small Gain rectangle -->
        <rect x="392" y="92" width="78" height="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
        <text x="431" y="106" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="700">+Small Gain</text>
        <!-- Large Loss rectangle -->
        <rect x="470" y="114" width="110" height="70" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1"/>
        <text x="525" y="152" text-anchor="middle" fill="var(--err)" font-size="10" font-weight="700">&minus;Large Volume Loss</text>

        <!-- Flat Demand -->
        <line x1="406" y1="80" x2="636" y2="128" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="638" y="130" fill="var(--ink)" font-size="11" font-weight="700">D</text>
        <text x="386" y="96" text-anchor="end" fill="var(--warm)" font-size="10" font-weight="700">P&#8321;</text>
        <text x="386" y="118" text-anchor="end" fill="var(--ink-muted)" font-size="10">P&#8320;</text>
        <text x="470" y="198" text-anchor="middle" fill="var(--warm)" font-size="9.5">Q&#8321;</text>
        <text x="580" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">Q&#8320;</text>
        <text x="515" y="213" text-anchor="middle" fill="var(--warm)" font-size="10" font-weight="600">Volume Loss &gt; Price Gain &rArr; P&uarr; cuts TR (cut P to grow TR!)</text>
      </svg>
    </figure>`,

  costCurvesMRMC: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Short-Run MC/ATC &amp; Profit Max (MR = MC) + Long-Run Economies of Scale (LRAC)</span>
      </div>
      <svg viewBox="0 0 680 225" class="fe-svg" role="img" aria-label="Left panel shows J-shaped MC curve intersecting U-shaped ATC at its minimum point with MR equals MC profit maximisation; right panel shows saucer-shaped LRAC showing economies of scale, constant returns, and diseconomies of scale">
        <!-- Left: SR MC & ATC -->
        <text x="165" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Short Run: MC Cuts Min ATC &amp; MR = MC</text>
        <line x1="48" y1="30" x2="48" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="48" y1="188" x2="298" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="40" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Cost/P</text>
        <text x="298" y="203" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Q</text>

        <!-- Profit Box -->
        <rect x="48" y="92" width="166" height="32" fill="var(--accent-soft)" stroke="none"/>
        <text x="128" y="112" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">Economic Profit (P &gt; ATC)</text>

        <!-- Horizontal MR = P -->
        <line x1="48" y1="92" x2="280" y2="92" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="282" y="95" fill="var(--accent)" font-size="10" font-weight="700">P=MR</text>

        <!-- U-shaped ATC -->
        <path d="M 72 62 Q 168 175 268 106" fill="none" stroke="var(--warm)" stroke-width="2.2"/>
        <text x="270" y="109" fill="var(--warm)" font-size="10.5" font-weight="700">ATC</text>

        <!-- MC curve cutting ATC at its lowest point (~174, 128) and MR at (~214, 92) -->
        <path d="M 88 158 Q 146 168 174 128 T 236 44" fill="none" stroke="var(--err)" stroke-width="2.2"/>
        <text x="240" y="48" fill="var(--err)" font-size="10.5" font-weight="700">MC</text>

        <!-- Min ATC dot -->
        <circle cx="174" cy="128" r="3.6" fill="var(--warm)"/>
        <text x="164" y="148" text-anchor="end" fill="var(--warm)" font-size="9.2" font-weight="600">Min ATC</text>

        <!-- MR=MC dot -->
        <circle cx="214" cy="92" r="4" fill="var(--accent)"/>
        <line x1="214" y1="92" x2="214" y2="188" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="214" y="202" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">Q* (MR=MC)</text>

        <text x="165" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="9.8">MC &lt; ATC &rArr; ATC falls | MC &gt; ATC &rArr; ATC rises</text>

        <!-- Divider -->
        <line x1="340" y1="16" x2="340" y2="215" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4 4"/>

        <!-- Right: LRAC Economies vs Diseconomies -->
        <text x="515" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Long Run: Economies vs Diseconomies of Scale</text>
        <line x1="388" y1="30" x2="388" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="388" y1="188" x2="650" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="380" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">LRAC</text>
        <text x="650" y="203" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Scale (Q)</text>

        <!-- Regions -->
        <line x1="496" y1="44" x2="496" y2="188" stroke="var(--border-strong)" stroke-width="1.1" stroke-dasharray="3 3"/>
        <line x1="566" y1="44" x2="566" y2="188" stroke="var(--border-strong)" stroke-width="1.1" stroke-dasharray="3 3"/>

        <!-- LRAC curve -->
        <path d="M 404 66 Q 452 146 496 146 L 566 146 Q 608 146 642 74" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="634" y="66" fill="var(--accent)" font-size="11" font-weight="700">LRAC</text>

        <text x="444" y="170" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="700">Economies</text>
        <text x="444" y="182" text-anchor="middle" fill="var(--ink-muted)" font-size="8.8">(18k TEU ships)</text>
        <text x="531" y="170" text-anchor="middle" fill="var(--ink)" font-size="9.5" font-weight="700">MES / CRS</text>
        <text x="608" y="170" text-anchor="middle" fill="var(--err)" font-size="9.5" font-weight="700">Diseconomies</text>
        <text x="608" y="182" text-anchor="middle" fill="var(--ink-muted)" font-size="8.8">(bureaucracy)</text>

        <text x="518" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="9.8">Spreading FC &amp; bulk buying lower LRAC until coordination costs rise</text>
      </svg>
    </figure>`,

  monopolyWelfareDWL: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Patented Drug Monopoly vs Perfect Competition (CS, PS, &amp; Deadweight Loss)</span>
      </div>
      <svg viewBox="0 0 680 235" class="fe-svg" role="img" aria-label="Monopoly welfare diagram for a patented drug showing Demand P equals 100 minus Q, twice as steep MR equals 100 minus 2Q, flat MC equals 20, Monopoly equilibrium at Q equals 40 and P equals 60, competitive equilibrium at Q equals 80 and P equals 20, Consumer Surplus, Monopoly Producer Surplus rectangle, and Deadweight Loss triangle">
        <!-- Axes -->
        <line x1="76" y1="24" x2="76" y2="196" stroke="var(--ink)" stroke-width="1.7"/>
        <line x1="76" y1="196" x2="450" y2="196" stroke="var(--ink)" stroke-width="1.7"/>
        <text x="66" y="30" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-weight="700">P (&euro;)</text>
        <text x="454" y="200" fill="var(--ink-muted)" font-size="11" font-weight="700">Q</text>

        <!-- Coordinates: P=100 -> y=36; P=60 -> y=100; P=20 -> y=164; P=0 -> y=196 (1.6 px/€)
             Q=0 -> x=76; Q=40 -> x=204; Q=50 -> x=236; Q=80 -> x=332; Q=100 -> x=396 (3.2 px/unit) -->

        <!-- Monopoly CS triangle -->
        <polygon points="76,36 76,100 204,100" fill="var(--accent-soft)" stroke="none"/>
        <text x="116" y="84" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">CS (Monopoly)</text>
        <text x="116" y="96" text-anchor="middle" fill="var(--accent)" font-size="9.2">&euro;800</text>

        <!-- Monopoly PS / Profit rectangle -->
        <rect x="76" y="100" width="128" height="64" fill="var(--warm-soft)" stroke="none"/>
        <text x="140" y="130" text-anchor="middle" fill="var(--warm)" font-size="10.5" font-weight="700">Producer Surplus</text>
        <text x="140" y="144" text-anchor="middle" fill="var(--warm)" font-size="9.5">(Profit = &euro;1,600)</text>

        <!-- DWL Triangle -->
        <polygon points="204,100 204,164 332,164" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.2"/>
        <text x="246" y="148" text-anchor="middle" fill="var(--err)" font-size="10.5" font-weight="700">DWL</text>
        <text x="246" y="160" text-anchor="middle" fill="var(--err)" font-size="9.2">&euro;800</text>

        <!-- Horizontal MC = AC = P_pc = 20 -->
        <line x1="76" y1="164" x2="430" y2="164" stroke="var(--ink-muted)" stroke-width="2"/>
        <text x="432" y="168" fill="var(--ink-muted)" font-size="10.5" font-weight="700">MC = AC = P&#8346;&#8338; (&euro;20)</text>

        <!-- Demand curve P = 100 - Q -->
        <line x1="76" y1="36" x2="396" y2="196" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="400" y="192" fill="var(--ink)" font-size="11" font-weight="700">D (P=100&minus;Q)</text>

        <!-- MR curve MR = 100 - 2Q (twice as steep!) -->
        <line x1="76" y1="36" x2="236" y2="196" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 3"/>
        <text x="240" y="191" fill="var(--accent)" font-size="10.5" font-weight="700">MR</text>

        <!-- Guides & Dots -->
        <line x1="204" y1="100" x2="204" y2="196" stroke="var(--warm)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <line x1="76" y1="100" x2="204" y2="100" stroke="var(--warm)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <line x1="332" y1="164" x2="332" y2="196" stroke="var(--ink-muted)" stroke-width="1.2" stroke-dasharray="3 3"/>

        <circle cx="204" cy="164" r="3.8" fill="var(--accent)"/>
        <circle cx="204" cy="100" r="4.2" fill="var(--warm)"/>
        <circle cx="332" cy="164" r="3.8" fill="var(--ink)"/>

        <!-- Axis Labels -->
        <text x="70" y="40" text-anchor="end" fill="var(--ink-muted)" font-size="10">&euro;100</text>
        <text x="70" y="104" text-anchor="end" fill="var(--warm)" font-size="10.5" font-weight="700">P&#8344;=&euro;60</text>
        <text x="70" y="168" text-anchor="end" fill="var(--ink-muted)" font-size="10">&euro;20</text>
        <text x="204" y="211" text-anchor="middle" fill="var(--warm)" font-size="10.5" font-weight="700">Q&#8344;=40</text>
        <text x="332" y="211" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Q&#8346;&#8338;=80</text>

        <!-- Callout card on right -->
        <rect x="466" y="34" width="202" height="122" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="480" y="54" fill="var(--ink)" font-size="10.5" font-weight="700">Generic Entry Effect:</text>
        <text x="480" y="72" fill="var(--ink-muted)" font-size="9.8">&bull; P falls &euro;60 &rarr; &euro;20</text>
        <text x="480" y="88" fill="var(--ink-muted)" font-size="9.8">&bull; Output doubles 40 &rarr; 80</text>
        <text x="480" y="104" fill="var(--accent)" font-size="9.8" font-weight="600">&bull; CS jumps &euro;800 &rarr; &euro;3,200</text>
        <text x="480" y="120" fill="var(--err)" font-size="9.8" font-weight="600">&bull; DWL (&euro;800) eliminated!</text>
        <text x="480" y="142" fill="var(--ink-muted)" font-size="9.2">Trade-off: patents fund R&amp;D.</text>
      </svg>
    </figure>`,

  comparativeAdvantagePPF: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Lecture 7: Ireland vs Portugal Straight-Line PPFs &amp; Consuming Beyond the PPF</span>
      </div>
      <svg viewBox="0 0 680 225" class="fe-svg" role="img" aria-label="Production Possibilities Frontiers for Ireland max 80 food or 32 software and Portugal max 64 food or 16 software, highlighting Ireland producing at 28 software 10 food and consuming beyond its PPF at 18 software 41 food via trade">
        <!-- Left: Comparing Slopes -->
        <text x="165" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">1. Compare Slopes (Opportunity Costs)</text>
        <line x1="52" y1="30" x2="52" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="52" y1="188" x2="296" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="44" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Food</text>
        <text x="296" y="204" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Software</text>

        <!-- Ireland PPF (0,80) -> (32,0): y=44 -> 188 (1.8 px/food), x=52 -> 276 (7 px/soft) -->
        <line x1="52" y1="44" x2="276" y2="188" stroke="var(--accent)" stroke-width="2.4"/>
        <text x="214" y="138" fill="var(--accent)" font-size="10" font-weight="700">Ireland (slope &minus;2.5)</text>

        <!-- Portugal PPF (0,64) -> (16,0): y=73 -> 188, x=52 -> 164 -->
        <line x1="52" y1="73" x2="164" y2="188" stroke="var(--warm)" stroke-width="2.2"/>
        <text x="116" y="168" fill="var(--warm)" font-size="10" font-weight="700">Portugal (&minus;4.0)</text>

        <text x="46" y="48" text-anchor="end" fill="var(--accent)" font-size="9.5" font-weight="700">80</text>
        <text x="46" y="77" text-anchor="end" fill="var(--warm)" font-size="9.5" font-weight="700">64</text>
        <text x="164" y="201" text-anchor="middle" fill="var(--warm)" font-size="9.5" font-weight="700">16</text>
        <text x="276" y="201" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="700">32</text>
        <text x="168" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="9.6">IE: Abs. adv. in both; Comp. adv. in Software | PT: Food</text>

        <!-- Divider -->
        <line x1="340" y1="16" x2="340" y2="215" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4 4"/>

        <!-- Right: Ireland Consumes Beyond PPF -->
        <text x="515" y="18" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">2. Ireland Consumes Beyond PPF (ToT = 3.1)</text>
        <line x1="396" y1="30" x2="396" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <line x1="396" y1="188" x2="646" y2="188" stroke="var(--ink)" stroke-width="1.6"/>
        <text x="388" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Food</text>
        <text x="646" y="204" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-weight="700">Software</text>

        <!-- Ireland PPF -->
        <line x1="396" y1="44" x2="620" y2="188" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="390" y="48" text-anchor="end" fill="var(--ink-muted)" font-size="9.5">80</text>
        <text x="620" y="201" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">32</text>

        <!-- Produce (28, 10): x = 396 + 28*7 = 592, y = 188 - 10*1.8 = 170 -->
        <circle cx="592" cy="170" r="4" fill="var(--warm)"/>
        <text x="598" y="164" fill="var(--warm)" font-size="9.8" font-weight="700">Produce (28, 10)</text>

        <!-- Self-sufficiency at 18S would be (18, 35): x=522, y=125 -->
        <circle cx="522" cy="125" r="3.5" fill="var(--ink-muted)"/>
        <text x="516" y="142" text-anchor="end" fill="var(--ink-muted)" font-size="9.2">Max w/o trade (18,35)</text>

        <!-- Consume with trade (18, 41): x=522, y=188 - 41*1.8 = 114 -->
        <circle cx="522" cy="108" r="4.5" fill="var(--accent)"/>
        <line x1="592" y1="170" x2="522" y2="108" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="530" y="102" fill="var(--accent)" font-size="10" font-weight="700">Consume (18, 41) &mdash; BEYOND PPF!</text>

        <text x="518" y="218" text-anchor="middle" fill="var(--ink-muted)" font-size="9.6">Export 10 S, Import 31 F (2.5 &lt; 3.1 &lt; 4.0) &rArr; Both gain +2 S, +1 F</text>
      </svg>
    </figure>`,

  innovationProductProcess: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~2 mins</span>
        <span class="fe-diagram-cap">Lecture 8.1 &amp; 8.2: Product Innovation (D&uarr;), Process Innovation (S&uarr;) &amp; PPF Expansion</span>
      </div>
      <svg viewBox="0 0 680 215" class="fe-svg" role="img" aria-label="Three mini economic panels showing Product Innovation shifting Demand right, Process Innovation shifting Supply right, and Innovation expanding the PPF outward">
        <!-- Panel 1: Product Innovation -->
        <text x="106" y="18" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">Product Innov. (Demand)</text>
        <line x1="30" y1="30" x2="30" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <line x1="30" y1="168" x2="196" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="24" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10">P</text>
        <text x="196" y="182" text-anchor="end" fill="var(--ink-muted)" font-size="10">Q</text>
        <line x1="48" y1="158" x2="176" y2="48" stroke="var(--ink-muted)" stroke-width="1.8"/>
        <line x1="48" y1="68" x2="152" y2="158" stroke="var(--ink-muted)" stroke-width="1.8"/>
        <line x1="82" y1="42" x2="188" y2="136" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="155" y="160" fill="var(--ink-muted)" font-size="9.5">D&#8320;</text>
        <text x="188" y="144" fill="var(--accent)" font-size="10" font-weight="700">D&#8321;</text>
        <text x="108" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.3">Higher WTP (iPad, vaccine)</text>
        <text x="108" y="210" text-anchor="middle" fill="var(--accent)" font-size="9.3" font-weight="600">P&uarr; and Q&uarr;</text>

        <!-- Panel 2: Process Innovation -->
        <text x="340" y="18" text-anchor="middle" fill="var(--warm)" font-size="11" font-weight="700">Process Innov. (Supply)</text>
        <line x1="258" y1="30" x2="258" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <line x1="258" y1="168" x2="424" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="252" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="10">P</text>
        <text x="424" y="182" text-anchor="end" fill="var(--ink-muted)" font-size="10">Q</text>
        <line x1="278" y1="46" x2="404" y2="158" stroke="var(--ink-muted)" stroke-width="1.8"/>
        <line x1="276" y1="138" x2="386" y2="44" stroke="var(--ink-muted)" stroke-width="1.8"/>
        <line x1="312" y1="160" x2="418" y2="68" stroke="var(--warm)" stroke-width="2.2"/>
        <text x="389" y="46" fill="var(--ink-muted)" font-size="9.5">S&#8320;</text>
        <text x="418" y="64" fill="var(--warm)" font-size="10" font-weight="700">S&#8321;</text>
        <text x="340" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.3">Lower MC/ATC (containers, AI)</text>
        <text x="340" y="210" text-anchor="middle" fill="var(--warm)" font-size="9.3" font-weight="600">P&darr; and Q&uarr;</text>

        <!-- Panel 3: PPF Expansion -->
        <text x="572" y="18" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Relaxing Constraints (PPF)</text>
        <line x1="490" y1="30" x2="490" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <line x1="490" y1="168" x2="656" y2="168" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="485" y="36" text-anchor="end" fill="var(--ink-muted)" font-size="9">Other</text>
        <text x="656" y="182" text-anchor="end" fill="var(--ink-muted)" font-size="9">Software</text>
        <path d="M 490 66 Q 574 70 598 168" fill="none" stroke="var(--ink-muted)" stroke-width="1.9"/>
        <path d="M 490 66 Q 608 72 642 168" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="554" y="114" fill="var(--ink-muted)" font-size="9.5" font-weight="700">PPF&#8320;</text>
        <text x="622" y="102" fill="var(--accent)" font-size="9.5" font-weight="700">PPF&#8321;</text>
        <text x="572" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.3">Sector pivot (GenAI) or</text>
        <text x="572" y="210" text-anchor="middle" fill="var(--accent)" font-size="9.3" font-weight="600">economy-wide outward shift!</text>
      </svg>
    </figure>`,

  innovationValueChain: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">Hansen &amp; Birkinshaw (2007): The Innovation Value Chain (3 Stages &middot; 6 Links)</span>
      </div>
      <svg viewBox="0 0 680 185" class="fe-svg" role="img" aria-label="Innovation Value Chain flowchart showing Stage 1 Generate (In-house, Cross-pollination, External) flowing into Stage 2 Convert (Selection, Development) flowing into Stage 3 Diffuse (Companywide Spread), with weakest-link diagnostic KPIs underneath">
        <!-- Stage 1 -->
        <rect x="18" y="22" width="198" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="117" y="42" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">STAGE 01</text>
        <text x="117" y="60" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="700">GENERATE</text>
        <text x="117" y="79" text-anchor="middle" fill="var(--ink-muted)" font-size="10">1. In-house (within-unit)</text>
        <text x="117" y="95" text-anchor="middle" fill="var(--ink-muted)" font-size="10">2. Cross-pollination (across units)</text>
        <text x="117" y="111" text-anchor="middle" fill="var(--ink-muted)" font-size="10">3. External (customers/suppliers)</text>

        <!-- Arrow 1->2 -->
        <line x1="216" y1="75" x2="240" y2="75" stroke="var(--ink)" stroke-width="2"/>
        <polygon points="244,75 235,70 235,80" fill="var(--ink)"/>

        <!-- Stage 2 -->
        <rect x="245" y="22" width="190" height="106" rx="10" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.6"/>
        <text x="340" y="42" text-anchor="middle" fill="var(--warm)" font-size="10" font-weight="700">STAGE 02</text>
        <text x="340" y="60" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="700">CONVERT</text>
        <text x="340" y="81" text-anchor="middle" fill="var(--ink-muted)" font-size="10">4. Selection (screen &amp; fund)</text>
        <text x="340" y="99" text-anchor="middle" fill="var(--ink-muted)" font-size="10">5. Development (prototype/test)</text>
        <text x="340" y="116" text-anchor="middle" fill="var(--warm)" font-size="9.5" font-weight="600">KPI: % funded &middot; Mos to 1st sale</text>

        <!-- Arrow 2->3 -->
        <line x1="435" y1="75" x2="459" y2="75" stroke="var(--ink)" stroke-width="2"/>
        <polygon points="463,75 454,70 454,80" fill="var(--ink)"/>

        <!-- Stage 3 -->
        <rect x="464" y="22" width="198" height="106" rx="10" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <text x="563" y="42" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">STAGE 03</text>
        <text x="563" y="60" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="700">DIFFUSE</text>
        <text x="563" y="81" text-anchor="middle" fill="var(--ink-muted)" font-size="10">6. Spread &amp; scale across</text>
        <text x="563" y="97" text-anchor="middle" fill="var(--ink-muted)" font-size="10">markets, channels &amp; units</text>
        <text x="563" y="116" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="600">KPI: % penetration &middot; Mos to scale</text>

        <!-- Bottom banner -->
        <rect x="54" y="146" width="572" height="26" rx="13" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1"/>
        <text x="340" y="163" text-anchor="middle" fill="var(--ink)" font-size="10.2" font-weight="600">Weakest-Link Rule: Diagnose with evidence first &rarr; P&amp;G (Idea) &middot; Shell/Tenco (Convert) &middot; Sara Lee Sanex (Diffuse)</text>
      </svg>
    </figure>`,

  oligopolyPorterMap: `
    <figure class="fe-diagram-box">
      <div class="fe-diagram-head">
        <span class="pill-tag is-accent">Exam Sketch &middot; ~1.5 mins</span>
        <span class="fe-diagram-cap">Michael Porter's Five Forces &mdash; Linked Directly to Microeconomics</span>
      </div>
      <svg viewBox="0 0 680 210" class="fe-svg" role="img" aria-label="Porter's Five Forces diagram with Rivalry Among Existing Competitors in the center surrounded by Threat of New Entrants, Threat of Substitutes, Supplier Bargaining Power, and Buyer Bargaining Power, annotated with microeconomic links">
        <!-- Center: Rivalry -->
        <rect x="234" y="76" width="212" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="340" y="99" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Rivalry Among Competitors</text>
        <text x="340" y="116" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="600">Price war vs Non-price / Collusion</text>

        <!-- Top: New Entrants -->
        <rect x="234" y="10" width="212" height="44" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="340" y="29" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Threat of New Entrants</text>
        <text x="340" y="44" text-anchor="middle" fill="var(--ink-muted)" font-size="9.3">Barriers to entry &middot; Scale &middot; Patents</text>
        <line x1="340" y1="54" x2="340" y2="73" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="340,76 335,68 345,68" fill="var(--ink-muted)"/>

        <!-- Bottom: Substitutes -->
        <rect x="234" y="156" width="212" height="44" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="340" y="175" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Threat of Substitutes</text>
        <text x="340" y="190" text-anchor="middle" fill="var(--ink-muted)" font-size="9.3">High XED &amp; PED unless differentiated</text>
        <line x1="340" y1="156" x2="340" y2="137" stroke="var(--ink-muted)" stroke-width="1.6"/>
        <polygon points="340,134 335,142 345,142" fill="var(--ink-muted)"/>

        <!-- Left: Supplier Power -->
        <rect x="14" y="76" width="186" height="58" rx="8" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.4"/>
        <text x="107" y="99" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Supplier Power</text>
        <text x="107" y="115" text-anchor="middle" fill="var(--ink-muted)" font-size="9.2">Key inputs &middot; Holdup (GM/Fisher)</text>
        <line x1="200" y1="105" x2="231" y2="105" stroke="var(--warm)" stroke-width="1.6"/>
        <polygon points="234,105 226,100 226,110" fill="var(--warm)"/>

        <!-- Right: Buyer Power -->
        <rect x="480" y="76" width="186" height="58" rx="8" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.4"/>
        <text x="573" y="99" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Buyer Power</text>
        <text x="573" y="115" text-anchor="middle" fill="var(--ink-muted)" font-size="9.2">Elastic demand &middot; High FC pressure</text>
        <line x1="480" y1="105" x2="449" y2="105" stroke="var(--warm)" stroke-width="1.6"/>
        <polygon points="446,105 454,100 454,110" fill="var(--warm)"/>
      </svg>
    </figure>`
};

/* ==========================================================================
   EXAM GUIDE & FORMULA MODAL CONTENT (4 Tabs)
   ========================================================================== */
window.EC2204_CHEATSHEET = {
  format: `
    <div class="cs-section">
      <h3>Winter 2026 Official Exam Structure (Dr. Brendan McElroy)</h3>
      <div class="cs-callout">
        <strong>1.5 Hours (90 mins) &middot; Non-Programmable Calculator Allowed &middot; Separate Answer Books for Section A &amp; B</strong><br>
        &bull; <strong>Section A (50 marks &middot; ~45 mins):</strong> Short Questions &mdash; Attempt <strong>2 out of 3</strong> (~22 mins / 25 marks each).<br>
        &bull; <strong>Section B (50 marks &middot; ~45 mins):</strong> Long Essay Question &mdash; Attempt <strong>1 out of 2</strong> (45 mins / 50 marks).<br>
        &bull; If you over-answer in either section, clearly indicate which answers you wish to be graded!
      </div>

      <h3>Lecturer's Critical Exam Announcement</h3>
      <ul class="cs-list">
        <li><strong>Do NOT rely on past exam papers:</strong> This is Dr. McElroy's first year teaching EC2204; content and emphasis changed significantly. Prioritise this term's lectures, readings, tutorials, and the 10 official practice question sets.</li>
        <li><strong>No newspaper summaries in Section B:</strong> Exam essays will NOT rely on newspaper clippings, but follow the exact tutorial essay structure: <em>apply theory to the scenario, draw clearly labelled diagrams, and critically evaluate</em>.</li>
        <li><strong>Calculations require interpretation:</strong> Always show full workings, units, and a clear reasoned recommendation (including non-financial/PESTLE caveats).</li>
        <li><strong>Skipped topic (confirmed in your notes):</strong> Intertemporal Choice / Borrowing &amp; Lending (Lecture 4 slides 37&ndash;48: Julia &amp; Marco, MRS = MRT, &rho; = r) was crossed out <em>"NOT DOING IT"</em>.</li>
      </ul>

      <h3>Course-Wide Map: The 2 Pillars of EC2204</h3>
      <div class="cs-two-col">
        <div class="cs-mini-card">
          <h4>Pillar I: Constrained Optimisation</h4>
          <p><em>"Allocation of scarce resources among competing ends"</em> &mdash; Market vs Command (Smith/Hayek), Demand &amp; Supply, MU &amp; Elasticity, Production/Costs &amp; MR=MC, Consumer/Producer Surplus, Market Structures &amp; Porter's Five Forces.</p>
        </div>
        <div class="cs-mini-card">
          <h4>Pillar II: Creation of New Wealth</h4>
          <p><em>"The study of man in the ordinary business of life"</em> (relaxing constraints!) &mdash; Absolute &amp; Comparative Advantage (Ricardo/PPF), Innovation &amp; Creative Destruction (Schumpeter/Oslo/CORE Unit 2), Institutions (Lisa Cook), Innovation Value Chain (Hansen &amp; Birkinshaw).</p>
        </div>
      </div>
    </div>`,

  formulas: `
    <div class="cs-section">
      <h3>Essential EC2204 Formulas &amp; Decision Rules</h3>
      <div class="formula-grid">
        <div class="formula-card">
          <div class="formula-title">1. Shareholder Wealth &amp; NPV</div>
          <div class="formula-display mono">V&#8320; &times; Shares = &Sigma; &pi;&#8348; / (1 + k&#8337;)&#7511;<br>NPV = &Sigma; CF&#8348; / (1 + r)&#7511; &minus; Outlay<br>FV = PV &times; (1 + r)&#8319;</div>
          <div class="formula-meta">Accept if <strong>NPV &gt; 0</strong>. Higher risk &rarr; higher r &rarr; lower PV. Simple Payback = Outlay / Annual CF.</div>
          <div class="formula-trap">Watch-out: Always add Terminal / Resale Value to the final year's cash flow!</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">2. Equilibrium &amp; Comparative Advantage</div>
          <div class="formula-display mono">Equilibrium: Q&#8337; = Q&#8347;<br>OC of 1 Good X = Max Y / Max X<br>After-Trade = Prod &minus; Exp + Imp</div>
          <div class="formula-meta">Trade benefits BOTH iff Terms of Trade lie strictly between the two opportunity costs.</div>
          <div class="formula-trap">Watch-out: Show Production, Exports, Imports, and Consumption in separate columns!</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">3. Marginal Utility &amp; Elasticities (ORIGINAL BASE!)</div>
          <div class="formula-display mono">Equimarginal: MU&#8339;/P&#8339; = MU&#7527;/P&#7527;<br>PED = | ((Q&#8321;&minus;Q&#8320;)/Q&#8320;) &divide; ((P&#8321;&minus;P&#8320;)/P&#8320;) |<br>XED = %&Delta;Q&#8339; / %&Delta;P&#7527; &nbsp;|&nbsp; YED = %&Delta;Q / %&Delta;Y</div>
          <div class="formula-meta">PED &gt; 1 Elastic; &lt; 1 Inelastic (P&uarr; &rArr; TR&uarr;). XED &gt; 0 Substitutes, &lt; 0 Complements. YED &gt; 0 Normal, &lt; 0 Inferior.</div>
          <div class="formula-trap">CRITICAL: Use ORIGINAL values (Q&#8320;, P&#8320;) as base &mdash; NOT midpoint! Keep +/- signs on XED &amp; YED!</div>
        </div>

        <div class="formula-card">
          <div class="formula-title">4. Costs, Profit, Surplus &amp; Market Power</div>
          <div class="formula-display mono">TC = FC + VC &nbsp;|&nbsp; ATC = TC/Q &nbsp;|&nbsp; MC = &Delta;TC/&Delta;Q<br>Econ &pi; = TR &minus; Explicit &minus; Implicit Costs<br>Profit Max: MR = MC &nbsp;|&nbsp; Linear MR = 2&times; slope of D<br>CS = WTP &minus; P &nbsp;|&nbsp; PS = P &minus; Min Price</div>
          <div class="formula-meta">MC &lt; ATC &rArr; ATC falls; MC = ATC at min ATC. PC: P=MR=MC (LR P=AC). Monopoly: P &gt; MR = MC (creates DWL).</div>
          <div class="formula-trap">Slide typo fix: MC is &Delta;TC/&Delta;Q (not &Delta;Q/&Delta;input, which is Marginal Product!).</div>
        </div>
      </div>
    </div>`,

  thinkers: `
    <div class="cs-section">
      <h3>Key Thinkers, Readings &amp; High-Impact Examples</h3>
      <ul class="cs-list">
        <li><strong>Adam Smith (1776, <em>Wealth of Nations</em>):</strong> Division of labour &amp; pin factory (10 workers, 18 steps, ~50,000 pins/day); extent of the market; Invisible Hand (<em>butcher, brewer, baker</em>); warned against business collusion.</li>
        <li><strong>Friedrich Hayek (1945):</strong> Spontaneous order (<em>"human action, not human design"</em>); prices relay dispersed local scarcity information &amp; incentives. Pair with <strong>Leonard Read's <em>I, Pencil</em> (1958)</strong> (cedar/Oregon, graphite/Ceylon, pumice/Italy) &amp; <strong>Lincoln's 1861 Civil War cotton blockade</strong> (6&times; price jump &rarr; India/Egypt/Dobson &amp; Barlow).</li>
        <li><strong>Alfred Marshall (1890):</strong> Economics as <em>"the study of man in the ordinary business of life"</em>; knowledge, organisation, and external economies in industrial districts.</li>
        <li><strong>David Ricardo:</strong> Comparative advantage (opportunity cost / PPF slope) &mdash; Ireland vs Portugal (32S/80F vs 16S/64F; ToT 3.1) &amp; GenAI vs Humans (400D/80C vs 100D/40C).</li>
        <li><strong>Joseph Schumpeter (1911/1942) &amp; CORE Unit 2:</strong> 5 innovation categories; dynamic competition &amp; <strong>creative destruction</strong>; temporary innovation rents (Tech B &rarr; A in cheap-coal, high-wage Britain &mdash; Robert Allen) eroded by imitation.</li>
        <li><strong>OECD Oslo Manual (2018):</strong> Invention &ne; Innovation (must be implemented); commercial loss still counts as innovation; new-to-firm counts; Product (Demand) vs 6 Business Process functions (Supply/Cost).</li>
        <li><strong>Hansen &amp; Birkinshaw (2007, HBR) &mdash; Innovation Value Chain:</strong> Generate &rarr; Convert &rarr; Diffuse (6 links); <em>weakest-link rule</em>. Remedies: P&amp;G Connect &amp; Develop / Olay (Idea), Shell GameChanger &amp; Tenco (Convert), Sara Lee Sanex / Martin Mu&ntilde;oz (Diffuse). Failure warnings: Sony NIH, Emap &pound;100m, P&amp;G Pampers France delay.</li>
        <li><strong>Lisa Cook:</strong> Inclusive institutions, secure patent/property rights, and social stability are essential to unlock innovation (racial violence depressed African American patenting).</li>
        <li><strong>Michael Porter (2008):</strong> Five Forces (Entrants, Substitutes, Buyer Power, Supplier Power &mdash; GM &amp; Fisher Body holdup, Rivalry) + Tutorial cases (Butter 2014/17, <em>Think Twice About Price</em>, Eleonora Maersk, French Detergents &euro;361m, Malcom McLean &amp; <em>Ideal-X</em> 1956).</li>
      </ul>
    </div>`,

  diagrams: `
    <div class="cs-section">
      <h3>Must-Draw Exam Diagrams (Hand-Drawable in ~2 Mins)</h3>
      <p style="margin:0 0 0.85rem; color:var(--ink-muted); font-size:0.9rem;">Always label both axes (P/&euro; and Q, or Wage and Hours, or Good Y and Good X), original curves (D&#8320;, S&#8320;), shifted curves (D&#8321;, S&#8321;), arrows, and equilibrium points (E&#8320;, E&#8321;).</p>
      ${window.EC2204_DIAGRAMS.butterMarket2014_2017}
      ${window.EC2204_DIAGRAMS.supplyDemandShift}
      ${window.EC2204_DIAGRAMS.elasticityRevenue}
      ${window.EC2204_DIAGRAMS.costCurvesMRMC}
      ${window.EC2204_DIAGRAMS.monopolyWelfareDWL}
      ${window.EC2204_DIAGRAMS.oligopolyPorterMap}
      ${window.EC2204_DIAGRAMS.comparativeAdvantagePPF}
      ${window.EC2204_DIAGRAMS.innovationProductProcess}
      ${window.EC2204_DIAGRAMS.innovationValueChain}
    </div>`
};
