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
  const w = Math.min(580, Math.max(260, maxLen * 16.5 + 76));
  const h = lines.length * 42 + 40;
  const cx = Math.max(w / 2 + 24, Math.min(720 - w / 2 - 24, speakerX));
  const tailX = Math.max(cx - w / 2 + 38, Math.min(cx + w / 2 - 38, speakerX));

  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 220 } });
  const sc = 0.76 + 0.24 * rawSp;

  return (
    <g transform={`translate(${cx}, ${y + h / 2}) scale(${sc}) translate(${-cx}, ${-(y + h / 2)})`}>
      <rect
        x={cx - w / 2}
        y={y}
        width={w}
        height={h}
        rx={22}
        fill="#faf3e0"
        stroke="#634b32"
        strokeWidth="3.2"
      />
      <polygon
        points={`${tailX - 14},${y + h - 2} ${tailX + 14},${y + h - 2} ${tailX},${y + h + 24}`}
        fill="#faf3e0"
        stroke="#634b32"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <line x1={tailX - 12} y1={y + h - 1} x2={tailX + 12} y2={y + h - 1} stroke="#faf3e0" strokeWidth="4.5" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={y + 42 + i * 42}
          textAnchor="middle"
          fill="#2b1e14"
          fontSize="27"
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
}> = ({ kind, text, localFrame, y = 782 }) => {
  const rawSp = spring({ frame: localFrame, fps: 30, config: { damping: 16, stiffness: 260 } });
  const sc = 0.72 + 0.28 * rawSp;
  const cx = 360;
  const hasClockIcon = kind === 'clock';
  const hasMoneyIcon = kind === 'money';
  const charW = kind === 'year' || kind === 'money' ? 19 : 15.5;
  const w = Math.min(620, Math.max(220, text.length * charW + (hasClockIcon || hasMoneyIcon ? 96 : 68)));
  const h = kind === 'year' || kind === 'money' ? 68 : 62;

  const bgFill =
    kind === 'year'
      ? '#8f3b2e'
      : kind === 'money'
      ? '#2b5941'
      : kind === 'clock'
      ? '#2b241d'
      : kind === 'items'
      ? '#faf2de'
      : '#f3e6ca';
  const strokeCol =
    kind === 'year'
      ? '#f7e6c4'
      : kind === 'money'
      ? '#f2d072'
      : kind === 'clock'
      ? '#d9a648'
      : '#6b4f32';
  const textFill = kind === 'year' || kind === 'money' || kind === 'clock' ? '#fff7e6' : '#2b1e14';

  return (
    <g transform={`translate(${cx}, ${y}) scale(${sc}) translate(${-cx}, ${-y})`}>
      <rect
        x={cx - w / 2 + 3}
        y={y - h / 2 + 5}
        width={w}
        height={h}
        rx={kind === 'year' ? 34 : 18}
        fill="#1a120b"
        opacity="0.34"
      />
      <rect
        x={cx - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={kind === 'year' ? 34 : 18}
        fill={bgFill}
        stroke={strokeCol}
        strokeWidth="3.2"
      />
      {hasClockIcon && (
        <g transform={`translate(${cx - w / 2 + 34}, ${y})`}>
          <circle cx="0" cy="0" r="15" fill="#faf2de" stroke="#d9a648" strokeWidth="2.4" />
          <line x1="0" y1="0" x2="0" y2="-8" stroke="#2b1e14" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="-7" y2="0" stroke="#2b1e14" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2" fill="#8f3b2e" />
        </g>
      )}
      {hasMoneyIcon && (
        <g transform={`translate(${cx - w / 2 + 34}, ${y})`}>
          <circle cx="0" cy="0" r="16" fill="#f2d072" stroke="#1b3b2a" strokeWidth="2.2" />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fill="#1b3b2a"
            fontSize="22"
            fontWeight="800"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          >
            ৳
          </text>
        </g>
      )}
      <text
        x={hasClockIcon || hasMoneyIcon ? cx + 16 : cx}
        y={y + 10}
        textAnchor="middle"
        fill={textFill}
        fontSize={kind === 'year' || kind === 'money' ? '30' : '26'}
        fontWeight="800"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

export const EndCtaCard: React.FC<{
  lines: string[];
  localFrame: number;
}> = ({ lines, localFrame }) => {
  const sc = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 135 } });
  const bgOp = interpolate(localFrame, [0, 10], [0, 0.80], { extrapolateRight: 'clamp' });
  const cardW = 620;
  const cardH = 300;
  const cx = 360;
  const cy = 445;

  return (
    <g>
      <rect width="720" height="900" fill="#18110b" opacity={bgOp} />
      <g transform={`translate(${cx}, ${cy}) scale(${sc}) translate(${-cx}, ${-cy})`}>
        <rect
          x={cx - cardW / 2 - 6}
          y={cy - cardH / 2 - 6}
          width={cardW + 12}
          height={cardH + 12}
          rx={30}
          fill="none"
          stroke="#d9a648"
          strokeWidth="3"
          opacity="0.45"
        />
        <rect
          x={cx - cardW / 2}
          y={cy - cardH / 2}
          width={cardW}
          height={cardH}
          rx={26}
          fill="#faf2de"
          stroke="#705435"
          strokeWidth="4"
        />
        <rect
          x={cx - cardW / 2 + 12}
          y={cy - cardH / 2 + 12}
          width={cardW - 24}
          height={cardH - 24}
          rx={18}
          fill="none"
          stroke="#c9a56b"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <rect
          x={cx - 95}
          y={cy - cardH / 2 - 20}
          width={190}
          height={40}
          rx={20}
          fill="#8f3b2e"
          stroke="#faf2de"
          strokeWidth="3"
        />
        <text
          x={cx}
          y={cy - cardH / 2 + 8}
          textAnchor="middle"
          fill="#fff7e6"
          fontSize="23"
          fontWeight="700"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          চলবে...
        </text>
        {lines.map((line, i) => (
          <text
            key={i}
            x={cx}
            y={cy - 20 + i * 58}
            textAnchor="middle"
            fill={i === lines.length - 1 ? '#8f3b2e' : '#2b1e14'}
            fontSize={i === lines.length - 1 ? '34' : '30'}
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


export const IntroLinkCard: React.FC<{
  title: string;
  subtitle: string;
  localFrame: number;
}> = ({ title, subtitle, localFrame }) => {
  const sc = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 180 } });
  const fadeOut = interpolate(localFrame, [36, 45], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cx = 360;
  const cy = 445;
  const cardW = 600;
  const cardH = 210;

  return (
    <g opacity={fadeOut}>
      <rect width="720" height="900" fill="#18110b" opacity="0.72" />
      <g transform={`translate(${cx}, ${cy}) scale(${sc}) translate(${-cx}, ${-cy})`}>
        <rect
          x={cx - cardW / 2 - 5}
          y={cy - cardH / 2 - 5}
          width={cardW + 10}
          height={cardH + 10}
          rx={28}
          fill="none"
          stroke="#d9a648"
          strokeWidth="3"
          opacity="0.55"
        />
        <rect
          x={cx - cardW / 2}
          y={cy - cardH / 2}
          width={cardW}
          height={cardH}
          rx={24}
          fill="#faf2de"
          stroke="#705435"
          strokeWidth="4"
        />
        <rect
          x={cx - 125}
          y={cy - cardH / 2 - 20}
          width={250}
          height={40}
          rx={20}
          fill="#8f3b2e"
          stroke="#faf2de"
          strokeWidth="3"
        />
        <text
          x={cx}
          y={cy - cardH / 2 + 8}
          textAnchor="middle"
          fill="#fff7e6"
          fontSize="22"
          fontWeight="800"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          {title}
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          fill="#2b1e14"
          fontSize="33"
          fontWeight="800"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          {subtitle}
        </text>
        <text
          x={cx}
          y={cy + 62}
          textAnchor="middle"
          fill="#8f3b2e"
          fontSize="24"
          fontWeight="700"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          নিচে কমেন্ট বক্সে দেখুন
        </text>
      </g>
    </g>
  );
};

export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({ frame, totalFrames }) => {
  const driftX = interpolate(frame, [0, totalFrames], [56, 596], { extrapolateRight: 'clamp' });
  const driftY = interpolate(frame, [0, totalFrames], [44, 58], { extrapolateRight: 'clamp' });
  return (
    <g>
      <text
        x={driftX}
        y={driftY}
        fill="#ffffff"
        opacity="0.22"
        fontSize="30"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        SFA
      </text>
      <g transform="translate(555, 838)" opacity="0.78">
        <rect x="0" y="0" width="38" height="38" rx="8" fill="#3b74c4" />
        <text x="19" y="30" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="800" fontFamily="sans-serif">
          f
        </text>
        <text x="48" y="30" fill="#e8e2d5" fontSize="34" fontWeight="800" fontFamily="sans-serif">
          SFA
        </text>
      </g>
    </g>
  );
};
