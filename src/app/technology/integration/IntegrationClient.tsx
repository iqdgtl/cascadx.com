"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

/* ─────────── ICONS ─────────── */
const ArrowRight = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
const ArrowExt = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>);
const CopyIcon = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>);
const CheckIcon = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7"/></svg>);
const WebhookIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="36" r="6"/><circle cx="36" cy="36" r="6"/><circle cx="24" cy="10" r="6"/><path d="M19 15 12 32M29 15l7 17M18 36h12"/></svg>);
const KeyIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="24" r="10"/><path d="M26 24h18M38 18v12M44 18v12"/></svg>);
const BoxIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 4 14v20l20 10 20-10V14z"/><path d="M4 14l20 10 20-10M24 24v20"/></svg>);
const BoltIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M26 4 6 28h16l-2 16 20-24H24l2-16z"/></svg>);
const GearIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="6"/><path d="M24 2v6M24 40v6M2 24h6M40 24h6M8 8l5 5M35 35l5 5M8 40l5-5M35 13l5-5"/></svg>);
const ShieldIcon = () => (<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 8 10v10c0 10 6 17 16 20 10-3 16-10 16-20V10z"/><path d="m17 24 5 5 9-9"/></svg>);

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

/* ─────────── FLOATING ORBS ─────────── */
function FloatingOrbs() {
  const orbs = [
    { s: 8, l: "10%", t: "20%", c: "#14b8a6", d: "0s", du: "14s" },
    { s: 6, l: "85%", t: "15%", c: "#a855f7", d: "3s", du: "18s" },
    { s: 10, l: "75%", t: "70%", c: "#ff6a3d", d: "1s", du: "16s" },
    { s: 5, l: "20%", t: "80%", c: "#14b8a6", d: "5s", du: "20s" },
    { s: 7, l: "50%", t: "40%", c: "#a855f7", d: "2s", du: "17s" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((o, i) => (
        <div key={i} className="absolute rounded-full"
          style={{ width: o.s, height: o.s, left: o.l, top: o.t, background: o.c, opacity: 0.4, filter: `blur(${o.s/4}px)`, boxShadow: `0 0 ${o.s*3}px ${o.c}`,
            animation: `intg-floatOrb ${o.du} ease-in-out ${o.d} infinite` }} />
      ))}
    </div>
  );
}

function Blobs() {
  return (
    <>
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(20,184,166,0.22) 0%, rgba(20,184,166,0) 70%)", filter: "blur(80px)", animation: "intg-blob 20s ease-in-out infinite"}} />
      <div className="absolute bottom-[-200px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(168,85,247,0.18) 0%, rgba(168,85,247,0) 70%)", filter: "blur(100px)", animation: "intg-blob2 25s ease-in-out infinite"}} />
      <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.12) 0%, rgba(255,106,61,0) 70%)", filter: "blur(90px)", animation: "intg-blob3 22s ease-in-out infinite"}} />
    </>
  );
}

/* ─────────── CODE SNIPPETS ─────────── */
type Lang = "curl" | "js" | "python" | "go";

const SNIPPETS: Record<Lang, { label: string; lines: Array<{ t: string; c?: string }> }> = {
  curl: {
    label: "cURL",
    lines: [
      { t: "curl -X POST https://api.cascadx.com/v1/charges \\", c: "cmd" },
      { t: "  -H \"Authorization: Bearer sk_live_...\" \\" },
      { t: "  -H \"Content-Type: application/json\" \\" },
      { t: "  -d '{" },
      { t: "    \"amount\": 4999," },
      { t: "    \"currency\": \"THB\"," },
      { t: "    \"payment_method\": \"card_token_xxx\"," },
      { t: "    \"cascade\": true" },
      { t: "  }'" },
    ],
  },
  js: {
    label: "Node.js",
    lines: [
      { t: "import { CascadX } from '@cascadx/node';", c: "kw" },
      { t: "" },
      { t: "const cx = new CascadX(process.env.CASCADX_KEY);", c: "" },
      { t: "" },
      { t: "const charge = await cx.charges.create({", c: "" },
      { t: "  amount: 4999,", c: "" },
      { t: "  currency: 'THB',", c: "" },
      { t: "  payment_method: 'card_token_xxx',", c: "" },
      { t: "  cascade: true,", c: "" },
      { t: "});", c: "" },
    ],
  },
  python: {
    label: "Python",
    lines: [
      { t: "import cascadx", c: "kw" },
      { t: "cascadx.api_key = \"sk_live_...\"" },
      { t: "" },
      { t: "charge = cascadx.Charge.create(" },
      { t: "    amount=4999," },
      { t: "    currency=\"THB\"," },
      { t: "    payment_method=\"card_token_xxx\"," },
      { t: "    cascade=True," },
      { t: ")" },
    ],
  },
  go: {
    label: "Go",
    lines: [
      { t: "import cx \"github.com/cascadx/cascadx-go\"", c: "kw" },
      { t: "" },
      { t: "client := cx.NewClient(\"sk_live_...\")" },
      { t: "" },
      { t: "charge, err := client.Charges.Create(&cx.ChargeParams{" },
      { t: "    Amount:        4999," },
      { t: "    Currency:      \"THB\"," },
      { t: "    PaymentMethod: \"card_token_xxx\"," },
      { t: "    Cascade:       true," },
      { t: "})" },
    ],
  },
};

