import '@fontsource/archivo/700.css';
import '@fontsource/archivo/900.css';
import '@fontsource/jetbrains-mono/500.css';
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, interpolate, useCurrentFrame} from 'remotion';

// MAIM kinetic intro. Motion cloned (motion-faithful) from a reference reel,
// measured frame by frame in .reanimate/kinetic-intro/spec.md. Everything visible is MAIM's own.

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const DURATION = 342; // 11.4 s

const C = {ivory: '#F7F4EA', ink: '#111110', black: '#050505', muted: '#A9A493', white: '#F7F4EA'};

// ---- dot code (Major's rule: no red, ever) -----------------------------------------
// gold: money, value, business and leaks (a Stop the Bleed "bleed" is gold money, never blood)
// green: farming, land, growth, legacy
// blue: AI, agents, tech
export const TONES = {gold: '#D8AF55', green: '#1F7A3A', blue: '#006BB6'} as const;
export type Tone = keyof typeof TONES;
const DISPLAY = "'Archivo', sans-serif";
const MONO = "'JetBrains Mono', monospace";

// ---- copy (Major's own) -------------------------------------------------------
export const COPY = {
  stat: '2012',
  statLabel: 'BUILDING SINCE',
  hi: 'Hı', // dotless i: the travelling dot is the tittle
  intro: [['Hi,', "I'm"], ['Major', 'Dream'], ['Williams'], ['AI', 'translator']],
  claim: [['I', 'make'], ['AI', 'make'], ['sense']],
  listLabel: "WHAT I'VE BUILT IN",
  list: ['Finance', 'Bitcoin', 'Gold corridors', 'Deal architecture', 'Farming', 'Engineering', 'AI agents', 'Hanzo', 'MAIM', 'The ABCs'],
  closerLabel: 'LIKKLE BY LIKKLE,',
  closer: [['we', 'build'], ['the', 'future']],
};
export type IntroCopy = typeof COPY;

// which colour the dot is in each part (list: one tone per item)
export const DEFAULT_TONES = {
  stat: 'gold' as Tone, intro: 'gold' as Tone, claim: 'blue' as Tone,
  list: ['gold', 'gold', 'gold', 'gold', 'green', 'blue', 'blue', 'blue', 'gold', 'gold'] as Tone[],
  closer: 'green' as Tone,
};
export type IntroTones = typeof DEFAULT_TONES;

export type KineticIntroProps = {copy: IntroCopy; tones: IntroTones};
export const defaultIntroProps: KineticIntroProps = {copy: COPY, tones: DEFAULT_TONES};

// ---- timing (frames at 30 fps, from the measured reference) -------------------
const T = {
  statIn: 0, wipeStart: 57, wipeFull: 60, wipeOut: 69, hiDot: 72,
  hopUp: 80, hopTop: 86, hopDown: 91, leave: 94, leaveEnd: 97, hiBlur: 97, hiGone: 100,
  intro: [[104, 105], [118, 119], [120], [133, 134]], introClear: 148, floatEnd: 151,
  claim: [[156, 157], [163, 164], [171]], claimExit: 185, claimGone: 188,
  listLabel: 192, list: [194, 201, 208, 216, 224, 239, 254, 262, 269, 277], listEnd: 284,
  center: 287, swell: 293, land: 300, up: 304, settle: 317, blackWipe: 317, blackFull: 319, counterGone: 304,
  closerLabel: 321, closer: [[324, 325], [326, 327]], end: DURATION,
};

// ---- layout ---------------------------------------------------------------------
const L = {
  stat: {size: 300, cy: 790},
  hi: {size: 440, cy: 752},
  intro: {x: 40, top: 500, size: 124, lh: 1.04},
  claim: {x: 108, top: 590, size: 132, lh: 1.06},
  list: {x: 108, labelY: 650, itemTop: 700, size: 108, counterY: 1478, counterRight: 130},
  closer: {x: 76, labelY: 380, top: 440, size: 136, lh: 1.04},
  center: {x: 540, y: 860}, bottom: 1461,
};

