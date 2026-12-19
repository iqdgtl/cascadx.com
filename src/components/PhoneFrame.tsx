"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * PhoneFrame — a realistic iPhone-style frame.
 * Features: titanium gradient bezel, Dynamic Island, side buttons, 3D tilt
 * animation, aurora glow backdrop, floor reflection.
 *
 * Children render inside the screen, clipped to the rounded screen area.
 * Default screen is black — pass bgClassName or style via screenClassName to
 * change.
 */

type PhoneFrameProps = {
  children: ReactNode;
  /** px width of the outer frame (bezel-to-bezel). Height is derived. */
  width?: number;
  /** Rotate / sway slowly in 3D. Default true. */
  tilt?: boolean;
  /** Show the aurora glow backdrop behind the phone. Default true. */
  glow?: boolean;
  /** Show the animated gradient top bar. Default true. */
  gradientBar?: boolean;
  /** Tailwind classes applied to the screen (<div> under Dynamic Island). */
  screenClassName?: string;
  /** Tailwind classes applied to the outer wrapper (spacing/sizing). */
  className?: string;
  /** Time label in the status bar. Default "9:41". */
  time?: string;
  /** Hide the Dynamic Island if children handle their own top area. */
  hideIsland?: boolean;
  /** Hide status bar time/battery if children provide their own. */
  hideStatusBar?: boolean;
};