/* ─────────── HERO TERMINAL ─────────── */
function HeroTerminal() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [lang, setLang] = useState<Lang>("js");
  const [typed, setTyped] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setTyped([]);
    const lines = SNIPPETS[lang].lines;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(lines.slice(0, i).map(l => l.t));
      if (i >= lines.length) clearInterval(id);
    }, 160);
    return () => clearInterval(id);
  }, [visible, lang]);

  const copy = () => {
    navigator.clipboard?.writeText(SNIPPETS[lang].lines.map(l => l.t).join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div ref={ref} className="relative max-w-[540px] mx-auto w-full"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.96)", transition: "opacity 800ms ease-out, transform 800ms ease-out" }}>
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-[16px] pointer-events-none" style={{background: "linear-gradient(135deg, rgba(20,184,166,0.45), rgba(168,85,247,0.3))", filter: "blur(30px)", opacity: 0.4, animation: "intg-pulse 4s ease-in-out infinite"}} />

      <div className="relative rounded-[16px] bg-[#0a0e12] border border-white/10 overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]">
        {/* Gradient top bar */}
        <div className="h-[2px] w-full" style={{background: "linear-gradient(90deg, #14b8a6, #a855f7, #ff6a3d, #14b8a6)", backgroundSize: "200% 100%", animation: "intg-gradShift 4s linear infinite"}} />

        {/* Window chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0a0e12]/60">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <div className="font-mono text-[10px] text-white/40 uppercase tracking-wider">POST /v1/charges</div>
          <button onClick={copy} className="flex items-center gap-1.5 px-2 py-1 rounded text-white/60 hover:text-white hover:bg-white/5 transition">
            {copied ? <><span className="text-[#4ade80]"><CheckIcon /></span><span className="text-[10px] font-mono text-[#4ade80]">Copied</span></> : <><CopyIcon /><span className="text-[10px] font-mono">Copy</span></>}
          </button>
        </div>

        {/* Lang tabs */}
        <div className="flex items-center gap-1 px-3 pt-2 border-b border-white/10">
          {(Object.keys(SNIPPETS) as Lang[]).map((k) => (
            <button key={k} onClick={() => setLang(k)}
              className={`relative px-3 py-2 font-mono text-[11px] font-semibold transition-colors ${lang === k ? "text-white" : "text-white/50 hover:text-white/80"}`}>
              {SNIPPETS[k].label}
              {lang === k && <div className="absolute bottom-[-1px] left-2 right-2 h-[2px] rounded-full" style={{background: "linear-gradient(90deg, #14b8a6, #a855f7)"}} />}
            </button>
          ))}
        </div>

        {/* Code area */}
        <div className="p-5 font-mono text-[12px] leading-[1.75] min-h-[220px] overflow-x-auto">
          {typed.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-white/25 select-none shrink-0 w-4 text-right">{i + 1}</span>
              <span className="text-white/85 whitespace-pre">{highlight(line)}</span>
            </div>
          ))}
          {typed.length < SNIPPETS[lang].lines.length && (
            <span className="inline-block w-[7px] h-[14px] bg-[#14b8a6] align-middle ml-4" style={{animation: "intg-blink 0.9s step-end infinite"}} />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-[#0a0e12]/60">
          <div className="flex items-center gap-2 text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" style={{animation: "intg-pulse 1.8s ease-in-out infinite", boxShadow: "0 0 6px #4ade80"}} />
            <span className="text-[10px] font-mono">200 OK · 38ms</span>
          </div>
          <span className="text-[10px] font-mono text-white/35">cascadx.com/docs</span>
        </div>
      </div>
    </div>
  );
}

// super-light syntax highlighting
function highlight(line: string): React.ReactNode {
  // strings
  const parts: React.ReactNode[] = [];
  const regex = /("[^"]*"|'[^']*')|(\b(?:import|const|from|async|await|true|false|null|new|return|if)\b)|(\b\d+\b)|(\/\/.*$)|(curl|-X|-H|-d)|(\b[a-zA-Z_][a-zA-Z0-9_]*(?=\())/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) parts.push(line.slice(lastIdx, match.index));
    const [, str, kw, num, com, cmd, fn] = match;
    if (str) parts.push(<span key={idx++} style={{color: "#14e8c3"}}>{str}</span>);
    else if (kw) parts.push(<span key={idx++} style={{color: "#c084fc", fontWeight: 600}}>{kw}</span>);
    else if (num) parts.push(<span key={idx++} style={{color: "#ff9661"}}>{num}</span>);
    else if (com) parts.push(<span key={idx++} style={{color: "rgba(255,255,255,0.35)"}}>{com}</span>);
    else if (cmd) parts.push(<span key={idx++} style={{color: "#ff6a3d", fontWeight: 600}}>{cmd}</span>);
    else if (fn) parts.push(<span key={idx++} style={{color: "#fbbf24"}}>{fn}</span>);
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < line.length) parts.push(line.slice(lastIdx));
  return parts;
}

