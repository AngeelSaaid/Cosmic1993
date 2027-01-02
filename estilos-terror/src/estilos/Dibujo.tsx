import React from "react";
import { ellipse, H, P, path, r, range, rect, rough, Svg, W } from "./util";

/* ---------- 5. Anime: ojo de neón ---------- */
export const Anime: React.FC = () => (
  <Svg bg="#f7c9c9">
    <defs>
      <linearGradient id="piel" x1="0" x2="1" y2=".4"><stop offset="0" stopColor="#ff7fb8" /><stop offset=".45" stopColor="#f9c8cf" /><stop offset="1" stopColor="#7fd9ef" /></linearGradient>
      <linearGradient id="iris" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1b0b52" /><stop offset=".5" stopColor="#5a28d6" /><stop offset="1" stopColor="#2ff0ff" /></linearGradient>
      <linearGradient id="pelo" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2a1457" /><stop offset="1" stopColor="#120826" /></linearGradient>
      <clipPath id="ojo"><path d="M62 410C130 262 290 212 440 268C500 292 540 340 556 392C500 500 400 552 280 540C180 530 110 482 62 410Z" /></clipPath>
      <filter id="glow"><feGaussianBlur stdDeviation="9" /></filter>
    </defs>
    <rect width={W} height={H} fill="url(#piel)" />
    <path d="M0 560C150 640 420 660 600 540V720H0Z" fill="#c96aa8" opacity={0.45} />
    <path d="M40 300C120 190 300 150 470 200C530 220 580 270 600 320V220C480 110 180 90 0 240V380Z" fill="#b05aa5" opacity={0.5} />
    <g clipPath="url(#ojo)">
      <rect width={W} height={H} fill="#fff" />
      <path d="M0 200H600V340C440 270 200 280 0 430Z" fill="#a99be0" />
      <ellipse cx={312} cy={388} rx={140} ry={158} fill="#150838" />
      <ellipse cx={312} cy={388} rx={130} ry={148} fill="url(#iris)" />
      {range(44).map((i) => {
        const a = (i / 44) * Math.PI * 2;
        const k = r(`ir${i}`, 0.6, 0.8);
        return <path key={i} d={path([[312 + Math.cos(a) * 126, 388 + Math.sin(a) * 143], [312 + Math.cos(a) * 126 * k, 388 + Math.sin(a) * 143 * k]], false)} stroke="#8ffaff" strokeWidth={3} opacity={0.45} />;
      })}
      <ellipse cx={312} cy={392} rx={84} ry={104} fill="#07021c" />
      <g>
        <path d="M312 318C282 318 274 346 276 372C262 400 258 450 250 486L274 470L290 490L312 472L334 490L350 470L374 486C366 450 362 400 348 372C350 346 342 318 312 318Z" fill="#dffcff" filter="url(#glow)" />
        <path d="M312 318C282 318 274 346 276 372C262 400 258 450 250 486L274 470L290 490L312 472L334 490L350 470L374 486C366 450 362 400 348 372C350 346 342 318 312 318Z" fill="#f2feff" />
        <ellipse cx={298} cy={354} rx={8} ry={13} fill="#07021c" /><ellipse cx={326} cy={354} rx={8} ry={13} fill="#07021c" /><ellipse cx={312} cy={388} rx={9} ry={16} fill="#07021c" />
      </g>
      <ellipse cx={238} cy={296} rx={38} ry={29} fill="#fff" transform="rotate(-25 238 296)" />
      <circle cx={398} cy={476} r={17} fill="#ffb3e6" />
      <path d="M190 490C240 545 380 550 430 490C400 520 240 525 190 490Z" fill="#7ffcff" />
      <path d="M0 200H600V318C440 250 200 260 0 400Z" fill="#1b0b3f" opacity={0.38} />
    </g>
    <path d="M44 424C110 250 290 190 450 246C516 272 560 330 586 404C540 346 500 310 440 288C300 238 150 290 74 412Z" fill="#160a2e" />
    {[[60, 400, 6, 372], [84, 352, 22, 312], [122, 306, 68, 254], [172, 268, 132, 206]].map(([x, y, a, b]) => <path key={x} d={`M${x} ${y}Q${a + 14} ${b + 22} ${a} ${b}Q${x} ${b + 14} ${x + 38} ${y - 22}Z`} fill="#160a2e" />)}
    <path d="M120 490C200 560 400 580 520 470" fill="none" stroke="#5a1f4f" strokeWidth={6} strokeLinecap="round" />
    {[200, 260, 330, 400].map((x) => <path key={x} d={`M${x} ${548 - Math.abs(x - 320) * 0.06}l-8 24`} stroke="#5a1f4f" strokeWidth={4} />)}
    <path d="M70 226C190 120 380 110 520 176C380 140 210 160 78 244Z" fill="#2a1457" />
    <path d="M150 530C140 580 128 600 128 628A24 24 0 0 0 176 628C176 600 160 580 150 530Z" fill="#aef6ff" stroke="#3aa9d6" strokeWidth={4} /><circle cx={142} cy={628} r={6} fill="#fff" />
    <path d="M0 0H600V60C520 50 500 120 470 230C470 130 440 70 380 60C330 130 250 160 190 250C210 150 190 110 160 90C110 160 80 300 50 420C50 300 40 220 0 180Z" fill="url(#pelo)" />
    <path d="M600 40C540 200 560 420 520 720H600Z" fill="url(#pelo)" />
    <path d="M40 40C160 70 300 20 420 30C300 50 180 100 40 70Z" fill="#ff4fb0" /><path d="M578 180C556 330 570 480 548 660L562 660C584 480 574 330 590 180Z" fill="#38e8ff" />
  </Svg>
);

