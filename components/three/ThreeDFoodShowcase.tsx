"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Group } from "three";

const labels = ["Tacos", "Rice & beans", "Beans", "Salsa", "Agua fresca"] as const;

function makeCardTexture(opts: { a: string; b: string; title: string; icon: string }) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, opts.a);
  grad.addColorStop(1, opts.b);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Soft vignette
  const vignette = ctx.createRadialGradient(size * 0.4, size * 0.35, size * 0.1, size * 0.5, size * 0.55, size * 0.75);
  vignette.addColorStop(0, "rgba(255,255,255,0.30)");
  vignette.addColorStop(1, "rgba(0,0,0,0.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);

  // Inner border
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  // Icon
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.font = "bold 96px system-ui, -apple-system, Segoe UI, Arial";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(opts.icon, 44, 44);

  // Title
  ctx.fillStyle = "rgba(18,10,7,0.92)";
  ctx.font = "700 44px system-ui, -apple-system, Segoe UI, Arial";
  ctx.fillText(opts.title, 44, 170);

  // Subtitle chip
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  roundRect(ctx, 44, 240, 230, 56, 28);
  ctx.fill();
  ctx.fillStyle = "rgba(18,10,7,0.82)";
  ctx.font = "700 22px system-ui, -apple-system, Segoe UI, Arial";
  ctx.fillText("Fresh • Warm", 66, 258);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function FoodTiles() {
  const textures = useMemo(() => {
    // No network fetches — avoids runtime texture load failures.
    return [
      makeCardTexture({ a: "#9b1c1c", b: "#e8c547", title: "Tacos", icon: "🌮" }),
      makeCardTexture({ a: "#c45c26", b: "#faf6ef", title: "Rice & Beans", icon: "🍚" }),
      makeCardTexture({ a: "#2d6a4f", b: "#faf6ef", title: "Beans", icon: "🫘" }),
      makeCardTexture({ a: "#9b1c1c", b: "#2d6a4f", title: "Salsa", icon: "🥣" }),
      makeCardTexture({ a: "#e8c547", b: "#c45c26", title: "Agua Fresca", icon: "🥤" }),
    ].filter(Boolean) as THREE.Texture[];
  }, []);

  const positions: [number, number, number][] = [
    [-1.9, 0.55, 0.2],
    [-0.95, -0.35, 0.45],
    [0, 0.65, -0.15],
    [1.05, -0.25, 0.35],
    [1.95, 0.45, 0.1],
  ];

  return (
    <>
      {textures.map((tex, i) => (
        <Float
          key={i}
          speed={1.5 + i * 0.05}
          rotationIntensity={0.32}
          floatIntensity={0.55}
        >
          <group position={positions[i]}>
            <mesh castShadow>
              <planeGeometry args={[1.28, 1.28]} />
              <meshStandardMaterial map={tex} roughness={0.32} metalness={0.1} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <planeGeometry args={[1.34, 1.34]} />
              <meshBasicMaterial color="#2a1810" transparent opacity={0.35} />
            </mesh>
          </group>
        </Float>
      ))}
    </>
  );
}

function SlowOrbit({ children }: { children: React.ReactNode }) {
  const g = useRef<Group>(null);
  useFrame((_, delta) => {
    if (g.current) g.current.rotation.y += delta * 0.07;
  });
  return <group ref={g}>{children}</group>;
}

/** Floating textured tiles — tacos, rice/beans, beans, salsa, drink */
export function ThreeDFoodShowcase() {
  return (
    <div className="relative h-[min(52vh,460px)] w-full max-w-xl md:h-[480px]">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 40 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        className="!touch-pan-y"
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.65} />
        <spotLight
          position={[4, 8, 5]}
          angle={0.55}
          penumbra={0.85}
          intensity={1.15}
          castShadow
        />
        <directionalLight position={[-4, 4, 2]} intensity={0.55} />
        <SlowOrbit>
          <FoodTiles />
        </SlowOrbit>
      </Canvas>
      <ul className="pointer-events-none absolute bottom-3 left-1/2 flex w-[92%] -translate-x-1/2 flex-wrap justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5c3d2e]/90">
        {labels.map((l) => (
          <li
            key={l}
            className="rounded-full border border-[#9b1c1c]/15 bg-[#fff9f0]/90 px-2 py-1 shadow-sm backdrop-blur"
          >
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}
