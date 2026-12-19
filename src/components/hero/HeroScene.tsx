"use client";
import { useEffect, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import worldTopoRaw from "world-atlas/land-110m.json";
import PhoneScreen from "./PhoneScreen";

// ── World data ─────────────────────────────────────────────────────────────────
const worldTopo = worldTopoRaw as unknown as Topology;
const land = feature(worldTopo, worldTopo.objects.land);
const graticule = geoGraticule().step([30, 30])();

// ── Globe coordinate space ────────────────────────────────────────────────────
const GW = 600, GH = 580;
const CX = GW / 2, CY = GH / 2;
const GLOBE_R = 228;
const ACCENT = "#ff6a3d";

const projection = geoOrthographic()
  .scale(GLOBE_R)
  .translate([CX, CY])
  .clipAngle(90);
const pathGen = geoPath(projection);

// ── Particles ─────────────────────────────────────────────────────────────────
const PARTICLES = [
  { x: "14%", y: "22%", s: 3, dur: "9s",  delay: "0s",   dx: "22px",  dy: "-38px" },
  { x: "82%", y: "18%", s: 2, dur: "12s", delay: "2.5s", dx: "-15px", dy: "-42px" },
  { x: "22%", y: "74%", s: 4, dur: "10s", delay: "4s",   dx: "18px",  dy: "-30px" },
  { x: "72%", y: "78%", s: 2, dur: "13s", delay: "1s",   dx: "-20px", dy: "-35px" },
  { x: "48%", y: "8%",  s: 3, dur: "11s", delay: "3s",   dx: "12px",  dy: "40px"  },
  { x: "88%", y: "52%", s: 2, dur: "8s",  delay: "6s",   dx: "-18px", dy: "-28px" },
];

function Particles() {
  return (
    <>
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: p.x, top: p.y,
          width: `${p.s}px`, height: `${p.s}px`,
          borderRadius: "50%", background: ACCENT,
          opacity: 0, pointerEvents: "none", zIndex: 1,
          animation: `hero-particle-drift ${p.dur} ease-in-out ${p.delay} infinite`,
          ["--pdx" as string]: p.dx,
          ["--pdy" as string]: p.dy,
        }} />
      ))}
    </>
  );
}

// ── Premium iPhone (warm titanium, specular sweep, mouse-follow 3D tilt) ──────
// Fixed container dimensions kept so PhoneScreen flow renders identically
const FW = 248;
const FH = 515;

