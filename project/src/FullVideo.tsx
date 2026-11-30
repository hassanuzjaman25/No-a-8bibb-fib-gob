import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SHOTS_FULL } from './fullData';
import { Background } from './Backgrounds';
import { Character } from './Characters';
import { EndCtaCard, IntroLinkCard, PopupCard, SpeechBubble, Watermark } from './Overlays';

export const FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const sec = frame / fps;

  const shotIdx = Math.max(
    0,
    SHOTS_FULL.findIndex((s) => sec >= s.start && sec < s.end)
  );
  const shot = SHOTS_FULL[shotIdx] || SHOTS_FULL[SHOTS_FULL.length - 1];
  const prevShot = shotIdx > 0 ? SHOTS_FULL[shotIdx - 1] : null;
  const nextShot = shotIdx < SHOTS_FULL.length - 1 ? SHOTS_FULL[shotIdx + 1] : null;

  const shotStartFrame = Math.round(shot.start * fps);
  const shotDurFrames = Math.max(1, Math.round((shot.end - shot.start) * fps));
  const localFrame = Math.max(0, frame - shotStartFrame);
  const framesRemaining = Math.max(0, shotDurFrames - localFrame);
  const shotProgress = Math.min(1, localFrame / shotDurFrames);

  const bgChangedIn = Boolean(prevShot && prevShot.bg !== shot.bg);
  const bgChangedOut = Boolean(nextShot && nextShot.bg !== shot.bg);
  const fadeInAlpha = bgChangedIn ? Math.max(0, 1 - localFrame / 8) * 0.72 : 0;
  const fadeOutAlpha = bgChangedOut && framesRemaining <= 5 ? ((5 - framesRemaining) / 5) * 0.72 : 0;
  const transitionDim = Math.max(fadeInAlpha, fadeOutAlpha);

  const ease =
    shotProgress < 0.5
      ? 2 * shotProgress * shotProgress
      : 1 - Math.pow(-2 * shotProgress + 2, 2) / 2;

  const fromZoom = shot.fromZoom ?? 1.0;
  const targetZoom = shot.zoom ?? 1.0;
  const curZoom = fromZoom + (targetZoom - fromZoom) * ease;

  const fromFX = shot.fromFocusX ?? 360;
  const targetFX = shot.focusX ?? 360;
  const fromFY = shot.fromFocusY ?? 475;
  const targetFY = shot.focusY ?? 475;

  const rawFocusX = fromFX + (targetFX - fromFX) * ease;
  const rawFocusY = fromFY + (targetFY - fromFY) * ease;

  const minFX = 360 / curZoom;
  const maxFX = 720 - minFX;
  const minFY = 450 / curZoom;
  const maxFY = 900 - minFY;
  const curFocusX = Math.max(minFX, Math.min(maxFX, rawFocusX));
  const curFocusY = Math.max(minFY, Math.min(maxFY, rawFocusY));

  const activeBubble = shot.bubbles?.find((b) => sec >= b.start && sec < b.end);
  const bubbleLocalFrame = activeBubble
    ? Math.max(0, frame - Math.round(activeBubble.start * fps))
    : 0;

  const activePopup = shot.popups?.find((p) => sec >= p.start && sec < p.end);
  const popupLocalFrame = activePopup
    ? Math.max(0, frame - Math.round(activePopup.start * fps))
    : 0;

  const allSfxEvents = useMemo(() => {
    const events: { file: string; from: number; volume: number }[] = [];
    let lastBubbleText = '';
    for (const sh of SHOTS_FULL) {
      if (sh.introCard) {
        events.push({ file: 'pop.wav', from: Math.round(sh.start * fps), volume: 0.20 });
      }
      if (sh.bubbles) {
        for (const b of sh.bubbles) {
          if (b.text !== lastBubbleText) {
            events.push({ file: 'pop.wav', from: Math.round(b.start * fps), volume: 0.20 });
            lastBubbleText = b.text;
          }
        }
      } else {
        lastBubbleText = '';
      }
      if (sh.popups) {
        for (const p of sh.popups) {
          events.push({ file: 'pop.wav', from: Math.round(p.start * fps), volume: 0.20 });
        }
      }
      if (sh.ctaLines && sh.ctaLines.length > 0) {
        events.push({ file: 'pop.wav', from: Math.round(sh.start * fps), volume: 0.20 });
      }
      if (sh.sfx) {
        for (const fx of sh.sfx) {
          events.push({ file: fx.file, from: Math.round(fx.at * fps), volume: fx.volume ?? 0.12 });
        }
      }
    }
    return events;
  }, [fps]);

  const fontUrl = staticFile('Li Kaium Simanto Unicode.ttf');

  return (
    <AbsoluteFill style={{ backgroundColor: '#1f1a16' }}>
      <style>
        {`
          @font-face {
            font-family: 'Li Kaium Simanto Unicode';
            src: url('${fontUrl}') format('truetype');
            font-weight: 400 800;
            font-style: normal;
            font-display: block;
          }
        `}
      </style>

      {/* Voiceover starts cleanly after the 1.5s Part-1 Comment Link intro card (frame 45) */}
      <Sequence from={45}>
        <Audio src={staticFile('voice.mp3')} volume={1.5} />
      </Sequence>
      <Audio src={staticFile('bgm.mp3')} volume={0.05} endAt={durationInFrames} loop />

      {allSfxEvents.map((ev, i) => (
        <Sequence key={i} from={ev.from} durationInFrames={Math.min(90, Math.max(1, durationInFrames - ev.from))}>
          <Audio src={staticFile(`sfx/${ev.file}`)} volume={ev.volume} />
        </Sequence>
      ))}

      <svg
        viewBox="0 0 720 900"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="sepiaVignette" cx="50%" cy="50%" r="74%">
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#1c140d" stopOpacity={shot.darkVignette ? 0.44 : 0.28} />
          </radialGradient>
        </defs>

        <g transform={`translate(360, 450) scale(${curZoom}) translate(${-curFocusX}, ${-curFocusY})`}>
          <Background
            type={shot.bg}
            frame={frame}
            sec={sec}
            shotProgress={shotProgress}
            trunkOpen={Boolean(shot.trunkOpen)}
            calendarHeader={shot.calendarHeader}
            calendarNoteLines={shot.calendarNoteLines}
            calendarNoteColor={shot.calendarNoteColor}
            nightTint={Boolean(shot.nightTint)}
            dawnTint={Boolean(shot.dawnTint)}
          />
          {[...shot.chars]
            .sort((a, b) => (a.bottom ?? 760) - (b.bottom ?? 760))
            .map((c, idx) => (
              <g key={`${shot.id}_${idx}_${c.key}`} opacity={(c.scale ?? 1.0) < 0.65 ? 0.92 : 1.0}>
                <Character
                  char={c}
                  instanceId={`${shot.id}_c${idx}`}
                  frame={frame}
                  sec={sec}
                  shotProgress={shotProgress}
                />
              </g>
            ))}
        </g>

        {shot.introCard && (
          <IntroLinkCard
            title={shot.introCard.title}
            subtitle={shot.introCard.subtitle}
            localFrame={localFrame}
          />
        )}

        {activeBubble && (
          <SpeechBubble
            text={activeBubble.text}
            y={activeBubble.y}
            speakerX={activeBubble.speakerX}
            localFrame={bubbleLocalFrame}
          />
        )}

        {activePopup && (
          <PopupCard
            kind={activePopup.kind}
            text={activePopup.text}
            localFrame={popupLocalFrame}
            y={activePopup.y}
          />
        )}

        {shot.ctaLines && shot.ctaLines.length > 0 && (
          <EndCtaCard lines={shot.ctaLines} localFrame={localFrame} />
        )}

        <rect width="720" height="900" fill="url(#sepiaVignette)" pointerEvents="none" />
        {transitionDim > 0.01 && (
          <rect width="720" height="900" fill="#1a130c" opacity={transitionDim} pointerEvents="none" />
        )}
        <Watermark frame={frame} totalFrames={durationInFrames} />
      </svg>
    </AbsoluteFill>
  );
};