/* ─────────── FEATURE CARD ─────────── */
type Feat = { icon: React.ReactNode; kicker: string; title: string; body: string; grad: string; glow: string };
const feats: Feat[] = [
  { icon: <BoltIcon />, kicker: "One API", title: "Every payment method, one endpoint.", body: "Cards, wallets, bank transfers, local methods across APAC — all behind a single /charges endpoint. Add a new rail without touching your code.", grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)", glow: "rgba(20,184,166,0.4)" },
  { icon: <WebhookIcon />, kicker: "Webhooks", title: "Real-time events, signed and retried.", body: "Every state change fires a signed webhook. Idempotent delivery with exponential backoff and replay from the dashboard if your endpoint was down.", grad: "linear-gradient(135deg, #c084fc, #a855f7)", glow: "rgba(168,85,247,0.4)" },
  { icon: <KeyIcon />, kicker: "Idempotency", title: "Safe to retry, always.", body: "Pass Idempotency-Key with any request. Network dropped mid-call? Retry with the same key and you'll get the same result — never a duplicate charge.", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,106,61,0.4)" },
  { icon: <BoxIcon />, kicker: "Sandbox", title: "Mirror of production.", body: "Full sandbox with test cards per acquirer, simulated declines, 3DS flows, and chargeback testing. Flip one env var to go live — no code changes.", grad: "linear-gradient(135deg, #fbbf24, #f59e0b)", glow: "rgba(245,158,11,0.4)" },
];

function FeatCard({ f, i }: { f: Feat; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}
      className="group relative p-8 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-500 hover:-translate-y-[6px] hover:border-transparent overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 700ms ease-out ${i * 100}ms, transform 700ms ease-out ${i * 100}ms, border-color 300ms` }}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: `radial-gradient(circle at center, ${f.glow} 0%, transparent 70%)`, filter: "blur(30px)"}} />
      <div className="absolute inset-0 rounded-[var(--radius-lg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: f.grad, padding: "1.5px"}}>
        <div className="w-full h-full rounded-[var(--radius-lg)] bg-surface-el" />
      </div>
      <div className="relative">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]" style={{background: f.grad, boxShadow: `0 8px 24px -8px ${f.glow}`}}>
          {f.icon}
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] mb-2" style={{background: f.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>{f.kicker}</div>
        <div className="font-display font-[700] text-[22px] leading-tight mb-3 tracking-[-0.02em]">{f.title}</div>
        <p className="text-ink-soft leading-relaxed text-[14px] m-0">{f.body}</p>
      </div>
    </div>
  );
}

/* ─────────── TIMELINE ─────────── */
const steps = [
  { n: "01", label: "Get API keys", body: "Sign in to the dashboard, copy your sandbox and live secret keys.", time: "2 min", grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)", glow: "rgba(20,184,166,0.4)" },
  { n: "02", label: "Send a test charge", body: "Install the SDK, paste the Hello World from the docs, run.", time: "10 min", grad: "linear-gradient(135deg, #c084fc, #a855f7)", glow: "rgba(168,85,247,0.4)" },
  { n: "03", label: "Configure cascade rules", body: "Pick acquirer priority per country and currency, or let the AI decide.", time: "30 min", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,106,61,0.4)" },
  { n: "04", label: "Hook up webhooks", body: "Register your endpoint, verify the signature, handle the events you care about.", time: "20 min", grad: "linear-gradient(135deg, #fbbf24, #f59e0b)", glow: "rgba(245,158,11,0.4)" },
  { n: "05", label: "Flip the switch", body: "Swap sk_test_ for sk_live_ in your env var. You're live.", time: "Same day", grad: "linear-gradient(135deg, #fb7185, #e11d48)", glow: "rgba(225,29,72,0.4)" },
];

