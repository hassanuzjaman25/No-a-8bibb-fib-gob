import React, { useMemo } from 'react';
import { CAST_MAP, CHAR_SVG_DATA } from './charSvgData';
import type { CharPlacement } from './fullData';

interface CharacterProps {
  char: CharPlacement;
  instanceId: string;
  frame: number;
  sec: number;
  shotProgress: number;
}

type RigExpr = 'normal' | 'happy' | 'upset' | 'sad' | 'angry' | 'surprised';

function mapExpr(expr?: string): RigExpr {
  switch (expr) {
    case 'warm':
    case 'happy':
      return 'happy';
    case 'worried':
    case 'upset':
      return 'upset';
    case 'sad':
      return 'sad';
    case 'angry':
      return 'angry';
    case 'shocked':
    case 'surprised':
      return 'surprised';
    default:
      return 'normal';
  }
}

function setGroupDisplay(svg: string, id: string, visible: boolean): string {
  const disp = visible ? 'inline' : 'none';
  const re = new RegExp(`(<(?:g|rect|path|circle|ellipse)[^>]*\\bid="${id}"[^>]*?)>`, 'g');
  return svg.replace(re, (_full, head) => {
    if (/style="[^"]*"/.test(head)) {
      const updated = head.replace(/style="[^"]*"/, (st: string) => {
        if (/display\s*:/.test(st)) {
          return st.replace(/display\s*:\s*[^;"]+;?/, `display:${disp};`);
        }
        return st.slice(0, -1) + `;display:${disp};"`;
      });
      return `${updated}>`;
    }
    return `${head} style="display:${disp};">`;
  });
}

function setGroupTransform(svg: string, id: string, transform: string): string {
  const re = new RegExp(`(<(?:g|path|ellipse|circle)[^>]*\\bid="${id}"[^>]*?)>`, 'g');
  return svg.replace(re, (_full, head) => {
    if (/transform="[^"]*"/.test(head)) {
      return `${head.replace(/transform="[^"]*"/, `transform="${transform}"`)}>`;
    }
    return `${head} transform="${transform}">`;
  });
}

function setGroupOpacity(svg: string, id: string, opacity: number): string {
  const re = new RegExp(`(<(?:g|path|ellipse|circle)[^>]*\\bid="${id}"[^>]*?)>`, 'g');
  return svg.replace(re, (_full, head) => {
    if (/opacity="[^"]*"/.test(head)) {
      return `${head.replace(/opacity="[^"]*"/, `opacity="${opacity.toFixed(2)}"`)}>`;
    }
    return `${head} opacity="${opacity.toFixed(2)}">`;
  });
}

const FLOOR_GARMENT_STYLE: Record<string, { lap: string; fold: string; skin: string; shirtBottomY: number }> = {
  shihab22: { lap: '#3B4048', fold: '#545b66', skin: '#EED2B5', shirtBottomY: 302 },
  baba:     { lap: '#5B735E', fold: '#7c9680', skin: '#D8AD82', shirtBottomY: 326 },
  krishok:  { lap: '#5D7559', fold: '#7d9679', skin: '#CE9B6E', shirtBottomY: 314 },
  bou:      { lap: '#7E5A9E', fold: '#9e7ab8', skin: '#F3D4B8', shirtBottomY: 310 },
  ma:       { lap: '#96545E', fold: '#b5727d', skin: '#E5C29D', shirtBottomY: 310 },
  hasina:   { lap: '#a85644', fold: '#c47462', skin: '#e4be96', shirtBottomY: 310 },
  ratan:    { lap: '#536e7a', fold: '#748f9c', skin: '#d6a77c', shirtBottomY: 316 },
  tanvir:   { lap: '#3b424a', fold: '#58616b', skin: '#f0d3b5', shirtBottomY: 322 },
  rafi:     { lap: '#6E5440', fold: '#8c705b', skin: '#e4be96', shirtBottomY: 316 },
};

