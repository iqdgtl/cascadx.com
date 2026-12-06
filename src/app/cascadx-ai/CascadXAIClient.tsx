"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

/* ─────────── ICONS ─────────── */
const BoltIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>);
const BrainIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6a5 5 0 0 0-5 5v2a5 5 0 0 0-4 5v2a5 5 0 0 0 2 4 5 5 0 0 0 2 4v6a5 5 0 0 0 5 5"/><path d="M28 6a5 5 0 0 1 5 5v2a5 5 0 0 1 4 5v2a5 5 0 0 1-2 4 5 5 0 0 1-2 4v6a5 5 0 0 1-5 5"/><path d="M24 6v36"/></svg>);
const AlertIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4a16 16 0 0 1 16 16c0 8 4 12 4 12H4s4-4 4-12A16 16 0 0 1 24 4z"/><path d="M20 38a4 4 0 0 0 8 0"/></svg>);
const ChatIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 10h32a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H18l-8 8V12a2 2 0 0 1 2-2z"/><path d="M16 20h16M16 26h10"/></svg>);
const ActionIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="18"/><path d="m16 24 6 6 12-14"/></svg>);
const ShieldIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 8 10v10c0 10 6 17 16 20 10-3 16-10 16-20V10z"/><path d="m17 24 5 5 9-9"/></svg>);
const EyeIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="5"/></svg>);
const ArrowRight = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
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

function useTypewriter(text: string, start: boolean, speed = 18) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!start) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, start, speed]);
  return out;
}

