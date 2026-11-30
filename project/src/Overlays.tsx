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
