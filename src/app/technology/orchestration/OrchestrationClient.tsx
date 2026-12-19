"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PhoneFrame from "@/components/PhoneFrame";

/* ─────────── ICONS ─────────── */
const ArrowRight = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
const GlobeIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="20"/><path d="M4 24h40M24 4c6 5 10 12 10 20s-4 15-10 20c-6-5-10-12-10-20S18 9 24 4z"/></svg>);
const PlugIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 6v10M32 6v10M10 22h28v8a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z"/><path d="M24 40v4"/></svg>);
const RouteIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="10" r="4"/><circle cx="40" cy="38" r="4"/><path d="M12 10h16a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8H20a8 8 0 0 0-8 8v-2"/></svg>);
const ShieldCheckIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 8 10v10c0 10 6 17 16 20 10-3 16-10 16-20V10z"/><path d="m17 24 5 5 9-9"/></svg>);
const DashboardIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="18" height="18" rx="2"/><rect x="26" y="4" width="18" height="12" rx="2"/><rect x="4" y="26" width="18" height="18" rx="2"/><rect x="26" y="20" width="18" height="24" rx="2"/></svg>);
const TrendIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 36l12-12 8 8 20-20M28 12h16v16"/></svg>);
const CoinIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="18"/><path d="M24 14v20M30 20c0-3-3-5-6-5s-6 2-6 5 3 4 6 4 6 1 6 4-3 5-6 5-6-2-6-5"/></svg>);
const RocketIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4c8 8 12 16 12 24l-6 6h-12l-6-6c0-8 4-16 12-24z"/><path d="M16 32c-4 0-8 2-10 8 6-2 10 0 10 0M32 32c4 0 8 2 10 8-6-2-10 0-10 0M20 24a4 4 0 1 1 8 0 4 4 0 0 1-8 0z"/></svg>);
const ScaleIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4v40M8 8h32M4 24l8-16 8 16M28 24l8-16 8 16M4 24a8 8 0 0 0 16 0M28 24a8 8 0 0 0 16 0"/></svg>);
const SparkleIcon = () => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 0l2.4 7.2L22 10l-7.6 2.8L12 20l-2.4-7.2L2 10l7.6-2.8z"/></svg>);

/* ─────────── HOOKS ─────────── */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.unobserve(el); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useCountUp(target: number, visible: boolean, duration = 1500) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, visible, duration]);
  return val;
}

/* ─────────── BACKGROUNDS ─────────── */
function FloatingOrbs() {
  const orbs = [
    { s: 8, l: "10%", t: "20%", c: "#ff6a3d", d: "0s", du: "14s" },
    { s: 6, l: "85%", t: "15%", c: "#ff8a5c", d: "3s", du: "18s" },
    { s: 10, l: "75%", t: "70%", c: "#e8471b", d: "1s", du: "16s" },
    { s: 5, l: "20%", t: "80%", c: "#ffb089", d: "5s", du: "20s" },
    { s: 7, l: "50%", t: "40%", c: "#ff6a3d", d: "2s", du: "17s" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((o, i) => (
        <div key={i} className="absolute rounded-full"
          style={{ width: o.s, height: o.s, left: o.l, top: o.t, background: o.c, opacity: 0.4, filter: `blur(${o.s/4}px)`, boxShadow: `0 0 ${o.s*3}px ${o.c}`,
            animation: `orc-floatOrb ${o.du} ease-in-out ${o.d} infinite` }} />
      ))}
    </div>
  );
}

function Blobs() {
  return (
    <>
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.22) 0%, rgba(255,106,61,0) 70%)", filter: "blur(80px)", animation: "orc-blob 20s ease-in-out infinite"}} />
      <div className="absolute bottom-[-200px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,138,92,0.18) 0%, rgba(255,138,92,0) 70%)", filter: "blur(100px)", animation: "orc-blob2 25s ease-in-out infinite"}} />
      <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(232,71,27,0.12) 0%, rgba(232,71,27,0) 70%)", filter: "blur(90px)", animation: "orc-blob3 22s ease-in-out infinite"}} />
    </>
  );
}

