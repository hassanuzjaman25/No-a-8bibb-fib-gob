import React from 'react';
import { interpolate, spring } from 'remotion';

const getBengaliFont = (text: string): string =>
  /স্ট/.test(text)
    ? "'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', 'SolaimanLipi', sans-serif"
    : "'Li Kaium Simanto Unicode', 'Noto Sans Bengali', sans-serif";

export const SpeechBubble: React.FC<{
  text: string;
  y: number;
  speakerX: number;
  localFrame: number;
}> = ({ text, y, speakerX, localFrame }) => {
  const lines = text.split('\n');
  const maxLen = Math.max(...lines.map((l) => l.length));
  const w = Math.min(610, Math.max(230, maxLen * 16.5 + 72));
  const h = lines.length * 42 + 38;
  const cx = Math.max(w / 2 + 24, Math.min(720 - w / 2 - 24, speakerX));
  const tailX = Math.max(cx - w / 2 + 36, Math.min(cx + w / 2 - 36, speakerX));

  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 230 } });
  const sc = 0.76 + 0.24 * rawSp;
  const fontFamily = getBengaliFont(text);

  return (
    <g transform={`translate(${cx}, ${y + h / 2}) scale(${sc}) translate(${-cx}, ${-(y + h / 2)})`}>
      <rect x={cx - w / 2 + 3} y={y + 4} width={w} height={h} rx={22} fill="#26180f" opacity="0.24" />
      <rect x={cx - w / 2} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke="#4a3120" strokeWidth="3.2" />
      <polygon
        points={`${tailX - 13},${y + h - 2} ${tailX + 13},${y + h - 2} ${tailX},${y + h + 22}`}
        fill="#fffaf0"
        stroke="#4a3120"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <line x1={tailX - 11} y1={y + h - 1} x2={tailX + 11} y2={y + h - 1} stroke="#fffaf0" strokeWidth="4.2" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={y + 40 + i * 42}
          textAnchor="middle"
          fill="#2b1b12"
          fontSize="26"
          fontWeight="700"
          fontFamily={fontFamily}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export const PopupCard: React.FC<{
  kind: 'year' | 'money' | 'clock' | 'items' | 'badge';
  text: string;
  localFrame: number;
  y?: number;
}> = ({ kind, text, localFrame, y = 785 }) => {
  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 270 } });
  const sc = 0.72 + 0.28 * rawSp;
  const cx = 360;
  const isAccent = kind === 'year' || kind === 'money';
  const w = Math.min(640, Math.max(240, text.length * 17.5 + 76));
  const h = isAccent ? 66 : 58;

  const bgFill = kind === 'money' ? '#7a2e22' : kind === 'clock' ? '#2c3d38' : kind === 'year' ? '#5e3c24' : '#fffaf0';
  const strokeCol = isAccent || kind === 'clock' ? '#e8c47a' : '#5e3c24';
  const textFill = isAccent || kind === 'clock' ? '#fffaf0' : '#2b1b12';
  const fontFamily = getBengaliFont(text);

  return (
    <g transform={`translate(${cx}, ${y}) scale(${sc}) translate(${-cx}, ${-y})`}>
      <rect x={cx - w / 2 + 3} y={y - h / 2 + 5} width={w} height={h} rx={isAccent ? 33 : 18} fill="#1c120c" opacity="0.32" />
      <rect x={cx - w / 2} y={y - h / 2} width={w} height={h} rx={isAccent ? 33 : 18} fill={bgFill} stroke={strokeCol} strokeWidth="3.4" />
      <text
        x={cx}
        y={y + 10}
        textAnchor="middle"
        fill={textFill}
        fontSize={isAccent ? '30' : '26'}
        fontWeight="800"
        fontFamily={fontFamily}
      >
        {text}
      </text>
    </g>
  );
};

export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({ frame, totalFrames }) => {
  const driftX = interpolate(frame, [0, totalFrames], [34, 495], { extrapolateRight: 'clamp' });
  const driftY = 870;

  return (
    <g pointerEvents="none">
      {/* Bottom Floating "SFA" Watermark — stays strictly at bottom and clears the bottom-right badge */}
      <text
        x={driftX}
        y={driftY}
        fill="#ffffff"
        opacity="0.28"
        fontSize="24"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="1.5"
      >
        SFA
      </text>

      {/* Permanent Bottom-Right Blue Facebook Badge: [f] SFA */}
      <g transform="translate(580, 842)">
        <rect x="2" y="3" width="122" height="40" rx="20" fill="#0d1b2a" opacity="0.35" />
        <rect x="0" y="0" width="122" height="40" rx="20" fill="#1877F2" stroke="#ffffff" strokeWidth="2.2" />
        <circle cx="22" cy="20" r="13" fill="#ffffff" />
        <text
          x="22.5"
          y="27"
          textAnchor="middle"
          fill="#1877F2"
          fontSize="23"
          fontWeight="900"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          f
        </text>
        <text
          x="74"
          y="27"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="21"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
          letterSpacing="1"
        >
          SFA
        </text>
      </g>
    </g>
  );
};