function StepCard({ s, i }: { s: typeof steps[0]; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="group flex items-start gap-5 p-6 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-400 hover:-translate-y-[3px] hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.15)]"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-20px)", transition: `opacity 600ms ease-out ${i * 100}ms, transform 600ms ease-out ${i * 100}ms, box-shadow 400ms` }}>
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{background: s.grad}} />
        <div className="relative w-14 h-14 rounded-xl flex items-center justify-center text-white font-display font-[800] text-[18px] transition-transform duration-400 group-hover:scale-105" style={{background: s.grad, boxShadow: `0 6px 16px -6px ${s.glow}`}}>
          {s.n}
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <div className="font-display font-[700] text-[18px] leading-tight tracking-[-0.01em]">{s.label}</div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted px-2 py-0.5 rounded-full border border-line shrink-0">{s.time}</span>
        </div>
        <p className="text-ink-soft leading-relaxed text-[14px] m-0">{s.body}</p>
      </div>
    </div>
  );
}

/* ─────────── STATS ─────────── */
function StatsRow() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const uptime = useCountUp(9999, visible);
  const latency = useCountUp(38, visible);
  const rails = useCountUp(1000, visible);
  const regions = useCountUp(14, visible);
  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
        { v: `${(uptime / 100).toFixed(2)}%`, l: "Uptime SLA", grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)" },
        { v: `${latency}ms`, l: "Decision latency (p95)", grad: "linear-gradient(135deg, #c084fc, #a855f7)" },
        { v: `${rails.toLocaleString()}+`, l: "Acquirers connected", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)" },
        { v: `${regions}`, l: "Countries supported", grad: "linear-gradient(135deg, #fbbf24, #f59e0b)" },
      ].map((s, i) => (
        <div key={i} className="text-center">
          <div className="font-display font-[800] text-[clamp(32px,4vw,44px)] leading-none mb-2" style={{background: s.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>{s.v}</div>
          <div className="text-[13px] text-ink-muted font-mono uppercase tracking-[0.06em]">{s.l}</div>
        </div>
      ))}
    </div>
  );
}

/* ─────────── RESOURCE CARDS ─────────── */
const resources = [
  { title: "API Reference", desc: "Every endpoint, parameter and response code", href: "#", grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)" },
  { title: "SDKs", desc: "Node, Python, Go, Ruby, PHP, Java", href: "#", grad: "linear-gradient(135deg, #c084fc, #a855f7)" },
  { title: "Postman collection", desc: "Try every endpoint in 1 click", href: "#", grad: "linear-gradient(135deg, #ff8a5c, #e8471b)" },
  { title: "Status page", desc: "Live uptime and incident history", href: "#", grad: "linear-gradient(135deg, #fbbf24, #f59e0b)" },
];

function ResourceCard({ r, i }: { r: typeof resources[0]; i: number }) {
  const { ref, visible } = useReveal<HTMLAnchorElement>();
  return (
    <a ref={ref} href={r.href} className="group block p-5 rounded-[var(--radius-lg)] bg-surface-el border border-line transition-all duration-300 hover:-translate-y-[3px] hover:border-transparent relative overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: `opacity 500ms ease-out ${i * 60}ms, transform 500ms ease-out ${i * 60}ms, border-color 300ms` }}>
      <div className="absolute inset-0 rounded-[var(--radius-lg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: r.grad, padding: "1.5px"}}>
        <div className="w-full h-full rounded-[var(--radius-lg)] bg-surface-el" />
      </div>
      <div className="relative flex items-center justify-between gap-3">
        <div>
          <div className="font-display font-[700] text-[15px] mb-1 flex items-center gap-1.5 tracking-[-0.01em]">
            {r.title}
            <ArrowExt />
          </div>
          <div className="text-[12.5px] text-ink-muted leading-snug">{r.desc}</div>
        </div>
      </div>
    </a>
  );
}

