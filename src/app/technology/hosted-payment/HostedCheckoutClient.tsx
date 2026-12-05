"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

/* ──────────────────────── ICONS ──────────────────────── */
const CreateIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="10" width="32" height="28" rx="4" />
    <path d="M14 20h20M14 28h12" />
    <circle cx="36" cy="28" r="2" fill="currentColor" stroke="none" />
  </svg>
);
const ShareIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="14" cy="24" r="4" />
    <circle cx="34" cy="14" r="4" />
    <circle cx="34" cy="34" r="4" />
    <path d="m17.5 22 13-6M17.5 26l13 6" />
  </svg>
);
const RecoverIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 30a12 12 0 1 0 2-10" />
    <path d="M12 16v6h6" />
    <path d="M24 18v8l6 4" />
  </svg>
);
const CascadeIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="12" height="8" rx="2" />
    <rect x="18" y="20" width="12" height="8" rx="2" />
    <rect x="32" y="32" width="12" height="8" rx="2" />
    <path d="M10 16v4M24 28v4" strokeDasharray="2 2" />
  </svg>
);
const GlobeIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="24" cy="24" r="18" />
    <ellipse cx="24" cy="24" rx="10" ry="18" />
    <path d="M6 24h36M8 15h32M8 33h32" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 4 8 10v10c0 10 6 17 16 20 10-3 16-10 16-20V10z" />
    <path d="m17 24 5 5 9-9" />
  </svg>
);
const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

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

/* ──────────────────────── 3-STEP FLOW ──────────────────────── */
const steps = [
  {
    num: "01",
    icon: <CreateIcon />,
    title: "Create",
    body: "Spin up a branded checkout link in minutes. Your logo, your colors, your terms — no engineering required.",
  },
  {
    num: "02",
    icon: <ShareIcon />,
    title: "Share",
    body: "Drop the link anywhere — WhatsApp, email, invoice, campaign landing. Works everywhere a link does.",
  },
  {
    num: "03",
    icon: <RecoverIcon />,
    title: "Recover",
    body: "Instead of a 'payment failed' screen, we cascade across 1,000+ acquirers until one approves.",
  },
];

type Step = { num: string; icon: React.ReactNode; title: string; body: string };

function StepCard({ s, i }: { s: Step; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="relative bg-surface-el border border-line rounded-[var(--radius-lg)] p-8 transition-all duration-300 hover:-translate-y-[4px] hover:border-accent/40 hover:shadow-[0_28px_52px_-16px_rgba(0,0,0,0.3)]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 700ms ease-out ${i * 120}ms, transform 700ms ease-out ${i * 120}ms, box-shadow 300ms, border-color 300ms`,
      }}
    >
      <div className="flex items-start justify-between mb-5">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ff8a5c] to-[#e8471b] flex items-center justify-center text-white shadow-[0_6px_20px_-6px_rgba(255,106,61,0.5)]">
          {s.icon}
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">{s.num}</span>
      </div>
      <div className="font-display font-[700] text-[22px] leading-tight mb-3 tracking-[-0.02em]">{s.title}</div>
      <p className="text-ink-soft leading-relaxed text-[15px] m-0">{s.body}</p>
    </div>
  );
}

function StepsFlow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1100px] mx-auto relative">
      {steps.map((s, i) => <StepCard key={s.num} s={s} i={i} />)}
    </div>
  );
}