const useFonts = () => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load(`900 100px Archivo`),
      document.fonts.load(`700 100px Archivo`),
      document.fonts.load(`500 30px "JetBrains Mono"`),
    ]).then(() => document.fonts.ready).then(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  return ready;
};

const measurer = () => {
  const ctx = document.createElement('canvas').getContext('2d')!;
  return (text: string, weight: number, size: number, family = DISPLAY) => {
    ctx.font = `${weight} ${size}px ${family}`;
    // match the CSS: display type is set at -0.03em tracking with 0.08em extra word spacing
    const c = ctx as CanvasRenderingContext2D & {letterSpacing: string; wordSpacing: string};
    c.letterSpacing = family === DISPLAY ? `${-0.03 * size}px` : '0px';
    c.wordSpacing = family === DISPLAY ? `${0.08 * size}px` : '0px';
    return ctx.measureText(text).width;
  };
};

type Key = {f: number; x: number; y: number; r: number; ease?: (t: number) => number};
const easeOut = Easing.out(Easing.cubic);
const easeIn = Easing.in(Easing.cubic);
const easeInOut = Easing.inOut(Easing.cubic);

const sample = (keys: Key[], f: number) => {
  if (f <= keys[0].f) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (f <= b.f) {
      const t = (b.ease ?? easeOut)((f - a.f) / Math.max(1, b.f - a.f));
      return {f, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, r: a.r + (b.r - a.r) * t};
    }
  }
  return keys[keys.length - 1];
};

const PERIOD_R = 17;

