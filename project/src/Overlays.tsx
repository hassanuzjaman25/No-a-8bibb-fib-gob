import React from 'react';
import { interpolate, spring, staticFile } from 'remotion';

export const SpeechBubble: React.FC<{
  text: string;
  y: number;
  speakerX: number;
  localFrame: number;
}> = ({ text, y, speakerX, localFrame }) => {
  const lines = text.split('\n');
  const maxLen = Math.max(...lines.map((l) => l.length));
  const w = Math.min(600, Math.max(260, maxLen * 16.5 + 76));
  const h = lines.length * 42 + 40;
  const cx = Math.max(w / 2 + 24, Math.min(720 - w / 2 - 24, speakerX));
  const tailX = Math.max(cx - w / 2 + 38, Math.min(cx + w / 2 - 38, speakerX));

  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 220 } });
  const sc = 0.76 + 0.24 * rawSp;

  return (
    <g transform={`translate(${cx}, ${y + h / 2}) scale(${sc}) translate(${-cx}, ${-(y + h / 2)})`}>
      <rect x={cx - w / 2} y={y} width={w} height={h} rx={22} fill="#fffaf2" stroke="#592222" strokeWidth="3.4" />
      <polygon
        points={`${tailX - 14},${y + h - 2} ${tailX + 14},${y + h - 2} ${tailX},${y + h + 24}`}
        fill="#fffaf2"
        stroke="#592222"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <line x1={tailX - 12} y1={y + h - 1} x2={tailX + 12} y2={y + h - 1} stroke="#fffaf2" strokeWidth="4.5" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={y + 42 + i * 42}
          textAnchor="middle"
          fill="#2b1a18"
          fontSize="26"
          fontWeight="700"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export const PopupCard: React.FC<{
  kind: 'year' | 'money' | 'clock' | 'items' | 'badge' | 'volunteer';
  text: string;
  localFrame: number;
  y?: number;
}> = ({ kind, text, localFrame, y = 785 }) => {
  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 280 } });
  const sc = 0.72 + 0.28 * rawSp;
  const cx = 360;
  const isCrimson = kind === 'year' || kind === 'volunteer';
  const charW = isCrimson ? 20 : 16;
  const w = Math.min(640, Math.max(240, text.length * charW + 76));
  const h = isCrimson ? 70 : 62;

  const bgFill = isCrimson ? '#b8252a' : kind === 'clock' ? '#1e3838' : '#fffaf2';
  const strokeCol = isCrimson ? '#f5d27a' : kind === 'clock' ? '#e6a838' : '#b8252a';
  const textFill = isCrimson || kind === 'clock' ? '#fffaf2' : '#2b1a18';

  return (
    <g transform={`translate(${cx}, ${y}) scale(${sc}) translate(${-cx}, ${-y})`}>
      <rect x={cx - w / 2 + 3} y={y - h / 2 + 5} width={w} height={h} rx={isCrimson ? 35 : 18} fill="#1a100e" opacity="0.34" />
      <rect x={cx - w / 2} y={y - h / 2} width={w} height={h} rx={isCrimson ? 35 : 18} fill={bgFill} stroke={strokeCol} strokeWidth="3.5" />
      <text
        x={cx}
        y={y + 11}
        textAnchor="middle"
        fill={textFill}
        fontSize={isCrimson ? '32' : '26'}
        fontWeight="800"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

/** BIG 2D LOGO POP-UP when "ইনসাফ ফাউন্ডেশন" is announced! */
export const BrandLogoPopup: React.FC<{
  title: string;
  subtitle?: string;
  localFrame: number;
}> = ({ title, subtitle, localFrame }) => {
  const sp = spring({ frame: localFrame, fps: 30, config: { damping: 13, stiffness: 175 } });
  const sc = 0.45 + 0.55 * sp;
  const bgOp = interpolate(localFrame, [0, 8], [0, 0.72], { extrapolateRight: 'clamp' });
  const logoUrl = staticFile('insaf_logo.png');
  const cx = 360;
  const cy = 425;

  return (
    <g>
      <rect width="720" height="900" fill="#1a1210" opacity={bgOp} />
      <g transform={`translate(${cx}, ${cy}) scale(${sc}) translate(${-cx}, ${-cy})`}>
        {/* Soft golden-crimson halo ring behind logo */}
        <circle cx={cx} cy={cy - 36} r="184" fill="#fffaf2" stroke="#e6a838" strokeWidth="6" />
        <circle cx={cx} cy={cy - 36} r="196" fill="none" stroke="#b8252a" strokeWidth="3.5" opacity="0.85" />
        {/* Real Insaf Foundation Logo (BIG!) */}
        <image href={logoUrl} x={cx - 170} y={cy - 206} width="340" height="340" />
        {/* Crisp Crimson Ribbon Banner Under Logo */}
        <rect x={cx - 245} y={cy + 162} width="490" height="74" rx="37" fill="#b8252a" stroke="#f5d27a" strokeWidth="4" />
        <text
          x={cx}
          y={cy + 210}
          textAnchor="middle"
          fill="#fffaf2"
          fontSize="36"
          fontWeight="800"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          {title}
        </text>
        {subtitle && (
          <text
            x={cx}
            y={cy + 278}
            textAnchor="middle"
            fill="#f5e3ba"
            fontSize="26"
            fontWeight="700"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            {subtitle}
          </text>
        )}
      </g>
    </g>
  );
};

/** GRAND PROMOTIONAL OUTRO CARD WITH BIG REAL LOGO */
export const BrandOutroCard: React.FC<{
  lines: string[];
  localFrame: number;
}> = ({ lines, localFrame }) => {
  const sc = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 145 } });
  const bgOp = interpolate(localFrame, [0, 10], [0, 0.84], { extrapolateRight: 'clamp' });
  const logoUrl = staticFile('insaf_logo.png');
  const cx = 360;
  const cy = 455;

  return (
    <g>
      <rect width="720" height="900" fill="#18100e" opacity={bgOp} />
      <g transform={`translate(${cx}, ${cy}) scale(${sc}) translate(${-cx}, ${-cy})`}>
        <rect x="46" y="138" width="628" height="634" rx="32" fill="#fffaf2" stroke="#b8252a" strokeWidth="5.5" />
        <rect x="60" y="152" width="600" height="606" rx="24" fill="none" stroke="#e6a838" strokeWidth="2.5" strokeDasharray="8 5" />
        {/* Real Insaf Foundation Logo Centered Big */}
        <circle cx={cx} cy="322" r="138" fill="#ffffff" stroke="#b8252a" strokeWidth="4" />
        <image href={logoUrl} x={cx - 128} y="194" width="256" height="256" />
        {/* Foundation Name Badge */}
        <rect x="135" y="482" width="450" height="64" rx="32" fill="#b8252a" stroke="#e6a838" strokeWidth="3.5" />
        <text
          x={cx}
          y="524"
          textAnchor="middle"
          fill="#fffaf2"
          fontSize="33"
          fontWeight="800"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          মানবতায় ইনসাফ ফাউন্ডেশন
        </text>
        {lines.map((line, i) => (
          <text
            key={i}
            x={cx}
            y={604 + i * 52}
            textAnchor="middle"
            fill={i === 0 ? '#2b1a18' : '#b8252a'}
            fontSize={i === 0 ? '30' : '32'}
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            {line}
          </text>
        ))}
      </g>
    </g>
  );
};