/* ─────────── HERO VISUAL: Acquirer network ─────────── */
function NetworkOrb() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const ACQ = [
    { name: "Stripe", angle: 0 },
    { name: "Adyen", angle: 36 },
    { name: "Worldpay", angle: 72 },
    { name: "Xendit", angle: 108 },
    { name: "Omise", angle: 144 },
    { name: "PayMongo", angle: 180 },
    { name: "Paymentwall", angle: 216 },
    { name: "GCash", angle: 252 },
    { name: "PromptPay", angle: 288 },
    { name: "Payrix", angle: 324 },
  ];
  const R = 140;

  return (
    <div ref={ref} className="relative w-full max-w-[460px] aspect-square mx-auto"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.9)", transition: "opacity 900ms ease-out, transform 900ms ease-out" }}>
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,106,61,0.25), transparent 65%)", filter: "blur(40px)", animation: "orc-pulse 4s ease-in-out infinite" }} />

      {/* Orbit rings */}
      <svg className="absolute inset-0 w-full h-full" viewBox="-200 -200 400 400">
        <circle cx="0" cy="0" r={R} fill="none" stroke="rgba(255,106,61,0.18)" strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="0" cy="0" r={R - 40} fill="none" stroke="rgba(255,106,61,0.12)" strokeWidth="1" strokeDasharray="2 4" />

        {/* Animated connections */}
        {ACQ.map((a, i) => {
          const rad = (a.angle * Math.PI) / 180;
          const x = Math.cos(rad) * R;
          const y = Math.sin(rad) * R;
          return (
            <line key={i} x1="0" y1="0" x2={x} y2={y}
              stroke="url(#orcLineGrad)"
              strokeWidth="1"
              style={{ animation: `orc-lineGlow 3s ease-in-out ${i * 0.3}s infinite` }}
            />
          );
        })}
        <defs>
          <linearGradient id="orcLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff6a3d" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff6a3d" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Acquirer nodes */}
      {ACQ.map((a, i) => {
        const rad = (a.angle * Math.PI) / 180;
        const x = 50 + (Math.cos(rad) * R / 400) * 100;
        const y = 50 + (Math.sin(rad) * R / 400) * 100;
        return (
          <div key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-surface-el border border-line shadow-sm"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animation: `orc-nodePulse 3s ease-in-out ${i * 0.2}s infinite`,
            }}
          >
            <span className="text-[10px] font-display font-[700] text-ink whitespace-nowrap">{a.name}</span>
          </div>
        );
      })}

      {/* Center hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl blur-xl opacity-70" style={{ background: "linear-gradient(135deg, #ff8a5c, #e8471b)", animation: "orc-pulse 2.5s ease-in-out infinite" }} />
          <div className="relative w-[88px] h-[88px] rounded-2xl flex flex-col items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #ff8a5c, #e8471b)", boxShadow: "0 20px 40px -10px rgba(232,71,27,0.5)" }}
          >
            <SparkleIcon />
            <div className="font-display font-[800] text-[11px] mt-1 tracking-wide">CascadX</div>
            <div className="text-[8px] uppercase tracking-[0.1em] opacity-80">1 API</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── CASCADE MINI MOCK ─────────── */
function CascadeMini() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1300),
      setTimeout(() => setStep(3), 2200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  const rows = [
    { name: "Stripe", status: "declined", color: "#ef4444", icon: "✕" },
    { name: "Adyen", status: "declined", color: "#ef4444", icon: "✕" },
    { name: "Paymentwall", status: "approved", color: "#4ade80", icon: "✓" },
  ];

  return (
    <div ref={ref} className="relative max-w-[460px] mx-auto"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 800ms ease-out, transform 800ms ease-out" }}>
      <div className="relative rounded-2xl bg-[#0a0c0b] border border-line p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] overflow-hidden">
        {/* Glow */}
        <div className="absolute top-[-30px] right-[-30px] w-[180px] h-[180px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.3), transparent 70%)", filter: "blur(40px)"}} />

        {/* Header */}
        <div className="relative flex items-center justify-between mb-4">
          <div className="text-[10px] uppercase tracking-[0.1em] text-white/50 font-display font-[600]">Transaction · ฿2,490</div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "orc-pulse 1.6s ease-in-out infinite"}} />
            <span className="text-[9px] font-[600] text-[#4ade80] tracking-wide">LIVE</span>
          </div>
        </div>

        {/* Rows */}
        <div className="relative space-y-2">
          {rows.map((r, i) => (
            <div key={i}
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-500 ${i < step ? "opacity-100" : "opacity-20"}`}
              style={{
                borderColor: i < step ? (r.status === "approved" ? "rgba(74,222,128,0.4)" : "rgba(239,68,68,0.3)") : "rgba(255,255,255,0.05)",
                background: i < step && r.status === "approved" ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.02)",
                transform: i < step ? "translateX(0)" : "translateX(-10px)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-[14px] font-bold text-white" style={{ background: i < step ? r.color : "rgba(255,255,255,0.1)" }}>{i < step ? r.icon : "·"}</span>
                <div>
                  <div className="font-display font-[700] text-[13px] text-white">{r.name}</div>
                  <div className="text-[10px] text-white/50">{i === 0 ? "38ms" : i === 1 ? "44ms" : "52ms"}</div>
                </div>
              </div>
              <div className="font-display font-[700] text-[12px]" style={{color: i < step ? r.color : "rgba(255,255,255,0.3)"}}>{i < step ? r.status.toUpperCase() : "waiting"}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {step >= 3 && (
          <div className="relative mt-4 pt-4 border-t border-white/10 text-center" style={{animation: "orc-fadeIn 500ms ease-out"}}>
            <div className="text-[11px] text-white/60">Recovered in <span className="font-display font-[800] text-[#4ade80]">134ms</span> after 2 declines</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────── FAILOVER TIMELINE ─────────── */
function FailoverTimeline() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="relative max-w-[480px] mx-auto"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 800ms ease-out, transform 800ms ease-out" }}>
      <div className="relative rounded-2xl bg-surface-el border border-line p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.15)]">
        <div className="text-[10px] uppercase tracking-[0.1em] text-ink-muted mb-4 font-display font-[600]">Last 60 minutes · Approval rate</div>

        {/* Chart */}
        <svg viewBox="0 0 400 140" className="w-full h-auto mb-4">
          {/* Grid */}
          <g stroke="rgba(26,15,10,0.08)" strokeWidth="1">
            <line x1="0" y1="35" x2="400" y2="35" />
            <line x1="0" y1="70" x2="400" y2="70" />
            <line x1="0" y1="105" x2="400" y2="105" />
          </g>

          {/* Pre-incident smooth line */}
          <path d="M 0 40 Q 50 42 100 38 T 180 36" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" />

          {/* Drop zone */}
          <path d="M 180 36 Q 200 50 220 85 L 240 100" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={visible ? "0" : "100"} style={{animation: visible ? "orc-drawLine 1s ease-out 0.5s both" : undefined}} />

          {/* Recovery */}
          <path d="M 240 100 Q 260 80 290 50 T 400 35" fill="none" stroke="#ff6a3d" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={visible ? "0" : "200"} style={{animation: visible ? "orc-drawLine 1.2s ease-out 1.3s both" : undefined}} />

          {/* Failover marker */}
          <g style={{animation: visible ? "orc-fadeIn 500ms ease-out 2.3s both" : undefined, opacity: 0}}>
            <line x1="245" y1="20" x2="245" y2="120" stroke="#ff6a3d" strokeWidth="1" strokeDasharray="3 3" />
            <rect x="200" y="6" width="90" height="18" rx="4" fill="#ff6a3d" />
            <text x="245" y="18" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">FAILOVER</text>
          </g>
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-[11px]">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#4ade80]"/><span className="text-ink-soft">Stripe primary (93%)</span></div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#ef4444]"/><span className="text-ink-soft">Outage (41%)</span></div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent"/><span className="text-ink-soft">Rerouted (91%)</span></div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── DASHBOARD MINI (inside PhoneFrame) ─────────── */
function DashboardMini() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const vol = useCountUp(1247893, visible);
  const auth = useCountUp(871, visible);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 800ms ease-out, transform 800ms ease-out" }}>
      <PhoneFrame width={320} screenClassName="bg-[#05070a]">
        {/* App header */}
        <div className="px-4 pt-1 pb-3 border-b border-white/5 flex items-center justify-between">
          <div>
            <div className="font-display font-[700] text-[13px] text-white leading-tight">Dashboard</div>
            <div className="text-[9.5px] text-white/50">Today · live</div>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "orc-pulse 1.6s ease-in-out infinite"}} />
            <span className="text-[9px] font-[600] text-[#4ade80] tracking-wide">LIVE</span>
          </div>
        </div>

        <div className="px-3.5 py-3 space-y-3">
          {/* Stat tiles */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { v: `฿${(vol/1000).toFixed(0)}k`, l: "Volume", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)" },
              { v: `${(auth/10).toFixed(1)}%`, l: "Approval", grad: "linear-gradient(135deg, #ff6a3d, #ffb089)" },
              { v: "38ms", l: "Latency", grad: "linear-gradient(135deg, #e8471b, #ff8a5c)" },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 rounded-lg p-2 border border-white/10">
                <div className="text-[8px] uppercase tracking-[0.08em] text-white/50 mb-0.5">{s.l}</div>
                <div className="font-display font-[800] text-[14px] leading-none" style={{background: s.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>{s.v}</div>
              </div>
            ))}
          </div>

          {/* Acquirers */}
          <div className="bg-white/5 rounded-lg p-2.5 border border-white/10">
            <div className="text-[9px] uppercase tracking-[0.08em] text-white/50 mb-2">By acquirer · 24h</div>
            <div className="space-y-1.5">
              {[
                { name: "Stripe", w: 72, color: "#ff6a3d" },
                { name: "Adyen", w: 58, color: "#ff8a5c" },
                { name: "Xendit", w: 44, color: "#ffb089" },
                { name: "Paymentwall", w: 36, color: "#e8471b" },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="text-[9px] text-white/70 w-16 shrink-0">{r.name}</div>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{width: visible ? `${r.w}%` : "0%", background: r.color, transition: `width 900ms ease-out ${i * 120}ms`}} />
                  </div>
                  <div className="text-[9px] text-white/50 font-display font-[700] w-6 text-right">{r.w}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Reconciliation chip */}
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#4ade80]/10 border border-[#4ade80]/25">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "orc-pulse 1.6s ease-in-out infinite"}} />
              <span className="text-[10px] text-white font-display font-[600]">All reconciled</span>
            </div>
            <span className="text-[9px] text-white/50">2 min</span>
          </div>

          {/* Mini sparkline */}
          <div className="bg-white/5 rounded-lg p-2.5 border border-white/10">
            <div className="flex items-center justify-between mb-1.5">
              <div className="text-[9px] uppercase tracking-[0.08em] text-white/50">Approvals · 60m</div>
              <div className="text-[10px] font-display font-[700]" style={{background: "linear-gradient(90deg, #ff8a5c, #e8471b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>↑ 2.4%</div>
            </div>
            <svg viewBox="0 0 240 48" className="w-full h-auto">
              <defs>
                <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ff6a3d" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#ff6a3d" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 30 Q 30 22 50 24 T 100 20 T 150 14 T 200 18 T 240 10 L 240 48 L 0 48 Z" fill="url(#sparkFill)" />
              <path d="M0 30 Q 30 22 50 24 T 100 20 T 150 14 T 200 18 T 240 10" fill="none" stroke="#ff6a3d" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

/* ─────────── BENEFITS GRID ─────────── */
type Benefit = { icon: React.ReactNode; title: string; body: string; grad: string; glow: string };
const benefits: Benefit[] = [
  { icon: <RocketIcon />, title: "Expand faster", body: "One wire into CascadX unlocks every market we touch. No new integrations per region.", grad: "linear-gradient(135deg, #ffb089, #ff8a5c)", glow: "rgba(255,138,92,0.35)" },
  { icon: <GlobeIcon />, title: "Go borderless", body: "Local methods in every APAC market, plus EU and LATAM coverage. Your customers pay how they want.", grad: "linear-gradient(135deg, #ff8a5c, #ff6a3d)", glow: "rgba(255,106,61,0.35)" },
  { icon: <CoinIcon />, title: "Cut costs", body: "Route by interchange, scheme fees, or acquirer SLAs. Shave basis points off every transaction.", grad: "linear-gradient(135deg, #ff6a3d, #e8471b)", glow: "rgba(232,71,27,0.4)" },
  { icon: <TrendIcon />, title: "Boost conversions", body: "+17% average recovery on declines. Fewer abandoned carts, more approved transactions.", grad: "linear-gradient(135deg, #e8471b, #ff6a3d)", glow: "rgba(232,71,27,0.35)" },
  { icon: <ShieldCheckIcon />, title: "Stay compliant", body: "PCI DSS Level 1, PSD2, 3DS2 and country-specific regulations — handled by the orchestration layer.", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,138,92,0.35)" },
  { icon: <ScaleIcon />, title: "Future-proof", body: "New acquirers, methods, and rails come online in the platform — no code changes on your side.", grad: "linear-gradient(135deg, #ffb089, #ff6a3d)", glow: "rgba(255,176,137,0.35)" },
];

function BenefitCard({ b, i }: { b: Benefit; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}
      className="group relative p-7 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-500 hover:-translate-y-[5px] hover:border-transparent overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(25px)",
        transition: `opacity 600ms ease-out ${i * 80}ms, transform 600ms ease-out ${i * 80}ms, border-color 300ms` }}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: `radial-gradient(circle at center, ${b.glow} 0%, transparent 70%)`, filter: "blur(30px)"}} />
      <div className="absolute inset-0 rounded-[var(--radius-lg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: b.grad, padding: "1.5px"}}>
        <div className="w-full h-full rounded-[var(--radius-lg)] bg-surface-el" />
      </div>
      <div className="relative">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]" style={{background: b.grad, boxShadow: `0 6px 18px -6px ${b.glow}`}}>
          {b.icon}
        </div>
        <div className="font-display font-[700] text-[18px] leading-tight mb-2 tracking-[-0.01em]">{b.title}</div>
        <p className="text-ink-soft leading-relaxed text-[13.5px] m-0">{b.body}</p>
      </div>
    </div>
  );
}

/* ─────────── FEATURE SPLIT ─────────── */
type Split = { kicker: string; title: React.ReactNode; body: React.ReactNode; visual: React.ReactNode; reverse?: boolean };

/* ─────────── PAGE ─────────── */
export default function OrchestrationClient() {
  return (
    <>
      <style jsx global>{`
        @keyframes orc-blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(40px, -30px) scale(1.08); } 66% { transform: translate(-30px, 40px) scale(0.95); } }
        @keyframes orc-blob2 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-50px, 30px) scale(1.1); } }
        @keyframes orc-blob3 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(30px, -40px) scale(0.9); } }
        @keyframes orc-floatOrb { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-15px, -50px); } }
        @keyframes orc-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes orc-fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes orc-shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes orc-lineGlow { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @keyframes orc-nodePulse { 0%, 100% { transform: translate(-50%, -50%) scale(1); } 50% { transform: translate(-50%, -50%) scale(1.06); } }
        @keyframes orc-drawLine { from { stroke-dasharray: 500; stroke-dashoffset: 500; } to { stroke-dasharray: 500; stroke-dashoffset: 0; } }
      `}</style>

      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 md:pt-28 md:pb-24 px-5 md:px-7">
        <Blobs />
        <FloatingOrbs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.1em] mb-5" style={{background: "rgba(255,106,61,0.08)", borderColor: "rgba(255,106,61,0.3)", color: "#e8471b"}}>
              Technology · Orchestration
            </div>
            <h1 className="font-display font-[800] text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.035em] mb-5">
              Your payments, <em className="not-italic accent-sweep">perfectly orchestrated</em>.
            </h1>
            <p className="text-ink-soft text-[17px] leading-relaxed max-w-[520px] mb-7">
              One integration into 1,000+ acquirers. Smart cascading, built-in failover, and one dashboard across every rail you use — from Bangkok to São Paulo.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="group relative inline-flex items-center gap-2.5 px-6 py-[13px] rounded-full font-display font-[700] text-[14px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)] overflow-hidden"
                style={{background: "linear-gradient(135deg, #ff8a5c, #ff6a3d, #e8471b)"}}>
                <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)", animation: "orc-shimmer 3s linear infinite"}} />
                <span className="relative">Book a demo</span>
                <span className="relative"><ArrowRight /></span>
              </Link>
              <Link href="/cascadx-ai" className="inline-flex items-center gap-2 px-6 py-[13px] rounded-full font-display font-[600] text-[14px] bg-white/[0.04] border border-line-strong text-ink hover:border-accent hover:bg-white/[0.08] transition">
                Meet the engine
              </Link>
            </div>
          </div>
          <NetworkOrb />
        </div>
      </section>

      {/* FEATURE 1: ONE CONNECTION */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <div className="inline-block text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full font-[700]" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Integrate once</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              One API. <em className="not-italic accent-sweep">A thousand acquirers.</em>
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              Wire up CascadX once and tap into every acquirer we touch. No per-provider integrations, no scattered credentials, no bespoke adapters for each market you enter. Add a new PSP by flipping a toggle in the dashboard.
            </p>
            <div className="flex flex-wrap gap-5 text-[14px]">
              <div className="flex items-baseline gap-1.5"><span className="font-display font-[800] text-[22px] accent-sweep">1,000+</span><span className="text-ink-muted">acquirers</span></div>
              <div className="flex items-baseline gap-1.5"><span className="font-display font-[800] text-[22px] accent-sweep">14</span><span className="text-ink-muted">countries</span></div>
              <div className="flex items-baseline gap-1.5"><span className="font-display font-[800] text-[22px] accent-sweep">80+</span><span className="text-ink-muted">local methods</span></div>
            </div>
          </div>
          <div className="order-first lg:order-last">
            <NetworkOrb />
          </div>
        </div>
      </section>

      {/* FEATURE 2: SMART CASCADING */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <CascadeMini />
          <div>
            <div className="inline-block text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full font-[700]" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Smart cascading</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              A declined payment is <em className="not-italic accent-sweep">just routed</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-5">
              Static rules can&apos;t keep up. The CascadX engine evaluates the live state of every acquirer — BIN, issuer, country, time of day — for every transaction and picks the sequence most likely to approve. If one declines, the next is tried in milliseconds.
            </p>
            <Link href="/cascadx-ai" className="group inline-flex items-center gap-2 text-accent font-display font-[700] text-[14px] hover:gap-3 transition-all">
              See how the brain decides
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE 3: FAILOVER */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <div className="inline-block text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full font-[700]" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Invisible failover</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              When a PSP breaks, you <em className="not-italic accent-sweep">don&apos;t need to know</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              We watch every acquirer in real time. The moment approval rates drop or latency spikes past baseline, the engine starts routing the next transactions through an alternative. Your checkout keeps working. The incident shows up in your inbox the next morning, already resolved.
            </p>
            <p className="text-ink-soft leading-relaxed text-[15px] italic">
              Mean time to reroute: <strong className="accent-sweep font-[800]">under 90 seconds</strong>.
            </p>
          </div>
          <FailoverTimeline />
        </div>
      </section>

      {/* FEATURE 4: DASHBOARD */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <DashboardMini />
          <div>
            <div className="inline-block text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full font-[700]" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>One pane of glass</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Every provider, <em className="not-italic accent-sweep">one dashboard</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              Payments scattered across Stripe, Adyen, Xendit, and six local PSPs? CascadX pulls them into one view — unified volume, approval rate, latency, decline reasons, and reconciliation. Your finance team closes the books from a single screen.
            </p>
            <ul className="space-y-2 text-[14.5px] text-ink-soft">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}} />
                Unified reporting across every acquirer
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}} />
                Automatic reconciliation and payout matching
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}} />
                Per-merchant and per-currency breakdowns
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* BENEFITS GRID */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="inline-block text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full font-[700]" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Why orchestration</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Six reasons the <em className="not-italic accent-sweep">orchestration layer</em> wins.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1150px] mx-auto">
            {benefits.map((b, i) => <BenefitCard key={b.title} b={b} i={i} />)}
          </div>
        </div>
      </section>

      {/* AI BRIDGE CALLOUT */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 overflow-hidden">
        <Blobs />
        <div className="relative max-w-[920px] mx-auto">
          <Link href="/cascadx-ai" className="group block relative rounded-2xl overflow-hidden" style={{background: "#0a0c0b"}}>
            <div className="absolute inset-0 pointer-events-none" style={{background: "radial-gradient(ellipse at 20% 50%, rgba(255,106,61,0.3), transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(255,138,92,0.2), transparent 50%)"}} />
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{background: "linear-gradient(90deg, #ffb089, #ff6a3d, #e8471b, #ffb089)", backgroundSize: "200% 100%", animation: "orc-shimmer 4s linear infinite"}} />

            <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-2xl blur-xl opacity-60" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", animation: "orc-pulse 2.5s ease-in-out infinite"}} />
                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
                  <SparkleIcon />
                </div>
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-[0.1em] text-white/60 font-display font-[700] mb-1">Powered by</div>
                <div className="font-display font-[800] text-[clamp(24px,3vw,32px)] leading-tight mb-2" style={{background: "linear-gradient(90deg, #ffb089, #ff8a5c, #ff6a3d, #e8471b, #ff6a3d, #ffb089)", backgroundSize: "250% 100%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "orc-shimmer 5s linear infinite"}}>CascadX AI</div>
                <p className="text-white/70 text-[15px] leading-relaxed m-0 max-w-[520px]">Behind the orchestration layer sits an AI that learns from every decision. An engine routing in the background, and an agent you talk to in the dashboard.</p>
              </div>
              <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-white/15 text-white/70 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/10 group-hover:translate-x-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
