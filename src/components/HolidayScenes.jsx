// Holiday backgrounds for kid mode, drawn the same way as the everyday worlds in KidScenes.jsx:
// layered SVG with a little gentle motion, deterministic so each one looks the same every time.
import { Celestial, Cloud, PhaseSky, Tree, range, rng } from './sceneParts.jsx';

/* ---------- Shared pieces ---------- */

// A heart centered on (0, 0), about 100 wide at s = 1.
const HEART = 'M0 30 C -60 -10 -50 -60 -25 -60 C -10 -60 0 -48 0 -38 C 0 -48 10 -60 25 -60 C 50 -60 60 -10 0 30Z';

// Things drifting down from the sky (snow, leaves): each one falls the full height on its own speed and sways.
function Falling({ count, seed, children, minDur = 9, maxDur = 16 }) {
  const r = rng(seed);
  return range(count).map((i) => {
    const x = r() * 1600, dur = minDur + r() * (maxDur - minDur), delay = -r() * dur, s = 0.6 + r() * 0.8;
    return (
      <g key={i} transform={`translate(${x} -40)`}>
        <g className="scene-fall" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
          <g className="scene-sway" style={{ animationDelay: `${-r() * 4}s` }}>{children(i, s, r)}</g>
        </g>
      </g>
    );
  });
}

// A pine tree, optionally with snow on its branches.
function Pine({ x, y, s = 1, snow = false, dark = '#1f5a3a', light = '#2d7a4f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-6" width="18" height="34" fill="#5b3a22" />
      {[[-150, 70], [-105, 58], [-62, 46]].map(([top, w], i) => (
        <g key={i}>
          <path d={`M0 ${top} L ${w} ${top + 95} H ${-w}Z`} fill={i % 2 ? light : dark} />
          {snow && <path d={`M0 ${top} L ${w * 0.45} ${top + 42} Q ${w * 0.2} ${top + 50} 0 ${top + 40} Q ${-w * 0.2} ${top + 50} ${-w * 0.45} ${top + 42}Z`} fill="#fff" />}
        </g>
      ))}
    </g>
  );
}

// A pumpkin; `face` carves a glowing jack-o'-lantern face into it.
function Pumpkin({ x, y, s = 1, face = false, glow = '#ffd34d' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {face && <ellipse cx="0" cy="-10" rx="95" ry="70" fill={glow} opacity="0.35" filter="url(#blur30)" className="scene-flicker" />}
      <ellipse cx="-32" cy="0" rx="40" ry="48" fill="#e8650f" />
      <ellipse cx="32" cy="0" rx="40" ry="48" fill="#e8650f" />
      <ellipse cx="0" cy="0" rx="42" ry="52" fill="#f57c1f" />
      <path d="M-12 -46 Q 0 -60 12 -46" stroke="#c4510a" strokeWidth="4" fill="none" />
      <path d="M-3 -50 C -6 -66 2 -76 12 -78 L 14 -70 C 8 -68 6 -60 7 -50Z" fill="#4f7a28" />
      {face && (
        <g fill={glow} className="scene-flicker">
          <path d="M-30 -14 L -14 -26 L -6 -8Z" /><path d="M30 -14 L 14 -26 L 6 -8Z" />
          <path d="M-36 10 Q 0 44 36 10 L 26 14 L 20 6 L 12 16 L 4 8 L -4 16 L -12 8 L -20 16 L -26 8Z" />
        </g>
      )}
    </g>
  );
}

function Hills({ colors, ys = [640, 740, 840] }) {
  return ys.map((y, i) => (
    <path key={i} d={`M0 ${y} C ${250 + i * 40} ${y - 70} ${520 - i * 30} ${y - 20} ${820 + i * 20} ${y - 50} S ${1300 - i * 40} ${y - 70} 1600 ${y - 10} V1000 H0Z`} fill={colors[i]} />
  ));
}

/* ---------- Halloween: purple dusk, a big moon, jack-o'-lanterns, bats and a friendly ghost ---------- */

