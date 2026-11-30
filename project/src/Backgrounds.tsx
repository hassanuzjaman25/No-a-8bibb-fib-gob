import React from 'react';

interface BgProps {
  type: string;
  frame: number;
  sec: number;
  shotProgress: number;
  trunkOpen?: boolean;
  calendarNoteVisible?: boolean;
  nightTint?: boolean;
  dawnTint?: boolean;
}

const BG_SVGS: Record<string, string> = {
  "abbas_room_calendar_wall": `
  <defs>
    <linearGradient id="bg_arc_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e3d2b3"/>
      <stop offset="65%" stop-color="#cfb892"/>
      <stop offset="100%" stop-color="#b89f78"/>
    </linearGradient>
    <radialGradient id="bg_arc_sun" cx="18%" cy="32%" r="60%">
      <stop offset="0%" stop-color="#fff5cc" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#fff5cc" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Wall base + ceiling wooden beam + plaster dado -->
  <rect width="720" height="650" fill="url(#bg_arc_wall)"/>
  <rect x="0" y="0" width="720" height="28" fill="#6b4a2b" stroke="#382412" stroke-width="3"/>
  <rect x="0" y="28" width="720" height="10" fill="#8f6a44"/>
  <!-- Ceiling fan / hanging bulb -->
  <line x1="360" y1="28" x2="360" y2="66" stroke="#3b2818" stroke-width="3.5"/>
  <path d="M 336 66 L 384 66 L 372 52 L 348 52 Z" fill="#59422e" stroke="#2e1e12" stroke-width="2.5"/>
  <circle cx="360" cy="76" r="10" fill="#fff6cc" stroke="#8c6e2e" stroke-width="2"/>
  <!-- Lower weathered dado wall + subtle plaster cracks -->
  <rect y="476" width="720" height="174" fill="#a8916e" opacity="0.72"/>
  <line x1="0" y1="476" x2="720" y2="476" stroke="#786245" stroke-width="3.5"/>
  <line x1="0" y1="482" x2="720" y2="482" stroke="#c9b492" stroke-width="1.5"/>
  <path d="M 255 110 L 266 138 L 260 162" fill="none" stroke="#967f5d" stroke-width="1.8" opacity="0.6"/>
  <path d="M 488 92 L 478 118 L 486 142" fill="none" stroke="#967f5d" stroke-width="1.8" opacity="0.55"/>
  <!-- Diagonal morning sunbeam from left window -->
  <polygon points="44,126 210,126 390,650 130,650" fill="#fff5cc" opacity="0.16"/>
  <rect width="720" height="650" fill="url(#bg_arc_sun)"/>

  <!-- LEFT WOODEN BARRED WINDOW (Village greenery + banana leaf + shutters) -->
  <rect x="44" y="124" width="166" height="196" rx="3" fill="#bed6db" stroke="#45301d" stroke-width="5.5"/>
  <circle cx="176" cy="158" r="16" fill="#fff2bd" opacity="0.88"/>
  <circle cx="84" cy="252" r="40" fill="#597d42"/>
  <circle cx="148" cy="244" r="34" fill="#466932"/>
  <circle cx="188" cy="264" r="28" fill="#688f4c"/>
  <rect x="44" y="276" width="166" height="44" fill="#728f4d"/>
  <!-- Window grill bars -->
  <g stroke="#362415" stroke-width="3.2">
    <line x1="86" y1="124" x2="86" y2="320"/><line x1="127" y1="124" x2="127" y2="320"/>
    <line x1="168" y1="124" x2="168" y2="320"/><line x1="44" y1="188" x2="210" y2="188"/>
    <line x1="44" y1="252" x2="210" y2="252"/>
  </g>
  <!-- Open paneled wooden shutters -->
  <rect x="16" y="124" width="28" height="196" fill="#785230" stroke="#362211" stroke-width="3"/>
  <rect x="22" y="140" width="16" height="72" fill="#634224" stroke="#362211" stroke-width="1.8"/>
  <rect x="22" y="226" width="16" height="78" fill="#634224" stroke="#362211" stroke-width="1.8"/>
  <rect x="210" y="124" width="28" height="196" fill="#785230" stroke="#362211" stroke-width="3"/>
  <rect x="216" y="140" width="16" height="72" fill="#634224" stroke="#362211" stroke-width="1.8"/>
  <rect x="216" y="226" width="16" height="78" fill="#634224" stroke="#362211" stroke-width="1.8"/>
  <rect x="34" y="320" width="186" height="12" rx="2" fill="#5e3e22" stroke="#301e0f" stroke-width="2.5"/>

  <!-- SMALL WOODEN WALL SHELF (under window-right: medicine bottles, brass glass, old radio/torch) -->
  <rect x="44" y="392" width="176" height="12" rx="2" fill="#6b4a2b" stroke="#362211" stroke-width="2.5"/>
  <rect x="64" y="362" width="18" height="30" rx="4" fill="#d9e8ed" stroke="#4a5e66" stroke-width="2"/>
  <rect x="92" y="368" width="16" height="24" rx="3" fill="#c78342" stroke="#522e12" stroke-width="2"/>
  <rect x="94" y="362" width="12" height="6" fill="#faf3e0" stroke="#522e12" stroke-width="1.6"/>
  <rect x="122" y="370" width="26" height="22" rx="2" fill="#466982" stroke="#1e3140" stroke-width="2"/>
  <rect x="160" y="356" width="42" height="36" rx="4" fill="#785e46" stroke="#332417" stroke-width="2.2"/>
  <circle cx="174" cy="374" r="8" fill="#423426"/>
  <rect x="186" y="368" width="10" height="12" fill="#d9c6a3"/>

  <!-- ICONIC WALL CALENDAR WITH 3 RED CIRCLES (Center Wall — Richly Detailed) -->
  <g transform="translate(362, 124)">
    <!-- Subtle wall shadow -->
    <rect x="-74" y="10" width="156" height="206" rx="4" fill="#4a3825" opacity="0.24"/>
    <circle cx="0" cy="-16" r="5.5" fill="#3d2c1e"/>
    <line x1="0" y1="-16" x2="-46" y2="4" stroke="#4d3a28" stroke-width="2.4"/>
    <line x1="0" y1="-16" x2="46" y2="4" stroke="#4d3a28" stroke-width="2.4"/>
    <rect x="-78" y="4" width="156" height="206" rx="4" fill="#faf3e0" stroke="#4a3623" stroke-width="3.5"/>
    <!-- Red & Scenic Village Header -->
    <rect x="-78" y="4" width="156" height="58" rx="4" fill="#9c3b30" stroke="#4a3623" stroke-width="3"/>
    <rect x="-66" y="14" width="132" height="38" rx="3" fill="#edd9af" stroke="#5e241d" stroke-width="1.8"/>
    <circle cx="38" cy="28" r="9" fill="#d97b38"/>
    <polygon points="-66,52 -24,26 18,52" fill="#5e7d45"/>
    <polygon points="-10,52 30,30 66,52" fill="#496635"/>
    <!-- Month bar -->
    <rect x="-70" y="68" width="140" height="18" rx="2" fill="#5c4228"/>
    <!-- Calendar Grid -->
    <g stroke="#b8a586" stroke-width="1.5">
      <line x1="-68" y1="112" x2="68" y2="112"/><line x1="-68" y1="138" x2="68" y2="138"/>
      <line x1="-68" y1="164" x2="68" y2="164"/><line x1="-68" y1="190" x2="68" y2="190"/>
      <line x1="-42" y1="90" x2="-42" y2="202"/><line x1="-14" y1="90" x2="-14" y2="202"/>
      <line x1="14" y1="90" x2="14" y2="202"/><line x1="42" y1="90" x2="42" y2="202"/>
    </g>
    <!-- Date dots inside cells -->
    <g fill="#5c4632" opacity="0.65">
      <circle cx="-55" cy="102" r="2.2"/><circle cx="-28" cy="102" r="2.2"/><circle cx="0" cy="102" r="2.2"/><circle cx="28" cy="102" r="2.2"/><circle cx="55" cy="102" r="2.2"/>
      <circle cx="-55" cy="126" r="2.2"/><circle cx="-28" cy="126" r="2.2"/><circle cx="0" cy="126" r="2.2"/><circle cx="28" cy="126" r="2.2"/><circle cx="55" cy="126" r="2.2"/>
      <circle cx="-55" cy="152" r="2.2"/><circle cx="-28" cy="152" r="2.2"/><circle cx="0" cy="152" r="2.2"/><circle cx="28" cy="152" r="2.2"/><circle cx="55" cy="152" r="2.2"/>
      <circle cx="-55" cy="176" r="2.2"/><circle cx="-28" cy="176" r="2.2"/><circle cx="0" cy="176" r="2.2"/><circle cx="28" cy="176" r="2.2"/><circle cx="55" cy="176" r="2.2"/>
    </g>
    <!-- 3 BOLD RED PEN CIRCLES -->
    <circle cx="-28" cy="102" r="10.5" fill="none" stroke="#c92a2a" stroke-width="3.2"/>
    <circle cx="28" cy="126" r="10.5" fill="none" stroke="#c92a2a" stroke-width="3.2"/>
    <circle cx="0" cy="176" r="11" fill="none" stroke="#c92a2a" stroke-width="3.5"/>
  </g>

  <!-- Hanging Washed White Panjabi + Prayer Cap on Wooden Peg + Switchboard -->
  <rect x="470" y="236" width="58" height="12" rx="3" fill="#5c3e26" stroke="#332010" stroke-width="2.2"/>
  <path d="M 476 248 L 522 248 L 528 384 L 470 384 Z" fill="#f3ede0" stroke="#4a3825" stroke-width="2.6"/>
  <line x1="499" y1="248" x2="499" y2="306" stroke="#8c7a5b" stroke-width="2.2"/>
  <line x1="484" y1="364" x2="514" y2="364" stroke="#c9b89c" stroke-width="1.8"/>
  <!-- Old Bakelite Switchboard -->
  <rect x="492" y="422" width="28" height="36" rx="3" fill="#e8dfc8" stroke="#4a3825" stroke-width="2.2"/>
  <rect x="498" y="430" width="6" height="8" fill="#3d2c1e"/><rect x="508" y="430" width="6" height="8" fill="#3d2c1e"/>

  <!-- Right Wooden Paneled Doorway with Latch & Threshold -->
  <rect x="550" y="184" width="138" height="466" fill="#593c21" stroke="#2e1d0f" stroke-width="4.5"/>
  <rect x="562" y="198" width="114" height="452" fill="#704d2c" stroke="#382412" stroke-width="3"/>
  <rect x="578" y="220" width="82" height="152" fill="#5e3f22" stroke="#382412" stroke-width="2.5"/>
  <rect x="578" y="394" width="82" height="198" fill="#5e3f22" stroke="#382412" stroke-width="2.5"/>
  <rect x="568" y="408" width="16" height="8" rx="2" fill="#d9b25f" stroke="#382412" stroke-width="1.5"/>

  <!-- WOODEN CHAUKI (চৌকি) + NAKSHI KANTHA + PILLOW + GLASSES + TIN TRUNK UNDERNEATH -->
  <g transform="translate(46, 478)">
    <!-- Floor shadow under chauki -->
    <ellipse cx="195" cy="174" rx="196" ry="14" fill="#3b2c1e" opacity="0.32"/>

    <!-- Chauki Wooden Legs & Railings -->
    <rect x="14" y="96" width="20" height="76" fill="#593b21" stroke="#2e1d0f" stroke-width="2.8"/>
    <rect x="358" y="96" width="20" height="76" fill="#593b21" stroke="#2e1d0f" stroke-width="2.8"/>
    <rect x="0" y="64" width="392" height="36" rx="4" fill="#785230" stroke="#332010" stroke-width="3.2"/>
    <line x1="12" y1="82" x2="380" y2="82" stroke="#593b21" stroke-width="2"/>
    <!-- Mattress & Patterned Kantha Chador -->
    <rect x="8" y="40" width="376" height="30" rx="8" fill="#dfd0b2" stroke="#4d3a26" stroke-width="2.6"/>
    <rect x="8" y="52" width="376" height="18" rx="4" fill="#9c5646" stroke="#4d251c" stroke-width="2.2"/>
    <line x1="18" y1="61" x2="374" y2="61" stroke="#e8c882" stroke-width="2" stroke-dasharray="10 8"/>
    <!-- Pillow & Baba's Round Glasses beside pillow -->
    <rect x="22" y="16" width="106" height="32" rx="14" fill="#faf3e0" stroke="#6b5842" stroke-width="2.6"/>
    <line x1="36" y1="32" x2="114" y2="32" stroke="#d9c6a3" stroke-width="2"/>
    <circle cx="148" cy="34" r="8.5" fill="#e6f0f2" opacity="0.7" stroke="#2e1e12" stroke-width="2.6"/>
    <circle cx="169" cy="34" r="8.5" fill="#e6f0f2" opacity="0.7" stroke="#2e1e12" stroke-width="2.6"/>
    <line x1="156.5" y1="34" x2="160.5" y2="34" stroke="#2e1e12" stroke-width="2.5"/>
    <!-- Small Wooden Stool & Slippers by bedside -->
    <ellipse cx="44" cy="186" rx="14" ry="6" fill="#4f361e" stroke="#24170c" stroke-width="2"/>
    <ellipse cx="78" cy="189" rx="14" ry="6" fill="#4f361e" stroke="#24170c" stroke-width="2"/>
  </g>

  <!-- Cement Floor with Shital Pati (পাটি) Mat & Perspective Tile Grout -->
  <rect y="650" width="720" height="250" fill="#8f785c"/>
  <line x1="0" y1="650" x2="720" y2="650" stroke="#4d3d2c" stroke-width="3.5"/>
  <line x1="0" y1="735" x2="720" y2="735" stroke="#756149" stroke-width="2" opacity="0.65"/>
  <line x1="0" y1="820" x2="720" y2="820" stroke="#756149" stroke-width="2" opacity="0.65"/>
  <line x1="220" y1="650" x2="170" y2="900" stroke="#756149" stroke-width="2" opacity="0.55"/>
  <line x1="500" y1="650" x2="550" y2="900" stroke="#756149" stroke-width="2" opacity="0.55"/>
  <!-- Woven floor mat (পাটি) -->
  <polygon points="150,745 560,745 595,845 115,845" fill="#c7ad7f" stroke="#6b5336" stroke-width="2.8"/>
  <polygon points="168,756 542,756 572,834 138,834" fill="none" stroke="#9c4234" stroke-width="2.2"/>
`,
  "uttara_flat_living": `
  <defs>
    <linearGradient id="bg_uf_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2e8d4"/>
      <stop offset="100%" stop-color="#d6c2a1"/>
    </linearGradient>
    <linearGradient id="bg_uf_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a8c9d9"/>
      <stop offset="100%" stop-color="#ede2c8"/>
    </linearGradient>
  </defs>
  <rect width="720" height="650" fill="url(#bg_uf_wall)"/>
  <!-- Crown molding & baseboard -->
  <rect x="0" y="0" width="720" height="18" fill="#d9c6a3" stroke="#9e8765" stroke-width="2"/>
  <rect y="632" width="720" height="18" fill="#8f7556" stroke="#5c4632" stroke-width="2"/>
  <!-- Ceiling Fan -->
  <line x1="360" y1="18" x2="360" y2="54" stroke="#5c4632" stroke-width="4.5"/>
  <ellipse cx="360" cy="58" rx="96" ry="8" fill="#e6dcc6" stroke="#5c4632" stroke-width="2.2"/>
  <circle cx="360" cy="58" r="15" fill="#bfa684" stroke="#5c4632" stroke-width="2.5"/>

  <!-- Uttara Balcony Sliding Door + Detailed Dhaka Apartment Skyline -->
  <rect x="40" y="106" width="242" height="352" fill="url(#bg_uf_sky)" stroke="#523d28" stroke-width="5.5"/>
  <ellipse cx="105" cy="146" rx="34" ry="12" fill="#ffffff" opacity="0.72"/>
  <ellipse cx="222" cy="166" rx="28" ry="10" fill="#ffffff" opacity="0.65"/>
  <!-- Distant apartment buildings with lit windows -->
  <rect x="54" y="218" width="52" height="240" fill="#8599a6" stroke="#5d707d" stroke-width="2"/>
  <rect x="114" y="176" width="64" height="282" fill="#6f8491" stroke="#4d5e69" stroke-width="2"/>
  <rect x="186" y="230" width="76" height="228" fill="#8599a6" stroke="#5d707d" stroke-width="2"/>
  <g fill="#f5e6c4" opacity="0.82">
    <rect x="64" y="236" width="10" height="12"/><rect x="84" y="236" width="10" height="12"/>
    <rect x="64" y="264" width="10" height="12"/><rect x="84" y="264" width="10" height="12"/>
    <rect x="126" y="196" width="12" height="14"/><rect x="150" y="196" width="12" height="14"/>
    <rect x="126" y="226" width="12" height="14"/><rect x="150" y="226" width="12" height="14"/>
    <rect x="198" y="248" width="12" height="14"/><rect x="226" y="248" width="12" height="14"/>
  </g>
  <line x1="161" y1="106" x2="161" y2="458" stroke="#523d28" stroke-width="4.5"/>
  <!-- Balcony Railing + Potted Balcony Plant -->
  <rect x="40" y="352" width="242" height="9" fill="#3a434a"/>
  <g stroke="#3a434a" stroke-width="2.5">
    <line x1="72" y1="352" x2="72" y2="458"/><line x1="112" y1="352" x2="112" y2="458"/>
    <line x1="202" y1="352" x2="202" y2="458"/><line x1="242" y1="352" x2="242" y2="458"/>
  </g>
  <!-- Pleated Teal Curtains with Tiebacks -->
  <path d="M 30 98 L 86 98 L 76 468 L 30 468 Z" fill="#567371" stroke="#283837" stroke-width="2.8"/>
  <line x1="52" y1="98" x2="48" y2="468" stroke="#3c5452" stroke-width="2"/>
  <path d="M 236 98 L 292 98 L 292 468 L 246 468 Z" fill="#567371" stroke="#283837" stroke-width="2.8"/>
  <line x1="270" y1="98" x2="274" y2="468" stroke="#3c5452" stroke-width="2"/>
  <line x1="22" y1="98" x2="300" y2="98" stroke="#3d2815" stroke-width="6" stroke-linecap="round"/>

  <!-- Wall Art Frame + Floating Shelf + Wall Clock -->
  <rect x="330" y="138" width="152" height="104" rx="5" fill="#faf2dc" stroke="#6b4a2b" stroke-width="5"/>
  <rect x="344" y="152" width="124" height="76" fill="#d9c6a3"/>
  <polygon points="344,228 388,178 430,228" fill="#688552"/>
  <polygon points="396,228 434,188 468,228" fill="#4f6b3c"/>
  <circle cx="442" cy="174" r="10" fill="#e6a23c"/>
  <!-- Small floating decor shelf -->
  <rect x="336" y="284" width="140" height="12" rx="3" fill="#6b4a2b" stroke="#3b2614" stroke-width="2.2"/>
  <rect x="352" y="256" width="14" height="28" fill="#9c4234" stroke="#471d16" stroke-width="1.6"/>
  <rect x="368" y="260" width="12" height="24" fill="#3a6b85" stroke="#1b3542" stroke-width="1.6"/>
  <rect x="424" y="262" width="22" height="22" rx="4" fill="#d9a648" stroke="#5c421a" stroke-width="1.8"/>
  <circle cx="435" cy="252" r="12" fill="#4f7842"/>
  <!-- Wall Clock -->
  <g transform="translate(596, 174)">
    <circle cx="0" cy="0" r="42" fill="#faf3e0" stroke="#5c4228" stroke-width="4.5"/>
    <circle cx="0" cy="0" r="35" fill="none" stroke="#c7b293" stroke-width="1.5"/>
    <line x1="0" y1="0" x2="0" y2="-23" stroke="#2b1e14" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="18" y2="0" stroke="#2b1e14" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="4.5" fill="#9c3228"/>
  </g>
  <!-- Split AC Unit on upper right wall (authentic Uttara flat touch!) -->
  <rect x="526" y="54" width="166" height="44" rx="8" fill="#f5f0e4" stroke="#7d7261" stroke-width="2.8"/>
  <line x1="538" y1="84" x2="680" y2="84" stroke="#9e927f" stroke-width="3"/>
  <circle cx="672" cy="68" r="3.5" fill="#3a9c5c"/>

  <!-- Sofa Set + Center Coffee Table + Potted Plant -->
  <rect x="304" y="468" width="328" height="128" rx="14" fill="#6b5244" stroke="#382820" stroke-width="3.5"/>
  <rect x="324" y="516" width="288" height="62" rx="8" fill="#9c7e68" stroke="#382820" stroke-width="2.5"/>
  <line x1="468" y1="516" x2="468" y2="578" stroke="#594235" stroke-width="2.4"/>
  <rect x="338" y="486" width="58" height="42" rx="9" fill="#d9a648" stroke="#5c421a" stroke-width="2.2"/>
  <rect x="540" y="486" width="58" height="42" rx="9" fill="#567371" stroke="#283837" stroke-width="2.2"/>
  <rect x="292" y="514" width="26" height="108" rx="6" fill="#523d32" stroke="#2e211b" stroke-width="2.6"/>
  <rect x="618" y="514" width="26" height="108" rx="6" fill="#523d32" stroke="#2e211b" stroke-width="2.6"/>
  <!-- Coffee Table with Tea Cups & Newspaper -->
  <rect x="352" y="596" width="218" height="16" rx="4" fill="#6b4a2b" stroke="#362211" stroke-width="2.8"/>
  <rect x="368" y="612" width="12" height="36" fill="#4d341c"/>
  <rect x="542" y="612" width="12" height="36" fill="#4d341c"/>
  <rect x="394" y="582" width="18" height="14" rx="2" fill="#faf3e0" stroke="#594635" stroke-width="1.8"/>
  <rect x="444" y="588" width="58" height="8" rx="1" fill="#e8dfc8" stroke="#594635" stroke-width="1.6"/>
  <!-- Potted Fiddle Leaf Plant -->
  <rect x="652" y="574" width="46" height="60" rx="6" fill="#a85c42" stroke="#4d261a" stroke-width="2.6"/>
  <rect x="646" y="566" width="58" height="12" rx="3" fill="#b8694d" stroke="#4d261a" stroke-width="2.2"/>
  <circle cx="675" cy="534" r="34" fill="#4a733e" stroke="#243b1d" stroke-width="2.5"/>
  <circle cx="656" cy="516" r="22" fill="#5d8a4e" stroke="#243b1d" stroke-width="2.2"/>
  <!-- Tiled Living Room Floor + Woven Area Rug -->
  <rect y="650" width="720" height="250" fill="#c9b89c"/>
  <g stroke="#ab987c" stroke-width="2">
    <line x1="0" y1="734" x2="720" y2="734"/><line x1="0" y1="818" x2="720" y2="818"/>
    <line x1="180" y1="650" x2="140" y2="900"/><line x1="360" y1="650" x2="360" y2="900"/>
    <line x1="540" y1="650" x2="580" y2="900"/>
  </g>
  <polygon points="185,738 565,738 605,846 145,846" fill="#a86d58" opacity="0.72" stroke="#5c3528" stroke-width="2.5"/>
  <polygon points="205,750 545,750 578,834 172,834" fill="none" stroke="#f0e2c4" stroke-width="2" stroke-dasharray="8 6"/>
`,
  "telecom_office_desk": `
  <defs>
    <linearGradient id="bg_to_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ebe4d5"/>
      <stop offset="100%" stop-color="#cfc3ad"/>
    </linearGradient>
    <linearGradient id="bg_to_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9ec0d1"/>
      <stop offset="100%" stop-color="#dfebf0"/>
    </linearGradient>
  </defs>
  <rect width="720" height="650" fill="url(#bg_to_wall)"/>
  <!-- False Ceiling Grid & Bright LED Tube Panels -->
  <rect x="0" y="0" width="720" height="44" fill="#d9d0be" stroke="#9e927f" stroke-width="2.5"/>
  <rect x="112" y="14" width="210" height="16" rx="6" fill="#fffdf5" stroke="#8c8270" stroke-width="2.2"/>
  <rect x="398" y="14" width="210" height="16" rx="6" fill="#fffdf5" stroke="#8c8270" stroke-width="2.2"/>

  <!-- Wide Corporate Glass Window with Dhaka Skyline & Telecom Signal Tower -->
  <rect x="38" y="78" width="382" height="248" fill="url(#bg_to_sky)" stroke="#4a5b66" stroke-width="5.5"/>
  <!-- Venetian blind slats at top -->
  <rect x="40" y="80" width="378" height="28" fill="#d6cbb8" opacity="0.88"/>
  <line x1="40" y1="90" x2="418" y2="90" stroke="#9e927f" stroke-width="1.6"/>
  <line x1="40" y1="100" x2="418" y2="100" stroke="#9e927f" stroke-width="1.6"/>
  <!-- Highrise corporate towers outside -->
  <rect x="62" y="182" width="66" height="144" fill="#7c909c" stroke="#526470" stroke-width="2"/>
  <rect x="144" y="138" width="84" height="188" fill="#637682" stroke="#42525c" stroke-width="2"/>
  <rect x="242" y="164" width="76" height="162" fill="#7c909c" stroke="#526470" stroke-width="2"/>
  <rect x="334" y="196" width="64" height="130" fill="#899ca8" stroke="#526470" stroke-width="2"/>
  <!-- Telecom antenna tower on rooftop -->
  <line x1="186" y1="108" x2="186" y2="138" stroke="#3a434a" stroke-width="3.5"/>
  <circle cx="186" cy="112" r="4.5" fill="#d93829"/>
  <g fill="#e6f2f5" opacity="0.72">
    <rect x="158" y="156" width="12" height="14"/><rect x="180" y="156" width="12" height="14"/><rect x="202" y="156" width="12" height="14"/>
    <rect x="158" y="184" width="12" height="14"/><rect x="180" y="184" width="12" height="14"/><rect x="202" y="184" width="12" height="14"/>
    <rect x="256" y="182" width="12" height="14"/><rect x="284" y="182" width="12" height="14"/>
  </g>
  <line x1="229" y1="78" x2="229" y2="326" stroke="#4a5b66" stroke-width="4.5"/>

  <!-- Corporate Noticeboard + Telecom Signal Emblem -->
  <rect x="448" y="82" width="234" height="128" rx="6" fill="#d9c6a3" stroke="#6b5336" stroke-width="4"/>
  <rect x="466" y="100" width="58" height="46" fill="#faf5e8" stroke="#a6957c" stroke-width="1.8"/>
  <line x1="474" y1="114" x2="514" y2="114" stroke="#8c7a5b" stroke-width="2"/>
  <line x1="474" y1="126" x2="508" y2="126" stroke="#8c7a5b" stroke-width="2"/>
  <rect x="536" y="108" width="60" height="52" fill="#f5e3b8" stroke="#a6957c" stroke-width="1.8"/>
  <circle cx="636" cy="144" r="26" fill="#3a6b85" stroke="#1e3c4d" stroke-width="2.5"/>
  <path d="M 636 128 L 626 158 L 646 158 Z" fill="#faf3e0"/>

  <!-- Wooden Office File Cabinet / Bookshelf -->
  <rect x="448" y="232" width="234" height="252" rx="6" fill="#7d5d3b" stroke="#422e19" stroke-width="3.5"/>
  <g>
    <line x1="448" y1="298" x2="682" y2="298" stroke="#422e19" stroke-width="4"/>
    <rect x="466" y="248" width="24" height="48" fill="#b84237" stroke="#3d1c16" stroke-width="1.8"/>
    <rect x="496" y="248" width="24" height="48" fill="#3a7d5c" stroke="#1c4531" stroke-width="1.8"/>
    <rect x="526" y="248" width="24" height="48" fill="#d9a438" stroke="#6b4e1a" stroke-width="1.8"/>
    <rect x="556" y="248" width="24" height="48" fill="#466b8c" stroke="#1e3c4d" stroke-width="1.8"/>
    <rect x="596" y="266" width="64" height="30" rx="3" fill="#e8dfc8" stroke="#594635" stroke-width="1.8"/>
    <line x1="448" y1="370" x2="682" y2="370" stroke="#422e19" stroke-width="4"/>
    <rect x="466" y="320" width="24" height="48" fill="#466b8c" stroke="#1e3c4d" stroke-width="1.8"/>
    <rect x="496" y="320" width="24" height="48" fill="#8c5475" stroke="#422135" stroke-width="1.8"/>
    <rect x="526" y="320" width="24" height="48" fill="#b84237" stroke="#3d1c16" stroke-width="1.8"/>
    <rect x="562" y="328" width="22" height="40" fill="#5e7a52" stroke="#283822" stroke-width="1.8"/>
    <line x1="448" y1="442" x2="682" y2="442" stroke="#422e19" stroke-width="4"/>
  </g>

  <!-- Cubicle Partition + Executive Wooden Desk + Monitor + Desk Lamp + Files -->
  <rect x="38" y="422" width="382" height="228" fill="#99abb5" stroke="#4d5d66" stroke-width="3.5"/>
  <rect x="38" y="422" width="382" height="14" fill="#687a85" stroke="#4d5d66" stroke-width="2"/>
  <rect x="74" y="538" width="572" height="22" rx="4" fill="#6e4f30" stroke="#382512" stroke-width="3.2"/>
  <rect x="92" y="560" width="18" height="90" fill="#4f371f" stroke="#2e1e0f" stroke-width="2"/>
  <rect x="610" y="560" width="18" height="90" fill="#4f371f" stroke="#2e1e0f" stroke-width="2"/>
  <!-- Drawer pedestal under right desk -->
  <rect x="528" y="560" width="82" height="90" fill="#63462a" stroke="#332010" stroke-width="2.5"/>
  <line x1="528" y1="590" x2="610" y2="590" stroke="#332010" stroke-width="2"/>
  <line x1="528" y1="620" x2="610" y2="620" stroke="#332010" stroke-width="2"/>
  <rect x="560" y="572" width="18" height="5" rx="2" fill="#d9b25f"/>
  <rect x="560" y="602" width="18" height="5" rx="2" fill="#d9b25f"/>
  <!-- Monitor + Keyboard + Pen Stand + Coffee Mug + Stacked Files -->
  <rect x="130" y="454" width="114" height="72" rx="5" fill="#2c353d" stroke="#181d21" stroke-width="3"/>
  <rect x="138" y="462" width="98" height="56" fill="#d9e8ed"/>
  <line x1="150" y1="478" x2="218" y2="478" stroke="#6b8996" stroke-width="3"/>
  <line x1="150" y1="490" x2="202" y2="490" stroke="#8faab5" stroke-width="2.5"/>
  <rect x="176" y="526" width="22" height="12" fill="#3a434a"/>
  <rect x="266" y="512" width="24" height="26" rx="3" fill="#faf4e6" stroke="#594635" stroke-width="2"/>
  <rect x="304" y="508" width="18" height="30" rx="2" fill="#466b8c" stroke="#1e3140" stroke-width="1.8"/>
  <rect x="468" y="520" width="82" height="18" rx="2" fill="#faf3e0" stroke="#594635" stroke-width="2"/>
  <rect x="474" y="508" width="70" height="12" rx="2" fill="#e6d3b3" stroke="#594635" stroke-width="1.8"/>

  <!-- Polished Office Floor -->
  <rect y="650" width="720" height="250" fill="#a8b0b5"/>
  <g stroke="#899296" stroke-width="2">
    <line x1="0" y1="734" x2="720" y2="734"/><line x1="0" y1="818" x2="720" y2="818"/>
    <line x1="220" y1="650" x2="180" y2="900"/><line x1="360" y1="650" x2="360" y2="900"/>
    <line x1="500" y1="650" x2="540" y2="900"/>
  </g>
`,
  "mymensingh_village_home_courtyard": `
  <defs>
    <linearGradient id="bg_mv_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b8987c"/>
      <stop offset="55%" stop-color="#e3c69d"/>
      <stop offset="100%" stop-color="#f7e4be"/>
    </linearGradient>
  </defs>
  <rect width="720" height="535" fill="url(#bg_mv_sky)"/>
  <!-- Soft Morning Sun + Drifting Clouds + Birds -->
  <circle cx="585" cy="96" r="34" fill="#fff4cc" opacity="0.88"/>
  <circle cx="585" cy="96" r="56" fill="#fff4cc" opacity="0.22"/>
  <ellipse cx="176" cy="108" rx="88" ry="18" fill="#faf2dc" opacity="0.72"/>
  <ellipse cx="442" cy="84" rx="72" ry="14" fill="#faf2dc" opacity="0.65"/>
  <path d="M 275 112 Q 282 104 290 112 Q 298 104 305 112" fill="none" stroke="#5c4632" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M 326 96 Q 332 89 338 96 Q 344 89 350 96" fill="none" stroke="#5c4632" stroke-width="2" stroke-linecap="round"/>

  <!-- Layered Distant Green Village Trees & Bamboo Grove -->
  <path d="M 0 436 Q 82 372 175 430 Q 280 368 395 426 Q 515 365 628 424 Q 680 396 720 428 L 720 535 L 0 535 Z" fill="#4f7039"/>
  <path d="M 0 468 Q 95 426 195 462 Q 330 422 465 460 Q 595 424 720 464 L 720 535 L 0 535 Z" fill="#638748"/>
  <!-- Left Coconut Palm -->
  <g transform="translate(68, 535)">
    <path d="M 0 0 Q -12 -98 14 -222" fill="none" stroke="#6e5338" stroke-width="14" stroke-linecap="round"/>
    <g transform="translate(14, -222)">
      <path d="M 0 0 Q -60 -26 -94 18 Q -46 -6 0 0 Z" fill="#42662e" stroke="#28421b" stroke-width="2"/>
      <path d="M 0 0 Q -44 -64 -78 -34 Q -32 -32 0 0 Z" fill="#567d3d" stroke="#28421b" stroke-width="2"/>
      <path d="M 0 0 Q 16 -72 68 -46 Q 22 -36 0 0 Z" fill="#567d3d" stroke="#28421b" stroke-width="2"/>
      <path d="M 0 0 Q 62 -22 92 20 Q 44 -6 0 0 Z" fill="#42662e" stroke="#28421b" stroke-width="2"/>
      <circle cx="-6" cy="10" r="6" fill="#5c7d36" stroke="#28421b" stroke-width="1.6"/>
      <circle cx="6" cy="12" r="6" fill="#5c7d36" stroke="#28421b" stroke-width="1.6"/>
    </g>
  </g>
  <!-- Right Coconut Palm + Banana Leaves -->
  <g transform="translate(656, 535) scale(-1, 1)">
    <path d="M 0 0 Q -10 -95 14 -208" fill="none" stroke="#6e5338" stroke-width="13" stroke-linecap="round"/>
    <g transform="translate(14, -208)">
      <path d="M 0 0 Q -58 -28 -88 16 Q -42 -8 0 0 Z" fill="#42662e" stroke="#28421b" stroke-width="2"/>
      <path d="M 0 0 Q 14 -68 62 -44 Q 20 -34 0 0 Z" fill="#567d3d" stroke="#28421b" stroke-width="2"/>
      <path d="M 0 0 Q 58 -24 86 18 Q 40 -6 0 0 Z" fill="#42662e" stroke="#28421b" stroke-width="2"/>
    </g>
  </g>

  <!-- Bamboo Fence (বাঁশের বেড়া) along left & right edges -->
  <g stroke="#5e462b" stroke-width="3">
    <line x1="0" y1="496" x2="128" y2="496"/><line x1="0" y1="518" x2="128" y2="518"/>
    <line x1="22" y1="476" x2="22" y2="535"/><line x1="56" y1="476" x2="56" y2="535"/><line x1="90" y1="476" x2="90" y2="535"/>
    <line x1="592" y1="496" x2="720" y2="496"/><line x1="592" y1="518" x2="720" y2="518"/>
    <line x1="620" y1="476" x2="620" y2="535"/><line x1="654" y1="476" x2="654" y2="535"/><line x1="688" y1="476" x2="688" y2="535"/>
  </g>

  <!-- CLASSIC MYMENSINGH TIN-ROOF HOMESTEAD (টিনের চাল, বারান্দা, খুঁটি, দাওয়া) -->
  <g transform="translate(132, 286)">
    <!-- Main Pitched Corrugated Tin Roof with Eaves Shadow -->
    <polygon points="-32,0 228,-80 488,0" fill="#82654c" stroke="#3d2c1e" stroke-width="4"/>
    <polygon points="158,-55 228,-80 298,-55" fill="#9c7b5e" stroke="#3d2c1e" stroke-width="2.5"/>
    <g stroke="#543f2d" stroke-width="1.8" opacity="0.6">
      <line x1="28" y1="0" x2="168" y2="-56"/><line x1="100" y1="0" x2="196" y2="-68"/>
      <line x1="168" y1="0" x2="214" y2="-75"/><line x1="228" y1="0" x2="228" y2="-80"/>
      <line x1="288" y1="0" x2="242" y2="-75"/><line x1="356" y1="0" x2="260" y2="-68"/>
      <line x1="428" y1="0" x2="288" y2="-56"/>
    </g>
    <!-- House Wall + Corrugated Tin Vertical Panels -->
    <rect x="0" y="0" width="456" height="226" fill="#dfd0b2" stroke="#543f2b" stroke-width="3.5"/>
    <g stroke="#bfae8e" stroke-width="1.6" opacity="0.6">
      <line x1="38" y1="0" x2="38" y2="226"/><line x1="146" y1="0" x2="146" y2="226"/>
      <line x1="310" y1="0" x2="310" y2="226"/><line x1="418" y1="0" x2="418" y2="226"/>
    </g>
    <!-- Lower mud/cement dado -->
    <rect x="0" y="174" width="456" height="52" fill="#8f7354" opacity="0.85"/>
    <!-- Wooden Double Door & Barred Windows with Shutters -->
    <rect x="188" y="52" width="80" height="174" fill="#6b4a2b" stroke="#332010" stroke-width="3.5"/>
    <line x1="228" y1="52" x2="228" y2="226" stroke="#332010" stroke-width="2.8"/>
    <rect x="200" y="72" width="18" height="54" fill="#593c21"/><rect x="238" y="72" width="18" height="54" fill="#593c21"/>
    <rect x="46" y="56" width="82" height="80" fill="#47382a" stroke="#332010" stroke-width="3.2"/>
    <line x1="73" y1="56" x2="73" y2="136" stroke="#332010" stroke-width="2.4"/>
    <line x1="101" y1="56" x2="101" y2="136" stroke="#332010" stroke-width="2.4"/>
    <rect x="328" y="56" width="82" height="80" fill="#47382a" stroke="#332010" stroke-width="3.2"/>
    <line x1="355" y1="56" x2="355" y2="136" stroke="#332010" stroke-width="2.4"/>
    <line x1="383" y1="56" x2="383" y2="136" stroke="#332010" stroke-width="2.4"/>
    <!-- Verandah Pillars, Clothesline & Raised Mud Plinth (দাওয়া) -->
    <rect x="8" y="0" width="14" height="226" fill="#5c3e26" stroke="#2e1d0f" stroke-width="2.2"/>
    <rect x="434" y="0" width="14" height="226" fill="#5c3e26" stroke="#2e1d0f" stroke-width="2.2"/>
    <!-- Verandah steps -->
    <rect x="-16" y="226" width="488" height="22" rx="3" fill="#9c8462" stroke="#54422c" stroke-width="2.8"/>
    <rect x="180" y="248" width="96" height="14" rx="2" fill="#8a7252" stroke="#54422c" stroke-width="2.4"/>
  </g>

  <!-- Open Earthy Courtyard (উঠান) with Subtle Path & Grass Tufts -->
  <rect y="535" width="720" height="365" fill="#bfa67e"/>
  <line x1="0" y1="535" x2="720" y2="535" stroke="#786245" stroke-width="3"/>
  <!-- Courtyard worn footpath -->
  <ellipse cx="360" cy="695" rx="250" ry="74" fill="#ccb48d" opacity="0.65"/>
  <!-- Haystack (খড়ের গাদা) with straw strokes + Clay Pitcher (কলসি) + Hand Tube-well -->
  <path d="M 592 586 Q 600 506 648 488 Q 696 506 704 586 Z" fill="#cfa95d" stroke="#755925" stroke-width="2.8"/>
  <path d="M 622 522 L 614 574 M 648 504 L 648 578 M 674 522 L 682 574" fill="none" stroke="#9e7b36" stroke-width="2"/>
  <ellipse cx="88" cy="574" rx="22" ry="24" fill="#a8563c" stroke="#542416" stroke-width="2.5"/>
  <rect x="78" y="542" width="20" height="10" rx="2" fill="#994b33" stroke="#542416" stroke-width="2.2"/>
  <!-- Small Tulsi/Flower Pot near steps -->
  <rect x="134" y="554" width="32" height="32" rx="4" fill="#9c543a" stroke="#472316" stroke-width="2.2"/>
  <circle cx="150" cy="542" r="18" fill="#4a7338" stroke="#243b1b" stroke-width="2"/>
`,
  "highway_bus_interior": `
  <defs>
    <linearGradient id="bg_hb_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b8ced9"/>
      <stop offset="100%" stop-color="#f2e4c4"/>
    </linearGradient>
    <linearGradient id="bg_hb_body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d6cbb8"/>
      <stop offset="100%" stop-color="#aba08b"/>
    </linearGradient>
  </defs>
  <rect width="720" height="900" fill="url(#bg_hb_body)"/>
  <!-- Curved Bus Roof + Ceiling Lamp + Overhead Luggage Rack + Handrail -->
  <rect x="0" y="0" width="720" height="148" fill="#827a6e" stroke="#363029" stroke-width="3.5"/>
  <rect x="268" y="18" width="184" height="18" rx="8" fill="#fff6d6" stroke="#6b604e" stroke-width="2.5"/>
  <!-- Overhead luggage rack with bags -->
  <rect x="24" y="88" width="672" height="24" rx="8" fill="#59524a" stroke="#292521" stroke-width="3"/>
  <rect x="76" y="48" width="94" height="40" rx="8" fill="#7d4f3a" stroke="#361f16" stroke-width="2.6"/>
  <rect x="526" y="54" width="84" height="34" rx="6" fill="#466275" stroke="#1e2d36" stroke-width="2.6"/>
  <!-- Grab straps hanging from handrail -->
  <line x1="230" y1="112" x2="230" y2="146" stroke="#2e2a26" stroke-width="3"/>
  <circle cx="230" cy="154" r="9" fill="none" stroke="#363029" stroke-width="3.2"/>
  <line x1="490" y1="112" x2="490" y2="146" stroke="#2e2a26" stroke-width="3"/>
  <circle cx="490" cy="154" r="9" fill="none" stroke="#363029" stroke-width="3.2"/>

  <!-- Wide Intercity Bus Windows showing passing Bangladesh Green Paddy Fields, Village Huts & Electric Poles -->
  <rect x="26" y="170" width="320" height="250" rx="14" fill="url(#bg_hb_sky)" stroke="#33383d" stroke-width="6"/>
  <rect x="374" y="170" width="320" height="250" rx="14" fill="url(#bg_hb_sky)" stroke="#33383d" stroke-width="6"/>
  <!-- Clouds outside windows -->
  <ellipse cx="118" cy="214" rx="46" ry="12" fill="#ffffff" opacity="0.72"/>
  <ellipse cx="526" cy="208" rx="52" ry="13" fill="#ffffff" opacity="0.72"/>
  <!-- Passing green paddy fields & village tree line -->
  <rect x="30" y="344" width="312" height="72" fill="#6b8f47"/>
  <rect x="378" y="344" width="312" height="72" fill="#6b8f47"/>
  <rect x="30" y="382" width="312" height="34" fill="#597a3a"/>
  <rect x="378" y="382" width="312" height="34" fill="#597a3a"/>
  <circle cx="106" cy="322" r="34" fill="#4a6e35"/>
  <circle cx="256" cy="328" r="28" fill="#587d40"/>
  <circle cx="458" cy="322" r="36" fill="#4a6e35"/>
  <circle cx="614" cy="316" r="32" fill="#587d40"/>
  <!-- Small distant village tin hut outside right window -->
  <rect x="524" y="328" width="44" height="26" fill="#d6c2a1" stroke="#594635" stroke-width="2"/>
  <polygon points="518,328 546,312 574,328" fill="#82654c" stroke="#423122" stroke-width="2"/>
  <!-- Passing Highway Electric Pole & Wires -->
  <line x1="186" y1="202" x2="186" y2="416" stroke="#45423d" stroke-width="5"/>
  <line x1="162" y1="222" x2="210" y2="222" stroke="#45423d" stroke-width="4"/>
  <line x1="30" y1="224" x2="342" y2="236" stroke="#5c5852" stroke-width="1.5" opacity="0.7"/>
  <line x1="378" y1="238" x2="690" y2="224" stroke="#5c5852" stroke-width="1.5" opacity="0.7"/>
  <!-- Window center sliding divider -->
  <line x1="186" y1="170" x2="186" y2="420" stroke="#33383d" stroke-width="3" opacity="0.5"/>
  <line x1="534" y1="170" x2="534" y2="420" stroke="#33383d" stroke-width="3" opacity="0.5"/>
  <!-- Tied-back Maroon Bus Curtains -->
  <path d="M 30 174 L 74 174 L 54 416 L 30 416 Z" fill="#8c4438" stroke="#451f19" stroke-width="2.5"/>
  <path d="M 646 174 L 690 174 L 690 416 L 666 416 Z" fill="#8c4438" stroke="#451f19" stroke-width="2.5"/>

  <!-- Lower Window Sill & Bus Side Trim -->
  <rect x="0" y="428" width="720" height="24" fill="#5e574f" stroke="#292521" stroke-width="3"/>
  <!-- Detailed Intercity Bus Seats with White Headrest Covers & Steel Grab Rails -->
  <g transform="translate(48, 464)">
    <rect x="0" y="0" width="224" height="224" rx="18" fill="#41586b" stroke="#1d2833" stroke-width="3.5"/>
    <rect x="18" y="14" width="188" height="60" rx="10" fill="#f0ead8" stroke="#8c8270" stroke-width="2.2"/>
    <line x1="16" y1="146" x2="208" y2="146" stroke="#2c3e4d" stroke-width="3"/>
    <rect x="398" y="0" width="224" height="224" rx="18" fill="#41586b" stroke="#1d2833" stroke-width="3.5"/>
    <rect x="416" y="14" width="188" height="60" rx="10" fill="#f0ead8" stroke="#8c8270" stroke-width="2.2"/>
    <line x1="414" y1="146" x2="606" y2="146" stroke="#2c3e4d" stroke-width="3"/>
  </g>
  <!-- Ribbed Bus Floor & Center Aisle -->
  <rect y="675" width="720" height="225" fill="#59544f"/>
  <line x1="0" y1="675" x2="720" y2="675" stroke="#292521" stroke-width="3.5"/>
  <line x1="272" y1="675" x2="215" y2="900" stroke="#7d7770" stroke-width="3.5"/>
  <line x1="448" y1="675" x2="505" y2="900" stroke="#7d7770" stroke-width="3.5"/>
`,
  "village_bus_stand_afternoon": `
  <defs>
    <linearGradient id="bg_vbs_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a86d54"/>
      <stop offset="52%" stop-color="#e0a86e"/>
      <stop offset="100%" stop-color="#f7da9e"/>
    </linearGradient>
  </defs>
  <!-- Warm Golden Late-Afternoon Sky + Sun Glow + Evening Birds -->
  <rect width="720" height="545" fill="url(#bg_vbs_sky)"/>
  <circle cx="578" cy="142" r="46" fill="#fff0ba" opacity="0.9"/>
  <circle cx="578" cy="142" r="78" fill="#fff0ba" opacity="0.22"/>
  <ellipse cx="195" cy="118" rx="76" ry="15" fill="#fae2b4" opacity="0.58"/>
  <path d="M 380 120 Q 388 112 396 120 Q 404 112 412 120" fill="none" stroke="#4d3424" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M 426 142 Q 432 136 438 142 Q 444 136 450 142" fill="none" stroke="#4d3424" stroke-width="2" stroke-linecap="round"/>

  <!-- Layered Distant Village Trees & Banyan Silhouette -->
  <path d="M 0 432 Q 85 364 185 422 Q 295 360 422 418 Q 542 368 645 416 L 720 432 L 720 545 L 0 545 Z" fill="#476335"/>
  <path d="M 0 470 Q 120 428 245 466 Q 385 424 525 462 L 720 468 L 720 545 L 0 545 Z" fill="#597843"/>
  <!-- Electric Pole + Overhead Wires -->
  <line x1="482" y1="158" x2="482" y2="545" stroke="#3b332c" stroke-width="7"/>
  <line x1="448" y1="186" x2="516" y2="186" stroke="#3b332c" stroke-width="5"/>
  <line x1="454" y1="208" x2="510" y2="208" stroke="#3b332c" stroke-width="4"/>
  <line x1="0" y1="196" x2="482" y2="186" stroke="#3b332c" stroke-width="1.6" opacity="0.65"/>
  <line x1="482" y1="186" x2="720" y2="198" stroke="#3b332c" stroke-width="1.6" opacity="0.65"/>

  <!-- TIN-ROOF RURAL BUS STAND PASSENGER SHED (যাত্রী ছাউনি) -->
  <g transform="translate(46, 260)">
    <!-- Corrugated Roof -->
    <polygon points="-24,42 182,-24 388,42" fill="#7a5c44" stroke="#36261a" stroke-width="4"/>
    <g stroke="#523d2d" stroke-width="1.8" opacity="0.6">
      <line x1="44" y1="42" x2="148" y2="-10"/><line x1="114" y1="42" x2="168" y2="-18"/>
      <line x1="182" y1="42" x2="182" y2="-24"/><line x1="250" y1="42" x2="196" y2="-18"/>
      <line x1="320" y1="42" x2="216" y2="-10"/>
    </g>
    <!-- Shed Wall + Blue-Green Signboard Strip + Pillars -->
    <rect x="0" y="42" width="364" height="243" fill="#c7b293" stroke="#4d3a26" stroke-width="3.5"/>
    <rect x="76" y="48" width="212" height="24" rx="4" fill="#2e5945" stroke="#183326" stroke-width="2"/>
    <rect x="24" y="78" width="316" height="207" fill="#8f7b62" stroke="#4d3a26" stroke-width="3"/>
    <rect x="14" y="42" width="16" height="243" fill="#5e4632" stroke="#2e2014" stroke-width="2.5"/>
    <rect x="334" y="42" width="16" height="243" fill="#5e4632" stroke="#2e2014" stroke-width="2.5"/>
    <!-- Wooden Waiting Bench (বসার বেঞ্চ) -->
    <rect x="44" y="218" width="276" height="18" rx="4" fill="#6e4a2b" stroke="#33200f" stroke-width="3"/>
    <rect x="64" y="236" width="14" height="49" fill="#4f351d"/>
    <rect x="286" y="236" width="14" height="49" fill="#4f351d"/>
  </g>

  <!-- Roadside Tin Tea Stall (টং দোকান) on Right -->
  <g transform="translate(524, 342)">
    <polygon points="-14,24 96,-14 196,24" fill="#8c543e" stroke="#3d2218" stroke-width="3.2"/>
    <rect x="0" y="24" width="182" height="179" fill="#785e46" stroke="#38291d" stroke-width="3"/>
    <rect x="14" y="108" width="154" height="16" fill="#593f28" stroke="#2e1e12" stroke-width="2.5"/>
    <!-- Hanging Banana Bunch + Glass Biscuit Jars + Aluminum Tea Kettle -->
    <path d="M 142 36 Q 152 54 140 66 Q 130 56 142 36 Z" fill="#d9a638" stroke="#594112" stroke-width="1.8"/>
    <rect x="24" y="76" width="22" height="32" rx="4" fill="#e8dcc2" stroke="#4a3825" stroke-width="2"/>
    <rect x="54" y="80" width="22" height="28" rx="4" fill="#d9a54c" stroke="#4a3825" stroke-width="2"/>
    <circle cx="110" cy="94" r="15" fill="#b8c1c7" stroke="#3d4347" stroke-width="2.2"/>
    <rect x="134" y="92" width="14" height="16" rx="2" fill="#faf3e0" stroke="#594635" stroke-width="1.8"/>
  </g>

  <!-- Milestone Marker + Dusty Shoulder + Asphalt Highway with Center Dashes -->
  <rect y="545" width="720" height="72" fill="#b89f78"/>
  <rect x="444" y="566" width="26" height="34" rx="6" fill="#faf3e0" stroke="#4a3825" stroke-width="2.2"/>
  <rect x="444" y="566" width="26" height="12" rx="4" fill="#d9a638"/>
  <rect y="617" width="720" height="283" fill="#686560"/>
  <line x1="0" y1="617" x2="720" y2="617" stroke="#3d3934" stroke-width="3.5"/>
  <line x1="0" y1="748" x2="720" y2="748" stroke="#ebe2cc" stroke-width="5.5" stroke-dasharray="38 26" opacity="0.68"/>
`,
  "calendar_closeup_detail": `
  <defs>
    <linearGradient id="bg_cc_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9b492"/>
      <stop offset="100%" stop-color="#9e8765"/>
    </linearGradient>
    <radialGradient id="bg_cc_vign" cx="50%" cy="48%" r="68%">
      <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#241910" stop-opacity="0.38"/>
    </radialGradient>
  </defs>
  <rect width="720" height="900" fill="url(#bg_cc_wall)"/>
  <!-- Subtle wall plaster texture lines -->
  <line x1="0" y1="240" x2="720" y2="240" stroke="#ab9574" stroke-width="1.5" opacity="0.4"/>
  <line x1="0" y1="660" x2="720" y2="660" stroke="#8c7758" stroke-width="1.5" opacity="0.4"/>
  <!-- Brass Nail + Braided Hanging String -->
  <circle cx="360" cy="64" r="10" fill="#3b2b1d" stroke="#1f160e" stroke-width="3"/>
  <circle cx="358" cy="62" r="3" fill="#8c7356"/>
  <line x1="360" y1="64" x2="205" y2="118" stroke="#4d3a28" stroke-width="4.2"/>
  <line x1="360" y1="64" x2="515" y2="118" stroke="#4d3a28" stroke-width="4.2"/>

  <!-- Drop Shadow Behind Calendar -->
  <rect x="96" y="128" width="544" height="686" rx="10" fill="#3b2c1e" opacity="0.28"/>
  <!-- Large Crisp Bangladeshi Wall Calendar Page -->
  <rect x="86" y="118" width="548" height="686" rx="10" fill="#faf3e0" stroke="#4a3623" stroke-width="5"/>
  <!-- Metal Top Binding Strip -->
  <rect x="80" y="112" width="560" height="20" rx="4" fill="#5c4632" stroke="#2e2014" stroke-width="3"/>
  <!-- Crimson Banner with Bangladeshi Scenic River & Boat Print -->
  <rect x="86" y="132" width="548" height="152" fill="#9c3b30" stroke="#4a3623" stroke-width="4"/>
  <rect x="114" y="148" width="492" height="120" rx="6" fill="#edd9af" stroke="#5e241d" stroke-width="2.8"/>
  <circle cx="508" cy="186" r="24" fill="#d97b38"/>
  <polygon points="114,244 235,184 352,244" fill="#5e7d45"/>
  <polygon points="290,244 425,192 606,244" fill="#496635"/>
  <!-- River & Country Boat inside scenic calendar print -->
  <rect x="114" y="242" width="492" height="26" fill="#7da3b0"/>
  <path d="M 248 256 Q 290 268 332 256 Z" fill="#5c3e26" stroke="#2e1d0f" stroke-width="2"/>
  <polygon points="274,256 294,224 314,256" fill="#faf3e0" stroke="#4a3623" stroke-width="1.8"/>

  <!-- Month Header Strip -->
  <rect x="114" y="298" width="492" height="46" rx="6" fill="#5c4228"/>
  <!-- Calendar Grid (5 rows x 5 cols) -->
  <g stroke="#b8a586" stroke-width="2.2">
    <line x1="114" y1="360" x2="606" y2="360"/><line x1="114" y1="434" x2="606" y2="434"/>
    <line x1="114" y1="508" x2="606" y2="508"/><line x1="114" y1="582" x2="606" y2="582"/>
    <line x1="114" y1="656" x2="606" y2="656"/>
    <line x1="212" y1="360" x2="212" y2="656"/><line x1="310" y1="360" x2="310" y2="656"/>
    <line x1="408" y1="360" x2="408" y2="656"/><line x1="506" y1="360" x2="506" y2="656"/>
  </g>
  <!-- 3 Hand-Drawn Red Pen Circles on Dates -->
  <ellipse cx="163" cy="397" rx="31" ry="26" fill="none" stroke="#c92a2a" stroke-width="5.5"/>
  <ellipse cx="457" cy="471" rx="31" ry="26" fill="none" stroke="#c92a2a" stroke-width="5.5"/>
  <ellipse cx="359" cy="619" rx="35" ry="28" fill="none" stroke="#c92a2a" stroke-width="6.5"/>
  <!-- Cream Margin Box Below Today's Red Circle for Baba's Shaky Handwriting -->
  <rect x="114" y="672" width="492" height="108" rx="8" fill="#f5ead0" stroke="#c9b48f" stroke-width="2.4" stroke-dasharray="6 4"/>
  <rect width="720" height="900" fill="url(#bg_cc_vign)" pointer-events="none"/>
`
};

