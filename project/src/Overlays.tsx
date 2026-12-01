import React from 'react';
import { interpolate, spring } from 'remotion';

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
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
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
}> = ({ kind, text, localFrame, y = 795 }) => {
  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 270 } });
  const sc = 0.72 + 0.28 * rawSp;
  const cx = 360;
  const isAccent = kind === 'year' || kind === 'money';
  const w = Math.min(640, Math.max(240, text.length * 17.5 + 76));
  const h = isAccent ? 68 : 60;

  const bgFill = kind === 'money' ? '#7a2e22' : kind === 'clock' ? '#2c3d38' : kind === 'year' ? '#5e3c24' : '#fffaf0';
  const strokeCol = isAccent || kind === 'clock' ? '#e8c47a' : '#5e3c24';
  const textFill = isAccent || kind === 'clock' ? '#fffaf0' : '#2b1b12';

  return (
    <g transform={`translate(${cx}, ${y}) scale(${sc}) translate(${-cx}, ${-y})`}>
      <rect x={cx - w / 2 + 3} y={y - h / 2 + 5} width={w} height={h} rx={isAccent ? 34 : 18} fill="#1c120c" opacity="0.32" />
      <rect x={cx - w / 2} y={y - h / 2} width={w} height={h} rx={isAccent ? 34 : 18} fill={bgFill} stroke={strokeCol} strokeWidth="3.4" />
      <text
        x={cx}
        y={y + 10}
        textAnchor="middle"
        fill={textFill}
        fontSize={isAccent ? '30' : '26'}
        fontWeight="800"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({ frame, totalFrames }) => {
  const driftX = interpolate(frame, [0, totalFrames], [56, 570], { extrapolateRight: 'clamp' });
  const driftY = interpolate(frame, [0, totalFrames], [44, 58], { extrapolateRight: 'clamp' });
  return (
    <g>
      <text x={driftX} y={driftY} fill="#ffffff" opacity="0.22" fontSize="24" fontWeight="800" fontFamily="'Li Kaium Simanto Unicode', sans-serif">
        SFA Golpo
      </text>
    </g>
  );
};