/* ─────────── FLOATING PARTICLES ─────────── */
function FloatingOrbs() {
  const orbs = [
    { size: 8, left: "10%", top: "20%", color: "#ff6a3d", delay: "0s", dur: "14s" },
    { size: 6, left: "85%", top: "15%", color: "#a855f7", delay: "3s", dur: "18s" },
    { size: 10, left: "75%", top: "70%", color: "#14b8a6", delay: "1s", dur: "16s" },
    { size: 5, left: "20%", top: "80%", color: "#ff6a3d", delay: "5s", dur: "20s" },
    { size: 7, left: "50%", top: "40%", color: "#a855f7", delay: "2s", dur: "17s" },
    { size: 4, left: "40%", top: "25%", color: "#14b8a6", delay: "4s", dur: "19s" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((o, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: o.size, height: o.size, left: o.left, top: o.top,
            background: o.color, opacity: 0.4, filter: `blur(${o.size/4}px)`,
            boxShadow: `0 0 ${o.size*3}px ${o.color}`,
            animation: `floatOrb ${o.dur} ease-in-out ${o.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────── ANIMATED BLOBS ─────────── */
function GradientBlobs({ variant = "orange" }: { variant?: "orange" | "mixed" }) {
  if (variant === "mixed") {
    return (
      <>
        <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.25) 0%, rgba(255,106,61,0) 70%)", filter: "blur(80px)", animation: "blobDrift 20s ease-in-out infinite"}} />
        <div className="absolute bottom-[-200px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(168,85,247,0.18) 0%, rgba(168,85,247,0) 70%)", filter: "blur(100px)", animation: "blobDrift2 25s ease-in-out infinite"}} />
        <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(20,184,166,0.12) 0%, rgba(20,184,166,0) 70%)", filter: "blur(90px)", animation: "blobDrift3 22s ease-in-out infinite"}} />
      </>
    );
  }
  return (
    <>
      <div className="absolute top-[-200px] right-[-300px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.22) 0%, rgba(255,106,61,0) 70%)", filter: "blur(80px)", animation: "blobDrift 18s ease-in-out infinite"}} />
      <div className="absolute bottom-[-250px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(168,85,247,0) 70%)", filter: "blur(100px)", animation: "blobDrift2 22s ease-in-out infinite"}} />
    </>
  );
}

/* ─────────── LIVE DECISION LOG ─────────── */
const DECISIONS = [
  { bin: "441234", country: "TH", acquirer: "Worldpay", color: "#ff6a3d", highlight: false },
  { bin: "528871", country: "SG", acquirer: "Adyen", color: "#ff6a3d", highlight: false },
  { bin: "441290", country: "TH", acquirer: "PaymentWall", color: "#4ade80", highlight: true, note: "Stripe ✕" },
  { bin: "QRIS", country: "ID", acquirer: "Xendit", color: "#14b8a6", highlight: false },
  { bin: "557712", country: "PH", acquirer: "GCash", color: "#ff6a3d", highlight: false },
  { bin: "553301", country: "VN", acquirer: "Payrix", color: "#a855f7", highlight: false },
  { bin: "431290", country: "TH", acquirer: "Stripe", color: "#ff6a3d", highlight: false },
  { bin: "PROMPT", country: "TH", acquirer: "Omise", color: "#14b8a6", highlight: false },
  { bin: "552104", country: "MY", acquirer: "Worldpay", color: "#4ade80", highlight: true, note: "Adyen ✕" },
  { bin: "441777", country: "PH", acquirer: "PayMongo", color: "#a855f7", highlight: false },
];

function RoutingEngineViz() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [feed, setFeed] = useState<Array<{ idx: number; d: typeof DECISIONS[0]; time: string }>>([]);
  const [tick, setTick] = useState(0);

  const decisions = useCountUp(2847, visible);
  const latency = useCountUp(38, visible);
  const recovery = useCountUp(17, visible);

  useEffect(() => {
    if (!visible) return;
    // seed initial feed
    const seed = DECISIONS.slice(0, 5).map((d, i) => ({
      idx: i,
      d,
      time: `14:02:${(11 + i).toString().padStart(2, "0")}`,
    }));
    setFeed(seed);
    let counter = 5;
    const id = setInterval(() => {
      counter++;
      setTick((t) => t + 1);
      setFeed((prev) => {
        const next = DECISIONS[counter % DECISIONS.length];
        const now = new Date();
        const t = `14:02:${((counter + 11) % 60).toString().padStart(2, "0")}`;
        return [...prev.slice(-4), { idx: counter, d: next, time: t }];
      });
    }, 1400);
    return () => clearInterval(id);
  }, [visible]);

  return (
    <div
      ref={ref}
      className="relative max-w-[520px] mx-auto"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.96)",
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
      }}
    >
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-[20px] pointer-events-none" style={{background: "linear-gradient(135deg, rgba(255,106,61,0.5), rgba(168,85,247,0.3), rgba(20,184,166,0.3))", filter: "blur(30px)", opacity: 0.35, animation: "pulseGlow 4s ease-in-out infinite"}} />

      <div className="relative rounded-[20px] bg-[#0a0c0b] border border-line p-8 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5),0_12px_32px_-12px_rgba(255,106,61,0.2)] overflow-hidden">
        {/* Animated gradient inside */}
        <div className="absolute top-[-50px] right-[-50px] w-[220px] h-[220px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.3) 0%, rgba(255,106,61,0) 70%)", filter: "blur(40px)", animation: "blobDrift 10s ease-in-out infinite"}} />
        <div className="absolute bottom-[-50px] left-[-50px] w-[180px] h-[180px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, rgba(168,85,247,0) 70%)", filter: "blur(40px)", animation: "blobDrift2 13s ease-in-out infinite"}} />

        {/* Scan line */}
        <div className="absolute left-0 right-0 top-0 h-[2px] pointer-events-none z-20" style={{background: "linear-gradient(90deg, transparent, rgba(255,106,61,0.8), transparent)", animation: "scanLine 3s linear infinite"}} />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between mb-5 pb-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white relative" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
              <div className="absolute inset-0 rounded-full" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", filter: "blur(8px)", opacity: 0.6, animation: "pulseGlow 2s ease-in-out infinite"}} />
              <div className="relative"><BoltIcon /></div>
            </div>
            <div>
              <div className="font-display font-[700] text-[14px] text-white leading-tight">Routing Engine</div>
              <div className="text-[10px] text-white/50 uppercase tracking-[0.1em] font-mono mt-0.5">Live · 1,000+ rails</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "pulseGlow 1.5s ease-in-out infinite", boxShadow: "0 0 8px #4ade80"}} />
            <span className="text-[10px] font-semibold text-[#4ade80] tracking-wide">LEARNING</span>
          </div>
        </div>

        {/* Live decision log */}
        <div className="relative z-10 space-y-2.5 font-mono text-[11px] min-h-[160px]">
          {feed.map((row, i) => {
            const isLast = i === feed.length - 1;
            const opacity = isLast ? 1 : 0.4 + i * 0.12;
            return (
              <div
                key={row.idx}
                className={`flex items-start gap-3 ${row.d.highlight ? "-mx-3 px-3 py-1.5 rounded-md border-l-2" : ""}`}
                style={{
                  opacity,
                  background: row.d.highlight ? "rgba(255,106,61,0.08)" : undefined,
                  borderLeftColor: row.d.highlight ? "#ff6a3d" : undefined,
                  animation: isLast ? "slideInRight 500ms ease-out" : undefined,
                }}
              >
                <span className="text-white/30 shrink-0">{row.time}</span>
                <span className="text-white/70">BIN {row.d.bin} · {row.d.country}{row.d.note ? ` · ${row.d.note}` : " ·"}</span>
                <span className="font-semibold ml-auto" style={{color: row.d.color}}>→ {row.d.acquirer} {row.d.highlight ? "✓" : ""}</span>
              </div>
            );
          })}
          <div className="flex items-start gap-3 opacity-50">
            <span className="text-white/30 shrink-0">14:02:{((tick + 16) % 60).toString().padStart(2, "0")}</span>
            <span className="text-white/60">BIN {((Math.random() * 999999) | 0).toString().padStart(6, "0").slice(0,6)} · evaluating</span>
            <span className="ml-auto flex gap-0.5">
              <span className="w-1 h-1 rounded-full bg-white/60" style={{animation: "typingDot 1.4s infinite ease-in-out 0s"}} />
              <span className="w-1 h-1 rounded-full bg-white/60" style={{animation: "typingDot 1.4s infinite ease-in-out 0.2s"}} />
              <span className="w-1 h-1 rounded-full bg-white/60" style={{animation: "typingDot 1.4s infinite ease-in-out 0.4s"}} />
            </span>
          </div>
        </div>

        {/* Stats footer */}
        <div className="relative z-10 grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Decisions/min</div>
            <div className="font-display font-[800] text-[22px] text-white leading-none">{decisions.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Avg latency</div>
            <div className="font-display font-[800] text-[22px] text-white leading-none">{latency}<span className="text-[12px] text-white/50 font-[600] ml-0.5">ms</span></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Recovery</div>
            <div className="font-display font-[800] text-[22px] leading-none" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>+{recovery}<span className="text-[12px] font-[600] ml-0.5" style={{color: "rgba(255,255,255,0.5)", WebkitTextFillColor: "rgba(255,255,255,0.5)"}}>%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── AGENT CHAT MOCKUP ─────────── */
function AgentChatMockup() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [step, setStep] = useState(0); // 0: nothing · 1: user msg · 2: typing · 3: agent reply · 4: action card
  useEffect(() => {
    if (!visible) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1100),
      setTimeout(() => setStep(3), 2500),
      setTimeout(() => setStep(4), 4800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  const agentFullText = "Approvals dropped 8.3 pts between 23:00–02:00 Bangkok, concentrated on Visa BINs issued by KBank. Root cause: Stripe routing started returning do_not_honor at 4× baseline. Issuer-side policy change, not fraud.";
  const typed = useTypewriter(agentFullText, step >= 3, 10);

  return (
    <div
      ref={ref}
      className="relative max-w-[540px] mx-auto"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
      }}
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-[20px] pointer-events-none" style={{background: "linear-gradient(135deg, rgba(168,85,247,0.3), rgba(255,106,61,0.4))", filter: "blur(25px)", opacity: 0.4, animation: "pulseGlow 5s ease-in-out infinite"}} />

      <div className="relative rounded-[20px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.4)] border border-line bg-[#faf8f2]">
        {/* Header with animated gradient bar on top */}
        <div className="h-[3px] w-full" style={{background: "linear-gradient(90deg, #ff6a3d, #a855f7, #14b8a6, #ff6a3d)", backgroundSize: "200% 100%", animation: "gradientShift 4s linear infinite"}} />

        <div className="flex items-center gap-3 px-5 py-4 border-b border-line bg-[#eceae2]">
          <div className="relative w-9 h-9 rounded-full flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
            <div className="absolute inset-0 rounded-full" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", filter: "blur(6px)", opacity: 0.5, animation: "pulseGlow 2.5s ease-in-out infinite"}} />
            <div className="relative"><SparkleIcon /></div>
          </div>
          <div>
            <div className="font-display font-[700] text-[14px] leading-tight">CascadX Agent</div>
            <div className="text-[11px] text-ink-muted flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "pulseGlow 1.8s ease-in-out infinite", boxShadow: "0 0 6px #4ade80"}} />
              Online · Watching your payments
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="p-5 space-y-3 min-h-[380px]">
          {/* User asks */}
          {step >= 1 && (
            <div className="flex justify-end" style={{animation: "slideInRight 400ms ease-out"}}>
              <div className="max-w-[80%] bg-accent/10 border border-accent/20 text-ink px-4 py-2.5 rounded-2xl rounded-tr-sm text-[13.5px] leading-relaxed">
                Why did Thai operator approvals drop last night?
              </div>
            </div>
          )}

          {/* Typing indicator */}
          {step === 2 && (
            <div className="flex items-start gap-2.5" style={{animation: "slideInLeft 300ms ease-out"}}>
              <div className="w-6 h-6 rounded-full shrink-0 mt-1 flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
                <SparkleIcon />
              </div>
              <div className="bg-white border border-line px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" style={{animation: "typingDot 1.4s infinite ease-in-out 0s"}} />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" style={{animation: "typingDot 1.4s infinite ease-in-out 0.2s"}} />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" style={{animation: "typingDot 1.4s infinite ease-in-out 0.4s"}} />
              </div>
            </div>
          )}

          {/* Agent reply with typewriter */}
          {step >= 3 && (
            <div className="flex items-start gap-2.5" style={{animation: "slideInLeft 400ms ease-out"}}>
              <div className="w-6 h-6 rounded-full shrink-0 mt-1 flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
                <SparkleIcon />
              </div>
              <div className="max-w-[85%] bg-white border border-line px-4 py-3 rounded-2xl rounded-tl-sm text-[13.5px] leading-relaxed">
                {typed}
                {typed.length < agentFullText.length && <span className="inline-block w-[2px] h-[14px] bg-accent ml-0.5 align-middle" style={{animation: "blink 0.8s step-end infinite"}} />}
              </div>
            </div>
          )}

          {/* Action card */}
          {step >= 4 && (
            <div className="ml-8 bg-gradient-to-br from-accent/10 to-[#a855f7]/10 border border-accent/30 rounded-xl p-3" style={{animation: "slideInLeft 400ms ease-out"}}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-display font-[600] text-[13px] leading-tight">Routing change · KBank Visa → PaymentWall</div>
                  <div className="text-[11px] text-ink-muted mt-0.5">Scope: Thailand · Duration: 24h · Est. recovery: +6–8 pts</div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="px-3 py-1.5 rounded-full border border-line text-[12px] font-semibold text-ink-soft">Later</button>
                  <button className="relative px-3 py-1.5 rounded-full text-white text-[12px] font-bold overflow-hidden" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
                    <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)", animation: "shimmer 2s linear infinite"}} />
                    <span className="relative">Approve</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="px-5 py-3 border-t border-line bg-[#eceae2] flex items-center gap-2">
          <div className="flex-1 bg-white border border-line rounded-full px-4 py-2 text-[13px] text-ink-muted">Ask the agent…</div>
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7M12 5v14"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────── CAPABILITIES ─────────── */
type Cap = { icon: React.ReactNode; kicker: string; title: string; body: string; grad: string; glow: string };
const caps: Cap[] = [
  { icon: <EyeIcon />, kicker: "Alerts", title: "It notices before you do.", body: "The agent watches your approval rates, latency, and refund patterns 24/7. When Philippines GCash drops 15% in an hour, you get a ping — not a Monday surprise.", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,106,61,0.4)" },
  { icon: <ChatIcon />, kicker: "Recommendations", title: "It suggests the fix.", body: "Not just 'approvals are down' — 'approvals are down because Stripe is throwing do_not_honor on KBank Visa. Route KBank to PaymentWall for 24h to recover.'", grad: "linear-gradient(135deg, #c084fc, #a855f7)", glow: "rgba(168,85,247,0.4)" },
  { icon: <ActionIcon />, kicker: "Actions", title: "It executes, with approval.", body: "Every recommendation comes with a one-click 'Approve' button. The agent queues the routing change, waits for your OK, then rolls it out. You stay in the loop; it does the busywork.", grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)", glow: "rgba(20,184,166,0.4)" },
  { icon: <BrainIcon />, kicker: "Routing intelligence", title: "And makes the cascade smarter.", body: "Behind the chat, the same intelligence feeds the routing engine. Every transaction contributes signal — BIN performance, issuer behavior, time patterns — sharpening the next decision.", grad: "linear-gradient(135deg, #fbbf24, #f59e0b)", glow: "rgba(245,158,11,0.4)" },
];

function CapCard({ c, i }: { c: Cap; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="group relative p-8 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-500 hover:-translate-y-[6px] hover:border-transparent overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 700ms ease-out ${i * 100}ms, transform 700ms ease-out ${i * 100}ms, border-color 300ms, box-shadow 400ms`,
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: `radial-gradient(circle at center, ${c.glow} 0%, transparent 70%)`, filter: "blur(30px)"}} />
      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-[var(--radius-lg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: c.grad, padding: "1.5px"}}>
        <div className="w-full h-full rounded-[var(--radius-lg)] bg-surface-el" />
      </div>

      <div className="relative">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]" style={{background: c.grad, boxShadow: `0 8px 24px -8px ${c.glow}`}}>
          {c.icon}
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] mb-2" style={{background: c.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>{c.kicker}</div>
        <div className="font-display font-[700] text-[22px] leading-tight mb-3 tracking-[-0.02em]">{c.title}</div>
        <p className="text-ink-soft leading-relaxed text-[14px] m-0">{c.body}</p>
      </div>
    </div>
  );
}