function HalloweenScene({ phase }) {
  const r = rng(31);
  const bareTree = (x, y, s) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`} stroke="#1c1029" strokeLinecap="round" fill="none">
      <path d="M0 0 C -4 -80 6 -150 -4 -230" strokeWidth="26" />
      <path d="M-2 -120 C -40 -150 -70 -160 -110 -200 M -60 -165 C -70 -190 -66 -210 -80 -230" strokeWidth="12" />
      <path d="M0 -170 C 40 -190 70 -230 120 -240 M 70 -215 C 80 -240 100 -250 104 -270" strokeWidth="11" />
      <path d="M-4 -225 C -20 -260 -10 -280 -30 -300 M -4 -225 C 14 -260 30 -270 34 -300" strokeWidth="8" />
    </g>
  );
  const bat = (x, y, s, i) => (
    <g key={i} className={i % 2 ? 'scene-flutter' : 'scene-drift'} style={{ animationDelay: `${-i * 2}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M0 0 C -20 -20 -44 -18 -62 -4 C -50 -6 -44 4 -40 10 C -32 0 -22 4 -14 12 C -8 4 -4 2 0 6 C 4 2 8 4 14 12 C 22 4 32 0 40 10 C 44 4 50 -6 62 -4 C 44 -18 20 -20 0 0Z" fill="#1a0f24" />
        <circle cx="-4" cy="2" r="1.8" fill="#ffd34d" /><circle cx="4" cy="2" r="1.8" fill="#ffd34d" />
      </g>
    </g>
  );
  return (
    <>
      <linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c1650" /><stop offset="0.55" stopColor="#7a2f78" /><stop offset="0.85" stopColor="#f0864a" /></linearGradient>
      <linearGradient id="hw-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2457" /><stop offset="1" stopColor="#1f1233" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#hw-sky)" />
      {phase === 'night' && <PhaseSky phase="night" />}
      {range(70).map((i) => <circle key={i} cx={r() * 1600} cy={r() * 420} r={0.7 + r() * 1.4} fill="#fff" opacity={0.4 + r() * 0.5} className={i % 4 ? undefined : 'scene-twinkle'} style={i % 4 ? undefined : { animationDuration: `${2 + (i % 3)}s` }} />)}
      <circle cx="1220" cy="250" r="190" fill="#fff4d6" opacity="0.35" filter="url(#glow)" />
      <circle cx="1220" cy="250" r="110" fill="#fff1c7" />
      <circle cx="1190" cy="225" r="18" fill="#efdca8" /><circle cx="1255" cy="280" r="26" fill="#efdca8" /><circle cx="1240" cy="205" r="10" fill="#efdca8" />
      <g opacity="0.5" fill="#d9c7e8" filter="url(#soft)" className="scene-drift-slow"><ellipse cx="380" cy="230" rx="160" ry="22" /><ellipse cx="1000" cy="340" rx="200" ry="18" /></g>
      {bat(560, 200, 1, 0)}{bat(760, 300, 0.7, 1)}{bat(1000, 160, 0.8, 2)}{bat(1420, 380, 0.6, 3)}{bat(300, 360, 0.55, 4)}
      <path d="M0 640 C 250 590 460 620 700 600 S 1250 570 1600 620 V1000 H0Z" fill="#4a2c6b" />
      {/* A little haunted house on the far hill, with warm windows */}
      <g transform="translate(330 610)">
        <path d="M-90 0 V -110 L -40 -170 L 10 -110 V 0Z M 10 -80 L 60 -120 L 110 -80 V 0 H 10Z" fill="#1f1233" />
        <path d="M-20 -150 h 14 v -40 h -14z" fill="#1f1233" />
        <g fill="#ffd34d" className="scene-flicker"><rect x="-62" y="-90" width="22" height="26" /><rect x="-26" y="-90" width="22" height="26" /><rect x="48" y="-60" width="24" height="24" /><circle cx="-40" cy="-130" r="10" /></g>
      </g>
      {bareTree(1420, 700, 1.1)}{bareTree(130, 760, 0.8)}
      <path d="M0 760 C 300 690 560 750 860 700 S 1350 700 1600 730 V1000 H0Z" fill="url(#hw-ground)" />
      {/* A crooked fence */}
      <g fill="#140b1f">
        {range(9).map((i) => <path key={i} d={`M${880 + i * 70} ${730 - i * 2} l 12 -16 l 12 16 v 80 h -24z`} transform={`rotate(${(i % 3) * 4 - 4} ${892 + i * 70} 800)`} />)}
        <rect x="870" y="748" width="640" height="10" /><rect x="870" y="778" width="640" height="10" />
      </g>
      {/* A friendly ghost bobbing about */}
      <g className="scene-bob">
        <g transform="translate(520 600)">
          <path d="M-55 70 V -10 C -55 -50 -28 -75 0 -75 C 28 -75 55 -50 55 -10 V 70 L 37 56 L 18 72 L 0 56 L -18 72 L -37 56Z" fill="#f8f6ff" opacity="0.95" />
          <ellipse cx="-18" cy="-18" rx="8" ry="12" fill="#2a1840" /><ellipse cx="18" cy="-18" rx="8" ry="12" fill="#2a1840" />
          <ellipse cx="0" cy="12" rx="10" ry="8" fill="#2a1840" />
          <ellipse cx="-34" cy="2" rx="9" ry="5" fill="#ffb3c6" opacity="0.7" /><ellipse cx="34" cy="2" rx="9" ry="5" fill="#ffb3c6" opacity="0.7" />
        </g>
      </g>
      <path d="M0 880 C 380 820 700 870 1000 845 S 1400 840 1600 865 V1000 H0Z" fill="#170d26" />
      <Pumpkin x={220} y={890} s={1.15} face /><Pumpkin x={370} y={920} s={0.7} /><Pumpkin x={1180} y={900} s={1} face glow="#ffb347" />
      <Pumpkin x={1340} y={925} s={0.65} /><Pumpkin x={1480} y={895} s={0.9} face />
      {/* Candy corn scattered in the grass */}
      {[[520, 950], [610, 930], [880, 960], [980, 935]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25 - 30})`}>
          <path d="M-14 10 L 0 -22 L 14 10Z" fill="#ffd34d" /><path d="M-14 10 L -8 -4 H 8 L 14 10Z" fill="#f57c1f" /><path d="M-5 -10 L 0 -22 L 5 -10Z" fill="#fff" />
        </g>
      ))}
    </>
  );
}

/* ---------- Thanksgiving: golden hills, autumn trees, hay bales, a turkey, leaves drifting down ---------- */

function ThanksgivingScene({ phase }) {
  const leafColors = ['#d9480f', '#f08c00', '#fcc419', '#a8322a', '#e8590c'];
  const hay = (x, y, s) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-70" y="-60" width="140" height="80" rx="16" fill="#e0b04a" />
      <ellipse cx="70" cy="-20" rx="22" ry="40" fill="#f2cd6b" /><ellipse cx="70" cy="-20" rx="12" ry="24" fill="none" stroke="#c9952e" strokeWidth="4" />
      <path d="M-60 -40 H 50 M -60 -10 H 50" stroke="#c9952e" strokeWidth="4" />
    </g>
  );
  return (
    <>
      <linearGradient id="tg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb7e0" /><stop offset="0.65" stopColor="#f9d9a8" /><stop offset="1" stopColor="#fbe6c2" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#tg-sky)" />
      <PhaseSky phase={phase} />
      <Celestial phase={phase} day={[1280, 190]} />
      <g className="scene-drift-slow"><Cloud x={360} y={190} s={0.9} /><Cloud x={980} y={140} s={0.6} opacity={0.85} /></g>
      <Hills colors={['#e3b25e', '#cf8f3a', '#b06d2a']} ys={[640, 740, 860]} />
      {[[140, 650, 1.1, '#c4462b', '#f2a33a'], [420, 640, 0.8, '#e07b24', '#f6c445'], [1120, 625, 0.9, '#a8322a', '#e8590c'], [1300, 640, 1.2, '#f08c00', '#fcc419'], [1500, 650, 0.85, '#c4462b', '#f08c00']].map(([x, y, s, d, l]) => (
        <Tree key={x} x={x} y={y} s={s} dark={d} light={l} />
      ))}
      {/* Corn stalks bundled together */}
      <g transform="translate(660 780)" stroke="#c9a24a" strokeWidth="8" strokeLinecap="round" fill="none">
        {[-30, -15, 0, 15, 30].map((a) => <path key={a} d={`M0 0 Q ${a * 0.6} -90 ${a * 1.8} -170`} />)}
        <path d="M-24 -40 H 24" stroke="#a0522d" strokeWidth="10" />
      </g>
      {hay(900, 830, 1)}{hay(1060, 850, 0.8)}
      <Pumpkin x={790} y={860} s={0.8} /><Pumpkin x={1200} y={880} s={0.6} />
      {/* A turkey, tail feathers fanned out */}
      <g transform="translate(330 860)">
        {['#a8322a', '#e8590c', '#fcc419', '#8f5a2c', '#e8590c', '#a8322a', '#fcc419'].map((c, i) => (
          <ellipse key={i} cx="0" cy="-80" rx="22" ry="80" fill={c} transform={`rotate(${-72 + i * 24} 0 0)`} />
        ))}
        <ellipse cx="0" cy="-10" rx="52" ry="56" fill="#7a4a24" />
        <ellipse cx="0" cy="0" rx="34" ry="36" fill="#8f5a2c" />
        <circle cx="0" cy="-70" r="26" fill="#8f5a2c" />
        <circle cx="-9" cy="-76" r="6" fill="#fff" /><circle cx="9" cy="-76" r="6" fill="#fff" />
        <circle cx="-8" cy="-76" r="3" fill="#222" /><circle cx="10" cy="-76" r="3" fill="#222" />
        <path d="M-7 -66 L 0 -56 L 7 -66Z" fill="#f2a33a" />
        <path d="M2 -60 C 10 -54 8 -40 2 -38 C 0 -44 -2 -52 2 -60Z" fill="#d62828" />
        <path d="M-14 44 v 16 M 14 44 v 16" stroke="#f2a33a" strokeWidth="6" strokeLinecap="round" />
      </g>
      <Falling count={22} seed={17} minDur={10} maxDur={18}>
        {(i, s) => <path d="M0 -14 C 12 -10 14 6 0 14 C -14 6 -12 -10 0 -14Z M0 -14 V 18" fill={leafColors[i % leafColors.length]} stroke="#7a3b10" strokeWidth="1.5" transform={`scale(${s * 1.4}) rotate(${i * 40})`} />}
      </Falling>
    </>
  );
}

/* ---------- Christmas: snowy hills, pines, a lit-up tree with presents, a snowman, falling snow ---------- */

function ChristmasScene({ phase }) {
  const lights = ['#ff4d4d', '#ffd34d', '#4dabff', '#5ee07a', '#ff8fd1'];
  const r = rng(13);
  return (
    <>
      <linearGradient id="xm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbfe6" /><stop offset="0.7" stopColor="#d9ecf8" /><stop offset="1" stopColor="#eef6fc" /></linearGradient>
      <linearGradient id="xm-snow1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f0f8" /><stop offset="1" stopColor="#cfe0ee" /></linearGradient>
      <linearGradient id="xm-snow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dde9f3" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#xm-sky)" />
      <PhaseSky phase={phase} />
      <Celestial phase={phase} day={[260, 170]} />
      <g className="scene-drift-slow"><Cloud x={700} y={160} s={0.8} /><Cloud x={1350} y={230} s={0.6} opacity={0.85} /></g>
      <path d="M0 640 C 250 580 460 620 720 600 S 1250 570 1600 620 V1000 H0Z" fill="url(#xm-snow1)" />
      {[[90, 640, 0.6], [200, 630, 0.75], [1450, 625, 0.7], [1540, 640, 0.55], [600, 615, 0.5]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} snow dark="#2a5d48" light="#357059" />)}
      {/* A cozy cabin with warm windows and a wreath */}
      <g transform="translate(400 700)">
        <rect x="-110" y="-110" width="220" height="110" fill="#8a4b2a" />
        {range(5).map((i) => <rect key={i} x="-110" y={-110 + i * 22} width="220" height="3" fill="#6e3a1f" />)}
        <path d="M-135 -105 L 0 -200 L 135 -105Z" fill="#6e3a1f" />
        <path d="M-140 -100 L 0 -205 L 140 -100 L 125 -92 L 0 -180 L -125 -92Z" fill="#fff" />
        <rect x="50" y="-200" width="30" height="60" fill="#6e3a1f" /><rect x="46" y="-208" width="38" height="12" fill="#fff" />
        <g fill="#ffd34d" className="scene-flicker"><rect x="-90" y="-80" width="44" height="40" /><rect x="46" y="-80" width="44" height="40" /></g>
        <path d="M-90 -60 H -46 M -68 -80 V -40 M 46 -60 H 90 M 68 -80 V -40" stroke="#6e3a1f" strokeWidth="4" />
        <rect x="-22" y="-70" width="44" height="70" fill="#5a2e17" />
        <circle cx="0" cy="-92" r="16" fill="none" stroke="#2b7a4b" strokeWidth="9" /><circle cx="0" cy="-78" r="4" fill="#d62828" />
      </g>
      <path d="M0 770 C 300 700 560 760 860 715 S 1350 710 1600 745 V1000 H0Z" fill="url(#xm-snow2)" />
      {/* A snowman with a scarf and a carrot nose */}
      <g transform="translate(720 900)">
        <circle cx="0" cy="-50" r="62" fill="#fff" /><circle cx="0" cy="-150" r="46" fill="#fff" /><circle cx="0" cy="-226" r="34" fill="#fff" />
        <path d="M-58 -40 A 62 62 0 0 0 58 -40" fill="none" stroke="#d6e4f0" strokeWidth="8" />
        <circle cx="-12" cy="-234" r="4.5" fill="#222" /><circle cx="12" cy="-234" r="4.5" fill="#222" />
        <path d="M0 -224 L 30 -218 L 0 -214Z" fill="#f57c1f" />
        <path d="M-14 -210 Q 0 -200 14 -210" stroke="#222" strokeWidth="3" fill="none" />
        {[-170, -145, -120].map((y) => <circle key={y} cx="0" cy={y} r="5" fill="#222" />)}
        <path d="M-36 -194 Q 0 -178 36 -194 L 34 -182 Q 0 -168 -34 -182Z" fill="#d62828" /><path d="M18 -186 l 10 44 l 14 -4 l -8 -42Z" fill="#d62828" />
        <path d="M-30 -258 H 30 V -264 H -30Z M -20 -264 V -300 H 20 V -264Z" fill="#222" /><rect x="-20" y="-276" width="40" height="7" fill="#d62828" />
        <path d="M-44 -150 L -110 -190 M -88 -176 L -100 -200 M 44 -150 L 110 -186 M 92 -175 L 108 -198" stroke="#6b4a2b" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M0 900 C 380 850 700 900 1000 880 S 1400 870 1600 890 V1000 H0Z" fill="#ffffff" />
      {range(18).map((i) => <circle key={i} cx={r() * 1600} cy={920 + r() * 70} r={2 + r() * 3} fill="#cfe0ee" />)}
      {/* The big tree, covered in twinkling lights, a glowing star on top, presents underneath */}
      <g transform="translate(1150 945) scale(0.8)">
        <ellipse cx="0" cy="-200" rx="200" ry="240" fill="#fff6c8" opacity={phase === 'night' || phase === 'dusk' ? 0.25 : 0.08} filter="url(#glow)" />
        <Pine x={0} y={0} s={2.1} snow dark="#1f5a3a" light="#2d7a4f" />
        {range(26).map((i) => {
          const row = Math.floor(i / 6), t = (i % 6) / 5;
          const y = -270 + row * 62 + (i % 2) * 10, w = 40 + row * 34;
          return <circle key={i} cx={-w + t * w * 2} cy={y} r="7" fill={lights[i % lights.length]} className="scene-twinkle" style={{ animationDuration: `${1.4 + (i % 4) * 0.5}s`, animationDelay: `${-i * 0.3}s` }} />;
        })}
        <g transform="translate(0 -330)" className="scene-flicker">
          <circle r="34" fill="#ffd34d" opacity="0.5" filter="url(#blur8)" />
          <path d="M0 -26 L 7 -8 L 26 -8 L 11 4 L 17 23 L 0 12 L -17 23 L -11 4 L -26 -8 L -7 -8Z" fill="#ffd34d" />
        </g>
        {[[-120, 40, 70, '#d62828', '#ffd34d'], [-40, 50, 56, '#2b7a4b', '#fff'], [60, 44, 64, '#4dabff', '#d62828'], [140, 52, 48, '#ffd34d', '#2b7a4b']].map(([x, y, w, c, rib], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x={-w / 2} y={-w * 0.8} width={w} height={w * 0.8} fill={c} />
            <rect x="-5" y={-w * 0.8} width="10" height={w * 0.8} fill={rib} /><rect x={-w / 2} y={-w * 0.48} width={w} height="10" fill={rib} />
            <path d={`M0 ${-w * 0.8} c -18 -20 -30 0 0 0 c 18 -20 30 0 0 0`} fill="none" stroke={rib} strokeWidth="6" />
          </g>
        ))}
      </g>
      <Falling count={70} seed={5} minDur={9} maxDur={17}>
        {(i, s) => <circle r={2.5 * s + 1} fill="#fff" opacity={0.75 + s * 0.15} />}
      </Falling>
    </>
  );
}

/* ---------- Valentine's Day: pink sky, heart trees, heart balloons floating up, tulips ---------- */

function ValentinesScene({ phase }) {
  const r = rng(9);
  const hearts = range(16).map(() => ({ x: 60 + r() * 1480, s: 0.25 + r() * 0.35, d: 12 + r() * 10, delay: -r() * 22, c: ['#ff4d6d', '#ff8fab', '#c9184a', '#ffb3c6'][Math.floor(r() * 4)] }));
  const heartTree = (x, y, s, c, l) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 0 C -4 -40 -8 -70 0 -100 L 8 -100 C 10 -70 6 -40 8 0Z" fill="#7a4a3a" />
      <path d={HEART} fill={c} transform="translate(2 -150) scale(1.5)" />
      <path d={HEART} fill={l} opacity="0.6" transform="translate(-14 -168) scale(0.7)" />
    </g>
  );
  return (
    <>
      <linearGradient id="vl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb3d1" /><stop offset="0.65" stopColor="#ffe0ec" /><stop offset="1" stopColor="#fff2f7" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#vl-sky)" />
      <PhaseSky phase={phase} />
      <Celestial phase={phase} day={[1300, 180]} />
      <g className="scene-drift-slow">
        {[[300, 190, 1, '#fff'], [1050, 140, 0.8, '#ffe3ee'], [1420, 300, 0.6, '#ffd1e3']].map(([x, y, s, c]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} filter="url(#soft)" fill={c}><circle r="60" /><circle cx="-60" cy="15" r="45" /><circle cx="60" cy="15" r="50" /><circle cx="0" cy="30" r="50" /></g>
        ))}
      </g>
      <Hills colors={['#f7c1d6', '#f29bbd', '#e8789f']} ys={[650, 760, 870]} />
      {heartTree(180, 690, 0.9, '#ff4d6d', '#ffb3c6')}{heartTree(470, 670, 0.6, '#ff8fab', '#fff')}{heartTree(1230, 800, 0.7, '#c9184a', '#ff8fab')}{heartTree(1440, 830, 0.85, '#ff4d6d', '#ffd1e3')}
      {/* A bench for two under the trees */}
      <g transform="translate(840 800)" fill="#8a5a44">
        <rect x="-90" y="-50" width="180" height="12" rx="4" /><rect x="-90" y="-30" width="180" height="12" rx="4" /><rect x="-96" y="-8" width="192" height="12" rx="4" />
        <rect x="-80" y="0" width="10" height="40" /><rect x="70" y="0" width="10" height="40" />
      </g>
      {/* Tulips along the front */}
      {range(22).map((i) => {
        const x = 30 + i * 72 + (i % 3) * 10, y = 930 + (i % 2) * 30, c = ['#ff4d6d', '#ffffff', '#ff8fab', '#c9184a'][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0 0 V 70" stroke="#3f8f3a" strokeWidth="5" /><path d="M0 40 Q -24 20 -20 0 Q -4 20 0 40Z" fill="#4caf50" />
            <path d="M-16 -2 C -18 -30 -8 -36 0 -28 C 8 -36 18 -30 16 -2 C 8 8 -8 8 -16 -2Z" fill={c} stroke="#e85d8f" strokeWidth="1.5" />
          </g>
        );
      })}
      {hearts.map((h, i) => (
        <g key={i} transform={`translate(${h.x} 1060)`}>
          <g className="scene-bubble" style={{ animationDuration: `${h.d}s`, animationDelay: `${h.delay}s` }}>
            <path d={`M0 ${30 * h.s} q 10 40 -6 90`} stroke="#fff" strokeOpacity="0.7" strokeWidth="2" fill="none" />
            <path d={HEART} fill={h.c} transform={`scale(${h.s})`} />
            <ellipse cx={-14 * h.s} cy={-36 * h.s} rx={8 * h.s} ry={5 * h.s} fill="#fff" opacity="0.6" />
          </g>
        </g>
      ))}
    </>
  );
}

/* ---------- St. Patrick's Day: green hills, a rainbow ending in a pot of gold, clovers ---------- */

function StPatricksScene({ phase }) {
  const r = rng(19);
  const clover = (x, y, s, c, sway, i) => (
    <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={sway ? 'scene-sway' : undefined} style={sway ? { animationDelay: `${-i * 0.6}s` } : undefined}>
        <path d="M0 0 Q 4 30 -6 50" stroke="#2b7a2b" strokeWidth="4" fill="none" />
        {[0, 120, 240].map((a) => <path key={a} d={HEART} fill={c} stroke="#1f5f22" strokeWidth="5" transform={`rotate(${a}) translate(0 -24) scale(0.42)`} />)}
      </g>
    </g>
  );
  const bands = ['#ff4d4d', '#ff9f1c', '#ffd60a', '#52b788', '#4dabff', '#7b5cff'];
  return (
    <>
      <linearGradient id="sp2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb3ec" /><stop offset="0.7" stopColor="#c9e9fb" /><stop offset="1" stopColor="#e8f6ff" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#sp2-sky)" />
      <PhaseSky phase={phase} />
      <Celestial phase={phase} day={[1420, 160]} />
      {/* The rainbow, from behind the far hill down to the pot of gold */}
      <g opacity={phase === 'night' ? 0.35 : 0.85} fill="none">
        {bands.map((c, i) => <path key={c} d={`M${210 + i * 26} 760 A ${640 - i * 26} ${560 - i * 26} 0 0 1 ${1490 - i * 26} 760`} stroke={c} strokeWidth="27" />)}
      </g>
      <g className="scene-drift-slow"><Cloud x={260} y={650} s={1} /><Cloud x={760} y={160} s={0.7} opacity={0.85} /></g>
      <Hills colors={['#8fd17a', '#5fb84a', '#3f9b35']} ys={[680, 780, 880]} />
      {/* The pot of gold at the rainbow's end */}
      <g transform="translate(1330 820)">
        <ellipse cx="0" cy="-70" rx="120" ry="70" fill="#ffd60a" opacity="0.35" filter="url(#blur30)" className="scene-flicker" />
        {range(14).map((i) => <circle key={i} cx={-60 + (i % 7) * 20} cy={-62 - Math.floor(i / 7) * 14 - Math.sin(((i % 7) / 6) * Math.PI) * 20} r="13" fill="#ffd60a" stroke="#e0a800" strokeWidth="3" />)}
        <path d="M-80 -60 H 80 C 92 -20 80 30 50 40 H -50 C -80 30 -92 -20 -80 -60Z" fill="#222" />
        <ellipse cx="0" cy="-60" rx="86" ry="14" fill="#333" />
        <path d="M-60 -30 C -64 -10 -56 14 -40 26" stroke="#555" strokeWidth="6" fill="none" strokeLinecap="round" />
        {[[-100, -40], [90, -100], [-40, -130], [110, -20]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 14} L ${x + 4} ${y - 4} L ${x + 14} ${y} L ${x + 4} ${y + 4} L ${x} ${y + 14} L ${x - 4} ${y + 4} L ${x - 14} ${y} L ${x - 4} ${y - 4}Z`} fill="#fff6b0" className="scene-twinkle" style={{ animationDuration: `${1.5 + i * 0.4}s` }} />
        ))}
      </g>
      {/* A leprechaun's hat resting in the grass */}
      <g transform="translate(560 860)">
        <ellipse cx="0" cy="0" rx="80" ry="16" fill="#1f6b2a" />
        <path d="M-46 0 L -38 -90 H 38 L 46 0Z" fill="#2b9348" />
        <rect x="-42" y="-30" width="84" height="16" fill="#222" /><rect x="-12" y="-33" width="24" height="22" fill="none" stroke="#ffd60a" strokeWidth="5" />
      </g>
      {range(34).map((i) => clover(r() * 1600, 895 + r() * 90, 0.9 + r() * 0.9, ['#7ed957', '#a8e66b', '#5cc23e'][i % 3], i % 3 === 0, i))}
    </>
  );
}

