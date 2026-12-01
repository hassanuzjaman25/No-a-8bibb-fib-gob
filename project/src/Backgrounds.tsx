import React from 'react';
import { interpolate, staticFile } from 'remotion';

interface BgProps {
  type: string;
  frame: number;
  sec: number;
  shotProgress: number;
  donating?: boolean;
}

const BG_SVGS: Record<string, string> = {"ad_hero_blood_drop": "\n  <defs>\n    <linearGradient id=\"bg_ahb_bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fdf8f2\"/>\n      <stop offset=\"55%\" stop-color=\"#f5e6d8\"/>\n      <stop offset=\"100%\" stop-color=\"#ead2be\"/>\n    </linearGradient>\n    <radialGradient id=\"bg_ahb_glow\" cx=\"50%\" cy=\"44%\" r=\"48%\">\n      <stop offset=\"0%\" stop-color=\"#d93238\" stop-opacity=\"0.22\"/>\n      <stop offset=\"100%\" stop-color=\"#d93238\" stop-opacity=\"0\"/>\n    </radialGradient>\n  </defs>\n  <rect width=\"720\" height=\"900\" fill=\"url(#bg_ahb_bg)\"/>\n  <rect width=\"720\" height=\"900\" fill=\"url(#bg_ahb_glow)\"/>\n  <!-- Subtle Concentric Ripple Rings (Pulse of Life) -->\n  <circle cx=\"360\" cy=\"400\" r=\"245\" fill=\"none\" stroke=\"#c93438\" stroke-width=\"2\" opacity=\"0.16\"/>\n  <circle cx=\"360\" cy=\"400\" r=\"192\" fill=\"none\" stroke=\"#c93438\" stroke-width=\"2.5\" opacity=\"0.24\"/>\n  <circle cx=\"360\" cy=\"400\" r=\"142\" fill=\"none\" stroke=\"#c93438\" stroke-width=\"3\" opacity=\"0.32\"/>\n  <!-- Clean ECG Heartbeat Line Across Stage -->\n  <path d=\"M 0 420 L 165 420 L 200 420 L 222 360 L 246 472 L 268 395 L 288 420 L 432 420 L 456 355 L 480 475 L 502 395 L 522 420 L 720 420\" fill=\"none\" stroke=\"#b8252a\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.45\"/>\n  <!-- Stylized Glossy Crimson Blood Drop with Inner White Heart -->\n  <g transform=\"translate(360, 395)\">\n    <ellipse cx=\"0\" cy=\"148\" rx=\"68\" ry=\"14\" fill=\"#4a1c1c\" opacity=\"0.18\"/>\n    <path d=\"M 0 -132 C 0 -132, 92 -12, 92 48 C 92 102, 52 134, 0 134 C -52 134, -92 102, -92 48 C -92 -12, 0 -132, 0 -132 Z\" fill=\"#c9242b\" stroke=\"#591216\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n    <!-- Highlight crescent -->\n    <path d=\"M -52 18 C -58 56, -42 90, -14 104\" fill=\"none\" stroke=\"#ff999e\" stroke-width=\"7\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n    <!-- Crisp White Heart Emblem inside drop -->\n    <path d=\"M 0 74 C -42 44, -48 12, -24 2 C -10 -4, 0 10, 0 16 C 0 10, 10 -4, 24 2 C 48 12, 42 44, 0 74 Z\" fill=\"#fffaf5\"/>\n  </g>\n  <!-- Bottom Crimson Accent Bar -->\n  <rect x=\"0\" y=\"846\" width=\"720\" height=\"54\" fill=\"#9e1f24\"/>\n  <rect x=\"0\" y=\"838\" width=\"720\" height=\"8\" fill=\"#e6a838\"/>\n", "ad_hospital_corridor_poster": "\n  <defs>\n    <linearGradient id=\"bg_ahc_wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#e3eceb\"/>\n      <stop offset=\"100%\" stop-color=\"#c4d6d4\"/>\n    </linearGradient>\n    <linearGradient id=\"bg_ahc_floor\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#9fb3b0\"/>\n      <stop offset=\"100%\" stop-color=\"#7c918e\"/>\n    </linearGradient>\n  </defs>\n  <!-- Modern Hospital Corridor Walls & Ceiling -->\n  <rect width=\"720\" height=\"635\" fill=\"url(#bg_ahc_wall)\"/>\n  <rect x=\"0\" y=\"0\" width=\"720\" height=\"46\" fill=\"#325959\" stroke=\"#1e3838\" stroke-width=\"3\"/>\n  <!-- Overhead Ceiling Tube Lights -->\n  <rect x=\"130\" y=\"16\" width=\"170\" height=\"14\" rx=\"6\" fill=\"#ffffff\" stroke=\"#8aa8a6\" stroke-width=\"2\"/>\n  <rect x=\"420\" y=\"16\" width=\"170\" height=\"14\" rx=\"6\" fill=\"#ffffff\" stroke=\"#8aa8a6\" stroke-width=\"2\"/>\n  <!-- Lower Teal Hospital Wall Dado & Handrail -->\n  <rect y=\"445\" width=\"720\" height=\"190\" fill=\"#7aa19e\" opacity=\"0.65\"/>\n  <rect x=\"0\" y=\"435\" width=\"720\" height=\"14\" fill=\"#476e6b\" stroke=\"#253d3b\" stroke-width=\"2.5\"/>\n\n  <!-- Left Double Hospital Emergency / ICU Door -->\n  <g transform=\"translate(36, 170)\">\n    <rect x=\"0\" y=\"0\" width=\"208\" height=\"465\" fill=\"#466e6d\" stroke=\"#223837\" stroke-width=\"4\"/>\n    <rect x=\"14\" y=\"14\" width=\"88\" height=\"451\" fill=\"#d9e8e6\" stroke=\"#223837\" stroke-width=\"3\"/>\n    <rect x=\"106\" y=\"14\" width=\"88\" height=\"451\" fill=\"#d9e8e6\" stroke=\"#223837\" stroke-width=\"3\"/>\n    <!-- Door glass porthole windows -->\n    <rect x=\"28\" y=\"46\" width=\"60\" height=\"148\" rx=\"6\" fill=\"#7ca3a8\" stroke=\"#223837\" stroke-width=\"2.8\"/>\n    <rect x=\"120\" y=\"46\" width=\"60\" height=\"148\" rx=\"6\" fill=\"#7ca3a8\" stroke=\"#223837\" stroke-width=\"2.8\"/>\n    <!-- Red Emergency Cross Sign above door -->\n    <rect x=\"48\" y=\"-58\" width=\"112\" height=\"42\" rx=\"8\" fill=\"#b8252a\" stroke=\"#591216\" stroke-width=\"3\"/>\n    <rect x=\"97\" y=\"-50\" width=\"14\" height=\"26\" rx=\"2\" fill=\"#ffffff\"/>\n    <rect x=\"91\" y=\"-44\" width=\"26\" height=\"14\" rx=\"2\" fill=\"#ffffff\"/>\n  </g>\n\n  <!-- HERO WALL POSTER ON RIGHT: 'ইনসাফ ফাউন্ডেশন — জরুরি রক্তদান' -->\n  <g transform=\"translate(460, 148)\">\n    <rect x=\"8\" y=\"10\" width=\"204\" height=\"262\" rx=\"6\" fill=\"#1e3333\" opacity=\"0.22\"/>\n    <rect x=\"0\" y=\"0\" width=\"204\" height=\"262\" rx=\"6\" fill=\"#fffaf2\" stroke=\"#362822\" stroke-width=\"4\"/>\n    <!-- Crimson Top Banner -->\n    <rect x=\"0\" y=\"0\" width=\"204\" height=\"62\" rx=\"5\" fill=\"#b8252a\" stroke=\"#362822\" stroke-width=\"3.5\"/>\n    <!-- Blood drop icon in poster -->\n    <path d=\"M 102 82 C 102 82, 128 118, 128 136 C 128 152, 116 162, 102 162 C 88 162, 76 152, 76 136 C 76 118, 102 82, 102 82 Z\" fill=\"#c9242b\" stroke=\"#591216\" stroke-width=\"2.8\"/>\n    <!-- Phone Number Strip at Bottom of Poster -->\n    <rect x=\"18\" y=\"182\" width=\"168\" height=\"30\" rx=\"5\" fill=\"#2d6a6b\"/>\n    <rect x=\"28\" y=\"224\" width=\"148\" height=\"20\" rx=\"4\" fill=\"#e6a838\"/>\n  </g>\n\n  <!-- Waiting Bench along corridor -->\n  <rect x=\"274\" y=\"544\" width=\"164\" height=\"18\" rx=\"4\" fill=\"#526b6e\" stroke=\"#223336\" stroke-width=\"2.8\"/>\n  <rect x=\"290\" y=\"562\" width=\"12\" height=\"72\" fill=\"#3a4c4f\"/>\n  <rect x=\"410\" y=\"562\" width=\"12\" height=\"72\" fill=\"#3a4c4f\"/>\n\n  <!-- Clean Tiled Hospital Floor -->\n  <rect y=\"635\" width=\"720\" height=\"265\" fill=\"url(#bg_ahc_floor)\"/>\n  <line x1=\"0\" y1=\"635\" x2=\"720\" y2=\"635\" stroke=\"#384d4a\" stroke-width=\"3.5\"/>\n  <g stroke=\"#6c827f\" stroke-width=\"2\" opacity=\"0.6\">\n    <line x1=\"0\" y1=\"720\" x2=\"720\" y2=\"720\"/><line x1=\"0\" y1=\"810\" x2=\"720\" y2=\"810\"/>\n    <line x1=\"180\" y1=\"635\" x2=\"120\" y2=\"900\"/><line x1=\"360\" y1=\"635\" x2=\"360\" y2=\"900\"/>\n    <line x1=\"540\" y1=\"635\" x2=\"600\" y2=\"900\"/>\n  </g>\n", "ad_hospital_ward_mother": "\n  <defs>\n    <linearGradient id=\"bg_ahw_wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#e8eff0\"/>\n      <stop offset=\"100%\" stop-color=\"#c9d9db\"/>\n    </linearGradient>\n  </defs>\n  <rect width=\"720\" height=\"645\" fill=\"url(#bg_ahw_wall)\"/>\n  <rect y=\"468\" width=\"720\" height=\"177\" fill=\"#92b0b3\" opacity=\"0.58\"/>\n  <line x1=\"0\" y1=\"468\" x2=\"720\" y2=\"468\" stroke=\"#5a7678\" stroke-width=\"3\"/>\n\n  <!-- Soft Blue Privacy Curtain on Left -->\n  <path d=\"M 0 0 L 116 0 L 104 590 L 0 590 Z\" fill=\"#6d9ca6\" stroke=\"#2c484f\" stroke-width=\"3\"/>\n  <line x1=\"38\" y1=\"0\" x2=\"32\" y2=\"590\" stroke=\"#507d87\" stroke-width=\"2.5\"/>\n  <line x1=\"78\" y1=\"0\" x2=\"72\" y2=\"590\" stroke=\"#507d87\" stroke-width=\"2.5\"/>\n\n  <!-- Hospital Window with Soft Evening Sky -->\n  <rect x=\"462\" y=\"102\" width=\"212\" height=\"218\" rx=\"6\" fill=\"#94b4c4\" stroke=\"#324b52\" stroke-width=\"5\"/>\n  <line x1=\"568\" y1=\"102\" x2=\"568\" y2=\"320\" stroke=\"#324b52\" stroke-width=\"4\"/>\n  <line x1=\"462\" y1=\"210\" x2=\"674\" y2=\"210\" stroke=\"#324b52\" stroke-width=\"4\"/>\n\n  <!-- Glowing ECG Patient Monitor on Wall Mount -->\n  <g transform=\"translate(226, 152)\">\n    <rect x=\"0\" y=\"0\" width=\"166\" height=\"114\" rx=\"10\" fill=\"#29363b\" stroke=\"#161f22\" stroke-width=\"4\"/>\n    <rect x=\"12\" y=\"12\" width=\"142\" height=\"78\" rx=\"5\" fill=\"#132422\"/>\n    <path d=\"M 18 54 L 48 54 L 60 28 L 72 76 L 84 44 L 94 54 L 146 54\" fill=\"none\" stroke=\"#45e08a\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <circle cx=\"136\" cy=\"100\" r=\"4.5\" fill=\"#e6534b\"/>\n    <circle cx=\"120\" cy=\"100\" r=\"4.5\" fill=\"#45e08a\"/>\n  </g>\n\n  <!-- Steel IV Saline Stand (Clean & Dignified) -->\n  <line x1=\"432\" y1=\"196\" x2=\"432\" y2=\"645\" stroke=\"#5c6c70\" stroke-width=\"6\"/>\n  <line x1=\"406\" y1=\"196\" x2=\"458\" y2=\"196\" stroke=\"#5c6c70\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  <rect x=\"400\" y=\"210\" width=\"28\" height=\"58\" rx=\"8\" fill=\"#e6f5fa\" stroke=\"#3d5c66\" stroke-width=\"2.6\"/>\n  <rect x=\"404\" y=\"232\" width=\"20\" height=\"32\" rx=\"4\" fill=\"#9cd6eb\"/>\n\n  <!-- Hospital Steel Bed with Sick Mother Resting Peacefully -->\n  <g transform=\"translate(128, 435)\">\n    <ellipse cx=\"220\" cy=\"212\" rx=\"220\" ry=\"16\" fill=\"#2c3a3d\" opacity=\"0.25\"/>\n    <!-- Steel Headboard & Footboard -->\n    <rect x=\"0\" y=\"18\" width=\"20\" height=\"190\" rx=\"4\" fill=\"#70858a\" stroke=\"#2c383b\" stroke-width=\"3.2\"/>\n    <rect x=\"424\" y=\"54\" width=\"20\" height=\"154\" rx=\"4\" fill=\"#70858a\" stroke=\"#2c383b\" stroke-width=\"3.2\"/>\n    <!-- Mattress -->\n    <rect x=\"18\" y=\"114\" width=\"408\" height=\"44\" rx=\"6\" fill=\"#f5f8fa\" stroke=\"#3d5054\" stroke-width=\"3.2\"/>\n    <!-- Soft Teal Hospital Blanket Draped Over Patient -->\n    <path d=\"M 122 108 C 192 92, 310 96, 412 114 L 418 148 L 116 148 Z\" fill=\"#5b8e94\" stroke=\"#2b484d\" stroke-width=\"3\"/>\n    <!-- White Pillow + Peaceful Elderly Mother's Head Resting -->\n    <rect x=\"26\" y=\"76\" width=\"98\" height=\"42\" rx=\"16\" fill=\"#ffffff\" stroke=\"#5e7378\" stroke-width=\"2.8\"/>\n    <circle cx=\"78\" cy=\"86\" r=\"28\" fill=\"#e8c3a0\" stroke=\"#3d291e\" stroke-width=\"3\"/>\n    <!-- Mother's grey-streaked hair bun & gentle closed eyes -->\n    <path d=\"M 52 84 C 50 62, 74 54, 96 62 C 80 68, 66 72, 54 88 Z\" fill=\"#3a3330\" stroke=\"#261f1c\" stroke-width=\"2.2\"/>\n    <path d=\"M 70 86 Q 76 90 82 86\" fill=\"none\" stroke=\"#3d291e\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n    <path d=\"M 88 86 Q 94 90 100 86\" fill=\"none\" stroke=\"#3d291e\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n    <!-- Bed side safety rail -->\n    <rect x=\"114\" y=\"128\" width=\"222\" height=\"10\" rx=\"4\" fill=\"#9fb2b8\" stroke=\"#3d5054\" stroke-width=\"2.4\"/>\n  </g>\n\n  <!-- Hospital Floor -->\n  <rect y=\"645\" width=\"720\" height=\"255\" fill=\"#9cb0b3\"/>\n  <line x1=\"0\" y1=\"645\" x2=\"720\" y2=\"645\" stroke=\"#465c5e\" stroke-width=\"3.5\"/>\n", "ad_volunteers_hero_stage": "\n  <defs>\n    <linearGradient id=\"bg_avh_sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#f7efe6\"/>\n      <stop offset=\"65%\" stop-color=\"#eedbc8\"/>\n      <stop offset=\"100%\" stop-color=\"#e3c6ac\"/>\n    </linearGradient>\n    <radialGradient id=\"bg_avh_sun\" cx=\"50%\" cy=\"22%\" r=\"55%\">\n      <stop offset=\"0%\" stop-color=\"#fff8db\" stop-opacity=\"0.72\"/>\n      <stop offset=\"100%\" stop-color=\"#fff8db\" stop-opacity=\"0\"/>\n    </radialGradient>\n  </defs>\n  <!-- PANORAMIC 1120x900 INSPIRATIONAL HERO STAGE FOR THE 7 INSAF FOUNDATION VOLUNTEERS -->\n  <rect width=\"1120\" height=\"635\" fill=\"url(#bg_avh_sky)\"/>\n  <rect width=\"1120\" height=\"635\" fill=\"url(#bg_avh_sun)\"/>\n  <!-- Subtle Inspirational Sunburst Rays -->\n  <g fill=\"#ffffff\" opacity=\"0.22\">\n    <polygon points=\"560,180 120,0 280,0\"/>\n    <polygon points=\"560,180 440,0 680,0\"/>\n    <polygon points=\"560,180 840,0 1000,0\"/>\n  </g>\n  <!-- Soft Modern Bangladesh City / Hospital Skyline Silhouette in Distance -->\n  <g fill=\"#c9b4a0\" opacity=\"0.58\">\n    <rect x=\"40\" y=\"420\" width=\"95\" height=\"215\"/><rect x=\"150\" y=\"370\" width=\"115\" height=\"265\"/>\n    <rect x=\"285\" y=\"435\" width=\"90\" height=\"200\"/><rect x=\"415\" y=\"340\" width=\"290\" height=\"295\"/>\n    <rect x=\"740\" y=\"410\" width=\"105\" height=\"225\"/><rect x=\"865\" y=\"375\" width=\"115\" height=\"260\"/>\n    <rect x=\"1000\" y=\"430\" width=\"85\" height=\"205\"/>\n  </g>\n  <!-- Crimson Humanitarian Banner Ribbon across top background -->\n  <rect x=\"330\" y=\"64\" width=\"460\" height=\"68\" rx=\"34\" fill=\"#b8252a\" stroke=\"#591216\" stroke-width=\"3.5\"/>\n  <!-- Clean Foreground Stage Ground -->\n  <rect y=\"635\" width=\"1120\" height=\"265\" fill=\"#d4beaa\"/>\n  <rect y=\"635\" width=\"1120\" height=\"10\" fill=\"#b8252a\" opacity=\"0.78\"/>\n", "ad_blood_donation_clean": "\n  <defs>\n    <linearGradient id=\"bg_abd_wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#faf5ee\"/>\n      <stop offset=\"100%\" stop-color=\"#e3d6c8\"/>\n    </linearGradient>\n  </defs>\n  <!-- Warm, Clean, Non-Graphic Blood Donation Center (100% Facebook Ad-Safe!) -->\n  <rect width=\"720\" height=\"640\" fill=\"url(#bg_abd_wall)\"/>\n  <rect y=\"480\" width=\"720\" height=\"160\" fill=\"#d9c6b4\" opacity=\"0.55\"/>\n  <line x1=\"0\" y1=\"480\" x2=\"720\" y2=\"480\" stroke=\"#9e8772\" stroke-width=\"3\"/>\n\n  <!-- Wall Emblem: Blood Donation Awareness Board -->\n  <rect x=\"195\" y=\"88\" width=\"330\" height=\"146\" rx=\"14\" fill=\"#ffffff\" stroke=\"#b8252a\" stroke-width=\"4.5\"/>\n  <circle cx=\"266\" cy=\"161\" r=\"42\" fill=\"#fce8e8\" stroke=\"#b8252a\" stroke-width=\"3\"/>\n  <path d=\"M 266 132 C 266 132, 288 158, 288 172 C 288 184, 278 192, 266 192 C 254 192, 244 184, 244 172 C 244 158, 266 132, 266 132 Z\" fill=\"#c9242b\"/>\n  <!-- Stylized info lines -->\n  <rect x=\"330\" y=\"132\" width=\"166\" height=\"18\" rx=\"6\" fill=\"#b8252a\"/>\n  <rect x=\"330\" y=\"162\" width=\"134\" height=\"12\" rx=\"5\" fill=\"#7d6b5d\"/>\n  <rect x=\"330\" y=\"184\" width=\"110\" height=\"12\" rx=\"5\" fill=\"#a89585\"/>\n\n  <!-- Clean Stylized Blood Bag Stand (Symbolic, Zero Graphic Needles) -->\n  <g transform=\"translate(565, 290)\">\n    <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"355\" stroke=\"#59666b\" stroke-width=\"7\"/>\n    <line x1=\"-30\" y1=\"0\" x2=\"30\" y2=\"0\" stroke=\"#59666b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <!-- Clean Blood Bag with White Heart Icon -->\n    <rect x=\"-32\" y=\"18\" width=\"64\" height=\"92\" rx=\"12\" fill=\"#fff5f5\" stroke=\"#3d2424\" stroke-width=\"3.5\"/>\n    <rect x=\"-26\" y=\"42\" width=\"52\" height=\"62\" rx=\"8\" fill=\"#c9242b\"/>\n    <path d=\"M 0 86 C -14 75, -16 64, -8 60 C -3 58, 0 63, 0 66 C 0 63, 3 58, 8 60 C 16 64, 14 75, 0 86 Z\" fill=\"#ffffff\"/>\n  </g>\n\n  <!-- Modern Reclining Donor Chair / Couch -->\n  <g transform=\"translate(108, 456)\">\n    <ellipse cx=\"215\" cy=\"192\" rx=\"205\" ry=\"16\" fill=\"#3a2a20\" opacity=\"0.24\"/>\n    <path d=\"M 22 24 L 118 24 L 154 114 L 404 114 L 404 156 L 114 156 L 22 72 Z\" fill=\"#2d6a6b\" stroke=\"#1b4040\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n    <rect x=\"135\" y=\"156\" width=\"18\" height=\"36\" fill=\"#465459\"/>\n    <rect x=\"355\" y=\"156\" width=\"18\" height=\"36\" fill=\"#465459\"/>\n  </g>\n\n  <!-- Floor -->\n  <rect y=\"640\" width=\"720\" height=\"260\" fill=\"#c7b6a5\"/>\n  <line x1=\"0\" y1=\"640\" x2=\"720\" y2=\"640\" stroke=\"#786858\" stroke-width=\"3.5\"/>\n", "ad_blooming_flower_hope": "\n  <defs>\n    <linearGradient id=\"bg_abf_sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#f7e5c6\"/>\n      <stop offset=\"55%\" stop-color=\"#faeacc\"/>\n      <stop offset=\"100%\" stop-color=\"#e3c99f\"/>\n    </linearGradient>\n    <radialGradient id=\"bg_abf_sun\" cx=\"50%\" cy=\"36%\" r=\"54%\">\n      <stop offset=\"0%\" stop-color=\"#fff8d6\" stop-opacity=\"0.90\"/>\n      <stop offset=\"100%\" stop-color=\"#fff8d6\" stop-opacity=\"0\"/>\n    </radialGradient>\n  </defs>\n  <!-- Golden Sunrise Sky & Earth Hill (Growing Plant & Rose Rendered Live in React!) -->\n  <rect width=\"720\" height=\"900\" fill=\"url(#bg_abf_sky)\"/>\n  <rect width=\"720\" height=\"900\" fill=\"url(#bg_abf_sun)\"/>\n  <circle cx=\"360\" cy=\"310\" r=\"148\" fill=\"#fff5cc\" opacity=\"0.55\"/>\n  <circle cx=\"360\" cy=\"310\" r=\"98\" fill=\"#fff9e0\" opacity=\"0.78\"/>\n  <!-- Soft Earth Hill at Bottom -->\n  <path d=\"M 0 715 Q 360 650 720 715 L 720 900 L 0 900 Z\" fill=\"#6b8a4e\" stroke=\"#3c5229\" stroke-width=\"4\"/>\n  <path d=\"M 0 770 Q 360 720 720 770 L 720 900 L 0 900 Z\" fill=\"#58753e\"/>\n  <!-- Rich Soil Mound where the plant grows from -->\n  <ellipse cx=\"360\" cy=\"706\" rx=\"76\" ry=\"16\" fill=\"#5c4028\" stroke=\"#362415\" stroke-width=\"3\"/>\n", "ad_busy_crowd_street": "\n  <defs>\n    <linearGradient id=\"bg_abcs_sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#e8dcc8\"/>\n      <stop offset=\"65%\" stop-color=\"#f2e4cc\"/>\n      <stop offset=\"100%\" stop-color=\"#dfcdb4\"/>\n    </linearGradient>\n    <linearGradient id=\"bg_abcs_road\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#8c847c\"/>\n      <stop offset=\"100%\" stop-color=\"#69625b\"/>\n    </linearGradient>\n  </defs>\n  <!-- Warm Overcast City / Hospital-Front Street Sky -->\n  <rect width=\"720\" height=\"585\" fill=\"url(#bg_abcs_sky)\"/>\n  <!-- Distant Hospital & City Buildings -->\n  <rect x=\"24\" y=\"210\" width=\"185\" height=\"375\" fill=\"#d9cfc2\" stroke=\"#5c5146\" stroke-width=\"3\"/>\n  <rect x=\"220\" y=\"160\" width=\"275\" height=\"425\" fill=\"#e6e0d5\" stroke=\"#5c5146\" stroke-width=\"3.2\"/>\n  <!-- Red Cross Sign on Hospital Building -->\n  <rect x=\"315\" y=\"182\" width=\"84\" height=\"34\" rx=\"6\" fill=\"#b8252a\"/>\n  <rect x=\"352\" y=\"188\" width=\"10\" height=\"22\" rx=\"1.5\" fill=\"#ffffff\"/>\n  <rect x=\"346\" y=\"194\" width=\"22\" height=\"10\" rx=\"1.5\" fill=\"#ffffff\"/>\n  <rect x=\"508\" y=\"230\" width=\"190\" height=\"355\" fill=\"#cfc3b4\" stroke=\"#5c5146\" stroke-width=\"3\"/>\n  <!-- Building Windows -->\n  <g fill=\"#95a8ad\" stroke=\"#5c5146\" stroke-width=\"2\">\n    <rect x=\"50\" y=\"248\" width=\"42\" height=\"54\"/><rect x=\"122\" y=\"248\" width=\"42\" height=\"54\"/>\n    <rect x=\"255\" y=\"245\" width=\"48\" height=\"60\"/><rect x=\"332\" y=\"245\" width=\"48\" height=\"60\"/><rect x=\"408\" y=\"245\" width=\"48\" height=\"60\"/>\n    <rect x=\"536\" y=\"268\" width=\"46\" height=\"54\"/><rect x=\"612\" y=\"268\" width=\"46\" height=\"54\"/>\n  </g>\n  <!-- Distant Silhouetted Crowd (\"হাজারো মানুষ\") along the sidewalk -->\n  <g fill=\"#9e9285\" opacity=\"0.52\">\n    <circle cx=\"72\" cy=\"482\" r=\"14\"/><rect x=\"58\" y=\"498\" width=\"28\" height=\"72\" rx=\"8\"/>\n    <circle cx=\"132\" cy=\"478\" r=\"15\"/><rect x=\"116\" y=\"495\" width=\"32\" height=\"76\" rx=\"8\"/>\n    <circle cx=\"204\" cy=\"485\" r=\"13\"/><rect x=\"191\" y=\"500\" width=\"26\" height=\"68\" rx=\"8\"/>\n    <circle cx=\"272\" cy=\"480\" r=\"14\"/><rect x=\"258\" y=\"496\" width=\"28\" height=\"72\" rx=\"8\"/>\n    <circle cx=\"445\" cy=\"482\" r=\"14\"/><rect x=\"431\" y=\"498\" width=\"28\" height=\"72\" rx=\"8\"/>\n    <circle cx=\"518\" cy=\"476\" r=\"15\"/><rect x=\"502\" y=\"494\" width=\"32\" height=\"76\" rx=\"8\"/>\n    <circle cx=\"588\" cy=\"484\" r=\"14\"/><rect x=\"574\" y=\"500\" width=\"28\" height=\"70\" rx=\"8\"/>\n    <circle cx=\"655\" cy=\"480\" r=\"14\"/><rect x=\"641\" y=\"496\" width=\"28\" height=\"74\" rx=\"8\"/>\n  </g>\n  <!-- Footpath & Street Curb -->\n  <rect y=\"585\" width=\"720\" height=\"56\" fill=\"#bfb5a8\" stroke=\"#4d453d\" stroke-width=\"3\"/>\n  <rect y=\"641\" width=\"720\" height=\"259\" fill=\"url(#bg_abcs_road)\"/>\n  <line x1=\"0\" y1=\"641\" x2=\"720\" y2=\"641\" stroke=\"#3d3731\" stroke-width=\"3.5\"/>\n  <line x1=\"40\" y1=\"775\" x2=\"170\" y2=\"775\" stroke=\"#e6dcc8\" stroke-width=\"5\" stroke-dasharray=\"45 35\" opacity=\"0.55\"/>\n  <line x1=\"250\" y1=\"775\" x2=\"680\" y2=\"775\" stroke=\"#e6dcc8\" stroke-width=\"5\" stroke-dasharray=\"45 35\" opacity=\"0.55\"/>\n", "ad_day_night_rush": "\n  <defs>\n    <linearGradient id=\"bg_dn_day\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#f7dfb8\"/>\n      <stop offset=\"100%\" stop-color=\"#f2c98a\"/>\n    </linearGradient>\n    <linearGradient id=\"bg_dn_night\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#1c2a42\"/>\n      <stop offset=\"100%\" stop-color=\"#304463\"/>\n    </linearGradient>\n    <linearGradient id=\"bg_dn_road\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#6e6862\"/>\n      <stop offset=\"100%\" stop-color=\"#4d4843\"/>\n    </linearGradient>\n  </defs>\n  <!-- SPLIT DAY (LEFT) & NIGHT (RIGHT) SKY: 'রাত-দিন উপেক্ষা করে' -->\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"610\" fill=\"url(#bg_dn_day)\"/>\n  <rect x=\"360\" y=\"0\" width=\"360\" height=\"610\" fill=\"url(#bg_dn_night)\"/>\n  <!-- Golden Divider Seam -->\n  <line x1=\"360\" y1=\"0\" x2=\"360\" y2=\"610\" stroke=\"#e6a838\" stroke-width=\"5\" opacity=\"0.75\"/>\n\n  <!-- DAY SIDE (LEFT): Bright Sun, Soft Clouds & Daytime Hospital -->\n  <circle cx=\"155\" cy=\"148\" r=\"56\" fill=\"#fff6cc\" opacity=\"0.65\"/>\n  <circle cx=\"155\" cy=\"148\" r=\"38\" fill=\"#ffe17d\" stroke=\"#d99a26\" stroke-width=\"3\"/>\n  <g fill=\"#fffaf0\" opacity=\"0.85\">\n    <ellipse cx=\"255\" cy=\"195\" rx=\"44\" ry=\"18\"/><ellipse cx=\"282\" cy=\"190\" rx=\"28\" ry=\"15\"/>\n    <ellipse cx=\"82\" cy=\"235\" rx=\"38\" ry=\"14\"/>\n  </g>\n  <rect x=\"28\" y=\"340\" width=\"132\" height=\"270\" fill=\"#e6dac8\" stroke=\"#594a3c\" stroke-width=\"3\"/>\n  <rect x=\"174\" y=\"295\" width=\"166\" height=\"315\" fill=\"#f0e7d8\" stroke=\"#594a3c\" stroke-width=\"3.2\"/>\n  <rect x=\"228\" y=\"316\" width=\"58\" height=\"28\" rx=\"5\" fill=\"#b8252a\"/>\n  <rect x=\"254\" y=\"321\" width=\"6\" height=\"18\" fill=\"#ffffff\"/>\n  <rect x=\"248\" y=\"327\" width=\"18\" height=\"6\" fill=\"#ffffff\"/>\n  <g fill=\"#8eaab0\" stroke=\"#594a3c\" stroke-width=\"2\">\n    <rect x=\"52\" y=\"376\" width=\"32\" height=\"42\"/><rect x=\"104\" y=\"376\" width=\"32\" height=\"42\"/>\n    <rect x=\"200\" y=\"365\" width=\"38\" height=\"46\"/><rect x=\"274\" y=\"365\" width=\"38\" height=\"46\"/>\n  </g>\n\n  <!-- NIGHT SIDE (RIGHT): Crescent Moon, Stars, Warm Lit Windows & Streetlamp -->\n  <circle cx=\"565\" cy=\"142\" r=\"34\" fill=\"#fff3c4\"/>\n  <circle cx=\"580\" cy=\"134\" r=\"30\" fill=\"#21314d\"/>\n  <g fill=\"#fff8d6\" opacity=\"0.9\">\n    <circle cx=\"425\" cy=\"95\" r=\"3.5\"/><circle cx=\"480\" cy=\"155\" r=\"2.8\"/>\n    <circle cx=\"635\" cy=\"108\" r=\"3.5\"/><circle cx=\"670\" cy=\"175\" r=\"2.5\"/>\n    <circle cx=\"450\" cy=\"215\" r=\"3\"/><circle cx=\"620\" cy=\"220\" r=\"3\"/>\n  </g>\n  <rect x=\"382\" y=\"310\" width=\"168\" height=\"300\" fill=\"#27364f\" stroke=\"#141d2b\" stroke-width=\"3.2\"/>\n  <rect x=\"564\" y=\"350\" width=\"132\" height=\"260\" fill=\"#1f2d42\" stroke=\"#141d2b\" stroke-width=\"3\"/>\n  <rect x=\"436\" y=\"330\" width=\"60\" height=\"28\" rx=\"5\" fill=\"#d92b30\"/>\n  <rect x=\"463\" y=\"335\" width=\"6\" height=\"18\" fill=\"#ffffff\"/>\n  <rect x=\"457\" y=\"341\" width=\"18\" height=\"6\" fill=\"#ffffff\"/>\n  <g fill=\"#f5d27a\" opacity=\"0.88\">\n    <rect x=\"406\" y=\"382\" width=\"36\" height=\"42\" rx=\"2\"/><rect x=\"488\" y=\"382\" width=\"36\" height=\"42\" rx=\"2\"/>\n    <rect x=\"588\" y=\"392\" width=\"30\" height=\"38\" rx=\"2\"/><rect x=\"642\" y=\"392\" width=\"30\" height=\"38\" rx=\"2\"/>\n  </g>\n  <line x1=\"658\" y1=\"365\" x2=\"658\" y2=\"610\" stroke=\"#141d2b\" stroke-width=\"6\"/>\n  <path d=\"M 658 368 Q 630 355 618 370\" fill=\"none\" stroke=\"#141d2b\" stroke-width=\"5\"/>\n  <circle cx=\"618\" cy=\"376\" r=\"10\" fill=\"#fff2b2\"/>\n  <polygon points=\"618,384 565,610 670,610\" fill=\"#ffe999\" opacity=\"0.16\"/>\n\n  <!-- Continuous Unified Foreground Road -->\n  <rect y=\"610\" width=\"720\" height=\"290\" fill=\"url(#bg_dn_road)\"/>\n  <line x1=\"0\" y1=\"610\" x2=\"720\" y2=\"610\" stroke=\"#2e2a26\" stroke-width=\"4\"/>\n  <line x1=\"30\" y1=\"760\" x2=\"180\" y2=\"760\" stroke=\"#f5e6c4\" stroke-width=\"5\" opacity=\"0.62\"/>\n  <line x1=\"260\" y1=\"760\" x2=\"460\" y2=\"760\" stroke=\"#f5e6c4\" stroke-width=\"5\" opacity=\"0.62\"/>\n  <line x1=\"540\" y1=\"760\" x2=\"690\" y2=\"760\" stroke=\"#f5e6c4\" stroke-width=\"5\" opacity=\"0.62\"/>\n", "ad_happy_family_ward": "\n  <defs>\n    <linearGradient id=\"bg_hfw_wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fdf6ea\"/>\n      <stop offset=\"100%\" stop-color=\"#ebd9c3\"/>\n    </linearGradient>\n    <radialGradient id=\"bg_hfw_sun\" cx=\"78%\" cy=\"22%\" r=\"48%\">\n      <stop offset=\"0%\" stop-color=\"#fff8d1\" stop-opacity=\"0.72\"/>\n      <stop offset=\"100%\" stop-color=\"#fff8d1\" stop-opacity=\"0\"/>\n    </radialGradient>\n  </defs>\n  <!-- Warm Sunlit Recovery Ward: 'তারা হাসি ফোটান অসহায় পরিবারগুলোর মুখে' -->\n  <rect width=\"720\" height=\"645\" fill=\"url(#bg_hfw_wall)\"/>\n  <rect width=\"720\" height=\"645\" fill=\"url(#bg_hfw_sun)\"/>\n  <rect y=\"468\" width=\"720\" height=\"177\" fill=\"#d9c0a3\" opacity=\"0.52\"/>\n  <line x1=\"0\" y1=\"468\" x2=\"720\" y2=\"468\" stroke=\"#9e8266\" stroke-width=\"3\"/>\n\n  <!-- Bright Morning Hospital Window -->\n  <rect x=\"466\" y=\"96\" width=\"212\" height=\"218\" rx=\"8\" fill=\"#cde8f5\" stroke=\"#5c4632\" stroke-width=\"5\"/>\n  <circle cx=\"624\" cy=\"148\" r=\"28\" fill=\"#ffe899\" opacity=\"0.9\"/>\n  <line x1=\"572\" y1=\"96\" x2=\"572\" y2=\"314\" stroke=\"#5c4632\" stroke-width=\"4\"/>\n  <line x1=\"466\" y1=\"205\" x2=\"678\" y2=\"205\" stroke=\"#5c4632\" stroke-width=\"4\"/>\n\n  <!-- Fresh Vase of Red Flowers on Bedside Table -->\n  <rect x=\"38\" y=\"510\" width=\"78\" height=\"135\" rx=\"6\" fill=\"#c79e72\" stroke=\"#4a3420\" stroke-width=\"3.2\"/>\n  <path d=\"M 65 510 L 58 465 L 96 465 L 89 510 Z\" fill=\"#e6f2f2\" stroke=\"#3d5959\" stroke-width=\"2.8\"/>\n  <line x1=\"77\" y1=\"465\" x2=\"77\" y2=\"430\" stroke=\"#3a6e2d\" stroke-width=\"4\"/>\n  <line x1=\"72\" y1=\"465\" x2=\"60\" y2=\"438\" stroke=\"#3a6e2d\" stroke-width=\"3.5\"/>\n  <line x1=\"82\" y1=\"465\" x2=\"94\" y2=\"438\" stroke=\"#3a6e2d\" stroke-width=\"3.5\"/>\n  <circle cx=\"77\" cy=\"426\" r=\"11\" fill=\"#c9242b\" stroke=\"#591216\" stroke-width=\"2\"/>\n  <circle cx=\"58\" cy=\"434\" r=\"9.5\" fill=\"#e04146\" stroke=\"#591216\" stroke-width=\"2\"/>\n  <circle cx=\"96\" cy=\"434\" r=\"9.5\" fill=\"#e04146\" stroke=\"#591216\" stroke-width=\"2\"/>\n\n  <!-- Hospital Recovery Bed with RECOVERED SMILING MOTHER Sitting Up! -->\n  <g transform=\"translate(132, 430)\">\n    <ellipse cx=\"210\" cy=\"215\" rx=\"210\" ry=\"15\" fill=\"#3a2a1e\" opacity=\"0.22\"/>\n    <rect x=\"0\" y=\"18\" width=\"20\" height=\"192\" rx=\"4\" fill=\"#70858a\" stroke=\"#2c383b\" stroke-width=\"3.2\"/>\n    <rect x=\"404\" y=\"54\" width=\"20\" height=\"156\" rx=\"4\" fill=\"#70858a\" stroke=\"#2c383b\" stroke-width=\"3.2\"/>\n    <rect x=\"18\" y=\"116\" width=\"388\" height=\"44\" rx=\"6\" fill=\"#fffdf8\" stroke=\"#4a5d61\" stroke-width=\"3.2\"/>\n    <rect x=\"24\" y=\"34\" width=\"54\" height=\"84\" rx=\"16\" fill=\"#ffffff\" stroke=\"#6c8085\" stroke-width=\"2.8\"/>\n    <path d=\"M 106 108 C 185 95, 295 100, 396 116 L 400 152 L 102 152 Z\" fill=\"#96545e\" stroke=\"#4a2228\" stroke-width=\"3\"/>\n    <g transform=\"translate(96, 56)\">\n      <path d=\"M -28 24 L 26 24 L 34 62 L -32 62 Z\" fill=\"#96545e\" stroke=\"#3a2416\" stroke-width=\"3\"/>\n      <path d=\"M -24 24 L 18 62\" stroke=\"#dfc798\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n      <circle cx=\"0\" cy=\"-6\" r=\"28\" fill=\"#e5c29d\" stroke=\"#3a2416\" stroke-width=\"3\"/>\n      <path d=\"M -30 10 C -34 -26, -12 -38, 0 -38 C 18 -38, 32 -24, 28 10 L 22 -8 C 16 -24, -14 -24, -22 -8 Z\" fill=\"#96545e\" stroke=\"#3a2416\" stroke-width=\"2.8\"/>\n      <circle cx=\"-8\" cy=\"-8\" r=\"3.4\" fill=\"#23160e\"/><circle cx=\"10\" cy=\"-8\" r=\"3.4\" fill=\"#23160e\"/>\n      <ellipse cx=\"-14\" cy=\"0\" rx=\"5\" ry=\"2.8\" fill=\"#d97078\" opacity=\"0.35\"/>\n      <ellipse cx=\"16\" cy=\"0\" rx=\"5\" ry=\"2.8\" fill=\"#d97078\" opacity=\"0.35\"/>\n      <path d=\"M -8 6 Q 1 15 10 6\" fill=\"none\" stroke=\"#3a2416\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n    </g>\n  </g>\n\n  <rect y=\"645\" width=\"720\" height=\"255\" fill=\"#c9b49c\"/>\n  <line x1=\"0\" y1=\"645\" x2=\"720\" y2=\"645\" stroke=\"#75614e\" stroke-width=\"3.5\"/>\n"};

