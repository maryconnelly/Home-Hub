// Building blocks shared by the kid-mode scenes (KidScenes.jsx) and the holiday scenes (HolidayScenes.jsx).

export function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
export const range = (n) => Array.from({ length: n }, (_, i) => i);

/* ---------- Time of day ---------- */

// dawn 5–8, day 8–5, dusk 5–8 PM, night 8 PM–5 AM.
export function phaseOf(date = new Date()) {
  const h = date.getHours() + date.getMinutes() / 60;
  if (h >= 5 && h < 8) return 'dawn';
  if (h >= 8 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}

export const PHASE_SKY = {
  dawn: ['#7a86c9', '#f4a6a6', '#ffd9a8'],
  dusk: ['#3d3b7c', '#d9607f', '#ffa45c'],
  night: ['#070d2b', '#15214f', '#2c3a72'],
};
// How the ground and everything else is tinted: none by day, warm at dawn and dusk, deep blue at night.
export const PHASE_TINT = { dawn: ['#ffb27a', 0.22], dusk: ['#ff7a45', 0.3], night: ['#0b1650', 0.6] };

// Replaces a scene's daytime sky outside the daytime.
export function PhaseSky({ phase }) {
  if (phase === 'day') return null;
  const [a, b, c] = PHASE_SKY[phase];
  return (
    <>
      <linearGradient id={`phase-sky-${phase}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.55" stopColor={b} /><stop offset="0.85" stopColor={c} /></linearGradient>
      <rect width="1600" height="1000" fill={`url(#phase-sky-${phase})`} />
    </>
  );
}

// The sun climbs from the left at dawn, sits high by day and sets on the right at dusk; at night there's a moon and stars.
export function Celestial({ phase, day = [1300, 170] }) {
  if (phase === 'night') {
    const r = rng(41);
    return (
      <>
        {range(120).map((i) => {
          const y = r() * 560;
          return <circle key={i} cx={r() * 1600} cy={y} r={0.7 + r() * 1.6} fill="#fff" opacity={0.9 - y / 900} className={i % 5 ? undefined : 'scene-twinkle'} style={i % 5 ? undefined : { animationDuration: `${2 + (i % 4)}s` }} />;
        })}
        <circle cx="1240" cy="300" r="130" fill="#e8eeff" opacity="0.35" filter="url(#glow)" />
        <mask id="moon-crescent"><rect width="1600" height="1000" fill="#fff" /><circle cx="1264" cy="286" r="52" fill="#000" /></mask>
        <circle cx="1240" cy="300" r="58" fill="#fffbe8" mask="url(#moon-crescent)" />
      </>
    );
  }
  const [x, y, core, glow] = phase === 'dawn' ? [260, 560, '#ffd27a', '#ffb070'] : phase === 'dusk' ? [1340, 580, '#ff9a4a', '#ff7043'] : [day[0], day[1], '#fff4b0', '#fff6c8'];
  return (
    <>
      <circle cx={x} cy={y} r={phase === 'day' ? 140 : 220} fill={glow} opacity={phase === 'day' ? 0.6 : 0.55} filter="url(#glow)" />
      <circle cx={x} cy={y} r={phase === 'day' ? 62 : 80} fill={core} />
    </>
  );
}

// Tints the land (fading out toward the top so the sky keeps its own colors).
export function PhaseTint({ phase, strength = 1 }) {
  if (phase === 'day') return null;
  const [color, full] = PHASE_TINT[phase];
  const amount = full * strength;
  return (
    <>
      <linearGradient id={`phase-tint-${phase}-${Math.round(strength * 100)}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} stopOpacity={amount * 0.45} /><stop offset="0.5" stopColor={color} stopOpacity={amount} /><stop offset="1" stopColor={color} stopOpacity={amount} />
      </linearGradient>
      <rect width="1600" height="1000" fill={`url(#phase-tint-${phase}-${Math.round(strength * 100)})`} style={{ mixBlendMode: 'multiply' }} />
    </>
  );
}

export function Cloud({ x, y, s = 1, opacity = 0.95, className = '' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} className={className}>
      <g filter="url(#soft)">
        <ellipse cx="0" cy="0" rx="120" ry="42" fill="#fff" />
        <ellipse cx="-55" cy="-22" rx="60" ry="45" fill="#fff" />
        <ellipse cx="30" cy="-40" rx="70" ry="55" fill="#fff" />
        <ellipse cx="90" cy="-10" rx="50" ry="35" fill="#fff" />
      </g>
      <ellipse cx="10" cy="22" rx="110" ry="14" fill="#c9d9ea" opacity="0.5" />
    </g>
  );
}

export function Tree({ x, y, s = 1, dark = '#2f6b2f', light = '#4c9a3f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-6" y="-10" width="12" height="60" fill="#6b4a2b" />
      <circle cx="0" cy="-40" r="42" fill={dark} />
      <circle cx="-26" cy="-22" r="30" fill={dark} />
      <circle cx="26" cy="-24" r="32" fill={dark} />
      <circle cx="-10" cy="-55" r="26" fill={light} opacity="0.7" />
      <circle cx="18" cy="-38" r="18" fill={light} opacity="0.5" />
    </g>
  );
}

export const Defs = () => (
  <defs>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
    <filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
    <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="25" /></filter>
  </defs>
);