function PremiumIPhone() {
  const DEPTH = 14;  // phone thickness (px)
  const sideGrad = `linear-gradient(180deg,
    #7a6648 0%, #b4a083 8%, #e8d9c2 20%, #c9b595 50%, #a08c70 80%, #b4a083 92%, #7a6648 100%
  )`;
  const edgeHighlight = `linear-gradient(90deg,
    rgba(0,0,0,0.4) 0%, rgba(255,255,255,0.3) 15%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.3) 85%, rgba(0,0,0,0.4) 100%
  )`;
  return (
    <div style={{
      position: "relative",
      width: `${FW}px`,
      height: `${FH}px`,
      transformStyle: "preserve-3d",
    }}>
      {/* ── 3D SIDE FACES — real metallic edges revealed on rotation ── */}
      {/* Right side (visible when phone rotates left / ry negative) */}
      <div aria-hidden="true" style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: `${DEPTH}px`,
        height: `${FH}px`,
        transformOrigin: "left center",
        transform: `translateZ(-${DEPTH/2}px) rotateY(90deg)`,
        background: sideGrad,
        borderRadius: "0 50px 50px 0",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.15)",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: edgeHighlight,
          opacity: 0.4,
          borderRadius: "inherit",
        }} />
      </div>
      {/* Left side (visible when phone rotates right) */}
      <div aria-hidden="true" style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: `${DEPTH}px`,
        height: `${FH}px`,
        transformOrigin: "right center",
        transform: `translateZ(-${DEPTH/2}px) rotateY(-90deg)`,
        background: sideGrad,
        borderRadius: "50px 0 0 50px",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.15)",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: edgeHighlight,
          opacity: 0.4,
          borderRadius: "inherit",
        }} />
      </div>
      {/* Top edge */}
      <div aria-hidden="true" style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: `${DEPTH}px`,
        transformOrigin: "center bottom",
        transform: `translateZ(-${DEPTH/2}px) rotateX(-90deg)`,
        background: `linear-gradient(90deg,
          #7a6648 0%, #b4a083 10%, #e8d9c2 50%, #b4a083 90%, #7a6648 100%
        )`,
        borderRadius: `${DEPTH}px ${DEPTH}px 0 0`,
      }} />
      {/* Bottom edge */}
      <div aria-hidden="true" style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: `${DEPTH}px`,
        transformOrigin: "center top",
        transform: `translateZ(-${DEPTH/2}px) rotateX(90deg)`,
        background: `linear-gradient(90deg,
          #7a6648 0%, #b4a083 10%, #d4c2a3 50%, #b4a083 90%, #7a6648 100%
        )`,
        borderRadius: `0 0 ${DEPTH}px ${DEPTH}px`,
      }} />
      {/* ── Titanium frame (warm gold, matches site brand) ─ */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: 50,
        background: `linear-gradient(135deg,
          #e8d9c2 0%,
          #b4a083 12%,
          #8b7762 28%,
          #d4c2a3 42%,
          #7a6648 56%,
          #c9b595 72%,
          #a08c70 86%,
          #6b5940 100%
        )`,
        boxShadow: `
          0 60px 90px -15px rgba(0,0,0,0.6),
          0 30px 50px -10px rgba(232,71,27,0.22),
          0 0 0 1px rgba(0,0,0,0.5),
          0 0 80px rgba(255, 138, 92, 0.18)
        `,
      }} />

      {/* ── Specular sweep across titanium ─────────────── */}
      <div aria-hidden="true" style={{
        position: "absolute",
        inset: 0,
        borderRadius: 50,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 25,
      }}>
        <div style={{
          position: "absolute",
          top: 0, bottom: 0,
          width: "35%",
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.12) 55%, transparent 100%)",
          animation: "hero-phone-shimmer 8s ease-in-out infinite",
        }} />
      </div>

      {/* ── Frame top highlight (specular arc) ─────────── */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 20,
        right: 20,
        height: 2,
        borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
        background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 20%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.45) 80%, transparent 100%)",
        pointerEvents: "none",
        zIndex: 30,
      }} />

      {/* ── Frame edge highlight ──────────────────────── */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: 50,
        border: "1px solid transparent",
        background: "linear-gradient(90deg, rgba(0,0,0,0.25) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.25) 100%)",
        pointerEvents: "none",
        zIndex: 20,
      }} />

      {/* ── Inner black bezel ──────────────────────────── */}
      <div style={{
        position: "absolute",
        inset: 4,
        borderRadius: 46,
        background: "#000",
      }} />

      {/* ── Screen content area ────────────────────────── */}
      <div style={{
        position: "absolute",
        inset: 7,
        borderRadius: 43,
        overflow: "hidden",
        background: "#fafafa",
      }}>
        <PhoneScreen />

        {/* Screen glass reflection */}
        <div aria-hidden="true" style={{
          position: "absolute",
          inset: 0,
          borderRadius: 43,
          background: "linear-gradient(120deg, rgba(26,15,10,0.08) 0%, rgba(26,15,10,0.02) 30%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 55,
          animation: "screen-glass-reflect 8s cubic-bezier(0.42,0,0.58,1) infinite",
        }} />
      </div>

      {/* ── Dynamic Island ─────────────────────────────── */}
      <div style={{
        position: "absolute",
        top: 15,
        left: "50%",
        transform: "translateX(-50%)",
        width: 95,
        height: 28,
        borderRadius: 14,
        background: "#000",
        zIndex: 30,
        boxShadow: "inset 0 0 0 0.5px #222",
      }}>
        <div style={{
          position: "absolute",
          top: "50%",
          right: 7,
          transform: "translateY(-50%)",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#0a0a0a",
          boxShadow: "inset 0 0 0 1px #333",
        }}>
          <div style={{
            position: "absolute",
            inset: 2,
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, #1a1a1a 0%, #050505 70%)",
          }} />
          <div style={{
            position: "absolute",
            top: 1.5,
            left: 1.5,
            width: 2,
            height: 2,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.22)",
          }} />
        </div>
      </div>

      {/* ── Side buttons (warm titanium to match frame) ── */}
      {/* Action button */}
      <div style={{
        position: "absolute",
        left: -2.5,
        top: 95,
        width: 3,
        height: 28,
        borderRadius: "1.5px 0 0 1.5px",
        background: "linear-gradient(90deg, #7a6648 0%, #c9b595 60%, #e8d9c2 100%)",
        boxShadow: "0 0.5px 0 rgba(26,15,10,0.3) inset, 0 -0.5px 0 rgba(0,0,0,0.5) inset",
        zIndex: 5,
      }} />

      {/* Volume up */}
      <div style={{
        position: "absolute",
        left: -2.5,
        top: 135,
        width: 3,
        height: 48,
        borderRadius: "1.5px 0 0 1.5px",
        background: "linear-gradient(90deg, #7a6648 0%, #c9b595 60%, #e8d9c2 100%)",
        boxShadow: "0 0.5px 0 rgba(26,15,10,0.3) inset, 0 -0.5px 0 rgba(0,0,0,0.5) inset",
        zIndex: 5,
      }} />

      {/* Volume down */}
      <div style={{
        position: "absolute",
        left: -2.5,
        top: 190,
        width: 3,
        height: 48,
        borderRadius: "1.5px 0 0 1.5px",
        background: "linear-gradient(90deg, #7a6648 0%, #c9b595 60%, #e8d9c2 100%)",
        boxShadow: "0 0.5px 0 rgba(26,15,10,0.3) inset, 0 -0.5px 0 rgba(0,0,0,0.5) inset",
        zIndex: 5,
      }} />

      {/* ── Right: Power/Sleep button ────────────────── */}
      <div style={{
        position: "absolute",
        right: -2.5,
        top: 135,
        width: 3,
        height: 72,
        borderRadius: "0 1.5px 1.5px 0",
        background: "linear-gradient(270deg, #7a6648 0%, #c9b595 60%, #e8d9c2 100%)",
        boxShadow: "0 0.5px 0 rgba(26,15,10,0.3) inset, 0 -0.5px 0 rgba(0,0,0,0.5) inset",
        zIndex: 5,
      }} />
    </div>
  );
}