/* ──────────────────────── CHECKOUT MOCKUP (SVG/CSS) ──────────────────────── */
function CheckoutMockup() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="max-w-[420px] mx-auto"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.98)",
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
      }}
    >
      <div className="rounded-[20px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45),0_12px_32px_-12px_rgba(255,106,61,0.25)] border border-line bg-[#faf8f2]">
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-[#eceae2] border-b border-line">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff6a5a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5bf50]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#4fc764]" />
          <span className="ml-3 flex-1 text-[11px] text-ink-muted font-mono truncate">pay.thaioperator.com/<span className="text-accent">cx</span>/tx_8f3e</span>
        </div>
        {/* Checkout body */}
        <div className="p-6 flex flex-col gap-5">
          {/* Merchant header (placeholder) */}
          <div className="flex items-center gap-3 pb-4 border-b border-line">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2a2a2e] to-[#1c1c1f] flex items-center justify-center font-display font-[800] text-white text-[16px] tracking-[-0.03em]">T</div>
            <div>
              <div className="font-display font-[700] text-[16px] leading-tight tracking-[-0.01em]">Thai Operator</div>
              <div className="text-[11px] text-ink-muted">Secure checkout</div>
            </div>
          </div>
          {/* Amount */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-1 font-semibold">Amount due</div>
            <div className="font-display font-[800] text-[38px] leading-none tracking-[-0.03em]">฿ 2,490<span className="text-[18px] text-ink-muted font-[600] ml-1">.00</span></div>
          </div>
          {/* Payment methods — 4 rows */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 p-3 rounded-xl border border-accent bg-accent/[0.05] cursor-default">
              <div className="w-8 h-8 rounded-md bg-white border border-line flex items-center justify-center text-[10px] font-black" style={{color: "#1a1f71"}}>VISA</div>
              <div className="flex-1 text-[14px] font-medium">Card · Visa, Mastercard, Amex</div>
              <div className="w-4 h-4 rounded-full border-2 border-accent flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-accent" /></div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-line cursor-default">
              <div className="w-8 h-8 rounded-md flex items-center justify-center text-[8px] font-black text-white" style={{background: "#002d72"}}>PP</div>
              <div className="flex-1 text-[14px]">PromptPay QR</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-line cursor-default">
              <div className="w-8 h-8 rounded-md flex items-center justify-center text-[9px] font-black text-white" style={{background: "#1677ff"}}>Ali</div>
              <div className="flex-1 text-[14px]">Alipay</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-line cursor-default">
              <div className="w-8 h-8 rounded-md flex items-center justify-center text-[8px] font-black text-white" style={{background: "#09b83e"}}>WeC</div>
              <div className="flex-1 text-[14px]">WeChat Pay</div>
            </div>
          </div>
          {/* Pay button */}
          <button
            className="w-full py-4 rounded-full font-display font-[700] text-[16px] text-white shadow-[0_8px_30px_-8px_rgba(255,106,61,0.55)] transition-transform hover:-translate-y-0.5"
            style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
          >
            Pay ฿ 2,490.00
          </button>
          {/* Footer */}
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-ink-muted font-mono uppercase tracking-[0.1em]">
            <ShieldIcon />
            <span>Secured by</span>
            <span className="font-display font-[800] text-ink tracking-[-0.02em]">CascadX<span className="inline-block w-1 h-1 rounded-full bg-accent ml-0.5 align-middle" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── FEATURES (3 CARDS) ──────────────────────── */
const features = [
  {
    icon: <CascadeIcon />,
    kicker: "Built-in cascading",
    title: "Declines become retries.",
    body: "If Stripe says no, Adyen tries. If Adyen says no, Worldpay is next. Up to 1,000+ acquirers per transaction, chosen in real-time by our routing engine — all on the same hosted page.",
  },
  {
    icon: <GlobeIcon />,
    kicker: "APAC-first",
    title: "Local methods, first-class.",
    body: "QRIS, PromptPay, GCash, DANA, UPI, Alipay, WeChat Pay — not add-ons, not an afterthought. Ship local coverage the day you launch in every APAC market you operate.",
  },
  {
    icon: <ShieldIcon />,
    kicker: "Zero PCI burden",
    title: "Card data never touches you.",
    body: "Tokenization, 3DS 2.0, encryption — all handled on our PCI DSS Level 1 infrastructure. Your servers never see a card number. Your PCI scope drops from SAQ D to SAQ A.",
  },
];

type Feature = { icon: React.ReactNode; kicker: string; title: string; body: string };

function FeatureCard({ f, i }: { f: Feature; i: number }) {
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
        {f.icon}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-deep mb-2">{f.kicker}</div>
      <div className="font-display font-[700] text-[22px] leading-tight mb-3 tracking-[-0.02em]">{f.title}</div>
      <p className="text-ink-soft leading-relaxed text-[14px] m-0">{f.body}</p>
    </div>
  );
}

function FeatureCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
      {features.map((f, i) => <FeatureCard key={f.kicker} f={f} i={i} />)}
    </div>
  );
}

/* ──────────────────────── OPS/TEAM SECTION ──────────────────────── */
const opsFeatures = [
  "Dedicated dashboard for sales ops to spin up one-off checkout links",
  "Consolidated payment data across all methods — one source of truth",
  "Thai, English, Vietnamese & Tagalog interface for customer-facing checkout",
  "Role-based team permissions (admin, operator, viewer, finance)",
  "Webhooks + full REST API for programmatic creation",
  "Automatic 3DS 2.0 challenge flow with risk-based exemptions",
];

function OpsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="max-w-[900px] mx-auto"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
        {opsFeatures.map((f, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="shrink-0 mt-[6px] w-4 h-4 rounded-full bg-accent/15 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#ff6a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6 2.5 2.5L9.5 3.5" /></svg>
            </div>
            <span className="text-ink-soft leading-relaxed text-[15px]">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────── PAGE ──────────────────────── */
export default function HostedCheckoutClient() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-32 px-5 md:px-7">
        {/* Aurora */}
        <div className="absolute top-[-200px] right-[-300px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.22) 0%, rgba(255,106,61,0) 70%)", filter: "blur(80px)"}} />
        <div className="absolute bottom-[-250px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background: "radial-gradient(circle, rgba(255,106,61,0.12) 0%, rgba(255,106,61,0) 70%)", filter: "blur(100px)"}} />

        <div className="relative max-w-[var(--max)] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left: Headline */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-[12px] font-bold uppercase tracking-[0.1em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#ff6a3d] animate-[pulse_1.8s_ease-in-out_infinite]" />
              Hosted Checkout
            </div>
            <h1 className="font-display font-[800] text-[clamp(44px,6vw,72px)] leading-[1.02] tracking-[-0.035em] mb-6">
              A checkout page that <em className="not-italic text-accent">fights</em> for every transaction.
            </h1>
            <p className="text-ink-soft text-[18px] leading-relaxed max-w-[520px] mb-8">
              Zero-code, branded, PCI-safe. Drop a payment link anywhere — chat, email, ad — and we&apos;ll cascade across 1,000+ acquirers until one approves.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)]"
                style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
              >
                Start today
                <ArrowRight />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[600] text-[15px] bg-white/[0.04] border border-line-strong text-ink hover:border-accent hover:bg-white/[0.08] transition-all duration-250"
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Right: Checkout mockup */}
          <div>
            <CheckoutMockup />
          </div>
        </div>
      </section>

      {/* 3-STEP FLOW */}
      <section id="how-it-works" className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[760px] mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">Sell online — without a website</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              From setup to selling, <em className="not-italic text-accent">in hours</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              No frontend code. No PCI compliance project. No third-party integrations to glue together. Create a checkout, drop the link anywhere, cascade on decline.
            </p>
          </div>
          <StepsFlow />
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="relative py-20 md:py-28 px-5 md:px-7">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">What makes it different</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Not another hosted <em className="not-italic text-accent">checkout page</em>.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              Every hosted checkout on the market gives you a branded form. CascadX gives you a branded form with the routing engine behind it.
            </p>
          </div>
          <FeatureCards />
        </div>
      </section>

      {/* OPS SECTION */}
      <section className="relative py-20 md:py-28 px-5 md:px-7 bg-bg-alt">
        <div className="max-w-[var(--max)] mx-auto">
          <div className="text-center mb-14 max-w-[720px] mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">For teams, not just engineers</div>
            <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,54px)] leading-[1.08] tracking-[-0.03em] mb-5">
              Your sales ops can spin up <em className="not-italic text-accent">one-off links</em>. Your devs get a full API.
            </h2>
            <p className="text-ink-soft leading-relaxed text-[17px]">
              Sales reps create custom payment pages for individual deals without touching code. Engineers get programmatic access for recurring flows and internal tools.
            </p>
          </div>
          <OpsSection />
        </div>
      </section>

      {/* TRUST / PILOT */}
      <section className="relative py-20 md:py-28 px-5 md:px-7">
        <div className="max-w-[var(--max)] mx-auto text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-deep mb-3">In pilot now</div>
          <h2 className="font-display font-[800] text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.03em] mb-5 max-w-[720px] mx-auto">
            Running with iGaming and high-risk operators across <em className="not-italic text-accent">Thailand, Vietnam, and the Philippines</em>.
          </h2>
          <p className="text-ink-soft leading-relaxed text-[17px] max-w-[620px] mx-auto mb-8">
            We&apos;re onboarding a handful of pilots — operators seeing 15–20% recovery on previously-declined transactions in the first week.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-display font-[700] text-[15px] text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,106,61,0.55)]"
            style={{background: "linear-gradient(180deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)"}}
          >
            Request a pilot slot
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