export default function PhoneFrame({
  children,
  width = 300,
  tilt = true,
  glow = true,
  gradientBar = true,
  screenClassName = "bg-[#0a0c0b]",
  className = "",
  time = "9:41",
  hideIsland = false,
  hideStatusBar = false,
}: PhoneFrameProps) {
  const ratio = 2.17; // iPhone 15 Pro-ish aspect ratio
  const height = Math.round(width * ratio);

  // Mouse-based 3D tilt (optional, feels really nice)
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mouseTilt, setMouseTilt] = useState<{ rx: number; ry: number } | null>(null);

  useEffect(() => {
    if (!tilt) return;
    const el = wrapRef.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      const limit = 22;
      setMouseTilt({
        rx: Math.max(-limit, Math.min(limit, -dy * 24)),
        ry: Math.max(-limit, Math.min(limit, dx * 32)),
      });
    };
    const handleLeave = () => setMouseTilt(null);

    const container = el.closest("section") || el.parentElement;
    container?.addEventListener("mousemove", handleMove);
    container?.addEventListener("mouseleave", handleLeave);
    return () => {
      container?.removeEventListener("mousemove", handleMove);
      container?.removeEventListener("mouseleave", handleLeave);
    };
  }, [tilt]);

  return (
    <div
      ref={wrapRef}
      className={`relative mx-auto ${className}`}
      style={{ width, perspective: "1400px" }}
    >
      {/* Global phone keyframes (scoped per-instance by unique name OK since all share) */}
      <style jsx global>{`
        @keyframes phone-float {
          0%, 100% { transform: rotateY(-20deg) rotateZ(-1.5deg) rotateX(2deg)  translateY(0); }
          25%      { transform: rotateY(-5deg)  rotateZ(0deg)    rotateX(0deg)  translateY(-6px); }
          50%      { transform: rotateY(20deg)  rotateZ(1.5deg)  rotateX(-2deg) translateY(-10px); }
          75%      { transform: rotateY(5deg)   rotateZ(0deg)    rotateX(0deg)  translateY(-6px); }
        }
        @keyframes phone-aurora {
          0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
          50%      { opacity: 0.95; transform: translate(-50%, -50%) scale(1.1); }
        }
        @keyframes phone-gradient {
          0%, 100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        @keyframes phone-shimmer {
          0%   { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(220%)  skewX(-18deg); }
        }
      `}</style>

      {/* Aurora glow backdrop */}
      {glow && (
        <>
          <div
            aria-hidden
            className="absolute rounded-full pointer-events-none"
            style={{
              left: "50%",
              top: "50%",
              width: width * 1.9,
              height: width * 1.9,
              background:
                "radial-gradient(circle, rgba(255,138,92,0.35) 0%, rgba(232,71,27,0.18) 30%, rgba(26,15,10,0) 65%)",
              filter: "blur(32px)",
              animation: "phone-aurora 7s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute rounded-full pointer-events-none"
            style={{
              left: "30%",
              top: "70%",
              width: width * 1.1,
              height: width * 1.1,
              background:
                "radial-gradient(circle, rgba(255,106,61,0.4) 0%, rgba(255,106,61,0) 65%)",
              filter: "blur(40px)",
              animation: "phone-aurora 9s ease-in-out infinite 2s",
            }}
          />
        </>
      )}

      {/* The phone itself (tilted & floating) */}
      <div
        className="relative"
        style={{
          width,
          height,
          transformStyle: "preserve-3d",
          animation: tilt && !mouseTilt ? "phone-float 10s ease-in-out infinite" : undefined,
          transform: mouseTilt
            ? `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`
            : undefined,
          transition: mouseTilt ? "transform 200ms ease-out" : "transform 500ms ease-out",
        }}
      >
        {/* OUTER BEZEL — titanium metallic */}
        <div
          className="absolute inset-0 rounded-[52px]"
          style={{
            background:
              // Conic-ish feel with multiple linear stops to simulate brushed titanium with warm highlights
              "linear-gradient(135deg, #e8d9c2 0%, #b4a083 12%, #8b7762 28%, #d4c2a3 42%, #7a6648 56%, #c9b595 72%, #a08c70 86%, #6b5940 100%)",
            boxShadow:
              "0 50px 100px -20px rgba(0,0,0,0.55), 0 30px 60px -15px rgba(232,71,27,0.25), inset 0 0 0 1px rgba(255,255,255,0.12)",
          }}
        >
          {/* Bezel specular sweep */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-[52px] overflow-hidden pointer-events-none"
          >
            <div
              className="absolute top-0 bottom-0 w-1/3"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.1) 55%, transparent 100%)",
                animation: "phone-shimmer 8s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* INNER BODY — black inner bezel (the frame-to-screen gap) */}
        <div
          className="absolute rounded-[48px] bg-black"
          style={{ inset: 4 }}
        >
          {/* SCREEN */}
          <div
            className={`absolute rounded-[44px] overflow-hidden ${screenClassName}`}
            style={{ inset: 4 }}
          >
            {/* Animated gradient top bar (very thin, inside the screen) */}
            {gradientBar && (
              <div
                aria-hidden
                className="absolute top-0 left-0 right-0 pointer-events-none z-30"
                style={{
                  height: 2,
                  background:
                    "linear-gradient(90deg, #ff6a3d, #ffb089, #ff6a3d, #e8471b, #ff8a5c, #ff6a3d)",
                  backgroundSize: "300% 100%",
                  animation: "phone-gradient 6s linear infinite",
                  opacity: 0.85,
                }}
              />
            )}

            {/* Dynamic Island */}
            {!hideIsland && (
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 z-20"
                style={{
                  top: 12,
                  width: 110,
                  height: 32,
                  borderRadius: 999,
                  background: "#000",
                  boxShadow:
                    "inset 0 -1px 0 rgba(255,255,255,0.04), 0 0 0 1px rgba(255,255,255,0.03)",
                }}
              >
                {/* Camera lens */}
                <div
                  className="absolute rounded-full"
                  style={{
                    right: 10,
                    top: 8,
                    width: 16,
                    height: 16,
                    background:
                      "radial-gradient(circle at 35% 35%, #2a2d33 0%, #0b0d12 55%, #000 100%)",
                    boxShadow:
                      "inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 0 4px rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    className="absolute rounded-full"
                    style={{
                      left: 3,
                      top: 3,
                      width: 5,
                      height: 5,
                      background:
                        "radial-gradient(circle, rgba(94,170,255,0.9) 0%, rgba(20,60,120,0.4) 60%, transparent 100%)",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Status bar (time + icons) */}
            {!hideStatusBar && (
              <div
                className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 pt-3 pointer-events-none"
                style={{ height: 44 }}
              >
                <div className="font-display font-[600] text-[13px] text-white tabular-nums">
                  {time}
                </div>
                <div className="flex items-center gap-1 text-white">
                  {/* Signal */}
                  <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
                    <rect x="0" y="7" width="2.5" height="3" rx="0.5" />
                    <rect x="3.5" y="5" width="2.5" height="5" rx="0.5" />
                    <rect x="7" y="2.5" width="2.5" height="7.5" rx="0.5" />
                    <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" />
                  </svg>
                  {/* 5G */}
                  <span className="text-[10px] font-semibold tracking-tight">5G</span>
                  {/* Battery */}
                  <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
                    <rect x="0.5" y="0.5" width="20" height="10" rx="2.5" stroke="currentColor" strokeOpacity="0.5" />
                    <rect x="2" y="2" width="17" height="7" rx="1.3" fill="currentColor" />
                    <rect x="21" y="3.5" width="1.6" height="4" rx="0.5" fill="currentColor" fillOpacity="0.5" />
                  </svg>
                </div>
              </div>
            )}

            {/* Screen content area */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                paddingTop: !hideStatusBar || !hideIsland ? 54 : 0,
              }}
            >
              {children}
            </div>
          </div>
        </div>

        {/* Side buttons */}
        {/* Left: silence toggle + volume buttons */}
        <span aria-hidden className="absolute rounded-l-md" style={{ left: -2, top: 110, width: 3, height: 28, background: "linear-gradient(90deg, #7a6648, #c9b595)" }} />
        <span aria-hidden className="absolute rounded-l-md" style={{ left: -2, top: 170, width: 3, height: 50, background: "linear-gradient(90deg, #7a6648, #c9b595)" }} />
        <span aria-hidden className="absolute rounded-l-md" style={{ left: -2, top: 232, width: 3, height: 50, background: "linear-gradient(90deg, #7a6648, #c9b595)" }} />
        {/* Right: power button */}
        <span aria-hidden className="absolute rounded-r-md" style={{ right: -2, top: 190, width: 3, height: 70, background: "linear-gradient(270deg, #7a6648, #c9b595)" }} />
      </div>

      {/* Floor reflection */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          bottom: -24,
          width: width * 0.9,
          height: 20,
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(6px)",
        }}
      />
    </div>
  );
}
