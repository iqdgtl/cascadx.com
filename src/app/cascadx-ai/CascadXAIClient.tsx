"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

/* ──────────────────────── ICONS ──────────────────────── */
const BoltIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>);
const BrainIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6a5 5 0 0 0-5 5v2a5 5 0 0 0-4 5v2a5 5 0 0 0 2 4 5 5 0 0 0 2 4v6a5 5 0 0 0 5 5"/><path d="M28 6a5 5 0 0 1 5 5v2a5 5 0 0 1 4 5v2a5 5 0 0 1-2 4 5 5 0 0 1-2 4v6a5 5 0 0 1-5 5"/><path d="M24 6v36"/></svg>);
const AlertIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4a16 16 0 0 1 16 16c0 8 4 12 4 12H4s4-4 4-12A16 16 0 0 1 24 4z"/><path d="M20 38a4 4 0 0 0 8 0"/></svg>);
const ChatIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 10h32a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H18l-8 8V12a2 2 0 0 1 2-2z"/><path d="M16 20h16M16 26h10"/></svg>);
const ActionIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="18"/><path d="m16 24 6 6 12-14"/></svg>);
const ShieldIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 8 10v10c0 10 6 17 16 20 10-3 16-10 16-20V10z"/><path d="m17 24 5 5 9-9"/></svg>);
const EyeIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="5"/></svg>);
const ArrowRight = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
const SparkleIcon = () => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 0l2.4 7.2L22 10l-7.6 2.8L12 20l-2.4-7.2L2 10l7.6-2.8z"/></svg>);

/* ──────────────────────── SCROLL REVEAL ──────────────────────── */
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

/* ──────────────────────── ROUTING ENGINE VISUAL ──────────────────────── */
function RoutingEngineViz() {
  const { ref, visible } = useReveal<HTMLDivElement>();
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
      <div className="relative rounded-[20px] bg-[#0a0c0b] border border-line p-8 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5),0_12px_32px_-12px_rgba(255,106,61,0.2)] overflow-hidden">
        {/* Aurora inside the card */}
        <div className="absolute top-[-50px] right-[-50px] w-[220px] h-[220px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.3) 0%, rgba(255,106,61,0) 70%)", filter: "blur(40px)"}} />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between mb-5 pb-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
              <BoltIcon />
            </div>
            <div>
              <div className="font-display font-[700] text-[14px] text-white leading-tight">Routing Engine</div>
              <div className="text-[10px] text-white/50 uppercase tracking-[0.1em] font-mono mt-0.5">Live · 1,000+ rails</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-[pulse_1.6s_ease-in-out_infinite]" />
            <span className="text-[10px] font-semibold text-[#4ade80] tracking-wide">LEARNING</span>
          </div>
        </div>

        {/* Live decision log */}
        <div className="relative z-10 space-y-2.5 font-mono text-[11px]">
          <div className="flex items-start gap-3 opacity-90">
            <span className="text-white/30 shrink-0">14:02:11</span>
            <span className="text-white/70">BIN 441234 • TH ·</span>
            <span className="text-[#ff6a3d] font-semibold ml-auto">→ Worldpay</span>
          </div>
          <div className="flex items-start gap-3 opacity-90">
            <span className="text-white/30 shrink-0">14:02:12</span>
            <span className="text-white/70">BIN 528871 • SG ·</span>
            <span className="text-[#ff6a3d] font-semibold ml-auto">→ Adyen</span>
          </div>
          <div className="flex items-start gap-3 bg-accent/5 -mx-3 px-3 py-1.5 rounded-md border-l-2 border-accent">
            <span className="text-accent/70 shrink-0">14:02:13</span>
            <span className="text-white">BIN 441290 • TH · Stripe ✕</span>
            <span className="text-[#4ade80] font-semibold ml-auto">→ PaymentWall ✓</span>
          </div>
          <div className="flex items-start gap-3 opacity-90">
            <span className="text-white/30 shrink-0">14:02:14</span>
            <span className="text-white/70">QRIS • ID ·</span>
            <span className="text-[#ff6a3d] font-semibold ml-auto">→ Xendit</span>
          </div>
          <div className="flex items-start gap-3 opacity-60">
            <span className="text-white/30 shrink-0">14:02:15</span>
            <span className="text-white/60">BIN 557712 • PH ·</span>
            <span className="text-white/60 ml-auto">evaluating...</span>
          </div>
        </div>

        {/* Stats footer */}
        <div className="relative z-10 grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Decisions/min</div>
            <div className="font-display font-[800] text-[22px] text-white leading-none">2,847</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Avg latency</div>
            <div className="font-display font-[800] text-[22px] text-white leading-none">38<span className="text-[12px] text-white/50 font-[600] ml-0.5">ms</span></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] text-white/50 font-mono mb-0.5">Recovery</div>
            <div className="font-display font-[800] text-[22px] text-[#ff6a3d] leading-none">+17<span className="text-[12px] text-white/50 font-[600] ml-0.5">%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── AGENT CHAT MOCKUP ──────────────────────── */