/** SIDE 2D BLOOD BAG POP-UP when "এক ব্যাগ রক্ত" is spoken (positioned cleanly on left side!) */
export const BloodBagSidePopup: React.FC<{
  label: string;
  side?: 'left' | 'right';
  localFrame: number;
}> = ({ label, side = 'left', localFrame }) => {
  const sp = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 240 } });
  const sc = 0.65 + 0.35 * sp;
  const cx = side === 'left' ? 142 : 578;
  const cy = 445;
  const pulse = 1 + 0.05 * Math.sin(localFrame * 0.25);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${sc}) translate(${-cx}, ${-cy})`}>
      {/* Drop shadow */}
      <rect x={cx - 94} y={cy - 122} width="196" height="252" rx="26" fill="#1a0e0e" opacity="0.34" />
      {/* Cream card base with crimson border */}
      <rect x={cx - 98} y={cy - 126} width="196" height="252" rx="26" fill="#fffaf2" stroke="#b8252a" strokeWidth="4.5" />
      {/* Hanging loop & top seal */}
      <circle cx={cx} cy={cy - 98} r="10" fill="none" stroke="#59666b" strokeWidth="3.5" />
      <rect x={cx - 46} y={cy - 86} width="92" height="126" rx="16" fill="#fff0f0" stroke="#3d2424" strokeWidth="3.8" />
      {/* Crimson blood fill */}
      <rect x={cx - 40} y={cy - 52} width="80" height="86" rx="10" fill="#c9242b" />
      {/* Glossy highlight on bag */}
      <line x1={cx - 28} y1={cy - 40} x2={cx - 28} y2={cy + 20} stroke="#ff999e" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      {/* Pulsing white heart inside blood bag */}
      <g transform={`translate(${cx}, ${cy - 8}) scale(${pulse.toFixed(3)}) translate(${-cx}, ${-(cy - 8)})`}>
        <path
          d={`M ${cx} ${cy + 10} C ${cx - 20} ${cy - 4}, ${cx - 22} ${cy - 20}, ${cx - 10} ${cy - 24} C ${cx - 4} ${cy - 26}, ${cx} ${cy - 18}, ${cx} ${cy - 15} C ${cx} ${cy - 18}, ${cx + 4} ${cy - 26}, ${cx + 10} ${cy - 24} C ${cx + 22} ${cy - 20}, ${cx + 20} ${cy - 4}, ${cx} ${cy + 10} Z`}
          fill="#ffffff"
        />
      </g>
      {/* Bottom blood bag ports */}
      <rect x={cx - 20} y={cy + 40} width="10" height="16" rx="3" fill="#b8252a" stroke="#3d2424" strokeWidth="2.2" />
      <rect x={cx + 10} y={cy + 40} width="10" height="16" rx="3" fill="#b8252a" stroke="#3d2424" strokeWidth="2.2" />
      {/* Bold Bangla Label Pill */}
      <rect x={cx - 84} y={cy + 66} width="168" height="44" rx="22" fill="#b8252a" stroke="#f5d27a" strokeWidth="3" />
      <text
        x={cx}
        y={cy + 96}
        textAnchor="middle"
        fill="#fffaf2"
        fontSize="24"
        fontWeight="800"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        {label}
      </text>
    </g>
  );
};

export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({ frame, totalFrames }) => {
  const driftX = interpolate(frame, [0, totalFrames], [56, 570], { extrapolateRight: 'clamp' });
  const driftY = interpolate(frame, [0, totalFrames], [44, 58], { extrapolateRight: 'clamp' });
  return (
    <g>
      <text x={driftX} y={driftY} fill="#ffffff" opacity="0.20" fontSize="24" fontWeight="800" fontFamily="'Li Kaium Simanto Unicode', sans-serif">
        ইনসাফ ফাউন্ডেশন
      </text>
    </g>
  );
};