/* ─────────── PAGE ─────────── */
export default function IntegrationClient() {
  return (
    <>
      <style jsx global>{`
        @keyframes intg-blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(40px, -30px) scale(1.08); } 66% { transform: translate(-30px, 40px) scale(0.95); } }
        @keyframes intg-blob2 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-50px, 30px) scale(1.1); } }
        @keyframes intg-blob3 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(30px, -40px) scale(0.9); } }
        @keyframes intg-floatOrb { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-15px, -50px); } }
        @keyframes intg-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes intg-gradShift { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes intg-blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
        @keyframes intg-shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      `}</style>

      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20 md:pt-28 md:pb-24 px-5 md:px-7">
        <Blobs />
        <FloatingOrbs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.1em] mb-5" style={{background: "rgba(20,184,166,0.08)", borderColor: "rgba(20,184,166,0.3)", color: "#0d9488"}}>
              Technology · Integration
            </div>
            <h1 className="font-display font-[800] text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.035em] mb-5">
              One API. <em className="not-italic accent-sweep">Every payment method.</em>
            </h1>
            <p className="text-ink-soft text-[17px] leading-relaxed max-w-[520px] mb-7">
              A single endpoint wires you into 1,000+ acquirers across APAC, EU and LATAM. SDK, REST, webhooks — your choice. Sandbox-to-live in under a day.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="group relative inline-flex items-center gap-2.5 px-6 py-[13px] rounded-full font-display font-[700] text-[14px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(20,184,166,0.55)] overflow-hidden"
                style={{background: "linear-gradient(135deg, #2dd4bf, #14b8a6, #0d9488)"}}>
                <span className="absolute inset-0" style={{background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)", animation: "intg-shimmer 3s linear infinite"}} />
                <span className="relative">Get API keys</span>
                <span className="relative"><ArrowRight /></span>
              </Link>
              <a href="#docs" className="inline-flex items-center gap-2 px-6 py-[13px] rounded-full font-display font-[600] text-[14px] bg-white/[0.04] border border-line-strong text-ink hover:border-accent hover:bg-white/[0.08] transition">
                Read the docs
              </a>
            </div>
          </div>
          <HeroTerminal />
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(20,184,166,0.1)", color: "#0d9488"}}>What you get</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Four things every integration <em className="not-italic accent-sweep">needs</em>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
            {feats.map((f, i) => <FeatCard key={f.kicker} f={f} i={i} />)}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(168,85,247,0.1)", color: "#9333ea"}}>Go-live timeline</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Sandbox to <em className="not-italic accent-sweep">production</em>, same day.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px] mb-6">
              Most teams finish the five steps below in under 6 hours of real work. Our team joins your Slack if you want a hand on any of them.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 text-accent font-display font-[700] text-[14px] hover:gap-3 transition-all">
              Book a 30-min integration call
              <ArrowRight />
            </Link>
          </div>
          <div className="space-y-4">
            {steps.map((s, i) => <StepCard key={s.n} s={s} i={i} />)}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-20 md:py-24 px-5 md:px-7 bg-bg-alt overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-10 max-w-[720px] mx-auto">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(255,106,61,0.1)", color: "#e8471b"}}>Built for scale</div>
            <h2 className="font-display font-[800] text-[clamp(28px,3.5vw,42px)] leading-[1.1] tracking-[-0.03em]">
              A platform your <em className="not-italic accent-sweep">infra team</em> can trust.
            </h2>
          </div>
          <StatsRow />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-[12px] font-mono text-ink-muted">
            <span className="px-3 py-1.5 rounded-full border border-line bg-surface-el">PCI DSS Level 1</span>
            <span className="px-3 py-1.5 rounded-full border border-line bg-surface-el">SOC 2 Type II</span>
            <span className="px-3 py-1.5 rounded-full border border-line bg-surface-el">ISO 27001</span>
            <span className="px-3 py-1.5 rounded-full border border-line bg-surface-el">GDPR · PDPA</span>
            <span className="px-3 py-1.5 rounded-full border border-line bg-surface-el">3DS2 everywhere</span>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="docs" className="relative py-20 md:py-28 px-5 md:px-7 overflow-hidden">
        <Blobs />
        <div className="relative max-w-[var(--max)] mx-auto">
          <div className="text-center mb-10 max-w-[720px] mx-auto">
            <div className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] mb-3 px-2.5 py-1 rounded-full" style={{background: "rgba(245,158,11,0.1)", color: "#d97706"}}>Developer resources</div>
            <h2 className="font-display font-[800] text-[clamp(28px,3.5vw,42px)] leading-[1.1] tracking-[-0.03em]">
              Everything a <em className="not-italic accent-sweep">dev team</em> would want.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1100px] mx-auto">
            {resources.map((r, i) => <ResourceCard key={r.title} r={r} i={i} />)}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
