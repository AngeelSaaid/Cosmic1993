import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { range } from "./util";

const noise = (x: number, y: number, z: number) =>
  Math.sin(x * 2.1 + y * 1.3) * Math.cos(y * 2.7 - z * 1.9) +
  0.5 * Math.sin(z * 4.3 + x * 3.7) * Math.cos(y * 5.1 + x);

/* ---------- 1. 3D: pasillo con niña fantasma ---------- */
const Puerta: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group
    position={[x, 1.25, z]}
    rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
  >
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1.35, 2.6, 0.16]} />
      <meshStandardMaterial color="#3d2350" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0, 0.06]} castShadow receiveShadow>
      <boxGeometry args={[1.1, 2.35, 0.14]} />
      <meshStandardMaterial color="#8b3f6b" roughness={0.45} />
    </mesh>
    {[0.58, -0.5].map((y) => (
      <mesh key={y} position={[0, y, 0.14]}>
        <boxGeometry args={[0.75, 0.8, 0.05]} />
        <meshStandardMaterial color="#6e2f58" roughness={0.5} />
      </mesh>
    ))}
    <mesh position={[0.42, 0, 0.2]}>
      <sphereGeometry args={[0.07, 20, 20]} />
      <meshStandardMaterial color="#ffc65c" metalness={0.8} roughness={0.25} />
    </mesh>
  </group>
);
export const Render3D: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const robe = React.useMemo(() => {
    const pts = [
      [0.01, 1.5],
      [0.3, 1.45],
      [0.42, 1.2],
      [0.5, 0.8],
      [0.68, 0.35],
      [0.86, 0],
    ].map(([a, b]) => new THREE.Vector2(a, b));
    const g = new THREE.LatheGeometry(
      new THREE.SplineCurve(pts).getPoints(40),
      96,
    );
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + 0.1 * Math.sin(a * 9) * (1 - p.getY(i) / 1.5);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <ThreeCanvas
      width={w}
      height={h}
      shadows
      camera={{ position: [0, 1.5, 6.3], fov: 44 }}
      onCreated={({ camera }) => camera.lookAt(0, 1.55, 0)}
    >
      <color attach="background" args={["#1a0d33"]} />
      <fog attach="fog" args={["#2b1455", 5, 15]} />
      <ambientLight intensity={0.4} color="#8f7bff" />
      <spotLight
        position={[1.2, 3.6, 4.6]}
        angle={0.6}
        penumbra={0.7}
        intensity={30}
        color="#ffd9a8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
      />
      <pointLight position={[0, 2, -6]} intensity={60} color="#ff2f6d" />
      <pointLight position={[-1.7, 1, 1.5]} intensity={4} color="#31d7ff" />
      {range(8).flatMap((i) =>
        range(18).map((j) => (
          <mesh
            key={`${i}-${j}`}
            position={[-2.1 + i * 0.6, -0.05, 4 - j * 0.6]}
            receiveShadow
          >
            <boxGeometry args={[0.585, 0.1, 0.585]} />
            <meshStandardMaterial
              color={(i + j) % 2 ? "#e9dcff" : "#2b1a4a"}
              roughness={0.22}
            />
          </mesh>
        )),
      )}
      {[-2.4, 2.4].map((x) => (
        <group key={x}>
          <mesh position={[x, 2, -2]} receiveShadow>
            <boxGeometry args={[0.1, 4.2, 14]} />
            <meshStandardMaterial color="#54378c" roughness={0.8} />
          </mesh>
          <mesh position={[x * 0.97, 0.15, -2]}>
            <boxGeometry args={[0.1, 0.3, 14]} />
            <meshStandardMaterial color="#2c1a55" />
          </mesh>
          {[1, -1.6, -4.2].map((z) => (
            <Puerta key={z} x={x * 0.97} z={z} />
          ))}
        </group>
      ))}
      <mesh position={[0, 4, -2]}>
        <boxGeometry args={[5, 0.1, 14]} />
        <meshStandardMaterial color="#2a1750" />
      </mesh>
      {[-1.2, 1.2].map((z) => (
        <mesh key={z} position={[z, 3.6, -2]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial
            color="#ffdca0"
            emissive="#ffb255"
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
      <group position={[0, 0.15, 1]}>
        <mesh geometry={robe} castShadow receiveShadow>
          <meshStandardMaterial
            color="#f4f0ff"
            roughness={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
        <group position={[0, 2, 0]} rotation={[0.05, 0, 0.16]}>
          <mesh castShadow scale={[1, 1.04, 0.95]}>
            <sphereGeometry args={[0.66, 48, 48]} />
            <meshStandardMaterial color="#cfd6ff" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.1, -0.1]} castShadow scale={[1.08, 1.08, 1]}>
            <sphereGeometry
              args={[0.69, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.44]}
            />
            <meshStandardMaterial
              color="#17101f"
              roughness={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh
                position={[s * 0.63, -0.42, -0.06]}
                rotation={[0, 0, s * 0.1]}
                castShadow
              >
                <capsuleGeometry args={[0.17, 0.85, 12, 24]} />
                <meshStandardMaterial color="#17101f" roughness={0.3} />
              </mesh>
              <mesh position={[s * 0.26, -0.03, 0.53]} scale={[1, 1.15, 0.5]}>
                <sphereGeometry args={[0.2, 32, 32]} />
                <meshStandardMaterial color="#08040f" roughness={0.08} />
              </mesh>
              <mesh position={[s * 0.26 + 0.05, 0.05, 0.64]}>
                <sphereGeometry args={[0.042, 16, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh
                position={[s * 0.62, -1.0, 0.25]}
                rotation={[-0.5, 0, s * 0.5]}
                castShadow
              >
                <capsuleGeometry args={[0.12, 0.7, 12, 20]} />
                <meshStandardMaterial color="#e2dcf7" roughness={0.7} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -0.36, 0.5]} scale={[0.8, 1.35, 0.5]}>
            <sphereGeometry args={[0.13, 32, 32]} />
            <meshStandardMaterial color="#1a0410" roughness={0.2} />
          </mesh>
        </group>
      </group>
    </ThreeCanvas>
  );
};

/* ---------- 4. Plastilina ---------- */
const useClay = () =>
  React.useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d") as CanvasRenderingContext2D;
    g.fillStyle = "#888";
    g.fillRect(0, 0, 512, 512);
    // huellas dactilares
    range(16).forEach((i) => {
      const x = (i * 197) % 512;
      const y = (i * 131 + 40) % 512;
      range(9).forEach((k) => {
        g.strokeStyle = k % 2 ? "#a8a8a8" : "#606060";
        g.lineWidth = 2.4;
        g.beginPath();
        g.ellipse(x, y, 5 + k * 5, 8 + k * 6.5, i, 0, Math.PI * 2);
        g.stroke();
      });
    });
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }, []);
const Bola: React.FC<{
  p: [number, number, number];
  s: [number, number, number];
  c: string;
  rot?: [number, number, number];
  amp?: number;
  bump: THREE.Texture;
}> = ({ p, s, c, rot, amp = 0.05, bump }) => {
  const g = React.useMemo(() => {
    const q = new THREE.SphereGeometry(1, 72, 56);
    const a = q.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)];
      const k = 1 + amp * noise(x * 1.5 + p[0] * 3, y * 1.5 + p[1] * 3, z * 1.5);
      a.setXYZ(i, x * k, y * k, z * k);
    }
    q.computeVertexNormals();
    return q;
  }, [amp, p]);
  return (
    <mesh
      geometry={g}
      position={p}
      scale={s}
      rotation={rot}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={c}
        roughness={0.62}
        bumpMap={bump}
        bumpScale={2.2}
      />
    </mesh>
  );
};
export const Plastilina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const b = useClay();
  return (
    <ThreeCanvas
      width={w}
      height={h}
      shadows
      camera={{ position: [0, 1.3, 9], fov: 40 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.35, 0)}
    >
      <color attach="background" args={["#f2b632"]} />
      <ambientLight intensity={1.1} color="#fff0d8" />
      <directionalLight
        position={[-3.5, 6, 5]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={6}
      />
      <mesh position={[0, 0, -2.6]} receiveShadow>
        <planeGeometry args={[16, 14]} />
        <meshStandardMaterial
          color="#f0a92a"
          roughness={0.8}
          bumpMap={b}
          bumpScale={3}
        />
      </mesh>
      <mesh
        position={[0, -1.95, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 9]} />
        <meshStandardMaterial
          color="#c9542b"
          roughness={0.8}
          bumpMap={b}
          bumpScale={3}
        />
      </mesh>
      <Bola bump={b} p={[0, -0.1, 0]} s={[1.5, 1.85, 1.15]} c="#62a63c" />
      <Bola bump={b} p={[0, -0.75, 0.62]} s={[1, 0.95, 0.7]} c="#bddb6a" />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Bola
            bump={b}
            p={[s * 1.62, 0.15, 0.3]}
            s={[0.34, 1, 0.34]}
            rot={[0, 0, s * -2.5]}
            c="#5a9a36"
          />
          <Bola bump={b} p={[s * 2, 0.95, 0.4]} s={[0.4, 0.38, 0.34]} c="#62a63c" />
          {[-0.3, 0, 0.3].map((a) => (
            <Bola
              key={a}
              bump={b}
              p={[s * 2 + a * 0.95, 1.35 - Math.abs(a) * 0.5, 0.45]}
              s={[0.12, 0.27, 0.12]}
              rot={[0, 0, -a * 1.5]}
              c="#6fb546"
            />
          ))}
          <Bola bump={b} p={[s * 0.68, -1.8, 0.5]} s={[0.62, 0.32, 0.8]} c="#4d8a2e" />
          <Bola
            bump={b}
            p={[s * 0.75, 1.9, 0]}
            s={[0.17, 0.5, 0.17]}
            rot={[0, 0, s * -0.4]}
            c="#f3e3bd"
          />
        </group>
      ))}
      <Bola bump={b} p={[0, 0.85, 0.92]} s={[0.68, 0.68, 0.5]} c="#fff7e6" amp={0.02} />
      <Bola bump={b} p={[0.05, 0.85, 1.36]} s={[0.33, 0.35, 0.14]} c="#d8342c" amp={0.03} />
      <Bola bump={b} p={[0.06, 0.86, 1.48]} s={[0.16, 0.19, 0.08]} c="#161210" amp={0.03} />
      <Bola bump={b} p={[0.14, 1, 1.56]} s={[0.05, 0.05, 0.03]} c="#ffffff" />
      <Bola bump={b} p={[0, 1.42, 0.9]} s={[0.74, 0.2, 0.5]} c="#4d8a2e" rot={[0.2, 0, 0.12]} />
      <Bola bump={b} p={[0, -0.12, 1.14]} s={[0.78, 0.3, 0.2]} c="#571426" />
      {range(6).map((i) => (
        <mesh
          key={i}
          position={[-0.55 + i * 0.22, i % 2 ? -0.24 : 0.02, 1.34]}
          rotation={[0, 0, i % 2 ? 0 : Math.PI]}
          castShadow
        >
          <coneGeometry args={[0.1, 0.24, 9]} />
          <meshStandardMaterial color="#fff3cf" roughness={0.6} />
        </mesh>
      ))}
      {[
        [-0.95, 0.5, 0.72],
        [1.05, 0.15, 0.72],
        [-1.15, -0.45, 0.55],
        [1, 0.95, 0.55],
      ].map((q, i) => (
        <Bola
          key={i}
          bump={b}
          p={q as [number, number, number]}
          s={[0.17, 0.17, 0.12]}
          c="#8b4aa0"
        />
      ))}
    </ThreeCanvas>
  );
};