const CAL_DATES = [
  ['১', '২', '৩', '৪', '৫'],
  ['৮', '৯', '১০', '১১', '১২'],
  ['১৫', '১৬', '১৭', '১৮', '১৯'],
  ['২২', '২৩', '২৪', '২৫', '২৬'],
];

export const Background: React.FC<BgProps> = ({
  type,
  frame,
  trunkOpen = false,
  calendarNoteVisible = false,
  nightTint = false,
  dawnTint = false,
}) => {
  const inner = BG_SVGS[type] ?? BG_SVGS['abbas_room_calendar_wall'];
  const bulbPulse = 0.08 + 0.04 * Math.sin(frame * 0.18);
  const busParallax = -((frame * 2.2) % 60);

  return (
    <g>
      <g dangerouslySetInnerHTML={{ __html: inner }} />

      {type === 'highway_bus_interior' && (
        <g opacity="0.22" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round">
          <line x1={120 + busParallax} y1="248" x2={175 + busParallax} y2="248" />
          <line x1={480 + busParallax} y1="262" x2={545 + busParallax} y2="262" />
        </g>
      )}

      {type === 'abbas_room_calendar_wall' && !trunkOpen && (
        <g transform="translate(46, 478)">
          <rect x="128" y="102" width="176" height="66" rx="4" fill="#4b6673" stroke="#1f2e36" strokeWidth="3.2" />
          <line x1="128" y1="120" x2="304" y2="120" stroke="#1f2e36" strokeWidth="2.8" />
          <line x1="142" y1="138" x2="290" y2="138" stroke="#6b8996" strokeWidth="2" />
          <line x1="142" y1="152" x2="290" y2="152" stroke="#6b8996" strokeWidth="2" />
          <rect x="204" y="114" width="24" height="14" rx="2" fill="#d9b25f" stroke="#24333b" strokeWidth="2" />
        </g>
      )}

      {type === 'abbas_room_calendar_wall' && trunkOpen && (
        <g transform="translate(102, 648)">
          <ellipse cx="95" cy="78" rx="112" ry="14" fill="#2e2116" opacity="0.34" />
          <polygon points="0,0 185,0 172,-48 13,-48" fill="#3a525e" stroke="#1b282e" strokeWidth="3" />
          <rect x="0" y="0" width="185" height="72" rx="4" fill="#4b6673" stroke="#1b282e" strokeWidth="3.2" />
          <rect x="80" y="18" width="25" height="14" rx="2" fill="#d9b25f" stroke="#1b282e" strokeWidth="2" />
        </g>
      )}

      {type === 'calendar_closeup_detail' && (
        <g>
          <text
            x="360"
            y="330"
            textAnchor="middle"
            fill="#fff7e6"
            fontSize="26"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            অগ্রহায়ণ — এই মাসের পাতা
          </text>
          {CAL_DATES.map((row, r) =>
            row.map((num, c) => (
              <text
                key={`${r}_${c}`}
                x={163 + c * 98}
                y={407 + r * 74}
                textAnchor="middle"
                fill={
                  (r === 0 && c === 0) || (r === 1 && c === 3) || (r === 3 && c === 2)
                    ? '#a81c1c'
                    : '#3b2919'
                }
                fontSize="29"
                fontWeight="800"
                fontFamily="'Li Kaium Simanto Unicode', sans-serif"
              >
                {num}
              </text>
            ))
          )}
          {calendarNoteVisible && (
            <g transform="rotate(-1.2, 360, 728)">
              <text
                x="360"
                y="716"
                textAnchor="middle"
                fill="#59201b"
                fontSize="27"
                fontWeight="700"
                fontFamily="'Li Kaium Simanto Unicode', sans-serif"
              >
                “জাহিদ আইজ আসব,
              </text>
              <text
                x="360"
                y="756"
                textAnchor="middle"
                fill="#59201b"
                fontSize="27"
                fontWeight="700"
                fontFamily="'Li Kaium Simanto Unicode', sans-serif"
              >
                এইবার ঠিক আসব।”
              </text>
            </g>
          )}
        </g>
      )}

      {type === 'abbas_room_calendar_wall' && (
        <circle cx="360" cy="78" r="145" fill="#fff0bd" opacity={bulbPulse} pointerEvents="none" />
      )}

      {nightTint && (
        <rect width="720" height="900" fill="#181c36" opacity="0.42" pointerEvents="none" />
      )}
      {dawnTint && (
        <rect width="720" height="900" fill="#2c3554" opacity="0.28" pointerEvents="none" />
      )}
    </g>
  );
};