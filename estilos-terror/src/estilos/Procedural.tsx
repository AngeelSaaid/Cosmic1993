import React from "react";
import { Lienzo, r, range } from "./util";

/* ---------- 8. Pixel art (100 x 120) ---------- */
const DEMONIO = [
  "..h..........h..",
  ".hh..........hh.",
  ".hhh........hhh.",
  "..hhrrrrrrrrhh..",
  "...rrrrrrrrrr...",
  "..rrrrrrrrrrrr..",
  "..ryyrrrrrryyr..",
  "..ryoyrrrryoyr..",
  "..rryyrrrryyrr..",
  "..rrrrrddrrrrr..",
  "..rwkwkwkwkwkr..",
  "..rkkkkkkkkkkr..",
  "..rkwkwkwkwkwr..",
  "...rrrrrrrrrr...",
  ".rrrrddrrddrrrr.",
  "rrrrrrrrrrrrrrrr",
  "rrdrrrddddrrrdrr",
  "rr.rrrrrrrrrr.rr",
  "rr.drrrddrrrd.rr",
  "rr.rrrrrrrrrr.rr",
  "ww.rrrrddrrrr.ww",
  "...rrrr..rrrr...",
  "...drrr..rrrd...",
  "...rrr....rrr...",
  "..wwww....wwww..",
];
const HEROE = ["..bbb..", ".bbbbb.", ".bsksk.", ".bssss.", "..ggg..", ".ggggyy", ".sggsyy", "..ggg..", "..n.n..", "..n.n.."];
const COL: Record<string, string> = { h: "#f4e0a0", r: "#d3203a", d: "#8a1030", y: "#ffe23a", o: "#1a0614", w: "#fff4d8", k: "#1a0614", b: "#6b3a1e", s: "#ffc99a", g: "#2f9e68", n: "#253a6b" };
const pixel = (c: CanvasRenderingContext2D) => {
  const px = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  const spr = (s: string[], x: number, y: number, k = 1) => s.forEach((l, j) => l.split("").forEach((q, i) => q !== "." && px(x + i * k, y + j * k, k, k, COL[q])));
  px(0, 0, 100, 120, "#1b1440");
  range(12).forEach((j) => range(9).forEach((i) => { const x = i * 12 - (j % 2) * 6, y = 12 + j * 7; px(x, y, 11, 6, (i * 7 + j * 3) % 5 ? "#2b2160" : "#372b78"); px(x, y, 11, 1, "#45389a"); }));
  [10, 82].forEach((x) => { px(x, 30, 8, 18, "#0c0824"); px(x + 1, 31, 6, 16, "#3c6fd0"); px(x + 3, 30, 1, 18, "#0c0824"); px(x, 39, 8, 1, "#0c0824"); });
  [27, 70].forEach((x) => { px(x, 42, 3, 8, "#7a4a22"); px(x - 1, 40, 5, 2, "#a86a30"); px(x - 1, 35, 5, 5, "#ff8a1e"); px(x, 32, 3, 6, "#ffd23a"); px(x + 1, 30, 1, 4, "#fff4b0"); });
  range(9).forEach((i) => { px(i * 12, 96, 11, 24, "#5a3a78"); px(i * 12, 96, 11, 2, "#a070d0"); px(i * 12 + 5, 106, 6, 1, "#3a2458"); px(i * 12 + 1, 112, 5, 1, "#3a2458"); });
  spr(DEMONIO, 46, 46, 2);
  spr(HEROE, 12, 76, 2);
  px(26, 84, 4, 4, "#fff4b0");
  range(3).forEach((i) => { const x = 4 + i * 9; ["rr.rr", "rrrrr", ".rrr.", "..r.."].forEach((l, j) => l.split("").forEach((q, k) => q === "r" && px(x + k, 4 + j, 1, 1, i < 1 ? "#ff3355" : "#4a3f80"))); });
  px(50, 4, 46, 5, "#fff4d8"); px(51, 5, 44, 3, "#1a0614"); px(51, 5, 39, 3, "#ff3355");
};
export const PixelArt: React.FC = () => <Lienzo w={100} h={120} draw={pixel} pixel />;