export const KineticIntro: React.FC<KineticIntroProps> = ({copy = COPY, tones = DEFAULT_TONES}) => {
  if (copy.list.length > T.list.length) throw new Error(`kinetic-intro: at most ${T.list.length} list items`);
  const listT = T.list.slice(0, copy.list.length);
  const frame = useCurrentFrame();
  const ready = useFonts();

  const plan = useMemo(() => {
    if (!ready) return null;
    const m = measurer();
    // where a full stop sits after a line of display text
    const stop = (x: number, top: number, size: number, text: string, weight = 900) => ({
      x: x + m(text, weight, size) + PERIOD_R + size * 0.01,
      y: top + size * 0.74,
    });
    const k: Key[] = [];
    // 1. stat: dot inside the "0"
    const statW = m(copy.stat, 900, L.stat.size);
    const statX = (W - statW) / 2;
    const zeroX = statX + m('2', 900, L.stat.size) + m('0', 900, L.stat.size) / 2;
    const statTop = L.stat.cy - L.stat.size / 2;
    const zeroY = statTop + L.stat.size * 0.53;
    k.push({f: 0, x: zeroX, y: zeroY, r: 28}, {f: 45, x: zeroX, y: zeroY, r: 50, ease: easeInOut});
    // 2. colour wipe and collapse onto the i
    k.push({f: T.wipeStart, x: zeroX, y: zeroY, r: 50});
    k.push({f: T.wipeStart + 1, x: zeroX + 40, y: zeroY - 120, r: 430, ease: (x) => x});
    k.push({f: T.wipeStart + 2, x: W / 2, y: H / 2 - 100, r: 700, ease: (x) => x});
    k.push({f: T.wipeFull, x: W / 2, y: H / 2, r: 2300, ease: easeIn});
    k.push({f: T.wipeOut, x: W / 2, y: H / 2, r: 2300});
    const hiW = m(copy.hi, 900, L.hi.size);
    const hiX = (W - hiW) / 2;
    const hiTop = L.hi.cy - L.hi.size / 2;
    const iDot = {x: hiX + m('H', 900, L.hi.size) + m('ı', 900, L.hi.size) / 2, y: hiTop + L.hi.size * 0.24};
    k.push({f: T.hiDot, x: iDot.x, y: iDot.y, r: 54, ease: Easing.out(Easing.poly(5))});
    // 3. hop, then leave to the top right
    k.push({f: T.hopUp, x: iDot.x, y: iDot.y, r: 54});
    k.push({f: T.hopTop, x: iDot.x, y: iDot.y - 95, r: 50, ease: easeOut});
    k.push({f: T.hopDown, x: iDot.x, y: iDot.y, r: 54, ease: easeIn});
    k.push({f: T.leave, x: iDot.x, y: iDot.y, r: 54});
    k.push({f: T.leaveEnd, x: 964, y: 305, r: 16, ease: easeIn});
    // 4. intro lines, dot rides the last visible word
    const introLines = copy.intro.map((words, li) => ({words, top: L.intro.top + li * L.intro.size * L.intro.lh}));
    T.intro.forEach((frames, li) => frames.forEach((f, wi) => {
      const text = introLines[li].words.slice(0, wi + 1).join(' ');
      const s = stop(L.intro.x, introLines[li].top, L.intro.size, text);
      const prev = k[k.length - 1];
      k.push({f: Math.max(prev.f + 1, f - (wi === 0 && li === 0 ? 3 : 0)), x: prev.x, y: prev.y, r: PERIOD_R});
      k.push({f: Math.max(k[k.length - 1].f + 1, f + 2), ...s, r: PERIOD_R, ease: easeOut});
    }));
    // float left after the clear
    k.push({f: T.introClear, ...{x: k[k.length - 1].x, y: k[k.length - 1].y}, r: PERIOD_R});
    k.push({f: T.floatEnd, x: 124, y: 672, r: PERIOD_R, ease: easeOut});
    // 5. claim lines
    const claimLines = copy.claim.map((words, li) => ({words, top: L.claim.top + li * L.claim.size * L.claim.lh}));
    T.claim.forEach((frames, li) => frames.forEach((f, wi) => {
      const text = claimLines[li].words.slice(0, wi + 1).join(' ');
      const s = stop(L.claim.x, claimLines[li].top, L.claim.size, text);
      const prev = k[k.length - 1];
      k.push({f: Math.max(prev.f + 1, f), x: prev.x, y: prev.y, r: PERIOD_R});
      k.push({f: Math.max(k[k.length - 1].f + 1, f + 2), ...s, r: PERIOD_R, ease: easeOut});
    }));
    const lastClaim = k[k.length - 1];
    k.push({f: T.claimExit, x: lastClaim.x, y: lastClaim.y, r: PERIOD_R});
    k.push({f: T.claimGone + 1, x: 70, y: 310, r: 12, ease: easeIn});
    // 6. list
    listT.forEach((f, i) => {
      const s = stop(L.list.x, L.list.itemTop, L.list.size, copy.list[i], 900);
      const prev = k[k.length - 1];
      k.push({f: Math.max(prev.f + 1, f - (i === 0 ? 2 : 0)), x: prev.x, y: prev.y, r: PERIOD_R});
      k.push({f: Math.max(k[k.length - 1].f + 1, f + 2), ...s, r: PERIOD_R, ease: easeOut});
    });
    // 7. dot alone: centre and swell, drop into the counter, bounce back, settle
    const lastList = k[k.length - 1];
    const counterText = (i: number) => `${copy.list[i].toUpperCase()} ${String(i + 1).padStart(2, '0')} / ${String(copy.list.length).padStart(2, '0')}`;
    const lastCounter = counterText(copy.list.length - 1);
    const counterW = m(lastCounter, 500, 30, MONO) + 0.12 * 30 * lastCounter.length;
    const total = ` / ${String(copy.list.length).padStart(2, '0')}`;
    const slashW = m(total, 500, 30, MONO) + 0.12 * 30 * total.length;
    const landX = W - L.list.counterRight - slashW - 22;
    k.push({f: T.listEnd, x: lastList.x, y: lastList.y, r: PERIOD_R});
    k.push({f: T.center, x: L.center.x, y: L.center.y, r: 60, ease: easeOut});
    k.push({f: T.swell, x: L.center.x, y: L.center.y - 20, r: 92, ease: easeOut});
    k.push({f: T.land, x: landX, y: L.list.counterY + 17, r: 16, ease: easeIn});
    k.push({f: T.up, x: L.center.x, y: 900, r: 18, ease: easeOut});
    k.push({f: T.settle, x: L.center.x, y: 900, r: 18, ease: easeInOut});
    // 8. closer on black
    k.push({f: T.blackFull + 2, x: L.center.x, y: 900, r: PERIOD_R});
    const closerLines = copy.closer.map((words, li) => ({words, top: L.closer.top + li * L.closer.size * L.closer.lh}));
    T.closer.forEach((frames, li) => frames.forEach((f, wi) => {
      const text = closerLines[li].words.slice(0, wi + 1).join(' ');
      const s = stop(L.closer.x, closerLines[li].top, L.closer.size, text);
      const prev = k[k.length - 1];
      k.push({f: Math.max(prev.f + 1, f), x: prev.x, y: prev.y, r: PERIOD_R});
      k.push({f: Math.max(k[k.length - 1].f + 1, f + 2), ...s, r: PERIOD_R, ease: easeOut});
    }));
    return {keys: k, statX, statTop, hiX, hiTop, introLines, claimLines, closerLines};
  }, [ready, copy]);

  if (!plan) return <AbsoluteFill style={{background: C.ivory}} />;

  const f = frame;
  let dot = sample(plan.keys, f);
  const before = sample(plan.keys, f - 1);
  const vx = dot.x - before.x, vy = dot.y - before.y;
  const speed = Math.hypot(vx, vy);
  const stretch = dot.r < 200 ? Math.min(1.7, 1 + speed / (dot.r * 6)) : 1;
  const landing = f >= T.land && f <= T.land + 1; // squash flat on impact
  const angle = landing ? 0 : Math.atan2(vy, vx) * 180 / Math.PI;
  if (f < 45) dot = {...dot, r: dot.r + Math.sin(f / 3) * 1.2}; // small wobble inside the "0"

  const visibleWords = (frames: number[][], words: string[][]) =>
    words.map((line, li) => line.filter((_, wi) => f >= frames[li][wi]).join(' '));

  // black wipe radius
  const blackR = interpolate(f, [T.blackWipe, T.blackFull], [0, 2300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeIn});
  const isBlack = f >= T.blackFull;

  const statY = interpolate(f, [0, 5], [60, 0], {extrapolateRight: 'clamp', easing: easeOut});
  const statOp = interpolate(f, [0, 4], [0, 1], {extrapolateRight: 'clamp'});
  const hiBlur = interpolate(f, [T.hiBlur, T.hiGone], [0, 24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hiOp = interpolate(f, [T.hiBlur, T.hiGone], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const claimExit = interpolate(f, [T.claimExit, T.claimGone], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeIn});
  const listIdx = listT.reduce((acc, s, i) => (f >= s ? i : acc), -1);
  const prevItemGhost = listIdx > 0 && f === listT[listIdx]; // 1-frame overlap at each cut

  // dot colour for the current part
  const tone: Tone =
    f < T.intro[0][0] - 3 ? tones.stat :
    f < T.claim[0][0] ? tones.intro :
    f < T.listLabel ? tones.claim :
    f < T.blackWipe ? (tones.list[Math.max(0, listIdx)] ?? tones.stat) :
    tones.closer;
  const dotColor = TONES[tone];

  const display = (size: number, weight = 900): React.CSSProperties => ({
    position: 'absolute', fontFamily: DISPLAY, fontWeight: weight, fontSize: size, lineHeight: 1,
    letterSpacing: '-0.03em', wordSpacing: '0.08em', whiteSpace: 'pre', color: isBlack ? C.white : C.ink,
  });
  const mono = (size: number, color = C.muted): React.CSSProperties => ({
    position: 'absolute', fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: '0.12em', color, whiteSpace: 'pre',
  });

  return (
    <AbsoluteFill style={{background: C.ivory, overflow: 'hidden'}}>
      {blackR > 0 && (
        <div style={{position: 'absolute', left: L.center.x - blackR, top: 900 - blackR, width: blackR * 2, height: blackR * 2, borderRadius: '50%', background: C.black, filter: `blur(${f < T.blackFull ? 18 : 0}px)`}} />
      )}

      {f < T.wipeFull && (
        <>
          <div style={{...display(L.stat.size), left: plan.statX, top: plan.statTop + statY, opacity: statOp}}>{copy.stat}</div>
          <div style={{...mono(30), left: 0, width: W, textAlign: 'center', top: plan.statTop + L.stat.size + 24 + statY, opacity: statOp}}>{copy.statLabel}</div>
        </>
      )}

      {f >= T.wipeOut && f < T.hiGone && (
        <div style={{...display(L.hi.size), left: plan.hiX, top: plan.hiTop, filter: `blur(${hiBlur}px)`, opacity: hiOp}}>{copy.hi}</div>
      )}

      {f >= T.intro[0][0] && f < T.introClear &&
        visibleWords(T.intro, copy.intro).map((t, li) => t && (
          <div key={li} style={{...display(L.intro.size), left: L.intro.x, top: plan.introLines[li].top}}>{t}</div>
        ))}

      {f >= T.claim[0][0] && f < T.claimGone &&
        visibleWords(T.claim, copy.claim).map((t, li) => t && (
          <div key={li} style={{...display(L.claim.size), left: L.claim.x - claimExit * 40, top: plan.claimLines[li].top - claimExit * 264, opacity: 1 - claimExit}}>{t}</div>
        ))}

      {f >= T.listLabel && f < T.listEnd && (
        <>
          <div style={{...mono(28), left: L.list.x, top: L.list.labelY}}>{copy.listLabel}</div>
          {listIdx >= 0 && (
            <>
              {listIdx > 0 && f < listT[listIdx] + 4 && (() => {
                const p = (f - listT[listIdx]) / 4;
                return <div style={{...display(L.list.size, 900), left: L.list.x, top: L.list.itemTop - 20 - p * 70, transform: `scale(${0.62 - p * 0.2})`, transformOrigin: 'left top', opacity: 0.35 * (1 - p)}}>{copy.list[listIdx - 1]}</div>;
              })()}
              <div style={{...display(L.list.size, 900), left: L.list.x, top: L.list.itemTop}}>{copy.list[listIdx]}</div>
            </>
          )}
        </>
      )}

      {listIdx >= 0 && f < T.counterGone && (
        <div style={{...mono(30, C.ink), right: L.list.counterRight, top: L.list.counterY}}>
          {`${copy.list[listIdx].toUpperCase()} `}
          <span style={{opacity: f >= T.land - 1 ? 0 : 1}}>{String(listIdx + 1).padStart(2, '0')}</span>
          {` / ${String(copy.list.length).padStart(2, '0')}`}
        </div>
      )}

      {f >= T.closerLabel && (
        <>
          <div style={{...mono(30), left: L.closer.x, top: L.closer.labelY}}>{copy.closerLabel}</div>
          {visibleWords(T.closer, copy.closer).map((t, li) => t && (
            <div key={li} style={{...display(L.closer.size), left: L.closer.x, top: plan.closerLines[li].top}}>{t}</div>
          ))}
        </>
      )}

      <div style={{position: 'absolute', left: dot.x - dot.r, top: dot.y - dot.r, width: dot.r * 2, height: dot.r * 2, borderRadius: '50%', background: dotColor, transform: landing ? 'scale(1.7, 0.6)' : `rotate(${angle}deg) scale(${stretch}, ${1 / Math.sqrt(stretch)})`}} />
    </AbsoluteFill>
  );
};