export const Background: React.FC<BgProps> = ({ type, frame, sec, shotProgress, donating = false }) => {
  const inner = BG_SVGS[type] ?? BG_SVGS['ad_hero_blood_drop'];
  const logoUrl = staticFile('insaf_logo.png');

  // Living promotional animations
  const pulseScale = 1 + 0.045 * Math.sin(frame * 0.22);
  const rippleR = 140 + ((frame * 2.2) % 125);
  const rippleOp = Math.max(0, 0.34 * (1 - (rippleR - 140) / 125));
  const ecgShift = (frame * 3.2) % 128;
  const bloomScale = interpolate(shotProgress, [0, 0.78], [0.58, 1.04], { extrapolateRight: 'clamp' });
  const bloomRot = interpolate(shotProgress, [0, 0.78], [-12, 0], { extrapolateRight: 'clamp' });

  return (
    <g>
      <g dangerouslySetInnerHTML={{ __html: inner }} />

      {/* 1. Animated Heartbeat Ripple & Glow on Hero Blood Drop */}
      {type === 'ad_hero_blood_drop' && (
        <g pointerEvents="none">
          <circle
            cx="360"
            cy="400"
            r={rippleR}
            fill="none"
            stroke="#c9242b"
            strokeWidth="3.2"
            opacity={rippleOp.toFixed(2)}
          />
          <g transform={`translate(360, 395) scale(${pulseScale.toFixed(3)}) translate(-360, -395)`}>
            <path
              d="M 360 469 C 318 439, 312 407, 336 397 C 350 391, 360 405, 360 411 C 360 405, 370 391, 384 397 C 408 407, 402 439, 360 469 Z"
              fill="#fffaf5"
            />
          </g>
        </g>
      )}

      {/* 2. Real Insaf Foundation Logo + Bangla Headline Inside the 2D Hospital Wall Poster */}
      {type === 'ad_hospital_corridor_poster' && (
        <g transform="translate(460, 148)" pointerEvents="none">
          <text
            x="102"
            y="40"
            textAnchor="middle"
            fill="#fffaf2"
            fontSize="21"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            জরুরি রক্তদান
          </text>
          <image href={logoUrl} x="56" y="72" width="92" height="92" />
          <text
            x="102"
            y="204"
            textAnchor="middle"
            fill="#fffaf2"
            fontSize="16"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            ইনসাফ ফাউন্ডেশন
          </text>
          <text
            x="102"
            y="240"
            textAnchor="middle"
            fill="#2b1d17"
            fontSize="13"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            ২৪ ঘণ্টা মানবতার সেবায়
          </text>
        </g>
      )}

      {/* 3. Live Animated ECG Heartbeat Pulse Dot on Hospital Monitor */}
      {type === 'ad_hospital_ward_mother' && (
        <g transform="translate(226, 152)" pointerEvents="none">
          <circle cx={18 + ecgShift} cy="54" r="4.5" fill="#7dffb2" />
          <circle cx="136" cy="100" r="4.5" fill="#e6534b" opacity={(0.4 + 0.6 * Math.abs(Math.sin(frame * 0.25))).toFixed(2)} />
        </g>
      )}

      {/* 4. Panoramic 7-Volunteer Hero Stage Top Banner Text */}
      {type === 'ad_volunteers_hero_stage' && (
        <g pointerEvents="none">
          <text
            x="560"
            y="108"
            textAnchor="middle"
            fill="#fffaf2"
            fontSize="31"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            ইনসাফ ফাউন্ডেশন • মানবতার সৈনিক
          </text>
        </g>
      )}

      {/* 5. Clean Blood Donation Awareness Board Text */}
      {type === 'ad_blood_donation_clean' && (
        <g pointerEvents="none">
          <text
            x="412"
            y="147"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="15"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            বিনা স্বার্থে রক্তদান
          </text>
        </g>
      )}

            {/* 5B. Live 2D Blood Donation Scene (Donor reclining comfortably + symbolic tube + bag filling smoothly!) */}
      {type === 'ad_blood_donation_clean' && donating && (() => {
        const fillH = Math.min(62, 26 + Math.round(shotProgress * 36));
        const fillY = 104 - fillH;
        const dropPulse = 1 + 0.06 * Math.sin(frame * 0.25);
        return (
          <g pointerEvents="none">
            {/* Reclining Smiling 2D Donor on the Teal Donor Chair */}
            <g transform="translate(108, 456)">
              {/* Donor legs stretched comfortably on chair */}
              <path d="M 196 106 L 372 108 L 372 132 L 194 130 Z" fill="#3b444d" stroke="#2b1d17" strokeWidth="3.2" strokeLinejoin="round" />
              {/* Shoes */}
              <ellipse cx="382" cy="118" rx="14" ry="18" fill="#2b211c" stroke="#1a1310" strokeWidth="2.6" />
              {/* Donor torso reclining back smoothly */}
              <path d="M 102 36 L 198 94 L 182 128 L 86 72 Z" fill="#4e657a" stroke="#2b1d17" strokeWidth="3.4" strokeLinejoin="round" />
              {/* Donor smiling upright-supported head resting on chair headrest */}
              <g transform="translate(90, 20)">
                <ellipse cx="0" cy="0" rx="34" ry="36" fill="#eed2b5" stroke="#2b1d17" strokeWidth="3.4" />
                <path d="M -34 -6 C -34 -36, 30 -38, 34 -8 C 20 -20, -16 -22, -34 -6 Z" fill="#261913" stroke="#2b1d17" strokeWidth="2.8" />
                {/* Eyes & warm confident smile */}
                <circle cx="-10" cy="-2" r="3.8" fill="#23160e" />
                <circle cx="12" cy="-2" r="3.8" fill="#23160e" />
                <path d="M -8 14 Q 2 22 12 14" fill="none" stroke="#2b1d17" strokeWidth="2.8" strokeLinecap="round" />
              </g>
              {/* Donor arm resting comfortably on armrest toward IV stand */}
              <path d="M 148 76 L 266 96" stroke="#2b1d17" strokeWidth="18" strokeLinecap="round" />
              <path d="M 148 76 L 266 96" stroke="#eed2b5" strokeWidth="11.5" strokeLinecap="round" />
              {/* Clean white medical bandage patch on forearm (zero graphic needle/gore) */}
              <rect x="228" y="84" width="22" height="12" rx="3" fill="#ffffff" stroke="#b8252a" strokeWidth="2" transform="rotate(10, 239, 90)" />
              <circle cx="272" cy="97" r="9.5" fill="#eed2b5" stroke="#2b1d17" strokeWidth="3" />
            </g>

            {/* Clean Symbolic Crimson Tube curving gently from donor's armrest to hanging blood bag */}
            <path
              d="M 352 548 C 430 562, 520 505, 565 400"
              fill="none"
              stroke="#c9242b"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Animated Blood Flow Pulse Dot traveling along tube */}
            <circle
              cx={(352 + ((frame * 5) % 210)).toFixed(1)}
              cy={(548 - ((frame * 5) % 210) * 0.68).toFixed(1)}
              r="3.8"
              fill="#ff999e"
              opacity="0.85"
            />

            {/* Animated Rising Blood Level inside Hanging Bag on Stand (x=565, y=290) */}
            <g transform="translate(565, 290)">
              <rect x="-26" y="34" width="52" height="70" rx="8" fill="#fff5f5" />
              <rect x="-26" y={fillY} width="52" height={fillH} rx="6" fill="#c9242b" />
              <g transform={`translate(0, 74) scale(${dropPulse.toFixed(3)}) translate(0, -74)`}>
                <path d="M 0 86 C -14 75, -16 64, -8 60 C -3 58, 0 63, 0 66 C 0 63, 3 58, 8 60 C 16 64, 14 75, 0 86 Z" fill="#ffffff" />
              </g>
            </g>
          </g>
        );
      })()}

      {/* 6. LIVE SMALL-TO-BIG GROWING ROSE PLANT & BLOOMING FLOWER (51.03s -> 57.71s continuous!) */}
      {type === 'ad_blooming_flower_hope' && (() => {
        // Continuous growth progress across s17 (49.57-52.99) & s18 (52.99-56.27): 0.0 -> 1.0
        const growP = Math.max(0, Math.min(1, (sec - 51.03) / 6.2));
        const plantScale = 0.24 + 0.84 * Math.pow(growP, 0.85); // grows smoothly from tiny 0.24x sapling -> full 1.08x tall tree/plant!
        const stemSway = Math.sin(frame * 0.08) * (1.2 + growP * 1.4);
        const leaf1Scale = Math.max(0, Math.min(1, (growP - 0.14) / 0.30));
        const leaf2Scale = Math.max(0, Math.min(1, (growP - 0.32) / 0.30));
        const budOpenP = Math.max(0, Math.min(1, (growP - 0.44) / 0.48));
        // Flower color warms from dry wilted brown-red -> vibrant living crimson!
        const outerPetalCol = budOpenP < 0.35 ? '#8f4c3e' : '#b8252a';
        const innerPetalCol = budOpenP < 0.35 ? '#a85d4d' : '#e6454b';
        const droopAngle = (1 - budOpenP) * 26; // starts slightly wilted/drooping, then lifts tall & proud!
        const outerPetalSpread = 0.42 + 0.58 * budOpenP;

        return (
          <g pointerEvents="none">
            {/* Soft golden life-aura expanding behind the growing plant */}
            <circle
              cx="360"
              cy={704 - 330 * plantScale}
              r={(45 + 115 * budOpenP).toFixed(1)}
              fill="#fff5cc"
              opacity={(0.12 + 0.34 * budOpenP).toFixed(2)}
            />

            {/* Anchored at soil base (360, 706) so the plant grows organically UPWARD from small to big! */}
            <g transform={`translate(360, 706) rotate(${stemSway.toFixed(2)}) scale(${plantScale.toFixed(3)}) translate(-360, -706)`}>
              {/* Main Stem */}
              <path
                d="M 360 706 Q 350 565 360 398"
                fill="none"
                stroke="#36662c"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Lower Pair of Leaves unfurling */}
              <g transform={`translate(356, 608) scale(${leaf1Scale.toFixed(3)}) translate(-356, -608)`}>
                <path d="M 356 608 Q 282 572 262 522 Q 322 536 356 588 Z" fill="#4f8a3d" stroke="#25471c" strokeWidth="3.8" />
                <path d="M 358 594 Q 432 558 452 508 Q 392 522 358 574 Z" fill="#4f8a3d" stroke="#25471c" strokeWidth="3.8" />
              </g>
              {/* Upper Pair of Leaves unfurling */}
              <g transform={`translate(358, 518) scale(${leaf2Scale.toFixed(3)}) translate(-358, -518)`}>
                <path d="M 358 518 Q 294 484 278 442 Q 330 456 358 500 Z" fill="#599944" stroke="#25471c" strokeWidth="3.5" />
                <path d="M 360 502 Q 424 468 440 426 Q 388 440 360 484 Z" fill="#599944" stroke="#25471c" strokeWidth="3.5" />
              </g>

              {/* Top Rose Bud -> Lifting Upright & Blooming Full Radiant Rose! */}
              <g transform={`translate(360, 398) rotate(${droopAngle.toFixed(1)})`}>
                {/* Green Sepal Cup */}
                <path d="M -22 8 Q 0 24 22 8 L 0 -16 Z" fill="#3a702f" stroke="#22451b" strokeWidth="3" />
                {/* Outer Petals Spreading Open */}
                <g transform={`scale(${outerPetalSpread.toFixed(3)}) translate(0, -34)`}>
                  <circle cx="-44" cy="-8" r="44" fill={outerPetalCol} stroke="#591216" strokeWidth="3.8" />
                  <circle cx="44" cy="-8" r="44" fill={outerPetalCol} stroke="#591216" strokeWidth="3.8" />
                  <circle cx="0" cy="-40" r="46" fill="#c92a30" stroke="#591216" strokeWidth="3.8" />
                  <circle cx="-24" cy="20" r="42" fill="#d9363c" stroke="#591216" strokeWidth="3.8" />
                  <circle cx="24" cy="20" r="42" fill="#d9363c" stroke="#591216" strokeWidth="3.8" />
                </g>
                {/* Core Rose Center */}
                <g transform={`translate(0, -28) scale(${(0.70 + 0.34 * budOpenP).toFixed(3)})`}>
                  <circle cx="0" cy="0" r="34" fill={innerPetalCol} stroke="#591216" strokeWidth="3.5" />
                  <path
                    d="M -16 -4 C -8 -20, 16 -16, 14 4 C 12 18, -12 20, -14 6"
                    fill="none"
                    stroke="#fff0f0"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={(0.35 + 0.55 * budOpenP).toFixed(2)}
                  />
                </g>
              </g>
            </g>

            {/* Floating Golden Sparkles of New Life once bloom opens */}
            {budOpenP > 0.35 && (
              <g fill="#fff8cc" opacity={((budOpenP - 0.35) * 1.4).toFixed(2)}>
                <circle cx={260 + Math.sin(frame * 0.12) * 10} cy={310 - ((frame * 1.2) % 45)} r="4.5" />
                <circle cx={462 + Math.cos(frame * 0.10) * 10} cy={335 - ((frame * 1.0 + 18) % 45)} r="4" />
                <circle cx={310 + Math.sin(frame * 0.14) * 8} cy={260 - ((frame * 1.3 + 25) % 40)} r="3.5" />
                <circle cx={420 + Math.cos(frame * 0.13) * 8} cy={275 - ((frame * 1.1 + 10) % 40)} r="4" />
              </g>
            )}
          </g>
        );
      })()}
      {/* 7. Subtle Twinkling Night Stars & Road Motion Glow on ad_day_night_rush */}
      {type === 'ad_day_night_rush' && (
        <g pointerEvents="none">
          <circle cx="425" cy="95" r="4" fill="#fff8d6" opacity={(0.45 + 0.55 * Math.abs(Math.sin(frame * 0.16))).toFixed(2)} />
          <circle cx="635" cy="108" r="4" fill="#fff8d6" opacity={(0.45 + 0.55 * Math.abs(Math.cos(frame * 0.14))).toFixed(2)} />
          <circle cx="480" cy="155" r="3.2" fill="#fff8d6" opacity={(0.40 + 0.60 * Math.abs(Math.sin(frame * 0.19 + 1.2))).toFixed(2)} />
        </g>
      )}

      {/* 8. Soft Morning Sunbeam Pulse on ad_happy_family_ward */}
      {type === 'ad_happy_family_ward' && (
        <g pointerEvents="none">
          <polygon
            points="466,96 678,96 520,645 260,645"
            fill="#fff7cf"
            opacity={(0.12 + 0.05 * Math.sin(frame * 0.10)).toFixed(3)}
          />
        </g>
      )}
    </g>
  );
};