/* ---------- 10. Grabado: líneas cuyo grosor sigue el tono ---------- */
const S = 2;
const tono = (x: number, y: number): [number, number] => {
  // devuelve [oscuridad 0..1, grupo de dirección]
  const g = (a: number, b: number, sx: number, sy: number) => Math.exp(-(((x - a) / sx) ** 2) - ((y - b) / sy) ** 2);
  const u = (x - 300) / 158, v = (y - 290) / 165;
  const craneo = u * u + v * v < 1;
  const mand = Math.abs(x - 300) < 98 - Math.max(0, y - 480) * 0.42 && y > 400 && y < 560;
  const pomulo = Math.abs(x - 300) < 138 - Math.max(0, y - 390) * 0.7 && y > 330 && y < 450;
  if (craneo || mand || pomulo) {
    let d = 0.16 + 0.62 * Math.max(0, u * 0.75 + v * 0.28) + 0.5 * Math.max(0, Math.abs(u) - 0.68);
    const cuenca = (cx: number) => ((x - cx) / 50) ** 2 + ((y - 348) / 44) ** 2;
    if (cuenca(234) < 1 || cuenca(366) < 1) return [cuenca(x < 300 ? 234 : 366) < 0.05 ? 0 : 1, 0];
    d += 0.7 * (g(234, 348, 66, 60) + g(366, 348, 66, 60)) - 0.2 * g(250, 220, 70, 50);
    const na = Math.abs(x - 300) < (y - 388) * 0.5 && y < 442;
    if (na && Math.abs(x - 300) > 3) return [1, 0];
    if (y > 470 && y < 530 && Math.abs(x - 300) < 82) {
      const t = (((x - 300) % 20) + 20) % 20;
      if (Math.abs(y - 500) < 2.5 || t < 2.6) return [1, 0];
      return [0.08 + 0.3 * Math.abs(u), 1];
    }
    if (Math.abs(y - (462)) < 3 && Math.abs(x - 300) < 90) d += 0.5;
    d += 0.55 * g(205, 455, 26, 40) + 0.55 * g(395, 455, 26, 40);
    // grieta
    const gx = 330 + 12 * Math.sin(y * 0.16);
    if (y < 262 && y > 140 && Math.abs(x - gx) < 2.6) return [1, 0];
    return [Math.min(0.9, d), 1];
  }
  return [-1, 2];
};
const grabado = (c: CanvasRenderingContext2D) => {
  c.scale(S, S);
  c.fillStyle = "#e5d3a2"; c.fillRect(0, 0, 600, 720);
  range(70).forEach((i) => { const x = r(`p${i}`, 0, 600), y = r(`q${i}`, 0, 720), q = r(`z${i}`, 20, 120); const g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, "rgba(140,90,30,.13)"); g.addColorStop(1, "rgba(140,90,30,0)"); c.fillStyle = g; c.fillRect(0, 0, 600, 720); });
  c.fillStyle = "#21150c";
  // rayos del halo
  range(120).forEach((i) => { const a = (i / 120) * Math.PI * 2; const r2 = i % 2 ? 268 : 330; const w = 0.012; c.beginPath(); c.moveTo(300 + Math.cos(a) * 196, 320 + Math.sin(a) * 205); c.lineTo(300 + Math.cos(a + w) * r2, 320 + Math.sin(a + w) * r2); c.lineTo(300 + Math.cos(a - w) * r2, 320 + Math.sin(a - w) * r2); c.fill(); });
  // cráneo con líneas moduladas
  for (let k = 0; k < 150; k++) {
    for (let x = 120; x < 480; x += 1) {
      const u = (x - 300) / 160;
      const y = 110 + k * 4.6 + 26 * u * u * (k < 50 ? 1 : 0.4) + r(`jj${k}-${x >> 3}`, -0.4, 0.4);
      const [d, t] = tono(x, y);
      if (t === 2) continue;
      const h = d >= 1 ? 5.4 : d * 5;
      if (h > 0.5) c.fillRect(x, y - h / 2, 1.15, h);
    }
  }
  // segunda trama en sombra
  for (let k = -80; k < 160; k++) for (let y = 110; y < 570; y += 1) { const x = k * 6 + y * 0.5; const [d, t] = tono(x, y); if (t === 1 && d > 0.5) c.fillRect(x, y, (d - 0.42) * 4, 1.2); }
  c.lineWidth = 5; c.strokeStyle = "#21150c"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(204, 560); c.lineTo(202, 440); c.quadraticCurveTo(160, 430, 158, 370); c.bezierCurveTo(110, 220, 180, 124, 300, 124); c.bezierCurveTo(420, 124, 490, 220, 442, 370); c.quadraticCurveTo(440, 430, 398, 440); c.lineTo(396, 520); c.quadraticCurveTo(380, 562, 340, 562); c.lineTo(250, 562); c.quadraticCurveTo(210, 556, 204, 520); c.stroke();
  // velas
  [84, 516].forEach((x) => { c.fillStyle = "#e5d3a2"; c.fillRect(x - 25, 430, 50, 180); c.strokeRect(x - 25, 430, 50, 180); c.fillStyle = "#21150c"; range(26).forEach((i) => c.fillRect(x + 2, 440 + i * 6.5, 21, 2.6)); c.beginPath(); c.moveTo(x, 345); c.quadraticCurveTo(x + 27, 392, x, 418); c.quadraticCurveTo(x - 27, 392, x, 345); c.fillStyle = "#e5d3a2"; c.fill(); c.stroke(); c.fillStyle = "#21150c"; c.fillRect(x - 2, 400, 4, 30); });
  // cartela
  c.fillStyle = "#e5d3a2"; c.fillRect(56, 606, 488, 76); c.strokeRect(56, 606, 488, 76); c.lineWidth = 2; c.strokeRect(64, 614, 472, 60);
  c.fillStyle = "#21150c"; c.font = "700 46px 'UnifrakturCook'"; c.textAlign = "center"; c.fillText("Memento Mori", 300, 660);
  c.lineWidth = 9; c.strokeRect(20, 20, 560, 680); c.lineWidth = 2; c.strokeRect(32, 32, 536, 656);
};
export const Grabado: React.FC = () => <Lienzo w={600 * S} h={720 * S} draw={grabado} />;