/* ---------- Easter: pastel spring meadow, painted eggs hidden in the grass, a bunny, butterflies ---------- */

function EasterScene({ phase }) {
  const r = rng(27);
  const eggColors = [['#ffb3c6', '#fff'], ['#bde0fe', '#ffd60a'], ['#c8f7c5', '#ff8fab'], ['#fff3b0', '#7b5cff'], ['#e4d4ff', '#52b788']];
  const egg = (x, y, s, i) => {
    const [c, d] = eggColors[i % eggColors.length];
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${(i % 5) * 8 - 16})`}>
        <clipPath id={`egg-${i}`}><path d="M0 -40 C 24 -40 32 0 30 14 C 28 34 14 42 0 42 C -14 42 -28 34 -30 14 C -32 0 -24 -40 0 -40Z" /></clipPath>
        <g clipPath={`url(#egg-${i})`}>
          <rect x="-40" y="-50" width="80" height="100" fill={c} />
          {i % 2 ? <path d="M-40 0 L -30 -10 L -20 0 L -10 -10 L 0 0 L 10 -10 L 20 0 L 30 -10 L 40 0 V 10 L 30 0 L 20 10 L 10 0 L 0 10 L -10 0 L -20 10 L -30 0 L -40 10Z" fill={d} />
            : <><rect x="-40" y="-14" width="80" height="9" fill={d} /><rect x="-40" y="10" width="80" height="9" fill={d} /></>}
          <circle cx="-12" cy="-26" r="4" fill={d} /><circle cx="10" cy="28" r="4" fill={d} />
          <ellipse cx="-10" cy="-22" rx="6" ry="10" fill="#fff" opacity="0.4" />
        </g>
      </g>
    );
  };
  return (
    <>
      <linearGradient id="es-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d8ff" /><stop offset="0.7" stopColor="#fdf0d5" /><stop offset="1" stopColor="#fff7e6" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#es-sky)" />
      <PhaseSky phase={phase} />
      <Celestial phase={phase} day={[280, 200]} />
      <g className="scene-drift-slow"><Cloud x={900} y={170} s={0.85} /><Cloud x={1400} y={260} s={0.6} opacity={0.85} /></g>
      <Hills colors={['#c3e6a8', '#a3d880', '#86c95e']} ys={[650, 760, 870]} />
      {[[1180, 655, 0.6, '#ffc8dd', '#fff'], [1300, 650, 0.75, '#ffafcc', '#ffe5ef'], [140, 660, 0.7, '#ffc8dd', '#fff']].map(([x, y, s, d, l]) => <Tree key={x} x={x} y={y} s={s} dark={d} light={l} />)}
      {/* A bunny sitting by a bush */}
      <g transform="translate(1000 840)">
        <circle cx="70" cy="-10" r="60" fill="#6fb34a" /><circle cx="120" cy="10" r="46" fill="#5fa03e" />
        <ellipse cx="0" cy="0" rx="46" ry="40" fill="#f4f1ee" />
        <circle cx="-38" cy="14" r="14" fill="#fff" />
        <circle cx="26" cy="-44" r="28" fill="#f4f1ee" />
        <ellipse cx="14" cy="-96" rx="10" ry="32" fill="#f4f1ee" transform="rotate(-12 14 -96)" /><ellipse cx="14" cy="-96" rx="5" ry="22" fill="#ffc8dd" transform="rotate(-12 14 -96)" />
        <ellipse cx="38" cy="-98" rx="10" ry="32" fill="#f4f1ee" transform="rotate(10 38 -98)" /><ellipse cx="38" cy="-98" rx="5" ry="22" fill="#ffc8dd" transform="rotate(10 38 -98)" />
        <circle cx="36" cy="-48" r="4" fill="#333" /><circle cx="52" cy="-40" r="4" fill="#ff8fab" />
        <ellipse cx="22" cy="34" rx="18" ry="9" fill="#e8e4df" />
      </g>
      {/* A basket of eggs */}
      <g transform="translate(560 900)">
        {egg(-30, -40, 0.7, 101)}{egg(10, -46, 0.7, 102)}{egg(46, -38, 0.7, 103)}
        <path d="M-80 -30 H 100 L 80 30 H -60Z" fill="#c98a3c" />
        <path d="M-70 -10 H 92 M -64 10 H 86" stroke="#a86d2a" strokeWidth="5" />
        <path d="M-70 -30 C -60 -130 90 -130 92 -30" stroke="#a86d2a" strokeWidth="8" fill="none" />
      </g>
      {range(16).map((i) => egg(80 + r() * 1440, 900 + r() * 80, 0.6 + r() * 0.4, i))}
      {range(30).map((i) => {
        const x = r() * 1600, y = 880 + r() * 110, c = ['#fff', '#ffd60a', '#ffafcc', '#cdb4db'][i % 4];
        return <g key={`f${i}`} transform={`translate(${x} ${y})`}>{range(5).map((p) => <circle key={p} cx={Math.cos((p / 5) * 6.283) * 6} cy={Math.sin((p / 5) * 6.283) * 6} r="5" fill={c} />)}<circle r="4" fill="#f2a900" /></g>;
      })}
      {[[640, 480, '#ffafcc'], [1260, 400, '#a5d8ff']].map(([x, y, c], i) => (
        <g key={i} className="scene-flutter" style={{ animationDelay: `${-i * 2.5}s` }}><path d={`M${x} ${y} c -20 -30 -40 -10 -20 10 c -20 20 0 30 20 0 c 20 30 40 20 20 0 c 20 -20 0 -40 -20 -10z`} fill={c} /></g>
      ))}
    </>
  );
}

