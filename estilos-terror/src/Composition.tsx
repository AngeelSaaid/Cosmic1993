import React from "react";
import { AbsoluteFill, Interactive, staticFile, Still, useDelayRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Plastilina, Render3D } from "./estilos/Tres";
import { PapelCortado, Periodico } from "./estilos/Papel";
import { Acuarela, Anime, Cartoon30, Manga, Pizarra, Vhs } from "./estilos/Dibujo";
import { Grabado, PixelArt } from "./estilos/Procedural";

const fuente = (family: string, archivo: string, weight: string) =>
  loadFont({ family, url: staticFile(`fuentes/${archivo}-${weight}.woff2`), weight });
fuente("Bebas Neue", "bebas-neue", "400");
fuente("Playfair Display", "playfair-display", "400");
fuente("Playfair Display", "playfair-display", "900");
fuente("Special Elite", "special-elite", "400");
fuente("Gochi Hand", "gochi-hand", "400");
fuente("VT323", "vt323", "400");
const fraktur = fuente("UnifrakturCook", "unifrakturcook", "700");

const PW = 660;
const PH = 792;

// El grabado dibuja texto en canvas: espera a que cargue su fuente.
const GrabadoListo: React.FC = () => {
  const [ok, setOk] = React.useState(false);
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = React.useState(() => delayRender("Fuente del grabado"));
  React.useEffect(() => {
    fraktur.then(() => setOk(true));
  }, []);
  React.useEffect(() => {
    if (ok) continueRender(handle);
  }, [ok, handle, continueRender]);
  return <Grabado key={String(ok)} />;
};

const Panel: React.FC<{ n: number; t: string; children: React.ReactNode }> = ({ n, t, children }) => (
  <Interactive.Div name={t} style={{ width: PW }}>
    <div style={{ width: PW, height: PH, overflow: "hidden", position: "relative" }}>{children}</div>
    <div style={{ fontFamily: "Bebas Neue", fontSize: 58, lineHeight: "80px", color: "#f3ead6", whiteSpace: "nowrap" }}>
      <span style={{ color: "#e8352e", marginRight: 16 }}>{n}</span>
      {t}
    </div>
  </Interactive.Div>
);

const Lamina: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a0b", padding: "60px 60px 0" }}>
    <div style={{ fontFamily: "Bebas Neue", fontSize: 206, lineHeight: "190px", height: 205, color: "#f3ead6", whiteSpace: "nowrap" }}>
      12 estilos de <span style={{ color: "#e8352e" }}>terror</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(3, ${PW}px)`, columnGap: 30, rowGap: 14 }}>
      <Panel n={1} t="3D"><Render3D w={PW} h={PH} /></Panel>
      <Panel n={2} t="Recorte de periódico"><Periodico /></Panel>
      <Panel n={3} t="Recorte de papel"><PapelCortado /></Panel>
      <Panel n={4} t="Anime"><Anime /></Panel>
      <Panel n={5} t="Plastilina"><Plastilina w={PW} h={PH} /></Panel>
      <Panel n={6} t="Cartoon años 30"><Cartoon30 /></Panel>
      <Panel n={7} t="Manga en tinta"><Manga /></Panel>
      <Panel n={8} t="Pixel art"><PixelArt /></Panel>
      <Panel n={9} t="Acuarela"><Acuarela /></Panel>
      <Panel n={10} t="Grabado antiguo"><GrabadoListo /></Panel>
      <Panel n={11} t="Tiza en pizarra"><Pizarra /></Panel>
      <Panel n={12} t="Cinta VHS"><Vhs /></Panel>
    </div>
  </AbsoluteFill>
);

export const MyComposition: React.FC = () => (
  <Still id="EstilosTerror" component={Lamina} width={2160} height={3840} />
);
