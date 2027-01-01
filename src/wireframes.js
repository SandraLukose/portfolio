// Shared SVG wireframes for Sketch (rough hand-drawn draft) and Live (final burgundy product)

export const PROJECTS = {
  notesharing: {
    id: 'notesharing',
    index: '01',
    type: 'FULL-STACK WEB APPLICATION',
    year: '2026',
    title: 'Online Note Sharing System',
    tags: 'UPLOAD · DISCOVER · SHARE',
    description:
      'A centralised platform that allows students to upload, share, discover and manage academic notes.',
    sketchCaption: 'EARLY PAPER WIREFRAME — SIDEBAR, SEARCH & NOTE GRID',
    liveCaption: 'FINAL PRODUCT — STRUCTURED LIBRARY & INSTANT UPLOAD',
    highlights: [
      { label: 'UPLOAD FLOW', detail: 'One-click note upload into subject folders' },
      { label: 'SMART DISCOVER', detail: 'Unified search bar with quick filter chips' },
      { label: 'NOTE LIBRARY', detail: 'Clean card grid with bookmarks & direct downloads' },
    ],
    sketchSvg: `
      <svg viewBox="0 0 420 220" class="wireframe-svg wireframe-svg--sketch" role="img" aria-label="Online Note Sharing System rough pencil sketch">
        <defs>
          <pattern id="gridSketchNS" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0v16" fill="none" stroke="#4a3133" stroke-opacity="0.1" stroke-width="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="220" fill="url(#gridSketchNS)" />

        <!-- Loose browser outline -->
        <path d="M34 26 Q34 19 43 20 L379 19 Q387 20 386 29 L385 193 Q386 201 377 200 L42 201 Q33 200 34 191 Z"
              fill="#f8f2e8" stroke="#3c2628" stroke-width="1.6" stroke-linecap="round" />
        <path d="M32 44 Q210 42 388 45" stroke="#3c2628" stroke-width="1.1" fill="none" />
        <circle cx="50" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <circle cx="62" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <circle cx="74" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <path d="M92 27 Q188 25 284 27 L283 37 Q188 39 92 38 Z" fill="none" stroke="#3c2628" stroke-width="0.9" stroke-dasharray="7 3" />
        <text x="104" y="34.8" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.4" font-style="italic" opacity="0.7">/notes? search</text>
        <!-- Rough upload btn -->
        <path d="M316 25 Q345 23 374 26 L373 39 Q345 41 316 38 Z" fill="none" stroke="#3c2628" stroke-width="1.1" />
        <text x="345" y="34.6" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic">+ upload?</text>

        <!-- Rough sidebar -->
        <path d="M119 44 Q117 122 118 201" stroke="#3c2628" stroke-width="1.1" stroke-dasharray="9 3" fill="none" />
        <text x="48" y="64" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="8.4" font-style="italic" font-weight="600" opacity="0.72">subjects</text>
        <g stroke="#3c2628" stroke-width="1" fill="none" stroke-opacity="0.55" stroke-dasharray="6 3">
          <rect x="46" y="75" width="58" height="13" rx="2" />
          <path d="M48 101 Q72 99 96 102" />
          <path d="M48 115 Q68 117 88 114" />
          <path d="M48 129 Q74 127 98 130" />
          <path d="M48 143 Q66 144 82 142" />
        </g>
        <text x="48" y="176" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic" opacity="0.6">quota bar</text>
        <path d="M48 182 L104 182 L104 187 L48 187 Z" fill="none" stroke="#3c2628" stroke-width="0.9" stroke-dasharray="4 2" />

        <!-- Rough search + filter -->
        <path d="M132 56 Q223 54 314 57 L313 74 Q223 76 132 73 Z" fill="none" stroke="#3c2628" stroke-width="1.1" />
        <text x="148" y="67.5" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.6" font-style="italic" opacity="0.68">search notes...</text>
        <path d="M322 56 Q347 54 372 57 L371 74 Q347 75 322 73 Z" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="6 2" />
        <text x="347" y="67.5" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic" opacity="0.7">filter?</text>

        <!-- Hand-drawn 3x2 wireframe cards with X crosses -->
        <g stroke="#3c2628" stroke-width="1" fill="none" stroke-opacity="0.75">
          <path d="M132 86 L206 87 L205 134 L132 133 Z" />
          <path d="M132 86 L205 134 M206 87 L132 133" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M215 87 L289 86 L288 134 L216 134 Z" />
          <path d="M215 87 L288 134 M289 86 L216 134" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M298 86 L372 87 L371 133 L298 134 Z" />
          <path d="M298 86 L371 133 M372 87 L298 134" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M132 142 L206 143 L205 188 L132 187 Z" />
          <path d="M141 155 Q162 153 182 156 M141 165 Q168 166 190 164" stroke-opacity="0.45" />

          <path d="M215 143 L289 142 L288 188 L216 187 Z" />
          <path d="M224 155 Q245 153 265 156 M224 165 Q250 166 272 164" stroke-opacity="0.45" />

          <path d="M298 142 L372 143 L371 188 L298 187 Z" stroke-dasharray="5 3" stroke-opacity="0.58" />
          <path d="M335 160 L335 172 M329 166 L341 166" stroke-width="1.2" />
        </g>
        <text x="335" y="182" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6" font-style="italic" opacity="0.65">add PDF?</text>
      </svg>
    `,
    liveSvg: `
      <svg viewBox="0 0 420 220" class="wireframe-svg wireframe-svg--live" role="img" aria-label="Online Note Sharing System final product mock-up">
        <!-- Background drafting ticks -->
        <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1" fill="none">
          <path d="M24 28h372M24 192h372" stroke-dasharray="3 5" />
        </g>

        <!-- Browser frame -->
        <rect x="34" y="20" width="352" height="180" rx="10" fill="#FFF0DC" stroke="currentColor" stroke-width="2" />
        <!-- Top window bar -->
        <line x1="34" y1="44" x2="386" y2="44" stroke="currentColor" stroke-width="1.3" />
        <circle cx="50" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="62" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="74" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <!-- URL bar -->
        <rect x="92" y="26" width="192" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.6" />
        <text x="104" y="34.8" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.5" letter-spacing="0.9" opacity="0.68">notes.campus / discover</text>
        <!-- Upload pill button in top bar -->
        <rect x="316" y="25" width="58" height="14" rx="7" fill="currentColor" />
        <text x="345" y="34.6" text-anchor="middle" fill="#FFF0DC" font-family="Instrument Sans, sans-serif" font-size="6.2" font-weight="600" letter-spacing="1">+ UPLOAD</text>

        <!-- Left sidebar -->
        <line x1="118" y1="44" x2="118" y2="200" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
        <text x="48" y="64" fill="currentColor" font-family="Bebas Neue, sans-serif" font-size="11" letter-spacing="1">NOTEHUB</text>
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65">
          <rect x="46" y="75" width="58" height="13" rx="3" fill="currentColor" fill-opacity="0.1" stroke-opacity="0.85" />
          <line x1="53" y1="81.5" x2="88" y2="81.5" />
          <line x1="48" y1="101" x2="96" y2="101" stroke-opacity="0.45" />
          <line x1="48" y1="115" x2="86" y2="115" stroke-opacity="0.45" />
          <line x1="48" y1="129" x2="99" y2="129" stroke-opacity="0.45" />
          <line x1="48" y1="143" x2="80" y2="143" stroke-opacity="0.45" />
        </g>
        <!-- Storage mini meter -->
        <text x="48" y="176" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.2" letter-spacing="1" opacity="0.6">LIBRARY</text>
        <rect x="48" y="182" width="56" height="4" rx="2" fill="none" stroke="currentColor" stroke-width="1" />
        <rect x="48" y="182" width="38" height="4" rx="2" fill="currentColor" />

        <!-- Search bar -->
        <rect x="132" y="56" width="182" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="144" cy="65" r="3.2" fill="none" stroke="currentColor" stroke-width="1.1" />
        <line x1="146.5" y1="67.5" x2="149" y2="70" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <line x1="156" y1="65" x2="234" y2="65" stroke="currentColor" stroke-width="1" stroke-opacity="0.35" stroke-linecap="round" />
        <!-- Filter chip -->
        <rect x="322" y="56" width="50" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="1.1" />
        <text x="347" y="67.5" text-anchor="middle" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.2" letter-spacing="1">FILTER</text>

        <!-- 3x2 Note cards grid -->
        <g fill="none" stroke="currentColor" stroke-width="1.2">
          <!-- Card 1 -->
          <rect x="132" y="86" width="74" height="48" rx="5" />
          <path d="M192 86v12l4-3 4 3V86" fill="currentColor" fill-opacity="0.18" stroke-width="1" />
          <line x1="141" y1="99" x2="178" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="141" y1="108" x2="193" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="141" y1="115" x2="184" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="141" y="122" width="24" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 2 -->
          <rect x="215" y="86" width="74" height="48" rx="5" />
          <line x1="224" y1="99" x2="268" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="224" y1="108" x2="276" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="224" y1="115" x2="260" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="224" y="122" width="28" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 3 -->
          <rect x="298" y="86" width="74" height="48" rx="5" />
          <line x1="307" y1="99" x2="345" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="307" y1="108" x2="360" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="307" y1="115" x2="352" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="307" y="122" width="22" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 4 -->
          <rect x="132" y="142" width="74" height="46" rx="5" />
          <line x1="141" y1="155" x2="180" y2="155" stroke-width="1.8" stroke-linecap="round" />
          <line x1="141" y1="164" x2="191" y2="164" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="141" y1="171" x2="173" y2="171" stroke-opacity="0.5" stroke-linecap="round" />
          <path d="M194 176l3 3 3-3M197 171v8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Card 5 -->
          <rect x="215" y="142" width="74" height="46" rx="5" />
          <line x1="224" y1="155" x2="262" y2="155" stroke-width="1.8" stroke-linecap="round" />
          <line x1="224" y1="164" x2="275" y2="164" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="224" y1="171" x2="255" y2="171" stroke-opacity="0.5" stroke-linecap="round" />
          <path d="M277 176l3 3 3-3M280 171v8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Card 6 dashed upload slot -->
          <rect x="298" y="142" width="74" height="46" rx="5" stroke-dasharray="4 3" stroke-opacity="0.65" />
          <path d="M335 161v10M330 166h10" stroke-width="1.5" stroke-linecap="round" />
        </g>
      </svg>
    `,
  },
};