/* ---------- Fourth of July: a summer evening with fireworks over the park ---------- */

function July4Scene({ phase }) {
  const r = rng(4);
  const colors = ['#ff4d4d', '#ffffff', '#4dabff', '#ffd60a', '#ff8fd1'];
  const bursts = [[250, 540, 0.75], [760, 290, 1.3], [1180, 380, 1], [1450, 270, 0.8], [640, 470, 0.6], [1000, 500, 0.75]];
  return (
    <>
      <linearGradient id="j4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1440" /><stop offset="0.5" stopColor="#27306e" /><stop offset="0.82" stopColor="#7d4f8a" /><stop offset="1" stopColor="#f08a5d" /></linearGradient>
      <rect width="1600" height="1000" fill="url(#j4-sky)" />
      {phase === 'night' && <PhaseSky phase="night" />}
      {range(90).map((i) => <circle key={i} cx={r() * 1600} cy={r() * 520} r={0.6 + r() * 1.3} fill="#fff" opacity={0.3 + r() * 0.5} className={i % 5 ? undefined : 'scene-twinkle'} style={i % 5 ? undefined : { animationDuration: `${2 + (i % 4)}s` }} />)}
      {bursts.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <g className="scene-burst" style={{ animationDelay: `${-i * 0.7}s`, animationDuration: `${3.6 + (i % 3) * 0.6}s` }}>
            <circle r="110" fill={colors[i % colors.length]} opacity="0.18" filter="url(#blur30)" />
            {range(18).map((k) => {
              const a = (k / 18) * Math.PI * 2, c = colors[(i + (k % 2)) % colors.length];
              return (
                <g key={k}>
                  <line x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 92} y2={Math.sin(a) * 92} stroke={c} strokeWidth="4" strokeLinecap="round" />
                  <circle cx={Math.cos(a) * 104} cy={Math.sin(a) * 104} r="5" fill={c} />
                </g>
              );
            })}
          </g>
        </g>
      ))}
      <path d="M0 700 C 250 660 460 690 720 670 S 1250 650 1600 690 V1000 H0Z" fill="#1d2a4a" />
      {[[120, 700, 0.9], [260, 690, 0.7], [1380, 680, 1], [1520, 695, 0.75], [980, 670, 0.6]].map(([x, y, s]) => <Tree key={x} x={x} y={y} s={s} dark="#18284a" light="#22355e" />)}
      {/* A flag on its pole, gently waving */}
      <g transform="translate(470 790)">
        <rect x="-4" y="-240" width="8" height="240" fill="#c9ced6" /><circle cy="-244" r="8" fill="#ffd60a" />
        <g className="scene-wave">
          {range(7).map((k) => <rect key={k} x="4" y={-236 + k * 14} width="170" height="14" fill={k % 2 ? '#fff' : '#d62828'} />)}
          <rect x="4" y="-236" width="72" height="56" fill="#1d4ed8" />
          {range(12).map((k) => <circle key={k} cx={14 + (k % 4) * 17} cy={-226 + Math.floor(k / 4) * 17} r="3" fill="#fff" />)}
        </g>
      </g>
      <path d="M0 800 C 300 750 560 800 860 770 S 1350 760 1600 790 V1000 H0Z" fill="#253a5e" />
      {/* A picnic blanket with a watermelon slice */}
      <g transform="translate(1130 870) skewX(-20)">
        <rect x="-140" y="-40" width="280" height="80" fill="#d62828" />
        {range(7).map((k) => <rect key={k} x={-140 + k * 40} y="-40" width="20" height="80" fill="#fff" opacity="0.55" />)}
        <rect x="-140" y="-10" width="280" height="20" fill="#fff" opacity="0.55" />
      </g>
      <g transform="translate(1160 850)"><path d="M-40 0 A 40 40 0 0 0 40 0Z" fill="#3f9b35" /><path d="M-34 0 A 34 34 0 0 0 34 0Z" fill="#ff4d6d" />{[-16, 0, 16].map((x) => <ellipse key={x} cx={x} cy="12" rx="2.5" ry="4" fill="#222" />)}</g>
      <path d="M0 900 C 380 860 700 900 1000 885 S 1400 875 1600 895 V1000 H0Z" fill="#1a2b47" />
      {/* Fireflies */}
      {range(14).map((i) => <circle key={`ff${i}`} cx={r() * 1600} cy={760 + r() * 200} r="3" fill="#ffe76b" className="scene-twinkle" style={{ animationDuration: `${1.5 + (i % 4) * 0.6}s`, animationDelay: `${-i * 0.4}s` }} />)}
    </>
  );
}

export const HOLIDAY_SCENES = {
  halloween: HalloweenScene, thanksgiving: ThanksgivingScene, christmas: ChristmasScene,
  valentines: ValentinesScene, stpatricks: StPatricksScene, easter: EasterScene, july4: July4Scene,
};
// How much of the time-of-day tint each scene gets (1 = all of it). Space, Halloween and the Fourth of July are
// already lit for the evening; Christmas gets a lighter tint so the tree lights still glow at night.
export const TINT = { space: 0, halloween: 0, july4: 0, christmas: 0.45 };