/* ---------- 6. Manga en tinta ---------- */
export const Manga: React.FC = () => {
  const tramas: React.ReactNode[] = [];
  range(150).forEach((i) => {
    const a = (i / 150) * Math.PI * 2 + r(`a${i}`, -0.02, 0.02);
    const q = r(`b${i}`, 300, 400);
    const c = Math.cos(a), s = Math.sin(a), w = r(`c${i}`, 0.006, 0.02);
    tramas.push(<path key={`f${i}`} d={path([[300 + c * q, 350 + s * q * 1.1], [300 + Math.cos(a + w) * 700, 350 + Math.sin(a + w) * 700], [300 + Math.cos(a - w) * 700, 350 + Math.sin(a - w) * 700]])} />);
  });
  const face: P[] = [[300, 130], [395, 165], [425, 280], [410, 420], [365, 530], [300, 590], [235, 530], [190, 420], [175, 280], [205, 165]];
  const mechon = (x0: number, xm: number, x1: number, y1: number, w: number, k: string, f = "#000") => (
    <path key={k} d={`M${x0 - w} 105C${xm - w * 1.4} 260 ${xm - w} 430 ${x1} ${y1}C${xm + w * 1.2} 440 ${xm + w * 1.5} 260 ${x0 + w} 105Z`} fill={f} />
  );
  return (
    <Svg bg="#fff">
      <pattern id="punto" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={4.5} cy={4.5} r={2.2} /></pattern>
      <clipPath id="mc"><path d={path(face)} /></clipPath>
      {tramas}
      <path d="M120 720C130 610 200 590 240 560L300 610L360 560C400 590 470 610 480 720Z" fill="#fff" stroke="#000" strokeWidth={4} />
      <path d="M240 560L300 640L360 560L350 510H250Z" fill="url(#punto)" stroke="#000" strokeWidth={3} />
      <path d="M300 62C130 62 90 220 96 420C100 560 70 640 40 720H230C190 600 190 480 190 400H410C410 480 410 600 370 720H560C530 640 500 560 504 420C510 220 470 62 300 62Z" />
      <path d={path(face)} fill="#fff" stroke="#000" strokeWidth={4} strokeLinejoin="round" />
      <g clipPath="url(#mc)">
        <rect x={345} y={100} width={100} height={500} fill="url(#punto)" />
        {[228, 372].map((cx) => range(8).map((k) => <ellipse key={`${cx}${k}`} cx={cx} cy={325} rx={38 + k * 4} ry={26 + k * 5} fill="none" stroke="#000" strokeWidth={1.7} strokeDasharray={`${14 + k * 3} ${3 + k}`} />))}
        {[228, 372].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={325} rx={37} ry={29} fill="#fff" stroke="#000" strokeWidth={5} />
            {range(12).map((k) => { const a = (k / 12) * 6.283; return <path key={k} d={`M${cx + Math.cos(a) * 35} ${325 + Math.sin(a) * 27}L${cx + Math.cos(a + 0.2) * 23} ${325 + Math.sin(a + 0.2) * 17}L${cx + Math.cos(a) * 15} ${325 + Math.sin(a) * 11}`} fill="none" stroke="#000" strokeWidth={1.5} />; })}
            <circle cx={cx} cy={325} r={7} />
          </g>
        ))}
        {range(26).map((i) => <path key={i} d={`M${184 + i * 2.4} ${390 + i * 6}l${18 - i * 0.4} 20`} stroke="#000" strokeWidth={1.5} />)}
        {range(26).map((i) => <path key={i} d={`M${416 - i * 2.4} ${390 + i * 6}l${-22 + i * 0.4} 20`} stroke="#000" strokeWidth={1.5} />)}
        <path d="M291 400l-7 14M309 400l7 14" stroke="#000" strokeWidth={4} />
        <path d="M205 430C250 466 350 466 395 430C388 520 340 552 300 552C260 552 212 520 205 430Z" />
        {range(12).map((i) => { const x = 218 + i * 14; const y = 441 + 14 * Math.sin((i / 11) * Math.PI); return <path key={i} d={`M${x} ${y}h11l-1 21l-5 6l-4 -6Z`} fill="#fff" />; })}
        {range(8).map((i) => { const x = 250 + i * 13; const y = 537 - Math.abs(i - 3.5) * 5; return <path key={i} d={`M${x} ${y}h10l-2 -17l-4 -4l-3 4Z`} fill="#fff" />; })}
        <path d="M205 430l-16 -14M395 430l16 -14" stroke="#000" strokeWidth={4} />
        <path d="M300 130l-8 50l14 24l-10 30M292 180l-22 14" fill="none" stroke="#000" strokeWidth={3} />
      </g>
      {mechon(250, 176, 172, 600, 11, "a")}{mechon(275, 270, 268, 400, 4, "b")}{mechon(335, 424, 428, 620, 11, "c")}{mechon(318, 322, 326, 290, 4, "d")}{mechon(225, 170, 160, 690, 16, "e")}{mechon(368, 430, 440, 690, 16, "f")}{mechon(295, 290, 286, 300, 4, "g")}
      {range(34).map((i) => { const s = i % 2 ? 1 : -1; const q = r(`h${i}`, 25, 185); return <path key={i} d={`M${300 + s * q * 0.45} 84C${300 + s * (q + 8)} 190 ${300 + s * (Math.max(q, 125) + 6)} 380 ${300 + s * (Math.max(q, 130) + r(`j${i}`, 0, 40))} ${r(`k${i}`, 430, 700)}`} fill="none" stroke="#fff" strokeWidth={r(`m${i}`, 0.7, 2)} />; })}
      <text x={34} y={120} fontSize={104} fontFamily="Bebas Neue" transform="rotate(-9 34 120)" stroke="#fff" strokeWidth={12} paintOrder="stroke">JI JI</text>
      <text x={452} y={690} fontSize={92} fontFamily="Bebas Neue" transform="rotate(-9 452 690)" stroke="#fff" strokeWidth={12} paintOrder="stroke">JI…</text>
      <rect width={W} height={H} fill="none" stroke="#000" strokeWidth={10} />
    </Svg>
  );
};