// ── HeroScene ─────────────────────────────────────────────────────────────────
export default function HeroScene() {
  const [t, setT] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef   = useRef<number>(0);

  // Mouse-follow 3D tilt on the phone
  const sceneRef = useRef<HTMLDivElement>(null);
  const [mouseTilt, setMouseTilt] = useState<{ rx: number; ry: number } | null>(null);

  useEffect(() => {
    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      setT(ts - startRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      const limit = 30;
      setMouseTilt({
        rx: Math.max(-limit, Math.min(limit, -dy * 30)),
        ry: Math.max(-limit, Math.min(limit, dx * 45)),
      });
    };
    const handleLeave = () => setMouseTilt(null);
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  projection.rotate([(t / 90000) * 360, -15, 0]);
  const landPath = pathGen(land) ?? "";
  const gridPath = pathGen(graticule) ?? "";
  const ringPath = pathGen({ type: "Sphere" } as Parameters<typeof pathGen>[0]) ?? "";

  return (
    <div
      ref={sceneRef}
      className="hero-scene"
      style={{ position: "relative", width: "100%", height: "100%", minHeight: "530px", perspective: "1400px" }}
    >
      {/* Local keyframes */}
      <style jsx global>{`
        @keyframes hero-phone-shimmer {
          0%   { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(380%)  skewX(-18deg); }
        }
        @keyframes hero-phone-float {
          0%, 100% { transform: translate(-50%, calc(-50% + var(--phone-y, -30px))) rotateY(-28deg) rotateZ(-2deg) rotateX(3deg); }
          20%      { transform: translate(-50%, calc(-50% + var(--phone-y, -32px))) rotateY(-14deg) rotateZ(-1deg) rotateX(1deg); }
          50%      { transform: translate(-50%, calc(-50% + var(--phone-y, -36px))) rotateY(28deg)  rotateZ(2deg)  rotateX(-3deg); }
          80%      { transform: translate(-50%, calc(-50% + var(--phone-y, -32px))) rotateY(14deg)  rotateZ(1deg)  rotateX(-1deg); }
        }
        @keyframes hero-aurora-1 {
          0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
          50%      { opacity: 0.9; transform: translate(-50%, -50%) scale(1.12); }
        }
        @keyframes hero-aurora-2 {
          0%, 100% { opacity: 0.4; transform: translate(-20%, 20%) scale(1); }
          50%      { opacity: 0.75; transform: translate(-20%, 20%) scale(1.08); }
        }
      `}</style>

      <Particles />

      {/* Aurora glow behind the phone */}
      <div aria-hidden="true" style={{
        position: "absolute",
        left: "50%", top: "50%",
        width: 460, height: 460,
        background: "radial-gradient(circle, rgba(255,138,92,0.35) 0%, rgba(232,71,27,0.18) 30%, rgba(26,15,10,0) 65%)",
        filter: "blur(40px)",
        pointerEvents: "none",
        zIndex: 3,
        animation: "hero-aurora-1 7s ease-in-out infinite",
      }} />
      <div aria-hidden="true" style={{
        position: "absolute",
        left: "50%", top: "50%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(255,106,61,0.4) 0%, rgba(255,106,61,0) 65%)",
        filter: "blur(50px)",
        pointerEvents: "none",
        zIndex: 3,
        animation: "hero-aurora-2 9s ease-in-out infinite 2s",
      }} />

      {/* Globe */}
      <svg
        viewBox={`0 0 ${GW} ${GH}`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hGlobeAtmo" cx="50%" cy="50%" r="50%">
            <stop offset="72%"  stopColor={ACCENT} stopOpacity="0" />
            <stop offset="100%" stopColor={ACCENT} stopOpacity="0.13" />
          </radialGradient>
          <radialGradient id="hBgGlow" cx="55%" cy="50%" r="55%">
            <stop offset="0%"   stopColor={ACCENT} stopOpacity="0.08" />
            <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx={CX} cy={CY} rx="310" ry="260" fill="url(#hBgGlow)" />
        <circle  cx={CX} cy={CY} r={GLOBE_R + 20}  fill="url(#hGlobeAtmo)" />
        <path d={ringPath} fill="none" stroke={ACCENT} strokeWidth="1.2" opacity="0.28" />
        <path d={gridPath} fill="none" stroke={ACCENT} strokeWidth="0.75" strokeDasharray="3 6" opacity="0.13" />
        <path d={landPath} fill="none" stroke={ACCENT} strokeWidth="1.1" opacity="0.34" strokeLinejoin="round" />
      </svg>

      {/* iPhone — centered, with 3D tilt (mouse follow when hovering, otherwise slow float) */}
      <div style={{
        position: "absolute",
        left: "50%", top: "50%",
        transform: mouseTilt
          ? `translate(-50%, calc(-50% + var(--phone-y, -30px))) rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`
          : "translate(-50%, calc(-50% + var(--phone-y, -30px)))",
        transformStyle: "preserve-3d",
        transition: mouseTilt ? "transform 200ms ease-out" : "transform 600ms ease-out",
        animation: mouseTilt ? undefined : "hero-phone-float 8s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        zIndex: 10,
      }} className="hero-phone-wrap">
        {/* Ground shadow */}
        <div aria-hidden="true" style={{
          position: "absolute",
          bottom: -20, left: "calc(50% - 80px)",
          width: 160, height: 38,
          background: "rgba(0,0,0,0.5)",
          borderRadius: "50%",
          filter: "blur(20px)",
          animation: "iphone-shadow-float 10s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: -1,
        }} />

        <div className="hero-phone-frame">
          <PremiumIPhone />
        </div>
      </div>
    </div>
  );
}