/* ─────────── ALERT MOCKUP ─────────── */
function AlertMockup() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const timers = [
      setTimeout(() => setShown(1), 300),
      setTimeout(() => setShown(2), 1400),
      setTimeout(() => setShown(3), 2800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  const cards = [
    { color: "#ef4444", icon: <AlertIcon />, title: "Approval rate alert · PH GCash", body: <>Drop of <strong>15.4%</strong> in the last 2h. Normal baseline: 83%. Current: 67.6%. Investigating issuer side.</>, time: "2 minutes ago" },
    { color: "linear-gradient(135deg, #ff8a5c, #e8471b)", icon: <SparkleIcon />, title: "Recommended action", body: <>Route GCash traffic through Xendit as primary for 4h. Historical recovery on similar incident: +11pts in 90min.</>, buttons: true },
    { color: "#4ade80", icon: <ActionIcon />, title: "Change applied · Recovery visible", body: <>GCash approvals back to <strong>79%</strong> within 23 minutes. Change scheduled to auto-revert at 23:00 unless extended.</>, time: "17 minutes ago" },
  ];

  return (
    <div ref={ref} className="max-w-[480px] mx-auto space-y-3">
      {cards.map((c, i) => (
        <div
          key={i}
          className="rounded-xl bg-surface-el border border-line p-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)] flex items-start gap-3"
          style={{
            opacity: shown > i ? 1 : 0,
            transform: shown > i ? "translateX(0)" : "translateX(30px)",
            transition: "opacity 500ms ease-out, transform 500ms ease-out",
          }}
        >
          <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white relative" style={{background: c.color}}>
            {i === 0 && <div className="absolute inset-0 rounded-full" style={{background: c.color, animation: "pulseRing 1.8s ease-out infinite"}} />}
            <div className="relative">{c.icon}</div>
          </div>
          <div className="flex-1">
            <div className="font-display font-[700] text-[14px] leading-tight mb-0.5">{c.title}</div>
            <div className="text-[12.5px] text-ink-soft leading-snug">{c.body}</div>
            {c.time && <div className="text-[10px] text-ink-muted mt-1.5 font-mono">{c.time}</div>}
            {c.buttons && (
              <div className="flex gap-2 mt-2.5">
                <button className="px-3 py-1.5 rounded-full border border-line text-[11px] font-semibold text-ink-soft">Dismiss</button>
                <button className="relative overflow-hidden px-3 py-1.5 rounded-full text-white text-[11px] font-bold" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
                  <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)", animation: "shimmer 2.2s linear infinite"}} />
                  <span className="relative">Approve change</span>
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────── GUARDRAILS ─────────── */
const guardrails = [
  { title: "Human-in-the-loop", body: "Nothing routing-changing, merchant-affecting, or money-moving happens without your explicit approval. The agent drafts; you decide.", color: "#ff6a3d" },
  { title: "Full audit log", body: "Every suggestion, decision, approval, and rollback is logged with the full context that produced it. Explain a change weeks later.", color: "#a855f7" },
  { title: "Explainable decisions", body: "Every routing choice comes with its 'why' — BIN-level performance, issuer state, latency history. No black boxes.", color: "#14b8a6" },
  { title: "Scoped permissions", body: "The agent only sees the accounts and operations you explicitly grant. Role-based access on both the UI and the API.", color: "#f59e0b" },
];

function GuardrailCard({ g, i }: { g: typeof guardrails[0]; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="group flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-400 hover:-translate-y-[3px] hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.15)]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 600ms ease-out ${i * 80}ms, transform 600ms ease-out ${i * 80}ms, box-shadow 400ms`,
      }}
    >
      <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white transition-transform duration-400 group-hover:scale-110" style={{background: g.color, boxShadow: `0 6px 16px -6px ${g.color}`}}>
        <ShieldIcon />
      </div>
      <div>
        <div className="font-display font-[700] text-[16px] mb-1.5 leading-tight tracking-[-0.01em]">{g.title}</div>
        <p className="text-ink-soft leading-relaxed text-[13.5px] m-0">{g.body}</p>
      </div>
    </div>
  );
}

/* ─────────── PAGE ─────────── */
export default function CascadXAIClient() {
  return (
    <>
      {/* Global animations */}
      <style jsx global>{`
        @keyframes blobDrift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.08); }
          66% { transform: translate(-30px, 40px) scale(0.95); }
        }
        @keyframes blobDrift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 30px) scale(1.1); }
        }
        @keyframes blobDrift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -40px) scale(0.9); }
        }
        @keyframes floatOrb {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(20px, -30px); }
          50% { transform: translate(-15px, -50px); }
          75% { transform: translate(-25px, -20px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes scanLine {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(420px); opacity: 0; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes headlineGlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes gridShift {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}</style>

      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-28 px-5 md:px-7">
        <GradientBlobs variant="mixed" />
        <FloatingOrbs />
        {/* Subtle animated grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          animation: "gridShift 20s linear infinite",
        }} />

        <div className="relative max-w-[var(--max)] mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-bold uppercase tracking-[0.1em] mb-6 relative overflow-hidden" style={{background: "linear-gradient(135deg, rgba(255,106,61,0.12), rgba(168,85,247,0.12))", borderColor: "rgba(255,106,61,0.35)", color: "#e8471b"}}>
            <span className="relative"><SparkleIcon /></span>
            <span className="relative">CascadX AI</span>
          </div>

          <h1 className="font-display font-[800] text-[clamp(44px,6vw,76px)] leading-[1.02] tracking-[-0.035em] mb-6 max-w-[920px] mx-auto">
            Two AIs in one platform.{" "}
            <em className="not-italic" style={{
              background: "linear-gradient(90deg, #ff6a3d, #a855f7, #14b8a6, #ff6a3d)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "headlineGlow 6s ease-in-out infinite",
            }}>One watches. One acts.</em>
          </h1>

          <p className="text-ink-soft text-[18px] leading-relaxed max-w-[640px] mx-auto mb-8">
            Behind every CascadX transaction is a routing engine learning from millions of decisions. In front of your ops team is an agent that notices, suggests, and executes — with your approval, always.
          </p>

          <div className="flex gap-3 flex-wrap justify-center">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)] overflow-hidden"
              style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
            >
              <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)", animation: "shimmer 3s linear infinite"}} />
              <span className="relative">Join early access</span>
              <span className="relative"><ArrowRight /></span>
            </Link>
            <Link
              href="#routing"
              className="inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[600] text-[15px] bg-white/[0.04] border border-line-strong text-ink hover:border-accent hover:bg-white/[0.08] transition-all duration-250"
            >
              See how it works
            </Link>
          </div>
        </div>
      </section>

      {/* ROUTING ENGINE */}
      <section id="routing" className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <GradientBlobs variant="orange" />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
          <div>
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>The AI you don&apos;t see</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              The routing engine learns from{" "}
              <em className="not-italic" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>every</em> transaction.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              It&apos;s not routing by static rules. For each transaction, the engine evaluates the live state of 1,000+ acquirers — BIN-level approval rates, issuer latency, time-of-day patterns, country-specific rail health — and picks the sequence most likely to approve.
            </p>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              Every outcome feeds back. A soft decline from KBank Visa at 3am in Bangkok becomes signal for the next KBank Visa at 3am in Bangkok. The cascade gets smarter every minute it runs.
            </p>
            <div className="flex flex-wrap gap-5 text-[14px]">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-[800] text-[22px]" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>+17%</span>
                <span className="text-ink-muted">avg recovery</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-[800] text-[22px]" style={{background: "linear-gradient(135deg, #c084fc, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>38ms</span>
                <span className="text-ink-muted">decision latency</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-[800] text-[22px]" style={{background: "linear-gradient(135deg, #2dd4bf, #14b8a6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>2.8k</span>
                <span className="text-ink-muted">decisions/min</span>
              </div>
            </div>
          </div>
          <RoutingEngineViz />
        </div>
      </section>

      {/* AGENT */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 overflow-hidden">
        <GradientBlobs variant="mixed" />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
          <AgentChatMockup />
          <div>
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(168,85,247,0.1)", color: "#9333ea"}}>The AI you talk to</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Meet your payment ops{" "}
              <em className="not-italic" style={{background: "linear-gradient(135deg, #c084fc, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>copilot</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              The CascadX Agent sits inside the dashboard. Ask it anything about your payment stack in plain language — approval rates, decline reasons, chargeback patterns, merchant health — and it answers with the data plus the diagnosis.
            </p>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              When something needs fixing, it doesn&apos;t just tell you. It drafts the routing change, waits for your one-click approval, and executes. Then it watches the recovery and reports back.
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <GradientBlobs variant="mixed" />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(20,184,166,0.1)", color: "#0d9488"}}>What it actually does</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Four things. One{" "}
              <em className="not-italic" style={{background: "linear-gradient(90deg, #ff6a3d, #a855f7, #14b8a6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>operations shift</em>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
            {caps.map((c, i) => <CapCard key={c.kicker} c={c} i={i} />)}
          </div>
        </div>
      </section>

      {/* ALERT TIMELINE */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 overflow-hidden">
        <GradientBlobs variant="orange" />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(239,68,68,0.1)", color: "#dc2626"}}>A minute in the life</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              From anomaly to{" "}
              <em className="not-italic" style={{background: "linear-gradient(135deg, #2dd4bf, #14b8a6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>recovery</em> in 17 minutes.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              A real sequence from the pilot: GCash approvals in the Philippines drop 15% at 14:08. The agent flags it, diagnoses the issuer, proposes rerouting through Xendit, you approve, and recovery is visible by 14:25.
            </p>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              Before CascadX, this incident would have surfaced in a Monday review — after three days of lost revenue.
            </p>
          </div>
          <AlertMockup />
        </div>
      </section>

      {/* GUARDRAILS */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <GradientBlobs variant="mixed" />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(245,158,11,0.1)", color: "#d97706"}}>AI with guardrails</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Automation doesn&apos;t mean{" "}
              <em className="not-italic" style={{background: "linear-gradient(135deg, #fbbf24, #f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>autonomy</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              Payment ops is too consequential to delegate blindly. CascadX AI is built as a copilot, not an autopilot.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[1000px] mx-auto">
            {guardrails.map((g, i) => <GuardrailCard key={g.title} g={g} i={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 overflow-hidden">
        <GradientBlobs variant="mixed" />
        <FloatingOrbs />
        <div className="relative max-w-[720px] mx-auto text-center">
          <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Early access · APAC pilots</div>
          <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,52px)] leading-[1.1] tracking-[-0.03em] mb-5">
            Get the agent before your <em className="not-italic" style={{background: "linear-gradient(90deg, #ff6a3d, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>competitors</em> do.
          </h2>
          <p className="text-ink-soft leading-relaxed text-[17px] mb-8">
            We&apos;re onboarding a small group of iGaming and high-risk operators across Thailand, Vietnam, and the Philippines. Join the waitlist — we&apos;ll reach out when a slot opens.
          </p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)] overflow-hidden"
            style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
          >
            <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)", animation: "shimmer 3s linear infinite"}} />
            <span className="relative">Request early access</span>
            <span className="relative"><ArrowRight /></span>
          </Link>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