function scopeSvgIds(svg: string, prefix: string): string {
  let out = svg.replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`);
  out = out.replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`);
  out = out.replace(/href="#([^"]+)"/g, `href="#${prefix}$1"`);
  return out;
}

export const Character: React.FC<CharacterProps> = ({
  char,
  instanceId,
  frame,
  sec,
  shotProgress,
}) => {
  const libName = CAST_MAP[char.key] ?? 'shihab22';
  const rec = CHAR_SVG_DATA[libName] ?? CHAR_SVG_DATA['shihab22'];

  const pose = char.pose ?? 'stand';
  const facing = char.facing ?? 'right';

  let curX = char.x;
  let isActivelyMoving = false;
  if (char.walkFromX !== undefined && char.walkToX !== undefined) {
    curX = char.walkFromX + (char.walkToX - char.walkFromX) * shotProgress;
    isActivelyMoving = shotProgress > 0 && shotProgress < 0.99;
  }
  const isWalking = isActivelyMoving || pose === 'walk';
  const isFloorSit = pose === 'sit_floor';
  const isSitting =
    pose === 'sit' ||
    pose === 'sit_bench' ||
    pose === 'sit_bus' ||
    pose === 'sit_bus_phone' ||
    isFloorSit;
  const isLying = pose === 'bed_lie';
  const isPhone = pose === 'phone_ear' || pose === 'sit_bus_phone';
  const showPiri = pose === 'sit' && rec.hasPiri;

  const isTalking =
    Boolean(char.talking) ||
    Boolean(char.talkRanges?.some(([s, e]) => sec >= s && sec < e));

  const expr = mapExpr(char.expr);
  const hashSeed = instanceId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const blinkCycle = (frame + hashSeed * 13) % 102;
  const nearMidpoint = shotProgress >= 0.40 && shotProgress <= 0.60;
  const isBlinking = char.eyesClosed ? true : (!nearMidpoint && blinkCycle >= 96 && blinkCycle <= 98);

  const talkPhase = Math.floor(frame / 2) % 8;
  const talkMouth = isTalking
    ? rec.talkStyle === 'half'
      ? ['half', 'wide', 'round', 'closed', 'wide', 'half', 'round', 'closed'][talkPhase]
      : ['small', 'med', 'wide', 'closed', 'med', 'wide', 'small', 'closed'][talkPhase]
    : 'closed';

  const breathY = isWalking
    ? -Math.abs(Math.sin(sec * Math.PI * 4.0)) * 4.8
    : char.eyesClosed || isLying
    ? 0
    : Math.sin(frame * 0.08 + hashSeed) * 1.3;
  const walkSwing = isWalking ? Math.sin(sec * Math.PI * 4.0) : 0;
  const legR = isWalking ? walkSwing * 20 : 0;
  const legL = isWalking ? -walkSwing * 20 : 0;

  // v6.55 Upright Natural Head & Torso Posture (no constant leaning/tilting!)
  let headRot =
    char.eyesClosed || isLying
      ? 0
      : (char.tilt ?? 0) +
        (isTalking
          ? Math.sin(frame * 0.34) * 1.1
          : Math.sin(frame * 0.06 + hashSeed) * 0.5);
  let torsoRot = isWalking ? Math.sin(sec * Math.PI * 4.0) * 1.4 : 0;
  let rShoulder = isWalking ? -walkSwing * 15 : 0;
  let rElbow = isWalking ? Math.max(0, walkSwing * 13) : 0;
  let lShoulder = isWalking ? walkSwing * 15 : 0;
  let lElbow = isWalking ? Math.max(0, -walkSwing * 13) : 0;

  if (isPhone) {
    if (libName === 'baba') {
      rShoulder = 118;
      rElbow = 66;
    } else {
      rShoulder = 100;
      rElbow = 80;
    }
    headRot = (char.tilt ?? 0);
  } else if (isFloorSit) {
    rShoulder = 10;
    rElbow = -14;
    lShoulder = -10;
    lElbow = 14;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'wipe_eyes') {
    headRot = (char.tilt ?? 0) + 2;
    rShoulder = 95 + Math.sin(frame * 0.22) * 5;
    rElbow = 72 + Math.cos(frame * 0.22) * 4;
    lShoulder = -8;
  } else if (pose === 'give_object') {
    // Realistic handoff: arm raises and extends smoothly toward receiver!
    const reach = Math.min(1, shotProgress * 1.6);
    rShoulder = -52 * reach;
    rElbow = -26 * reach;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'receive_object') {
    // Realistic handoff: arm reaches forward to receive object smoothly!
    const reach = Math.min(1, Math.max(0, (shotProgress - 0.18) * 1.6));
    lShoulder = 48 * reach;
    lElbow = 24 * reach;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'head_down') {
    headRot = (char.tilt ?? 0) + 4;
    rShoulder = -8;
    lShoulder = 8;
  } else if (pose === 'point_wall') {
    rShoulder = 68;
    rElbow = 10;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'whisper') {
    rShoulder = -32;
    rElbow = -48;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'carry_bucket') {
    rShoulder = 132;
    rElbow = 38;
    lShoulder = -132;
    lElbow = -38;
    headRot = 0;
  } else if (pose === 'hold_tea') {
    rShoulder = -36;
    rElbow = -56;
    headRot = (char.tilt ?? 0);
  } else if (pose === 'hold_calendar') {
    rShoulder = -42;
    rElbow = -58;
    lShoulder = 42;
    lElbow = 58;
    headRot = (char.tilt ?? 0);
  } else if (isTalking) {
    rShoulder = -16 + Math.sin(frame * 0.24) * 7;
    rElbow = -28 + Math.cos(frame * 0.24) * 5;
  }

  const isSareeSitting = isSitting && (libName === 'ma' || libName === 'bou' || libName === 'hasina');
  const floorStyle = FLOOR_GARMENT_STYLE[libName] ?? FLOOR_GARMENT_STYLE['shihab22'];
  const floorBaseY = floorStyle.shirtBottomY + 52;
  const effectiveGroundY = isFloorSit
    ? floorBaseY
    : isSitting
    ? isSareeSitting
      ? 426
      : rec.groundY - 45
    : rec.groundY;

  const animatedInner = useMemo(() => {
    let s = rec.inner;
    const p = rec.pivots;

    s = setGroupDisplay(s, 'standing-legs', !isSitting && !isLying);
    s = setGroupDisplay(s, 'seated-legs', isSitting && !isFloorSit && !isLying);
    if (isFloorSit) {
      // Remove standing lower-garment box inside outfit-garment so the wide dome lap sits seamlessly under the shirt/panjabi
      s = s.replace(/<path d="M 183 298 L 237 298[^"]*"[^>]*><\/path>/, '');
      s = s.replace(/<path d="M 172 312 L 228 312[^"]*"[^>]*\/>/, '');
      s = s.replace(/<path d="M 182 310 L 238 310[^"]*"[^>]*\/>/, '');
      const cx = rec.cx;
      const topY = floorStyle.shirtBottomY - 6;
      const domeY = topY + 46;
      const domeSvg =
        `<g id="sit-floor-dome">` +
        `<ellipse cx="${cx}" cy="${domeY + 8}" rx="88" ry="11" fill="#3a2f24" opacity="0.24" />` +
        `<path d="M ${cx - 82} ${domeY} C ${cx - 82} ${topY + 14}, ${cx - 48} ${topY}, ${cx} ${topY} C ${cx + 48} ${topY}, ${cx + 82} ${topY + 14}, ${cx + 82} ${domeY} Q ${cx} ${domeY + 10} ${cx - 82} ${domeY} Z" fill="${floorStyle.lap}" stroke="#3A2416" stroke-width="3.4" stroke-linejoin="round" />` +
        `<path d="M ${cx - 54} ${topY + 16} Q ${cx} ${topY + 8} ${cx + 54} ${topY + 16}" fill="none" stroke="${floorStyle.fold}" stroke-width="2.2" stroke-linecap="round" opacity="0.55" />` +
        `</g>`;
      const feetSvg =
        `<g id="sit-floor-feet">` +
        `<path d="M ${cx - 72} ${domeY - 9} L ${cx + 12} ${domeY + 6} Q ${cx + 19} ${domeY + 8} ${cx + 16} ${domeY + 12} Q ${cx + 12} ${domeY + 15} ${cx + 4} ${domeY + 13} L ${cx - 74} ${domeY - 1} Q ${cx - 78} ${domeY - 5} ${cx - 72} ${domeY - 9} Z" fill="${floorStyle.skin}" stroke="#3A2416" stroke-width="2.9" stroke-linejoin="round" />` +
        `<path d="M ${cx + 72} ${domeY - 9} L ${cx - 12} ${domeY + 6} Q ${cx - 19} ${domeY + 8} ${cx - 16} ${domeY + 12} Q ${cx - 12} ${domeY + 15} ${cx - 4} ${domeY + 13} L ${cx + 74} ${domeY - 1} Q ${cx + 78} ${domeY - 5} ${cx + 72} ${domeY - 9} Z" fill="${floorStyle.skin}" stroke="#3A2416" stroke-width="2.9" stroke-linejoin="round" />` +
        `</g>`;
      s = s.replace('<g id="torso-group"', domeSvg + '<g id="torso-group"');
      s = s.replace('<g id="body-group"', domeSvg + '<g id="body-group"');
      s = s + feetSvg;
    }
    if (isLying) {
      s = setGroupDisplay(s, 'outfit-garment', false);
      s = setGroupDisplay(s, 'arm-left', false);
      s = setGroupDisplay(s, 'arm-right', false);
      s = setGroupDisplay(s, 'acc-gamcha', false);
    }
    if (isSareeSitting) {
      s = setGroupTransform(s, 'seated-legs', 'translate(0, 20)');
    }
    if (rec.hasPiri) {
      s = setGroupDisplay(s, 'piri-stool', showPiri);
    }

    if (libName === 'krishok') {
      s = setGroupDisplay(s, 'acc-mathal', false);
    }
    if (libName === 'ratan') {
      s = setGroupDisplay(s, 'acc-earPen', false);
    }
    if (libName === 'shihab22') {
      s = setGroupDisplay(s, 'acc-glasses', Boolean(char.wearGlasses));
    }
    if (libName === 'baba') {
      s = setGroupDisplay(s, 'acc-glasses', Boolean(char.wearGlasses));
      s = setGroupDisplay(s, 'acc-tupi', Boolean(char.wearTupi));
      if (char.cleanPanjabi) {
        s = setGroupDisplay(s, 'acc-gamcha', false);
      }
    }

    // Use dedicated foreground smartphone prop rendered in hand beside ear (never obscured by hand/hair)
    s = setGroupDisplay(s, 'phone-prop', false);
    s = setGroupDisplay(s, 'phone-waves', false);

    s = setGroupTransform(s, 'character-root', `translate(0, ${breathY.toFixed(2)})`);
    s = setGroupTransform(s, 'torso-group', `rotate(${torsoRot.toFixed(2)}, ${p.torso[0]}, ${p.torso[1]})`);
    s = setGroupTransform(s, 'body-group', `rotate(${torsoRot.toFixed(2)}, ${p.torso[0]}, ${p.torso[1]})`);

    const headTf = `rotate(${headRot.toFixed(2)}, ${p.head[0]}, ${p.head[1]})`;
    s = setGroupTransform(s, 'head-group', headTf);
    if (rec.hasHeadBack) {
      s = setGroupTransform(s, 'head-back-group', headTf);
    }

    s = setGroupTransform(s, 'arm-right', `rotate(${rShoulder.toFixed(2)}, ${p.rShoulder[0]}, ${p.rShoulder[1]})`);
    s = setGroupTransform(s, 'arm-right-upper', `rotate(${rShoulder.toFixed(2)}, ${p.rShoulder[0]}, ${p.rShoulder[1]})`);
    s = setGroupTransform(s, 'forearm-right', `rotate(${rElbow.toFixed(2)}, ${p.rElbow[0]}, ${p.rElbow[1]})`);
    s = setGroupTransform(s, 'arm-right-lower', `rotate(${rElbow.toFixed(2)}, ${p.rElbow[0]}, ${p.rElbow[1]})`);

    s = setGroupTransform(s, 'arm-left', `rotate(${lShoulder.toFixed(2)}, ${p.lShoulder[0]}, ${p.lShoulder[1]})`);
    s = setGroupTransform(s, 'arm-left-upper', `rotate(${lShoulder.toFixed(2)}, ${p.lShoulder[0]}, ${p.lShoulder[1]})`);
    s = setGroupTransform(s, 'forearm-left', `rotate(${lElbow.toFixed(2)}, ${p.lElbow[0]}, ${p.lElbow[1]})`);
    s = setGroupTransform(s, 'arm-left-lower', `rotate(${lElbow.toFixed(2)}, ${p.lElbow[0]}, ${p.lElbow[1]})`);

    s = setGroupTransform(s, 'leg-right', `rotate(${legR.toFixed(2)}, ${p.rLeg[0]}, ${p.rLeg[1]})`);
    s = setGroupTransform(s, 'leg-left', `rotate(${legL.toFixed(2)}, ${p.lLeg[0]}, ${p.lLeg[1]})`);

    s = setGroupDisplay(s, 'happy-cheeks', expr === 'happy' || Boolean(char.blush));
    s = setGroupDisplay(s, 'gloomy-forehead-overlay', expr === 'upset' || Boolean(char.shadowFace));

    const showTears = Boolean(char.tears);
    s = setGroupDisplay(s, 'sad-water-left', showTears);
    s = setGroupDisplay(s, 'sad-water-right', showTears);
    s = setGroupDisplay(s, 'tears-group', showTears);
    if (showTears) {
      // Smooth continuous dripping tears down the cheeks (left & right staggered naturally!)
      const dropCycle = 34;
      const pL = ((frame + hashSeed * 3) % dropCycle) / dropCycle;
      const pR = ((frame + hashSeed * 3 + 17) % dropCycle) / dropCycle;
      const dropYL = pL * pL * 38;
      const dropYR = pR * pR * 38;
      const opL = pL < 0.14 ? pL / 0.14 : pL > 0.78 ? (1 - pL) / 0.22 : 1.0;
      const opR = pR < 0.14 ? pR / 0.14 : pR > 0.78 ? (1 - pR) / 0.22 : 1.0;
      s = setGroupTransform(s, 'tear-left', `translate(0, ${dropYL.toFixed(1)})`);
      s = setGroupTransform(s, 'tear-right', `translate(0, ${dropYR.toFixed(1)})`);
      s = setGroupOpacity(s, 'tear-left', opL);
      s = setGroupOpacity(s, 'tear-right', opR);
    }

    s = setGroupDisplay(s, 'angry-red-overlay', expr === 'angry');
    s = setGroupDisplay(s, 'angry-frown-lines', expr === 'angry');
    s = setGroupDisplay(s, 'angry-vein-group', expr === 'angry');

    const showSurprisedEyes = expr === 'surprised' && !isBlinking && rec.hasSurprised;
    s = setGroupDisplay(s, 'eye-surprised-l', showSurprisedEyes);
    s = setGroupDisplay(s, 'eye-surprised-r', showSurprisedEyes);
    s = setGroupDisplay(s, 'pupil-surprised-l', showSurprisedEyes);
    s = setGroupDisplay(s, 'pupil-surprised-r', showSurprisedEyes);
    s = setGroupDisplay(s, 'surprise-ticks-group', expr === 'surprised');
    s = setGroupDisplay(s, 'eye-normal-l', !showSurprisedEyes);
    s = setGroupDisplay(s, 'eye-normal-r', !showSurprisedEyes);

    if (typeof char.lookX === 'number' && char.lookX !== 0) {
      const lx = facing === 'left' ? -char.lookX : char.lookX;
      s = setGroupTransform(s, 'pupil-left-wrap', `translate(${lx.toFixed(1)}, 0)`);
      s = setGroupTransform(s, 'pupil-right-wrap', `translate(${lx.toFixed(1)}, 0)`);
    }

    if (isBlinking) {
      s = setGroupTransform(s, 'eyelid-left', 'translate(0, 14)');
      s = setGroupTransform(s, 'eyelid-right', 'translate(0, 14)');
    }

    const allMouths = [
      'mouth-normal', 'mouth-happy', 'mouth-upset', 'mouth-sad', 'mouth-angry', 'mouth-surprised',
      'mouth-talk-small', 'mouth-talk-med', 'mouth-talk-wide', 'mouth-talk-half', 'mouth-talk-round',
    ];
    for (const mid of allMouths) {
      s = setGroupDisplay(s, mid, false);
    }

    if (talkMouth !== 'closed') {
      s = setGroupDisplay(s, `mouth-talk-${talkMouth}`, true);
    } else {
      const targetMouth =
        expr === 'surprised' && !rec.hasSurprised ? 'mouth-talk-small' : `mouth-${expr}`;
      s = setGroupDisplay(s, targetMouth, true);
    }

    return scopeSvgIds(s, `${instanceId}_`);
  }, [
    rec, instanceId, char.key, char.wearGlasses, char.wearTupi, char.cleanPanjabi,
    frame, hashSeed, isFloorSit, floorStyle, isSitting, isSareeSitting, isLying, isPhone, isTalking, showPiri, breathY, torsoRot, headRot,
    rShoulder, rElbow, lShoulder, lElbow, legR, legL, expr,
    char.blush, char.shadowFace, char.tears, char.lookX, facing, isBlinking, talkMouth,
  ]);

  const baseScale = 0.72 * (char.scale ?? 1.0);
  const flipX = facing === 'left' ? -1 : 1;

  if (isLying) {
    // Dedicated gravity-accurate lying pose: Baba's peaceful head rests deeply INTO the pillow (y=516),
    // with a soft cotton chador draped flat along the mattress (y=510..548) and relaxed foot contour.
    return (
      <g>
        {/* Soft pillow indentation shadow under head */}
        <ellipse cx="116" cy="522" rx="34" ry="10" fill="#8c7758" opacity="0.45" />
        {/* Baba's peaceful sleeping head nestled into the pillow */}
        <g
          transform={`translate(116, 516) rotate(-84) scale(${(baseScale * 0.66).toFixed(4)}, ${(
            baseScale * 0.66
          ).toFixed(4)}) translate(${-rec.cx}, -155)`}
        >
          <g dangerouslySetInnerHTML={{ __html: animatedInner }} />
        </g>
        {/* Panjabi collar tucked neatly beneath chador */}
        <rect x="148" y="512" width="22" height="28" rx="7" fill="#e8e2d0" stroke="#3A261B" strokeWidth="2.2" />
        {/* Draped cream cotton chador lying flat & grounded on the mattress */}
        <path
          d="M 162 512 C 218 498, 298 504, 366 512 C 392 515, 412 522, 418 538 L 418 548 L 158 548 Z"
          fill="#f2ead9"
          stroke="#4d3b2b"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Natural soft cloth folds along mattress */}
        <path d="M 182 526 Q 278 518 398 532" fill="none" stroke="#c9b89c" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 208 538 Q 302 532 390 540" fill="none" stroke="#c9b89c" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g
      transform={`translate(${curX.toFixed(1)}, ${char.bottom.toFixed(1)}) scale(${(
        flipX * baseScale
      ).toFixed(4)}, ${baseScale.toFixed(4)}) translate(${-rec.cx}, ${-effectiveGroundY})`}
    >
      {pose !== 'sit_bus' && pose !== 'sit_bus_phone' && !isFloorSit && (
        <ellipse
          cx={rec.cx}
          cy={effectiveGroundY}
          rx={isSitting ? 42 : 36}
          ry="8.5"
          fill="#3a2f24"
          opacity="0.26"
        />
      )}

      <g dangerouslySetInnerHTML={{ __html: animatedInner }} />

      {/* Foreground Smartphone Prop held cleanly beside ear in right hand */}
      {isPhone && (
        <g transform={libName === 'baba' ? 'translate(139, 162) rotate(-14)' : 'translate(141, 162) rotate(-14)'}>
          <rect x="-10" y="-19" width="20" height="38" rx="4.5" fill="#1e252d" stroke="#12161a" strokeWidth="2.8" />
          <rect x="-7" y="-14" width="14" height="26" rx="2" fill="#89c4eb" />
          <line x1="-4" y1="-10" x2="3" y2="-10" stroke="#ffffff" strokeWidth="2" opacity="0.8" strokeLinecap="round" />
          {/* Hand fingers gripping the side of the phone */}
          <circle cx="7" cy="4" r="7.5" fill={libName === 'baba' ? '#D8AD82' : '#EED2B5'} stroke="#3A2416" strokeWidth="2.6" />
        </g>
      )}

      {/* Sand Bucket Balanced on 71-Year-Old Abba's Head (মাথায় বালুর বালতি) */}
      {pose === 'carry_bucket' && (
        <g transform="translate(200, 48)">
          <ellipse cx="0" cy="-26" rx="46" ry="14" fill="#d9be8c" stroke="#5c482c" strokeWidth="2.8" />
          <polygon points="-44,-24 44,-24 34,24 -34,24" fill="#6b7780" stroke="#2b3136" strokeWidth="3.4" strokeLinejoin="round" />
          <line x1="-42" y1="-12" x2="42" y2="-12" stroke="#4c565e" strokeWidth="3" />
          <path d="M -38 -18 Q 0 10 38 -18" fill="none" stroke="#3a4247" strokeWidth="3.2" />
        </g>
      )}

      {/* Morning Tea Cup Prop */}
      {pose === 'hold_tea' && (
        <g transform="translate(154, 276)">
          <rect x="-10" y="-12" width="20" height="22" rx="3" fill="#faf3e3" stroke="#3d2515" strokeWidth="2.4" />
          <path d="M 10 -8 Q 18 -8 18 0 Q 18 6 10 6" fill="none" stroke="#3d2515" strokeWidth="2.2" />
          <path d="M -4 -18 Q -6 -24 -2 -28 M 4 -18 Q 2 -24 6 -28" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
        </g>
      )}

      {/* Folded Vintage Calendar Prop held cleanly at chest height between Jahid's two bent hands */}
      {pose === 'hold_calendar' && (
        <g transform="translate(210, 268)">
          <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#faf3e0" stroke="#4a3623" strokeWidth="2.8" />
          <rect x="-30" y="-24" width="60" height="14" rx="2" fill="#9c3b30" stroke="#4a3623" strokeWidth="2.2" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#b8a586" strokeWidth="1.6" />
          <line x1="-22" y1="12" x2="22" y2="12" stroke="#b8a586" strokeWidth="1.6" />
          <circle cx="-11" cy="2" r="5.5" fill="none" stroke="#c92a2a" strokeWidth="2.6" />
          <circle cx="11" cy="11" r="5.5" fill="none" stroke="#c92a2a" strokeWidth="2.6" />
          {/* Left & Right gripping hands wrapping calendar edges */}
          <circle cx="-28" cy="4" r="7.8" fill="#EED2B5" stroke="#3A2416" strokeWidth="2.8" />
          <circle cx="28" cy="4" r="7.8" fill="#EED2B5" stroke="#3A2416" strokeWidth="2.8" />
        </g>
      )}
    </g>
  );
};