function AgentChatMockup() {
  const { ref, visible } = useReveal<HTMLDivElement>();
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
      <div className="rounded-[20px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.4)] border border-line bg-[#faf8f2]">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-line bg-[#eceae2]">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
            <SparkleIcon />
          </div>
          <div>
            <div className="font-display font-[700] text-[14px] leading-tight">CascadX Agent</div>
            <div className="text-[11px] text-ink-muted flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-[pulse_1.8s_ease-in-out_infinite]" />
              Online · Watching your payments
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="p-5 space-y-3 max-h-[380px] overflow-hidden">
          {/* User asks */}
          <div className="flex justify-end">
            <div className="max-w-[80%] bg-accent/10 border border-accent/20 text-ink px-4 py-2.5 rounded-2xl rounded-tr-sm text-[13.5px] leading-relaxed">
              Why did Thai operator approvals drop last night?
            </div>
          </div>
          {/* Agent replies */}
          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-full shrink-0 mt-1 flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
              <SparkleIcon />
            </div>
            <div className="max-w-[85%] bg-white border border-line px-4 py-3 rounded-2xl rounded-tl-sm text-[13.5px] leading-relaxed">
              <div className="mb-2">Approvals dropped <strong>8.3 pts</strong> between 23:00–02:00 Bangkok, concentrated on <strong>Visa BINs issued by KBank</strong>.</div>
              <div className="mb-2">Root cause: Stripe routing started returning <code className="bg-[#eceae2] px-1 py-0.5 rounded text-[11px]">do_not_honor</code> at 4× baseline. Issuer-side policy change, not fraud.</div>
              <div>Fix: temporarily route KBank-issued Visa to <strong>PaymentWall</strong> as primary until issuer resolves. Already queued the change — <span className="text-accent font-semibold">approve?</span></div>
            </div>
          </div>
          {/* Action card */}
          <div className="ml-8 bg-accent/5 border border-accent/30 rounded-xl p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-display font-[600] text-[13px] leading-tight">Routing change · KBank Visa → PaymentWall</div>
                <div className="text-[11px] text-ink-muted mt-0.5">Scope: Thailand only · Duration: 24h · Est. recovery: +6–8 pts</div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="px-3 py-1.5 rounded-full border border-line text-[12px] font-semibold text-ink-soft">Later</button>
                <button className="px-3 py-1.5 rounded-full text-white text-[12px] font-bold" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>Approve</button>
              </div>
            </div>
          </div>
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

/* ──────────────────────── 4 CAPABILITIES ──────────────────────── */
type Cap = { icon: React.ReactNode; kicker: string; title: string; body: string };
const caps: Cap[] = [
  {
    icon: <EyeIcon />,
    kicker: "Alerts",
    title: "It notices before you do.",
    body: "The agent watches your approval rates, latency, and refund patterns 24/7. When Philippines GCash drops 15% in an hour, you get a ping — not a Monday morning surprise.",
  },
  {
    icon: <ChatIcon />,
    kicker: "Recommendations",
    title: "It suggests the fix.",
    body: "Not just 'approvals are down' — 'approvals are down because Stripe is throwing do_not_honor on KBank Visa. Route KBank traffic to PaymentWall for 24h to recover.'",
  },
  {
    icon: <ActionIcon />,
    kicker: "Actions",
    title: "It can execute, with your approval.",
    body: "Every recommendation comes with a one-click 'Approve' button. The agent queues the routing change, waits for your OK, then rolls it out. You stay in the loop; it does the busywork.",
  },
  {
    icon: <BrainIcon />,
    kicker: "Routing intelligence",
    title: "And it makes the cascade smarter.",
    body: "Behind the chat, the same intelligence feeds the routing engine. Every transaction contributes signal — BIN performance, issuer behavior, time-of-day patterns — making the next decision sharper.",
  },
];

function CapCard({ c, i }: { c: Cap; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="p-8 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-300 hover:-translate-y-[4px] hover:border-accent/30"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 700ms ease-out ${i * 100}ms, transform 700ms ease-out ${i * 100}ms, border-color 300ms`,
      }}
    >
      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
        {c.icon}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-deep mb-2">{c.kicker}</div>
      <div className="font-display font-[700] text-[22px] leading-tight mb-3 tracking-[-0.02em]">{c.title}</div>
      <p className="text-ink-soft leading-relaxed text-[14px] m-0">{c.body}</p>
    </div>
  );
}

/* ──────────────────────── ALERT MOCKUP ──────────────────────── */
function AlertMockup() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="max-w-[480px] mx-auto space-y-3"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
      }}
    >
      <div className="rounded-xl bg-surface-el border border-line p-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)] flex items-start gap-3">
        <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white" style={{background: "#ef4444"}}>
          <AlertIcon />
        </div>
        <div className="flex-1">
          <div className="font-display font-[700] text-[14px] leading-tight mb-0.5">Approval rate alert · PH GCash</div>
          <div className="text-[12.5px] text-ink-soft leading-snug">Drop of <strong>15.4%</strong> in the last 2h. Normal baseline: 83%. Current: 67.6%. Investigating issuer side.</div>
          <div className="text-[10px] text-ink-muted mt-1.5 font-mono">2 minutes ago</div>
        </div>
      </div>
      <div className="rounded-xl bg-surface-el border border-line p-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)] flex items-start gap-3">
        <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>
          <SparkleIcon />
        </div>
        <div className="flex-1">
          <div className="font-display font-[700] text-[14px] leading-tight mb-0.5">Recommended action</div>
          <div className="text-[12.5px] text-ink-soft leading-snug">Route GCash traffic through Xendit as primary for 4h. Historical recovery on similar incident: +11pts in 90min.</div>
          <div className="flex gap-2 mt-2.5">
            <button className="px-3 py-1.5 rounded-full border border-line text-[11px] font-semibold text-ink-soft">Dismiss</button>
            <button className="px-3 py-1.5 rounded-full text-white text-[11px] font-bold" style={{background: "linear-gradient(135deg, #ff8a5c, #e8471b)"}}>Approve change</button>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-surface-el border border-line p-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)] flex items-start gap-3">
        <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white" style={{background: "#4ade80"}}>
          <ActionIcon />
        </div>
        <div className="flex-1">
          <div className="font-display font-[700] text-[14px] leading-tight mb-0.5">Change applied · Recovery visible</div>
          <div className="text-[12.5px] text-ink-soft leading-snug">GCash approvals back to <strong>79%</strong> within 23 minutes. Change scheduled to auto-revert at 23:00 unless extended.</div>
          <div className="text-[10px] text-ink-muted mt-1.5 font-mono">17 minutes ago</div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── GUARDRAILS SECTION ──────────────────────── */
const guardrails = [
  { title: "Human-in-the-loop", body: "Nothing routes-changing, merchant-affecting, or money-moving happens without your explicit approval. The agent drafts; you decide." },
  { title: "Full audit log", body: "Every suggestion, decision, approval, and rollback is logged with the full context that produced it. Explain a change weeks later." },
  { title: "Explainable decisions", body: "Every routing choice comes with its 'why' — BIN-level performance, issuer state, latency history. No black boxes." },
  { title: "Scoped permissions", body: "The agent only sees the accounts and operations you explicitly grant. Role-based access on both the UI and the API." },
];

function GuardrailCard({ g, i }: { g: { title: string; body: string }; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-surface-el border border-line"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 600ms ease-out ${i * 80}ms, transform 600ms ease-out ${i * 80}ms`,
      }}
    >
      <div className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
        <ShieldIcon />
      </div>
      <div>
        <div className="font-display font-[700] text-[16px] mb-1.5 leading-tight tracking-[-0.01em]">{g.title}</div>
        <p className="text-ink-soft leading-relaxed text-[13.5px] m-0">{g.body}</p>
      </div>
    </div>
  );
}