/* ---------- 7. Cartoon años 30 ---------- */
export const Cartoon30: React.FC = () => {
  const lim = (d: string, k: string) => (<g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#161616" strokeWidth={31} /><path d={d} stroke="#f4f1e6" strokeWidth={19} /></g>);
  const guante = (x: number, y: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="#fff" stroke="#161616" strokeWidth={6} strokeLinejoin="round">
      {[-34, -6, 22].map((a) => <ellipse key={a} cx={0} cy={-46} rx={13} ry={26} transform={`rotate(${a})`} />)}
      <ellipse cx={34} cy={-4} rx={22} ry={12} transform="rotate(-20 34 -4)" /><circle r={31} /><path d="M-10 -14v20M4 -16v20" /><rect x={-27} y={22} width={54} height={18} rx={9} />
    </g>
  );
  const ojo = (x: number, rx: number) => (<g><ellipse cx={x} cy={205} rx={rx} ry={48} fill="#161616" /><path d={`M${x} 212L${x + 40} 176L${x + 46} 220Z`} fill="#f4f1e6" /></g>);
  return (
    <Svg bg="#8e8b82">
      <defs>
        <radialGradient id="v30" r=".72"><stop offset=".55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.85} /></radialGradient>
        <filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -.55" /></filter>
        <filter id="b30"><feGaussianBlur stdDeviation="1.6" /></filter>
      </defs>
      <g filter="url(#b30)">
        <circle cx={455} cy={130} r={88} fill="#d8d4c6" /><circle cx={430} cy={112} r={12} fill="#8e8b82" /><circle cx={484} cy={112} r={12} fill="#8e8b82" /><path d="M420 150Q456 186 494 150" fill="none" stroke="#8e8b82" strokeWidth={9} strokeLinecap="round" />
        <path d="M-20 560C100 470 220 560 330 520C440 480 540 540 640 500V740H-20Z" fill="#5e5b54" />
        <path d="M60 560C70 440 20 420 30 300C10 260 -10 250 -20 230M34 330C80 300 70 250 110 230" fill="none" stroke="#33312d" strokeWidth={28} strokeLinecap="round" />
        {[[130, 560, -8], [490, 548, 9]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-46 60V-34A46 46 0 0 1 46 -34V60Z" fill="#a8a498" stroke="#33312d" strokeWidth={6} /><text y={2} textAnchor="middle" fontFamily="Bebas Neue" fontSize={40} fill="#33312d">RIP</text></g>)}
        <path d="M-20 640C140 590 460 590 640 640V740H-20Z" fill="#a8a498" stroke="#33312d" strokeWidth={6} />
      </g>
      <ellipse cx={310} cy={672} rx={150} ry={16} fill="#33312d" opacity={0.6} />
      {lim("M278 500C200 520 190 560 236 640", "l1")}{lim("M330 500C420 480 460 540 400 590", "l2")}
      <path d="M248 630C200 620 150 640 160 672H262Q272 640 248 630Z" fill="#161616" /><path d="M384 578C420 566 474 590 482 626L440 640C420 620 380 620 384 578Z" fill="#161616" />
      {lim("M262 362C170 350 130 420 120 330", "b1")}{lim("M342 362C440 380 500 340 476 268", "b2")}
      {guante(118, 290, -14)}{guante(480, 236, 14)}
      <path d="M304 330V505" stroke="#161616" strokeWidth={31} strokeLinecap="round" /><path d="M304 330V505" stroke="#f4f1e6" strokeWidth={19} />
      {[358, 394, 430].map((y, i) => <rect key={y} x={238 + i * 9} y={y} width={132 - i * 18} height={25} rx={12} fill="#f4f1e6" stroke="#161616" strokeWidth={6} />)}
      <path d="M252 492Q304 466 356 492Q350 528 304 522Q258 528 252 492Z" fill="#f4f1e6" stroke="#161616" strokeWidth={6} />
      <g transform="rotate(-7 300 220)">
        <path d="M300 88C190 88 168 180 190 250C198 276 222 276 226 296C230 340 372 340 376 296C380 276 404 276 412 250C434 180 410 88 300 88Z" fill="#f4f1e6" stroke="#161616" strokeWidth={7} />
        {ojo(252, 36)}{ojo(348, 36)}
        <path d="M300 240l-12 22h24z" fill="#161616" />
        <path d="M222 274C250 322 352 322 380 274" fill="#fff" stroke="#161616" strokeWidth={6} strokeLinecap="round" />
        {[252, 276, 300, 324, 350].map((x) => <path key={x} d={`M${x} ${296 - Math.abs(x - 300) * 0.15}v20`} stroke="#161616" strokeWidth={5} />)}
        <path d="M222 100L236 34H352L366 92C320 74 268 76 222 100Z" fill="#161616" /><path d="M196 112C250 76 340 70 398 96" stroke="#161616" strokeWidth={17} strokeLinecap="round" fill="none" /><path d="M231 72L358 66" stroke="#a8a498" strokeWidth={12} />
      </g>
      {[[60, 200], [540, 420], [180, 130]].map(([x, y]) => <g key={x} fill="#161616"><ellipse cx={x} cy={y} rx={14} ry={10} transform={`rotate(-20 ${x} ${y})`} /><path d={`M${x + 11} ${y}V${y - 54}Q${x + 34} ${y - 44} ${x + 32} ${y - 20}`} fill="none" stroke="#161616" strokeWidth={6} /></g>)}
      <rect width={W} height={H} filter="url(#gr)" opacity={0.4} /><rect width={W} height={H} fill="url(#v30)" />
      {range(7).map((i) => <path key={i} d={`M${r(`s${i}`, 20, 580)} ${r(`t${i}`, 0, 300)}v${r(`u${i}`, 60, 400)}`} stroke="#fff" strokeWidth={1.3} opacity={0.5} />)}
    </Svg>
  );
};

/* ---------- 9. Acuarela ---------- */
const Mancha: React.FC<{ p: P[]; c: string; o?: number; f?: string; k: string }> = ({ p, c, o = 0.35, f = "wc", k }) => (
  <g filter={`url(#${f})`} style={{ mixBlendMode: "multiply" }}>
    {range(4).map((i) => <path key={i} d={rough(p, 7 + i * 4, `${k}${i}`, 26)} fill={c} opacity={o / 1.7} />)}
    <path d={rough(p, 5, `${k}e`, 26)} fill="none" stroke={c} strokeWidth={3} opacity={o} />
  </g>
);
export const Acuarela: React.FC = () => (
  <Svg bg="#fbf8f0">
    <defs>
      <filter id="wc" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves={5} seed={3} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={62} xChannelSelector="R" yChannelSelector="G" result="d" /><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves={4} seed={9} /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 3 0 0 -.75" result="m" /><feComposite in="d" in2="m" operator="in" result="t" /><feGaussianBlur in="t" stdDeviation=".7" /></filter>
      <filter id="wf" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves={4} seed={5} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={14} /></filter>
      <filter id="grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves={4} result="n" /><feDiffuseLighting in="n" surfaceScale={1.6} lightingColor="#fff"><feDistantLight azimuth={45} elevation={62} /></feDiffuseLighting></filter>
      <linearGradient id="vel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6f8fae" stopOpacity={0.15} /><stop offset="1" stopColor="#2f5f86" stopOpacity={0.6} /></linearGradient>
    </defs>
    <Mancha k="c1" p={ellipse(300, 190, 265, 130, 20)} c="#8fb6c9" o={0.5} />
    <Mancha k="c2" p={ellipse(180, 130, 130, 70, 14)} c="#7c6ba6" o={0.45} />
    <Mancha k="c3" p={ellipse(440, 230, 120, 90, 14)} c="#d98aa0" o={0.4} />
    <Mancha k="m" p={[[30, 380], [130, 260], [220, 340], [330, 280], [450, 350], [520, 270], [580, 390]]} c="#56798f" o={0.5} />
    <Mancha k="l1" p={[[30, 480], [300, 452], [575, 480], [560, 620], [320, 660], [60, 610]]} c="#2f7f91" o={0.6} />
    <Mancha k="l2" p={[[90, 560], [300, 530], [520, 560], [430, 640], [180, 640]]} c="#1c3f66" o={0.6} />
    {[[70, 1], [535, -1]].map(([x, s]) => <g key={x} filter="url(#wf)" fill="none" stroke="#26343f" strokeLinecap="round" opacity={0.85}><path d={`M${x} 540C${x + 8 * s} 420 ${x - 8 * s} 300 ${x + 12 * s} 150`} strokeWidth={13} />{range(6).map((i) => <path key={i} d={`M${x + 3 * s} ${430 - i * 45}q${(i % 2 ? 50 : -34) * s} -20 ${(i % 2 ? 78 : -54) * s} -${66 + i * 3}`} strokeWidth={5.5 - i * 0.6} />)}</g>)}
    <g filter="url(#wf)">
      <path d="M300 236C258 236 246 280 248 318C230 400 196 500 168 590C240 560 360 560 432 590C404 500 370 400 352 318C354 280 342 236 300 236Z" fill="#fdfcf8" opacity={0.96} />
      <path d="M300 236C258 236 246 280 248 318C230 400 196 500 168 590C240 560 360 560 432 590C404 500 370 400 352 318C354 280 342 236 300 236Z" fill="url(#vel)" />
      <path d="M262 330C250 410 232 490 206 572M284 350C280 430 268 500 254 562M318 350C324 430 334 500 350 562M340 330C352 410 372 490 396 572" fill="none" stroke="#3d6488" strokeWidth={4} opacity={0.5} />
      <path d="M268 300C262 262 280 250 300 250C322 250 338 262 332 300C330 330 316 346 300 346C284 346 270 330 268 300Z" fill="#dfe7e6" />
      <path d="M264 320C254 262 278 240 300 240C324 240 346 262 336 320C336 280 318 268 300 268C282 268 266 280 264 320Z" fill="#1d2733" />
      <ellipse cx={286} cy={302} rx={7} ry={10} fill="#1d2733" /><ellipse cx={315} cy={302} rx={7} ry={10} fill="#1d2733" /><path d="M285 312q-2 18 -4 32M316 312q2 20 3 36" stroke="#1d2733" strokeWidth={3} opacity={0.6} fill="none" /><path d="M292 330q8 -5 16 0" stroke="#8c2f45" strokeWidth={4} fill="none" />
      {range(9).map((i) => <circle key={i} cx={278 + (i % 3) * 20 + r(`fl${i}`, -5, 5)} cy={424 + Math.floor(i / 3) * 15} r={11} fill={i % 2 ? "#a81f3d" : "#d4506a"} opacity={0.85} />)}
      <path d="M298 466C300 510 290 540 296 578M312 462C316 500 312 520 316 552" stroke="#a81f3d" strokeWidth={4.5} fill="none" opacity={0.7} />
    </g>
    <Mancha k="nb" p={ellipse(300, 606, 190, 34, 16)} c="#8fb6c9" o={0.55} />
    {range(26).map((i) => <circle key={i} cx={r(`g${i}`, 30, 570)} cy={r(`h${i}`, 40, 690)} r={r(`i${i}`, 1, 7)} fill={["#2f7f91", "#a81f3d", "#7c6ba6"][i % 3]} opacity={0.45} />)}
    <rect width={W} height={H} filter="url(#grano)" opacity={0.28} style={{ mixBlendMode: "multiply" }} />
  </Svg>
);

/* ---------- 11. Pizarra y tiza ---------- */
export const Pizarra: React.FC = () => {
  const t = (d: string, c = "#f4f4ec", w = 6, k = d) => <g key={k} fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round"><path d={d} strokeWidth={w} /><path d={d} strokeWidth={w * 0.5} transform="translate(3 -2)" opacity={0.6} /></g>;
  const garabato = (cx: number, cy: number, rx: number, ry: number, n: number, s: string) => path(range(n).map((i) => { const a = i * 2.25 + r(`${s}${i}`, -0.5, 0.5); const q = r(`${s}q${i}`, 0.7, 1); return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }), false).replace(/L/g, " ").replace("M", "M").replace(/^M(\S+ \S+) /, "M$1L");
  return (
    <Svg bg="#23493b">
      <defs>
        <filter id="tz" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves={2} result="w" /><feDisplacementMap in="SourceGraphic" in2="w" scale={9} result="d" /><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves={3} /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 7 0 -2.7" result="m" /><feComposite in="d" in2="m" operator="in" /></filter>
        <filter id="bor" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".008 .05" numOctaves={4} result="w" /><feColorMatrix values="0 0 0 0 .9  0 0 0 0 1  0 0 0 0 .93  0 2 0 0 -.75" /></filter>
      </defs>
      <rect width={W} height={H} filter="url(#bor)" opacity={0.2} transform="rotate(-14 300 360) scale(1.4) translate(-90 -90)" />
      <g filter="url(#tz)">
        {t("M30 622C160 604 420 634 575 612")}
        {t("M70 618V500L130 440L190 500V616M110 616V560H146V616M88 520h24v22h-24zM152 520h24v22h-24zM168 470V440H180V484", "#ffe27a", 5)}
        {t("M500 90m-44 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0", "#ffe27a", 6)}{range(8).map((i) => t(`M${500 + Math.cos(i * 0.785) * 58} ${90 + Math.sin(i * 0.785) * 58}L${500 + Math.cos(i * 0.785) * 78} ${90 + Math.sin(i * 0.785) * 78}`, "#ffe27a", 5, `so${i}`))}
        {t(garabato(355, 335, 98, 170, 120, "g"), "#f4f4ec", 4)}{t(garabato(355, 220, 84, 74, 60, "k"), "#f4f4ec", 4)}
        {[["M270 290C190 260 170 330 120 300", 120, 300], ["M264 350C200 370 190 420 210 560", 210, 560], ["M446 290C520 240 530 320 566 250", 566, 250], ["M450 350C520 370 540 430 530 480", 530, 480], ["M275 240C235 200 215 240 196 190", 196, 190]].map(([d, x, y]) => <React.Fragment key={d}>{t(d as string, "#f4f4ec", 9)}{[-1, 0, 1].map((a) => t(`M${x} ${y}l${a * 18 + (Number(x) > 355 ? 8 : -8)} ${Number(y) > 450 ? 26 : -26}`, "#f4f4ec", 5, `${x}${a}`))}</React.Fragment>)}
        {t("M320 490C310 540 320 580 300 614M395 490C400 540 395 580 418 614", "#f4f4ec", 9)}
        <ellipse cx={325} cy={208} rx={23} ry={25} fill="#173329" /><ellipse cx={390} cy={202} rx={28} ry={31} fill="#173329" />
        {t(garabato(325, 208, 17, 19, 30, "o1"), "#ff5b5b", 5)}{t(garabato(390, 202, 21, 24, 34, "o2"), "#ff5b5b", 5)}
        <path d="M290 262C330 306 400 300 436 250C424 330 310 344 290 262Z" fill="#173329" />{t("M290 262L306 290L318 272L332 306L346 280L362 312L376 280L392 304L404 274L420 288L436 250", "#ff5b5b", 5)}
        {t("M232 556m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M232 570V600M232 600L220 620M232 600L246 620M232 580L212 566M232 580L254 590", "#8fd8ff", 5)}
        <text x={34} y={88} fontSize={45} fontFamily="Gochi Hand" fill="#f4f4ec">mi amigo</text><text x={34} y={134} fontSize={45} fontFamily="Gochi Hand" fill="#f4f4ec">del armario</text>
        <text x={62} y={686} fontSize={40} fontFamily="Gochi Hand" fill="#ff7b7b">dice que no le digas a mamá</text>
      </g>
    </Svg>
  );
};

/* ---------- 12. VHS ---------- */
export const Vhs: React.FC = () => {
  const escena = (
    <>
      <rect width={W} height={H} fill="#0b1512" />
      <path d="M0 330C80 250 120 300 170 262C220 300 260 290 300 300C350 270 400 300 440 250C500 300 540 260 600 310V420H0Z" fill="#050b09" />
      {range(22).map((i) => { const x = i * 29 + r(`ar${i}`, -12, 12); const q = Math.abs(x - 300); return <path key={i} d={`M${x} ${400 + q * 0.25}L${x - 4} ${120 - q * 0.4 + r(`as${i}`, 0, 110)}`} stroke="#1c2f28" strokeWidth={4 + q * 0.045} />; })}
      <ellipse cx={300} cy={350} rx={260} ry={240} fill="url(#niebla)" />
      <path d="M262 400H338L660 730H-60Z" fill="#25352f" /><path d="M0 480L262 400L-60 730H0ZM600 480L338 400L660 730H600Z" fill="#16231d" />
      <ellipse cx={300} cy={600} rx={270} ry={170} fill="url(#luz)" />
      {[410, 440, 490, 570, 690].map((y, i) => <path key={y} d={`M${298 - i * 1.5} ${y}h${4 + i * 3}l${i * 2} ${8 + i * 13}h-${6 + i * 6}z`} fill="#b9c7a8" />)}
      <g filter="url(#dv)"><path d="M300 214C280 214 274 232 277 252C262 262 254 290 250 330L228 452L238 456L264 360L266 420L258 560H286L299 440L312 560H340L334 420L336 360L362 456L372 452L350 330C346 290 338 262 323 252C326 232 320 214 300 214Z" fill="#050807" /><circle cx={291} cy={234} r={4.5} fill="#f4ffe8" /><circle cx={309} cy={234} r={4.5} fill="#f4ffe8" /></g>
      <path d="M250 560L180 720H290L299 566L310 720H420L344 560Z" fill="#050807" opacity={0.55} />
    </>
  );
  const osd = (x: number, y: number, t: string, a: "start" | "end" = "start") => <text x={x} y={y} textAnchor={a} fontFamily="VT323" fontSize={44} fill="#f2f2f2">{t}</text>;
  return (
    <Svg bg="#000">
      <defs>
        <radialGradient id="luz"><stop stopColor="#dfe8b8" stopOpacity={0.75} /><stop offset="1" stopColor="#dfe8b8" stopOpacity={0} /></radialGradient>
        <radialGradient id="niebla"><stop stopColor="#a9c9a6" stopOpacity={0.85} /><stop offset="1" stopColor="#5f8a74" stopOpacity={0} /></radialGradient>
        <filter id="dv"><feGaussianBlur stdDeviation="1.2" /></filter>
        <filter id="cr" x="0" y="0" width="100%" height="100%"><feColorMatrix in="SourceGraphic" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="R" /><feOffset in="R" dx={-4} result="R2" /><feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="G" /><feOffset in="G" dx={3} result="G2" /><feBlend in="R2" in2="G2" mode="screen" /><feGaussianBlur stdDeviation="1.6 .3" /></filter>
        <filter id="nv" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".25 .75" numOctaves={2} seed={8} /><feColorMatrix values="1.6 0 0 0 -.3  0 1.6 0 0 -.3  0 0 1.6 0 -.3  0 0 0 0 1" /></filter>
        <pattern id="sl" width={4} height={5} patternUnits="userSpaceOnUse"><rect width={4} height={2.2} fill="#000" /></pattern>
        {[[0, 196], [226, 300], [318, 590], [620, 720]].map(([a, b], i) => <clipPath key={i} id={`bn${i}`}><rect y={a} width={W} height={b - a} /></clipPath>)}
      </defs>
      <g filter="url(#cr)">
        {escena}
        {osd(34, 66, "PLAY ►")}{osd(566, 66, "SP 0:03:13", "end")}{osd(34, 660, "AM 3:13")}{osd(34, 696, "OCT. 31 1993")}
      </g>
      {[[150, 26, 40], [470, 14, -26], [590, 30, 24]].map(([y, h, dx], i) => <g key={i}><clipPath id={`gl${i}`}><rect y={y} width={W} height={h} /></clipPath><g clipPath={`url(#gl${i})`}><g transform={`translate(${dx} 0)`}>{escena}</g><rect y={y} width={W} height={h} fill={["#4dffe0", "#ff4da6", "#fff"][i]} opacity={0.16} /></g></g>)}
      {range(70).map((i) => <rect key={i} x={r(`vx${i}`, -40, 600)} y={i < 45 ? r(`vy${i}`, 592, 622) : r(`vy${i}`, 148, 178)} width={r(`vw${i}`, 10, 130)} height={r(`vh${i}`, 1, 3.5)} fill="#fff" opacity={r(`vo${i}`, 0.3, 0.95)} />)}
      <rect width={W} height={H} filter="url(#nv)" opacity={0.3} style={{ mixBlendMode: "overlay" }} /><rect width={W} height={H} fill="url(#sl)" opacity={0.22} />
    </Svg>
  );
};
void rect; void H;
