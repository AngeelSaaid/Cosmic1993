import React from "react";
import { ellipse, H, P, path, r, range, rect, rough, Svg, W } from "./util";

const sh = (x: number, y: number, b: number, o = 0.55) => ({
  filter: `drop-shadow(${x}px ${y}px ${b}px rgba(0,0,0,${o}))`,
});

/* ---------- 2. Recorte de periódico ---------- */
const FRASES = [
  "los vecinos aseguran haber visto una figura junto al pozo la noche",
  "del martes sin que nadie pudiera explicar las huellas que aparecen",
  "cada madrugada frente a la puerta cerrada del antiguo sanatorio y",
  "la policía mantiene abierta la investigación tras hallar el reloj",
  "detenido a las tres en punto según declaró el guardia de turno que",
  "prefirió no dar su nombre por temor a que aquello regrese otra vez",
];
const Trozo: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  c: string;
  id: string;
  titular: string;
  size: number;
}> = ({ x, y, w, h, rot, c, id, titular, size }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} style={sh(3, 5, 5)}>
    <path d={rough(rect(-4, -4, w + 8, h + 8), 4, id + "b")} fill="#faf5e6" />
    <clipPath id={id}>
      <path d={rough(rect(0, 0, w, h), 3, id)} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <rect width={w} height={h} fill={c} />
      <text
        x={12}
        y={size + 6}
        fontFamily="Playfair Display"
        fontWeight={900}
        fontSize={size}
        fill="#1c1712"
      >
        {titular}
      </text>
      <rect x={12} y={size + 18} width={w - 24} height={2} fill="#1c1712" />
      {range(Math.ceil(w / 128)).map((col) =>
        range(Math.ceil(h / 9)).map((l) => (
          <text
            key={`${col}-${l}`}
            x={12 + col * 128}
            y={size + 32 + l * 9}
            fontFamily="Playfair Display"
            fontSize={7.6}
            textLength={118}
            fill="#2b241b"
          >
            {FRASES[(l + col * 2) % 6].slice((col * 5) % 20, ((col * 5) % 20) + 34)}
          </text>
        )),
      )}
    </g>
  </g>
);
const Cinta: React.FC<{ x: number; y: number; rot: number }> = ({
  x,
  y,
  rot,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} style={sh(1, 2, 2, 0.3)}>
    <path
      d={rough(rect(-46, -14, 92, 28), 1.4, `c${x}`, 5)}
      fill="#ead9a0"
      opacity={0.75}
    />
  </g>
);
const cara = (u: number, v: number) => {
  const g = (a: number, b: number, sx: number, sy: number) =>
    Math.exp(-(((u - a) / sx) ** 2) - ((v - b) / sy) ** 2);
  let l = 0.92 - 0.5 * Math.max(0, u + 0.15) - 0.25 * v * v;
  l -= 0.5 * g(0.14, 0.12, 0.09, 0.22); // nariz
  l += 0.2 * g(-0.03, 0.1, 0.07, 0.25);
  l -= 0.35 * g(0, 0.3, 0.17, 0.04);
  l -= 0.95 * g(0, 0.52, 0.34, 0.035); // boca
  l -= 0.3 * g(0, 0.66, 0.2, 0.05);
  l -= 0.35 * g(-0.62, 0.35, 0.16, 0.3) + 0.3 * g(0.55, 0.35, 0.18, 0.3);
  return Math.min(1, Math.max(0, l));
};
export const Periodico: React.FC = () => {
  const head = ellipse(300, 325, 112, 150, 30);
  const abrigo: P[] = [
    [60, 740],
    [88, 590],
    [190, 520],
    [245, 480],
    [300, 540],
    [355, 480],
    [410, 520],
    [512, 590],
    [540, 740],
  ];
  const hat: P[] = [
    [110, 236],
    [185, 216],
    [200, 110],
    [250, 84],
    [300, 100],
    [352, 82],
    [402, 112],
    [414, 216],
    [490, 236],
    [440, 262],
    [300, 272],
    [160, 262],
  ];
  return (
    <Svg bg="#6d5a3c">
      <Trozo id="n1" x={-30} y={-20} w={370} h={330} rot={-5} c="#e3d3a8" titular="DESAPARECIDO" size={44} />
      <Trozo id="n2" x={310} y={-30} w={340} h={350} rot={6} c="#d6c08a" titular="Nadie lo vio" size={46} />
      <Trozo id="n3" x={-40} y={300} w={320} h={460} rot={4} c="#d9c795" titular="El pozo" size={60} />
      <Trozo id="n4" x={335} y={300} w={320} h={460} rot={-4} c="#e8dab4" titular="Las 3:00 AM" size={46} />
      <g style={sh(5, 8, 7)}>
        <path d={rough(abrigo, 6, "ab")} fill="#f6f0df" />
        <path d={rough(abrigo.map(([x, y]) => [300 + (x - 300) * 0.96, y + 9]), 3, "ab2")} fill="#24201c" />
        <path d={rough([[300, 548], [240, 496], [190, 560], [270, 720]], 2.5, "s1")} fill="#3c352d" stroke="#f6f0df" strokeWidth={3} />
        <path d={rough([[300, 548], [360, 496], [410, 560], [330, 720]], 2.5, "s2")} fill="#3c352d" stroke="#f6f0df" strokeWidth={3} />
        <path d={rough([[280, 545], [320, 545], [330, 720], [270, 720]], 2, "s3")} fill="#e3d3a8" />
      </g>
      <g style={sh(4, 7, 6)}>
        <path d={rough(ellipse(300, 327, 122, 160), 4.5, "hb")} fill="#faf5e6" />
        <path d={rough(head, 2, "h")} fill="#e6dcc2" />
        {range(46).map((j) =>
          range(36).map((i) => {
            const x = 300 + (i - 17.5) * 6.5 + (j % 2 ? 3.25 : 0);
            const y = 325 + (j - 22.5) * 6.5;
            const u = (x - 300) / 110;
            const v = (y - 325) / 148;
            if (u * u + v * v > 0.99) return null;
            return (
              <circle key={`${i}-${j}`} cx={x} cy={y} r={4.5 * Math.sqrt(1 - cara(u, v))} fill="#1a1613" />
            );
          }),
        )}
      </g>
      <g style={sh(4, 7, 6)}>
        <path d={rough(hat, 5, "ht")} fill="#f6f0df" />
        <path d={rough(hat.map(([x, y]) => [300 + (x - 300) * 0.96, 176 + (y - 176) * 0.93]), 2.5, "ht2")} fill="#191613" />
        <path d={rough([[190, 180], [410, 180], [413, 212], [188, 212]], 2, "ban")} fill="#d6c08a" />
      </g>
      <g transform="rotate(-5 300 318)" style={sh(3, 6, 5)}>
        <path d={rough(rect(152, 286, 296, 58), 4, "rj")} fill="#f5d9cf" />
        <path d={rough(rect(157, 291, 286, 48), 2.5, "rj2")} fill="#c8171d" />
      </g>
      {"¿QUIÉN FUE?".split("").map((ch, i) =>
        ch === " " ? null : (
          <g key={i} transform={`translate(${48 + i * 51} ${648 + r(`q${i}`, -9, 9)}) rotate(${r(`w${i}`, -11, 11)})`} style={sh(2, 4, 3)}>
            <path d={rough(rect(-25, -34, 50, 64), 2, `l${i}`)} fill={["#f6efd9", "#c8171d", "#1b1815", "#e3c65a"][(i * 3) % 4]} />
            <text textAnchor="middle" y={17} fontSize={50} fontWeight={900} fontFamily={["Playfair Display", "Bebas Neue", "Special Elite"][i % 3]} fill={["#1b1815", "#fff", "#f6efd9", "#1b1815"][(i * 3) % 4]}>
              {ch}
            </text>
          </g>
        ),
      )}
      <Cinta x={120} y={110} rot={-38} />
      <Cinta x={492} y={420} rot={32} />
    </Svg>
  );
};