/* ──────────────────────── PAGE ──────────────────────── */
export default function CascadXAIClient() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-28 px-5 md:px-7">
        <div className="absolute top-[-200px] right-[-300px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.22) 0%, rgba(255,106,61,0) 70%)", filter: "blur(80px)"}} />
        <div className="absolute bottom-[-250px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.12) 0%, rgba(255,106,61,0) 70%)", filter: "blur(100px)"}} />

        <div className="relative max-w-[var(--max)] mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-[12px] font-bold uppercase tracking-[0.1em] mb-6">
            <SparkleIcon />
            CascadX AI
          </div>
          <h1 className="font-display font-[800] text-[clamp(44px,6vw,76px)] leading-[1.02] tracking-[-0.035em] mb-6 max-w-[920px] mx-auto">
            Two AIs in one platform. <em className="not-italic text-accent">One watches. One acts.</em>
          </h1>
          <p className="text-ink-soft text-[18px] leading-relaxed max-w-[640px] mx-auto mb-8">
            Behind every CascadX transaction is a routing engine learning from millions of decisions. In front of your ops team is an agent that notices, suggests, and executes — with your approval, always.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)]"
              style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
            >
              Join early access
              <ArrowRight />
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

      {/* THE ROUTING ENGINE */}
      <section id="routing" className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt">
        <div className="max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">The AI you don't see</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              The routing engine learns from <em className="not-italic text-accent">every</em> transaction.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              It&apos;s not routing by static rules. For each transaction, the engine evaluates the live state of 1,000+ acquirers — BIN-level approval rates, issuer latency, time-of-day patterns, country-specific rail health — and picks the sequence most likely to approve.
            </p>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              Every outcome feeds back. A soft decline from KBank Visa at 3am in Bangkok becomes signal for the next KBank Visa at 3am in Bangkok. The cascade gets smarter every minute it runs.
            </p>
            <div className="flex flex-wrap gap-5 text-[14px]">
              <div><span className="font-display font-[800] text-accent text-[22px]">+17%</span> <span className="text-ink-muted ml-1">avg recovery</span></div>
              <div><span className="font-display font-[800] text-accent text-[22px]">38ms</span> <span className="text-ink-muted ml-1">decision latency</span></div>
              <div><span className="font-display font-[800] text-accent text-[22px]">2.8k</span> <span className="text-ink-muted ml-1">decisions/min</span></div>
            </div>
          </div>
          <RoutingEngineViz />
        </div>
      </section>

      {/* THE AGENT */}
      <section className="relative py-20 md:py-28 px-5 md:px-7">
        <div className="max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
          <AgentChatMockup />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">The AI you talk to</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Meet your payment ops <em className="not-italic text-accent">copilot</em>.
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

      {/* 4 CAPABILITIES */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">What it actually does</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Four things. One <em className="not-italic text-accent">operations shift</em>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
            {caps.map((c, i) => <CapCard key={c.kicker} c={c} i={i} />)}
          </div>
        </div>
      </section>

      {/* ALERT TIMELINE */}
      <section className="relative py-20 md:py-28 px-5 md:px-7">
        <div className="max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">A minute in the life</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              From anomaly to <em className="not-italic text-accent">recovery</em> in 17 minutes.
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
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">AI with guardrails</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Automation doesn&apos;t mean <em className="not-italic text-accent">autonomy</em>.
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

      {/* EARLY ACCESS CTA */}
      <section className="relative py-20 md:py-28 px-5 md:px-7">
        <div className="max-w-[720px] mx-auto text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">Early access · APAC pilots</div>
          <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,52px)] leading-[1.1] tracking-[-0.03em] mb-5">
            Get the agent before your competitors do.
          </h2>
          <p className="text-ink-soft leading-relaxed text-[17px] mb-8">
            We&apos;re onboarding a small group of iGaming and high-risk operators across Thailand, Vietnam, and the Philippines. Join the waitlist — we&apos;ll reach out when a slot opens.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)]"
            style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
          >
            Request early access
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
