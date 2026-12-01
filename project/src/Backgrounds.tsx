import React from 'react';
import { interpolate } from 'remotion';

interface BgProps {
  type: string;
  frame: number;
  sec: number;
  shotProgress: number;
  afternoonTint?: boolean;
}

const BG_SVGS: Record<string, string> = {
  "firti_courtyard_panoramic": `
  <defs>
    <linearGradient id="bg_fcp_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d4b996"/>
      <stop offset="55%" stop-color="#ebd8bb"/>
      <stop offset="100%" stop-color="#f5ead4"/>
    </linearGradient>
    <linearGradient id="bg_fcp_yard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cfb48a"/>
      <stop offset="100%" stop-color="#b5976c"/>
    </linearGradient>
  </defs>
  <!-- PANORAMIC 1120x900 VILLAGE COURTYARD -->
  <rect width="1120" height="585" fill="url(#bg_fcp_sky)"/>
  <circle cx="920" cy="110" r="56" fill="#fff2cc" opacity="0.34"/>
  <circle cx="920" cy="110" r="36" fill="#fae2a2"/>
  <g fill="#f7efe0" opacity="0.88">
    <path d="M 140 120 C 140 108, 158 100, 174 102 C 184 84, 218 84, 228 102 C 244 100, 260 108, 260 120 Z"/>
    <path d="M 520 88 C 520 76, 538 68, 554 70 C 566 50, 604 50, 616 70 C 632 68, 648 76, 648 88 Z"/>
    <path d="M 800 135 C 800 124, 816 118, 830 120 C 840 104, 870 104, 880 120 C 894 118, 908 125, 908 135 Z"/>
  </g>
  <!-- Distant Silhouette Treeline -->
  <path d="M 0 475 Q 140 432 280 462 Q 440 425 600 458 Q 780 422 950 456 Q 1040 438 1120 455 L 1120 585 L 0 585 Z" fill="#8f9c6d" opacity="0.65"/>
  <path d="M 0 510 Q 180 478 360 504 Q 560 474 760 502 Q 940 478 1120 500 L 1120 585 L 0 585 Z" fill="#6f7f4e" opacity="0.82"/>

  <!-- RIGHT SIDE BAMBOO-MAT KITCHEN HUT + TREE -->
  <g transform="translate(1010, 590)">
    <ellipse cx="0" cy="4" rx="52" ry="10" fill="#5c4b34" opacity="0.30"/>
    <path d="M -14 0 C -11 -45, -9 -95, -8 -148 L 8 -148 C 9 -95, 11 -45, 14 0 Z" fill="#6e4b30" stroke="#3b2618" stroke-width="2.6"/>
    <path d="M 0 -148 L 8 -148 C 9 -95, 11 -45, 14 0 L 2 0 Z" fill="#543721"/>
    <path d="M -3 -120 L -26 -162" stroke="#543721" stroke-width="7" stroke-linecap="round"/>
    <path d="M 3 -128 L 28 -168" stroke="#543721" stroke-width="7" stroke-linecap="round"/>
    <path d="M -78 -145 C -88 -175, -62 -205, -30 -202 C -15 -225, 25 -225, 40 -200 C 72 -204, 92 -174, 78 -144 C 72 -122, 34 -116, 0 -122 C -34 -116, -70 -122, -78 -145 Z" fill="#465e35" stroke="#2c3d20" stroke-width="2.6"/>
    <path d="M -68 -162 C -76 -192, -48 -218, -18 -214 C -4 -244, 38 -244, 50 -212 C 74 -212, 82 -184, 64 -162 C 44 -144, 16 -144, 0 -150 C -22 -142, -56 -144, -68 -162 Z" fill="#5e7a44"/>
    <path d="M -52 -190 C -58 -216, -34 -240, -10 -238 C 4 -264, 42 -260, 48 -232 C 62 -224, 62 -198, 42 -186 C 24 -176, -8 -178, -24 -184 Z" fill="#7c9956"/>
  </g>
  <!-- Bamboo Kitchen Hut (Right) -->
  <g transform="translate(792, 420)">
    <polygon points="-16,38 82,-22 180,38" fill="#6b5c4a" stroke="#362c20" stroke-width="2.8"/>
    <rect x="0" y="38" width="164" height="126" fill="#d9c098" stroke="#453322" stroke-width="2.6"/>
    <g stroke="#b0946a" stroke-width="1.6" opacity="0.65">
      <line x1="0" y1="68" x2="164" y2="68"/><line x1="0" y1="98" x2="164" y2="98"/><line x1="0" y1="128" x2="164" y2="128"/>
      <line x1="40" y1="38" x2="40" y2="164"/><line x1="82" y1="38" x2="82" y2="164"/><line x1="124" y1="38" x2="124" y2="164"/>
    </g>
    <rect x="24" y="76" width="52" height="88" fill="#754c2e" stroke="#3d2515" stroke-width="2.4"/>
    <rect x="-8" y="164" width="180" height="14" fill="#9c8364" stroke="#3d2c1e" stroke-width="2.4"/>
  </g>

  <!-- MAIN ARCHITECTURAL VILLAGE HOUSE -->
  <g transform="translate(268, 294)">
    <ellipse cx="215" cy="296" rx="228" ry="14" fill="#5c4830" opacity="0.28"/>
    <rect x="-8" y="256" width="446" height="36" fill="#9c8364" stroke="#3d2c1e" stroke-width="3"/>
    <rect x="-8" y="256" width="446" height="8" fill="#b39a78"/>
    <rect x="4" y="102" width="422" height="154" fill="#efe2c6" stroke="#3d2c1e" stroke-width="3"/>
    <rect x="4" y="228" width="422" height="28" fill="#d4bf9a" stroke="#3d2c1e" stroke-width="2.2"/>
    <polygon points="4,102 426,102 426,120 4,120" fill="#4a3524" opacity="0.26"/>
    <polygon points="-24,96 454,96 410,0 20,0" fill="#8f4634" stroke="#3d2018" stroke-width="3.2" stroke-linejoin="round"/>
    <g stroke="#6b2f22" stroke-width="2.4" stroke-linecap="round" opacity="0.72">
      <line x1="48" y1="22" x2="102" y2="22"/><line x1="168" y1="22" x2="232" y2="22"/><line x1="298" y1="22" x2="365" y2="22"/>
      <line x1="22" y1="46" x2="84" y2="46"/><line x1="262" y1="46" x2="324" y2="46"/><line x1="368" y1="46" x2="412" y2="46"/>
      <line x1="6" y1="70" x2="68" y2="70"/><line x1="244" y1="70" x2="306" y2="70"/><line x1="358" y1="70" x2="426" y2="70"/>
    </g>
    <rect x="-26" y="92" width="482" height="11" rx="2" fill="#632d20" stroke="#3d2018" stroke-width="2.6"/>
    <polygon points="122,96 215,10 308,96" fill="#efe2c6" stroke="#3d2c1e" stroke-width="3"/>
    <polyline points="110,96 215,2 320,96" fill="none" stroke="#632d20" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 192 78 L 192 64 C 192 46, 238 46, 238 64 L 238 78 Z" fill="#6c878c" stroke="#3d2c1e" stroke-width="3.2"/>
    <line x1="215" y1="50" x2="215" y2="78" stroke="#efe2c6" stroke-width="2.4"/>
    <line x1="192" y1="65" x2="238" y2="65" stroke="#efe2c6" stroke-width="2.4"/>
    <rect x="44" y="138" width="90" height="72" fill="#4a3524" opacity="0.22"/>
    <rect x="50" y="134" width="90" height="72" fill="#fffaf0" stroke="#3d2c1e" stroke-width="2.8"/>
    <rect x="57" y="141" width="76" height="58" fill="#7c989c" stroke="#3d2c1e" stroke-width="2.4"/>
    <line x1="66" y1="188" x2="96" y2="148" stroke="#c8dfe0" stroke-width="5" opacity="0.55" stroke-linecap="round"/>
    <line x1="95" y1="141" x2="95" y2="199" stroke="#3d2c1e" stroke-width="2.6"/><line x1="57" y1="170" x2="133" y2="170" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="284" y="138" width="90" height="72" fill="#4a3524" opacity="0.22"/>
    <rect x="290" y="134" width="90" height="72" fill="#fffaf0" stroke="#3d2c1e" stroke-width="2.8"/>
    <rect x="297" y="141" width="76" height="58" fill="#7c989c" stroke="#3d2c1e" stroke-width="2.4"/>
    <line x1="306" y1="188" x2="336" y2="148" stroke="#c8dfe0" stroke-width="5" opacity="0.55" stroke-linecap="round"/>
    <line x1="335" y1="141" x2="335" y2="199" stroke="#3d2c1e" stroke-width="2.6"/><line x1="297" y1="170" x2="373" y2="170" stroke="#3d2c1e" stroke-width="2.6"/>
    <polygon points="164,142 266,142 256,156 154,156" fill="#4a3524" opacity="0.28"/>
    <rect x="176" y="142" width="78" height="114" fill="#754c2e" stroke="#3d2515" stroke-width="3"/>
    <line x1="215" y1="142" x2="215" y2="256" stroke="#3d2515" stroke-width="2.6"/>
    <circle cx="209" cy="200" r="3.2" fill="#e6be5a"/><circle cx="221" cy="200" r="3.2" fill="#e6be5a"/>
    <polygon points="158,142 272,142 262,118 168,118" fill="#8f4634" stroke="#3d2018" stroke-width="2.8"/>
    <circle cx="164" cy="166" r="5" fill="#f5d27a"/><circle cx="266" cy="166" r="5" fill="#f5d27a"/>
    <rect x="24" y="216" width="132" height="7" fill="#754c2e" stroke="#3d2515" stroke-width="2"/>
    <rect x="274" y="216" width="132" height="7" fill="#754c2e" stroke="#3d2515" stroke-width="2"/>
    <g stroke="#4d311c" stroke-width="3">
      <line x1="42" y1="223" x2="42" y2="254"/><line x1="64" y1="223" x2="64" y2="254"/><line x1="86" y1="223" x2="86" y2="254"/><line x1="108" y1="223" x2="108" y2="254"/><line x1="130" y1="223" x2="130" y2="254"/>
      <line x1="292" y1="223" x2="292" y2="254"/><line x1="314" y1="223" x2="314" y2="254"/><line x1="336" y1="223" x2="336" y2="254"/><line x1="358" y1="223" x2="358" y2="254"/><line x1="380" y1="223" x2="380" y2="254"/>
    </g>
    <rect x="8" y="103" width="16" height="153" fill="#e6d6b8" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="4" y="220" width="24" height="36" fill="#9c8364" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="150" y="103" width="14" height="153" fill="#e6d6b8" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="146" y="220" width="22" height="36" fill="#9c8364" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="266" y="103" width="14" height="153" fill="#e6d6b8" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="262" y="220" width="22" height="36" fill="#9c8364" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="406" y="103" width="16" height="153" fill="#e6d6b8" stroke="#3d2c1e" stroke-width="2.6"/>
    <rect x="402" y="220" width="24" height="36" fill="#9c8364" stroke="#3d2c1e" stroke-width="2.6"/>
    <g stroke="#3d2c1e" stroke-width="2.2">
      <rect x="166" y="256" width="98" height="10" fill="#dfd0b4"/>
      <rect x="161" y="266" width="108" height="10" fill="#cbb796"/>
      <rect x="156" y="276" width="118" height="10" fill="#dfd0b4"/>
      <rect x="151" y="286" width="128" height="10" fill="#cbb796"/>
    </g>
  </g>

  <!-- Open Warm Courtyard Foreground -->
  <rect y="585" width="1120" height="315" fill="url(#bg_fcp_yard)"/>
  <line x1="0" y1="585" x2="1120" y2="585" stroke="#5c4830" stroke-width="2.8"/>

  <!-- HERO LEFT SHADE TREE -->
  <g transform="translate(125, 616)">
    <ellipse cx="4" cy="6" rx="76" ry="14" fill="#5c4830" opacity="0.34"/>
    <path d="M -36 4 C -20 -12, -18 -58, -16 -125 L -48 -175 L -36 -184 L -10 -146 L -4 -195 L 10 -195 L 12 -148 L 44 -182 L 54 -172 L 18 -122 C 18 -58, 22 -12, 42 4 Q 4 10 -36 4 Z" fill="#734d30" stroke="#3a2415" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 2 -192 L 10 -192 L 12 -148 L 44 -182 L 54 -172 L 18 -122 C 18 -58, 22 -12, 42 4 L 14 7 C 6 -16, 4 -62, 4 -126 Z" fill="#573822"/>
    <path d="M -112 -192 C -126 -230, -96 -268, -62 -262 C -46 -302, 10 -312, 42 -284 C 84 -296, 128 -258, 118 -216 C 132 -184, 102 -148, 66 -156 C 46 -138, 6 -142, -10 -158 C -46 -142, -98 -154, -112 -192 Z" fill="#3f5730" stroke="#26361c" stroke-width="3"/>
    <path d="M -98 -212 C -108 -248, -76 -282, -44 -276 C -28 -314, 24 -320, 52 -292 C 88 -298, 116 -264, 102 -228 C 106 -198, 76 -174, 46 -182 C 26 -166, -12 -170, -26 -184 C -56 -174, -90 -186, -98 -212 Z" fill="#59783f"/>
    <path d="M -82 -236 C -86 -268, -56 -296, -26 -292 C -12 -320, 32 -320, 48 -294 C 66 -284, 68 -252, 46 -238 C 28 -224, -8 -226, -24 -234 Z" fill="#7c9c54"/>
    <circle cx="-46" cy="-196" r="5.5" fill="#d99d43" stroke="#593c16" stroke-width="1.5"/>
    <circle cx="38" cy="-204" r="5.5" fill="#d99d43" stroke="#593c16" stroke-width="1.5"/>
  </g>
  `,

  "firti_saudi_airport_flashback": `
  <defs>
    <linearGradient id="bg_fsa_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c99b6d"/>
      <stop offset="60%" stop-color="#e8c89e"/>
      <stop offset="100%" stop-color="#f2dec0"/>
    </linearGradient>
    <linearGradient id="bg_fsa_sand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d4b483"/>
      <stop offset="100%" stop-color="#b59262"/>
    </linearGradient>
  </defs>
  <rect width="720" height="590" fill="url(#bg_fsa_sky)"/>
  <circle cx="560" cy="145" r="54" fill="#fff3cc" opacity="0.45"/>
  <circle cx="560" cy="145" r="34" fill="#fae29c"/>
  <g transform="translate(240, 148) rotate(-14)">
    <path d="M -42 0 L 28 -4 L 46 0 L 28 5 L -42 4 Z" fill="#f7f0e4" stroke="#4d3b2c" stroke-width="2.2"/>
    <polygon points="-8,0 -22,-22 -6,-22 10,0" fill="#d9cbb8" stroke="#4d3b2c" stroke-width="2"/>
    <polygon points="-38,0 -46,-14 -34,-14 -26,0" fill="#8f4634" stroke="#4d3b2c" stroke-width="1.8"/>
  </g>
  <g fill="#b5946d" stroke="#5c4632" stroke-width="2.4">
    <rect x="42" y="340" width="76" height="250"/>
    <rect x="132" y="285" width="94" height="305"/>
    <rect x="242" y="355" width="84" height="235"/>
    <rect x="488" y="310" width="92" height="280"/>
    <rect x="594" y="365" width="82" height="225"/>
  </g>
  <g stroke="#4d3b2c" stroke-width="3.5" fill="none">
    <line x1="388" y1="210" x2="388" y2="590"/>
    <line x1="312" y1="226" x2="495" y2="226"/>
    <line x1="388" y1="210" x2="495" y2="226" stroke-width="2"/>
    <line x1="468" y1="226" x2="468" y2="295" stroke-width="2"/>
  </g>
  <rect y="590" width="720" height="310" fill="url(#bg_fsa_sand)"/>
  <line x1="0" y1="590" x2="720" y2="590" stroke="#5c4632" stroke-width="3"/>
  <g transform="translate(110, 685)">
    <rect x="0" y="0" width="96" height="72" rx="8" fill="#6b4b35" stroke="#362215" stroke-width="3"/>
    <rect x="30" y="-14" width="36" height="14" rx="4" fill="none" stroke="#362215" stroke-width="4"/>
    <line x1="22" y1="0" x2="22" y2="72" stroke="#452c1b" stroke-width="4"/>
    <line x1="74" y1="0" x2="74" y2="72" stroke="#452c1b" stroke-width="4"/>
  </g>
  `,

  "firti_gamcha_knot_closeup": `
  <defs>
    <linearGradient id="bg_fgk_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e3d2b8"/>
      <stop offset="100%" stop-color="#c4ab87"/>
    </linearGradient>
  </defs>
  <rect width="720" height="900" fill="url(#bg_fgk_bg)"/>
  <circle cx="360" cy="430" r="245" fill="#f7edd9" opacity="0.45"/>
  <g transform="translate(360, 440)">
    <path d="M -180 -280 L 110 -280 L 145 75 C 145 145, 55 185, -15 165 C -95 145, -155 65, -180 -280 Z" fill="#f2e8d5" stroke="#3d2418" stroke-width="4.5" stroke-linejoin="round"/>
    <g fill="#a83b2e" opacity="0.86">
      <rect x="-152" y="-276" width="28" height="320" transform="rotate(-4)"/>
      <rect x="-86" y="-276" width="28" height="395" transform="rotate(-4)"/>
      <rect x="-20" y="-276" width="28" height="425" transform="rotate(-4)"/>
      <rect x="46" y="-276" width="28" height="385" transform="rotate(-4)"/>
      <rect x="-165" y="-185" width="275" height="22"/>
      <rect x="-155" y="-95" width="275" height="22"/>
      <rect x="-135" y="-5" width="265" height="22"/>
    </g>
    <ellipse cx="10" cy="118" rx="92" ry="74" fill="#a83b2e" stroke="#3d2418" stroke-width="4.8"/>
    <path d="M -68 94 C -32 62, 52 62, 86 96 C 68 136, -42 146, -68 94 Z" fill="#f2e8d5" stroke="#3d2418" stroke-width="3.6"/>
    <path d="M -42 115 Q 10 92 60 116" fill="none" stroke="#a83b2e" stroke-width="8" stroke-linecap="round"/>
    <path d="M 54 166 L 128 242 L 76 266 L 14 186 Z" fill="#f2e8d5" stroke="#3d2418" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="-82" cy="48" rx="34" ry="18" fill="#8f8c86" opacity="0.45"/>
    <ellipse cx="64" cy="14" rx="26" ry="14" fill="#8f8c86" opacity="0.42"/>
  </g>
  `,

  "firti_bedroom_interior": `
  <defs>
    <linearGradient id="bg_fbi_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfd0b4"/>
      <stop offset="100%" stop-color="#c9b493"/>
    </linearGradient>
    <linearGradient id="bg_fbi_floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9e876a"/>
      <stop offset="100%" stop-color="#806b52"/>
    </linearGradient>
  </defs>
  <rect width="720" height="635" fill="url(#bg_fbi_wall)"/>
  <rect x="0" y="0" width="720" height="36" fill="#5e432c" stroke="#362415" stroke-width="3"/>
  <rect y="460" width="720" height="175" fill="#b8a17f" opacity="0.65"/>
  <line x1="0" y1="460" x2="720" y2="460" stroke="#6e573e" stroke-width="3"/>

  <!-- Window -->
  <rect x="46" y="128" width="186" height="196" fill="#859eb0" stroke="#3d2817" stroke-width="5"/>
  <rect x="26" y="124" width="22" height="204" fill="#6b4628" stroke="#3d2817" stroke-width="3"/>
  <rect x="230" y="124" width="22" height="204" fill="#6b4628" stroke="#3d2817" stroke-width="3"/>
  <line x1="108" y1="128" x2="108" y2="324" stroke="#3d2817" stroke-width="3"/>
  <line x1="170" y1="128" x2="170" y2="324" stroke="#3d2817" stroke-width="3"/>
  <line x1="46" y1="226" x2="232" y2="226" stroke="#3d2817" stroke-width="3"/>
  <rect x="40" y="324" width="198" height="10" rx="2" fill="#6b4628" stroke="#3d2817" stroke-width="2.5"/>

  <!-- Round Wall Clock Showing 5:00 AM -->
  <g transform="translate(360, 192)">
    <circle cx="0" cy="0" r="54" fill="#faf3e3" stroke="#4a3320" stroke-width="5"/>
    <circle cx="0" cy="0" r="46" fill="none" stroke="#b89f7d" stroke-width="2"/>
    <line x1="0" y1="0" x2="0" y2="-32" stroke="#2b1c12" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="18" y2="22" stroke="#2b1c12" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="4.5" fill="#a83b2e"/>
  </g>

  <!-- Wooden Door on Right -->
  <rect x="526" y="190" width="142" height="445" fill="#6e4a2e" stroke="#362214" stroke-width="4"/>
  <rect x="544" y="216" width="106" height="156" fill="#593a22" stroke="#362214" stroke-width="2.6"/>
  <rect x="544" y="400" width="106" height="186" fill="#593a22" stroke="#362214" stroke-width="2.6"/>
  <circle cx="546" cy="410" r="5" fill="#e6be5a"/>

  <!-- Abba's Empty Wooden Chowki Bed -->
  <g transform="translate(52, 476)">
    <rect x="0" y="72" width="388" height="28" fill="#6b4628" stroke="#362214" stroke-width="3.2"/>
    <rect x="14" y="100" width="22" height="62" fill="#593a22" stroke="#362214" stroke-width="3"/>
    <rect x="352" y="100" width="22" height="62" fill="#593a22" stroke="#362214" stroke-width="3"/>
    <rect x="8" y="48" width="372" height="24" rx="4" fill="#ebd9b7" stroke="#4a3320" stroke-width="2.8"/>
    <rect x="18" y="24" width="94" height="28" rx="10" fill="#faf3e3" stroke="#4a3320" stroke-width="2.6"/>
    <rect x="275" y="26" width="96" height="24" rx="6" fill="#a84838" stroke="#4a2018" stroke-width="2.6"/>
  </g>

  <!-- Floor + Woven Shitol Pati Mat -->
  <rect y="635" width="720" height="265" fill="url(#bg_fbi_floor)"/>
  <line x1="0" y1="635" x2="720" y2="635" stroke="#4a3724" stroke-width="3.5"/>
  <polygon points="155,735 565,735 595,838 125,838" fill="#d9c298" stroke="#6b5236" stroke-width="3"/>
  `,

  "firti_shop_construction_dawn": `
  <defs>
    <linearGradient id="bg_fsc_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7c8794"/>
      <stop offset="52%" stop-color="#c9b498"/>
      <stop offset="100%" stop-color="#edd5b4"/>
    </linearGradient>
    <linearGradient id="bg_fsc_ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bfa37a"/>
      <stop offset="100%" stop-color="#9e825c"/>
    </linearGradient>
  </defs>
  <rect width="720" height="585" fill="url(#bg_fsc_sky)"/>
  <circle cx="595" cy="245" r="78" fill="#ffebc2" opacity="0.34"/>
  <circle cx="595" cy="245" r="38" fill="#fae0a8" opacity="0.78"/>
  <path d="M 0 490 Q 120 448 240 478 Q 390 442 540 474 Q 640 452 720 472 L 720 585 L 0 585 Z" fill="#5c6b45" opacity="0.78"/>

  <!-- Right Tree -->
  <g transform="translate(632, 590)">
    <path d="M -14 0 C -11 -45, -9 -95, -8 -148 L 8 -148 C 9 -95, 11 -45, 14 0 Z" fill="#5e3e26" stroke="#332013" stroke-width="2.6"/>
    <path d="M -78 -145 C -88 -175, -62 -205, -30 -202 C -15 -225, 25 -225, 40 -200 C 72 -204, 92 -174, 78 -144 C 72 -122, 34 -116, 0 -122 Z" fill="#3a4f2c" stroke="#223019" stroke-width="2.6"/>
    <path d="M -64 -164 C -72 -192, -46 -218, -16 -214 C -2 -242, 38 -242, 48 -210 C 72 -210, 78 -182, 60 -162 Z" fill="#526b38"/>
    <path d="M -48 -190 C -52 -214, -30 -238, -8 -236 C 6 -260, 40 -256, 46 -230 Z" fill="#6f8a4b"/>
  </g>

  <!-- HALF-BUILT RED-BRICK SHOP STRUCTURE -->
  <g transform="translate(152, 340)">
    <rect x="-12" y="232" width="404" height="24" fill="#8c847a" stroke="#3b3530" stroke-width="3"/>
    <path d="M 0 232 L 0 42 L 42 42 L 42 66 L 84 66 L 84 88 L 128 88 L 128 232 Z" fill="#b3563e" stroke="#452016" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M 248 232 L 248 88 L 292 88 L 292 64 L 336 64 L 336 42 L 380 42 L 380 232 Z" fill="#b3563e" stroke="#452016" stroke-width="3.2" stroke-linejoin="round"/>
    <rect x="128" y="102" width="120" height="130" fill="#8f4230" stroke="#452016" stroke-width="2.6"/>
    <g stroke="#e0c2a8" stroke-width="1.8" opacity="0.62">
      <line x1="2" y1="88" x2="126" y2="88"/><line x1="2" y1="116" x2="126" y2="116"/><line x1="2" y1="144" x2="126" y2="144"/><line x1="2" y1="172" x2="126" y2="172"/><line x1="2" y1="200" x2="126" y2="200"/>
      <line x1="250" y1="88" x2="378" y2="88"/><line x1="250" y1="116" x2="378" y2="116"/><line x1="250" y1="144" x2="378" y2="144"/><line x1="250" y1="172" x2="378" y2="172"/><line x1="250" y1="200" x2="378" y2="200"/>
    </g>

    <!-- Bamboo Scaffolding -->
    <g stroke="#4a3820" stroke-width="2.4">
      <rect x="-24" y="-36" width="12" height="292" rx="3" fill="#b89858"/>
      <rect x="116" y="-28" width="12" height="284" rx="3" fill="#b89858"/>
      <rect x="256" y="-28" width="12" height="284" rx="3" fill="#b89858"/>
      <rect x="394" y="-36" width="12" height="292" rx="3" fill="#b89858"/>
      <rect x="-34" y="12" width="450" height="10" rx="3" fill="#c9aa68"/>
      <rect x="-34" y="122" width="450" height="10" rx="3" fill="#c9aa68"/>
      <rect x="-18" y="114" width="152" height="10" rx="2" fill="#7d5634"/>
    </g>
  </g>

  <!-- Roadside Ground -->
  <rect y="585" width="720" height="315" fill="url(#bg_fsc_ground)"/>
  <line x1="0" y1="585" x2="720" y2="585" stroke="#4f3d28" stroke-width="3"/>

  <!-- Sand Mound shifted safely left so it NEVER overlaps Mizan standing at x=165 -->
  <path d="M -30 650 Q 25 576 84 650 Z" fill="#d9be8c" stroke="#5c482c" stroke-width="2.8"/>
  <!-- Shovel shifted safely to left edge -->
  <line x1="38" y1="566" x2="16" y2="628" stroke="#593c22" stroke-width="6" stroke-linecap="round"/>
  <polygon points="6,624 28,632 20,650 0,644" fill="#6e7378" stroke="#2e3133" stroke-width="2.4"/>

  <!-- Stacked Bricks & Cement Bags on Right Edge -->
  <g transform="translate(565, 608)">
    <rect x="0" y="18" width="52" height="26" rx="6" fill="#b8b0a4" stroke="#4a453f" stroke-width="2.6"/>
    <rect x="38" y="22" width="52" height="26" rx="6" fill="#a8a094" stroke="#4a453f" stroke-width="2.6"/>
    <rect x="18" y="0" width="52" height="24" rx="6" fill="#c4bcb0" stroke="#4a453f" stroke-width="2.6"/>
  </g>
  `,

  "firti_signboard_closeup": `
  <defs>
    <linearGradient id="bg_fsg_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d9c4a3"/>
      <stop offset="100%" stop-color="#b59a74"/>
    </linearGradient>
  </defs>
  <rect width="720" height="900" fill="url(#bg_fsg_bg)"/>
  <rect y="640" width="720" height="260" fill="#8f6c48" stroke="#45301c" stroke-width="3.5"/>
  <g transform="translate(64, 248)">
    <rect x="10" y="14" width="592" height="316" rx="14" fill="#3a2818" opacity="0.28"/>
    <rect x="0" y="0" width="592" height="316" rx="14" fill="#2d5440" stroke="#362214" stroke-width="6"/>
    <rect x="18" y="18" width="556" height="280" rx="8" fill="none" stroke="#f0d799" stroke-width="4.5"/>
    <rect x="28" y="28" width="536" height="260" rx="4" fill="none" stroke="#f0d799" stroke-width="1.8" opacity="0.65"/>
    <circle cx="296" cy="74" r="16" fill="#e6b85c" stroke="#223d2f" stroke-width="2.5"/>
    <line x1="116" y1="226" x2="476" y2="226" stroke="#f0d799" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <g transform="translate(536, 598)">
    <rect x="0" y="0" width="64" height="72" rx="6" fill="#d9d2c5" stroke="#3d352e" stroke-width="3"/>
    <rect x="0" y="0" width="64" height="18" rx="4" fill="#f0d799" stroke="#3d352e" stroke-width="2.6"/>
    <line x1="16" y1="-34" x2="36" y2="10" stroke="#6e4728" stroke-width="7" stroke-linecap="round"/>
  </g>
  `
};