/* ---------- 3. Recorte de papel ---------- */
const colina = (y: number, amp: number, k: number, f: number): P[] => [
  [-20, 760],
  ...range(32).map((i): P => [-20 + i * 21, y + amp * Math.sin(i * k + f) + amp * 0.4 * Math.sin(i * k * 2.3)]),
  [640, 760],
];
const Pino: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={sh(4, 6, 5, 0.4)}>
    <path d="M-7 0h14v60h-14z" fill={c} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M0 ${-190 + i * 42}L${34 + i * 13} ${-100 + i * 40}L${-34 - i * 13} ${-100 + i * 40}Z`} fill={c} style={sh(1, 3, 2, 0.3)} />
    ))}
  </g>
);
export const PapelCortado: React.FC = () => {
  const L = (p: P[], f: string) => (
    <>
      <path d={path(p)} fill={f} />
      <path d={path(p.map(([x, y]) => [600 - x, y]))} fill={f} />
    </>
  );
  return (
    <Svg bg="#ff8a4c">
      <filter id="fibra" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves={3} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.17" />
      </filter>
      {[["#ffa45c", 300], ["#ffbf6e", 235], ["#ffd98a", 178]].map(([c, q]) => (
        <circle key={c} cx={300} cy={215} r={q as number} fill={c as string} style={sh(0, 4, 8, 0.35)} />
      ))}
      <circle cx={300} cy={215} r={122} fill="#fff6d8" style={sh(0, 5, 9, 0.45)} />
      <path d={path(colina(330, 24, 0.35, 1))} fill="#e0563f" style={sh(0, -4, 7)} />
      {[40, 130, 470, 560].map((x, i) => <Pino key={x} x={x} y={360 + (i % 2) * 22} s={0.85} c="#b5383d" />)}
      <path d={path(colina(400, 20, 0.5, 3))} fill="#8d2a48" style={sh(0, -4, 7)} />
      {[20, 95, 510, 585].map((x, i) => <Pino key={x} x={x} y={450 + (i % 2) * 20} s={1.2} c="#62204a" />)}
      <g style={sh(0, 6, 10, 0.6)}>{L([[300, 250], [235, 262], [160, 130], [122, 330], [70, 450], [130, 470], [100, 560], [180, 560], [300, 760]], "#123f4d")}</g>
      <g style={sh(0, 3, 4)}>{L([[222, 275], [168, 180], [146, 325]], "#f26b4e")}</g>
      <g style={sh(0, 4, 5)}>{L([[300, 275], [215, 310], [140, 400], [175, 440], [160, 500], [240, 520], [300, 560]], "#1d6674")}</g>
      <g style={sh(0, 4, 5)}>{L([[300, 330], [262, 380], [215, 470], [235, 580], [300, 610]], "#3aa3a0")}</g>
      <g style={sh(0, 2, 3)}>{L([[172, 352], [262, 398], [240, 420], [196, 410]], "#ffe45c")}</g>
      {L([[222, 380], [234, 386], [230, 412], [220, 408]], "#0b1e26")}
      <g style={sh(0, 3, 4)}>{L([[300, 430], [262, 438], [274, 468], [300, 486]], "#0b1e26")}</g>
      <g style={sh(0, -2, 4)}>{L([[300, 512], [226, 500], [206, 560], [240, 690], [300, 720]], "#0b1e26")}</g>
      <path d="M262 720L270 630Q300 590 330 630L338 720Z" fill="#d6283b" style={sh(0, 3, 5)} />
      {range(5).map((i) => <path key={i} d={`M${228 + i * 29.5} ${505 + (2 - Math.abs(i - 2)) * 4}l29 0l-14.5 ${i === 0 || i === 4 ? 58 : 34}z`} fill="#fff6d8" style={sh(0, 3, 3)} />)}
      <path d={path(colina(655, 14, 0.7, 0))} fill="#2c1238" style={sh(0, -5, 8, 0.6)} />
      <g transform="translate(300 668)" style={sh(2, 4, 4)}>
        <path d="M0 -62L34 18H-34Z" fill="#e8303f" />
        <circle cy={-54} r={21} fill="#e8303f" />
        <circle cy={-52} r={13} fill="#ffdcb8" />
        <path d="M-34 18H34L30 8H-30Z" fill="#fff6d8" />
      </g>
      {[30, 570].map((x) => <Pino key={x} x={x} y={690} s={1.9} c="#1a0b26" />)}
      <rect width={W} height={H} filter="url(#fibra)" opacity={0.5} />
    </Svg>
  );
};