const FlyingBirds: React.FC<{ frame: number; stageW: number; yBase?: number }> = ({ frame, stageW, yBase = 128 }) => {
  const birds = [
    { x0: 80, y: yBase, spd: 1.55, sc: 1.0, ph: 0 },
    { x0: 138, y: yBase + 22, spd: 1.42, sc: 0.82, ph: 1.7 },
    { x0: 460, y: yBase - 14, spd: 1.25, sc: 0.78, ph: 3.1 },
  ];
  return (
    <g pointerEvents="none">
      {birds.map((b, i) => {
        const x = ((b.x0 + frame * b.spd) % (stageW + 120)) - 60;
        const flap = Math.sin(frame * 0.24 + b.ph) * 6;
        return (
          <g key={i} transform={`translate(${x.toFixed(1)}, ${(b.y + Math.sin(frame * 0.08 + b.ph) * 4).toFixed(1)}) scale(${b.sc})`}>
            <path
              d={`M -12 ${flap.toFixed(1)} Q -6 ${-6 - flap * 0.3} 0 0 Q 6 ${-6 - flap * 0.3} 12 ${flap.toFixed(1)}`}
              fill="none"
              stroke="#453324"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
};

const CourtyardPoultry: React.FC<{ frame: number }> = ({ frame }) => {
  const henX = 875 + Math.sin(frame * 0.035) * 42;
  const henPeck = Math.sin(frame * 0.22) > 0.65 ? 18 : 0;
  const duckX = 185 + Math.cos(frame * 0.028) * 34;
  const duckBob = Math.abs(Math.sin(frame * 0.16)) * 2.5;
  return (
    <g pointerEvents="none">
      <g transform={`translate(${henX.toFixed(1)}, 648)`}>
        <ellipse cx="0" cy="14" rx="14" ry="4" fill="#5c4830" opacity="0.28" />
        <line x1="-4" y1="6" x2="-5" y2="14" stroke="#6b4423" strokeWidth="2" />
        <line x1="4" y1="6" x2="5" y2="14" stroke="#6b4423" strokeWidth="2" />
        <g transform={`rotate(${henPeck}, 0, 2)`}>
          <ellipse cx="0" cy="0" rx="13" ry="9" fill="#a65233" stroke="#3d2014" strokeWidth="2" />
          <circle cx="-11" cy="-7" r="6" fill="#a65233" stroke="#3d2014" strokeWidth="2" />
          <polygon points="-17,-7 -22,-5 -17,-3" fill="#e6a838" />
          <circle cx="-11" cy="-13" r="2.5" fill="#b8252a" />
        </g>
      </g>
      <g transform={`translate(${duckX.toFixed(1)}, ${(668 - duckBob).toFixed(1)})`}>
        <ellipse cx="0" cy="14" rx="15" ry="4" fill="#5c4830" opacity="0.26" />
        <ellipse cx="0" cy="0" rx="15" ry="9" fill="#f5efe2" stroke="#4d4234" strokeWidth="2" />
        <circle cx="12" cy="-9" r="6.5" fill="#f5efe2" stroke="#4d4234" strokeWidth="2" />
        <polygon points="18,-9 25,-7 18,-5" fill="#d98a32" />
      </g>
    </g>
  );
};

export const Background: React.FC<BgProps> = ({ type, frame, shotProgress, afternoonTint }) => {
  const inner = BG_SVGS[type] ?? BG_SVGS['firti_courtyard_panoramic'];
  const stageW = type === 'firti_courtyard_panoramic' ? 1120 : 720;
  const secHandRot = (frame * 6) % 360;

  return (
    <g>
      <g dangerouslySetInnerHTML={{ __html: inner }} />

      {(type === 'firti_courtyard_panoramic' || type === 'firti_saudi_airport_flashback' || type === 'firti_shop_construction_dawn') && (
        <FlyingBirds frame={frame} stageW={stageW} yBase={type === 'firti_shop_construction_dawn' ? 150 : 124} />
      )}

      {type === 'firti_courtyard_panoramic' && <CourtyardPoultry frame={frame} />}

      {type === 'firti_courtyard_panoramic' && afternoonTint && (
        <rect width="1120" height="900" fill="#d97b38" opacity="0.14" pointerEvents="none" />
      )}

      {type === 'firti_bedroom_interior' && (
        <g pointerEvents="none">
          <g transform={`translate(360, 192) rotate(${secHandRot})`}>
            <line x1="0" y1="6" x2="0" y2="-38" stroke="#b8252a" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <polygon points="46,128 232,128 330,635 120,635" fill="#fff3cc" opacity="0.10" />
          <circle cx={145 + Math.sin(frame * 0.06) * 8} cy={280 + ((frame * 0.4) % 80)} r="2.5" fill="#fff6d6" opacity="0.55" />
          <circle cx={205 + Math.cos(frame * 0.05) * 9} cy={340 + ((frame * 0.35 + 30) % 80)} r="2.2" fill="#fff6d6" opacity="0.48" />
        </g>
      )}

      {type === 'firti_signboard_closeup' && (
        <g transform="translate(64, 248)" pointerEvents="none">
          <text
            x="296"
            y="182"
            textAnchor="middle"
            fill="#faf0d6"
            fontSize="72"
            fontWeight="800"
            fontFamily="'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', 'SolaimanLipi', sans-serif"
            opacity={interpolate(shotProgress, [0, 0.25], [0.65, 1.0], { extrapolateRight: 'clamp' })}
          >
            মিজান স্টোর
          </text>
          <text
            x="296"
            y="264"
            textAnchor="middle"
            fill="#e6c882"
            fontSize="24"
            fontWeight="700"
            fontFamily="'Li Kaium Simanto Unicode', 'Noto Sans Bengali', sans-serif"
          >
            প্রোঃ মোঃ মিজানুর রহমান
          </text>
        </g>
      )}
    </g>
  );
};
