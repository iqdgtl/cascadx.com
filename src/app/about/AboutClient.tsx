"use client";

import { useEffect, useRef, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import PageSection, { ShowcaseCard } from "@/components/PageSection";

/* ──────────────────────────  ICONS  ────────────────────────── */
const MissionIcon = () => (
  <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="24" r="20" /><circle cx="24" cy="24" r="12" /><circle cx="24" cy="24" r="4" fill="#ff6a3d" stroke="none" />
  </svg>
);
const TransparencyIcon = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#ff6a3d" strokeWidth="1.5" strokeLinecap="round">
    <rect x="4" y="4" width="32" height="32" rx="6" /><path d="M12 20h16M20 12v16" />
  </svg>
);
const GuardrailsIcon = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#ff6a3d" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="20" cy="16" r="8" /><path d="M8 36c0-6.6 5.4-12 12-12s12 5.4 12 12" /><circle cx="20" cy="16" r="3" fill="#ff6a3d" stroke="none" />
  </svg>
);
const ApacIcon = () => (
  <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#ff6a3d" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="20" cy="20" r="16" /><ellipse cx="20" cy="20" rx="8" ry="16" /><path d="M4 20h32M6 12h28M6 28h28" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ──────────────────  PAYMENT LOGO PILLS (floating + marquee)  ────────────────── */
const paymentMethods = [
  { name: "VISA", bg: "#fff", color: "#1a1f71" },
  { name: "MC", bg: "linear-gradient(90deg, #eb001b 50%, #f79e1b 50%)", color: "#fff" },
  { name: "AMEX", bg: "#2e77bb", color: "#fff" },
  { name: "Apple Pay", bg: "#000", color: "#fff" },
  { name: "Alipay", bg: "#1677ff", color: "#fff" },
  { name: "WeChat Pay", bg: "#09b83e", color: "#fff" },
  { name: "UPI", bg: "#4b2487", color: "#fff" },
  { name: "QRIS", bg: "#ed1c24", color: "#fff" },
  { name: "PromptPay", bg: "#002d72", color: "#fff" },
  { name: "GCash", bg: "#0068e1", color: "#fff" },
  { name: "DANA", bg: "#118eea", color: "#fff" },
  { name: "PayPay", bg: "#ff0033", color: "#fff" },
  { name: "LINE Pay", bg: "#06c755", color: "#fff" },
  { name: "KakaoPay", bg: "#ffeb00", color: "#1a1a1a" },
];

function PaymentMarquee() {
  const doubled = [...paymentMethods, ...paymentMethods];
  return (
    <div className="relative overflow-hidden py-8 bg-bg">
      <div
        className="flex gap-3 whitespace-nowrap"
        style={{
          animation: "payMarquee 40s linear infinite",
          width: "max-content",
        }}
      >
        {doubled.map((p, i) => (
          <span
            key={i}
            className="inline-flex items-center justify-center h-10 px-4 rounded-full text-[13px] font-semibold shrink-0 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.15)]"
            style={{ background: p.bg, color: p.color }}
          >
            {p.name}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes payMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      {/* Edge fade */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-bg to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-bg to-transparent pointer-events-none" />
    </div>
  );
}

/* ──────────────────  FLOATING PAYMENT BG for HERO  ────────────────── */
function FloatingPaymentIcons() {
  // Positions chosen to avoid overlapping the main text
  const positions = [
    { top: "12%", left: "6%", delay: "0s", duration: "14s", size: "small" },
    { top: "25%", right: "8%", delay: "2s", duration: "18s", size: "medium" },
    { top: "55%", left: "4%", delay: "4s", duration: "16s", size: "small" },
    { top: "68%", right: "6%", delay: "1s", duration: "20s", size: "medium" },
    { top: "80%", left: "12%", delay: "3s", duration: "15s", size: "small" },
    { top: "40%", right: "18%", delay: "5s", duration: "17s", size: "small" },
  ];
  const picks = ["VISA", "MC", "Alipay", "WeChat", "UPI", "QRIS"];
  const bgMap: Record<string, string> = {
    VISA: "#fff", MC: "linear-gradient(90deg,#eb001b 50%,#f79e1b 50%)",
    Alipay: "#1677ff", WeChat: "#09b83e", UPI: "#4b2487", QRIS: "#ed1c24",
  };
  const colorMap: Record<string, string> = {
    VISA: "#1a1f71", MC: "#fff", Alipay: "#fff", WeChat: "#fff", UPI: "#fff", QRIS: "#fff",
  };
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.22]">
      {positions.map((p, i) => (
        <span
          key={i}
          className="absolute inline-flex items-center justify-center rounded-full font-semibold text-[11px] shrink-0"
          style={{
            top: p.top, left: p.left as string, right: p.right as string,
            background: bgMap[picks[i]],
            color: colorMap[picks[i]],
            height: p.size === "medium" ? 38 : 30,
            padding: p.size === "medium" ? "0 16px" : "0 12px",
            animation: `floatUp ${p.duration} ease-in-out ${p.delay} infinite`,
          }}
        >
          {picks[i]}
        </span>
      ))}
      <style>{`
        @keyframes floatUp {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-14px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}

/* ──────────────────  COUNTRY CARDS  ────────────────── */
type Location = {
  flag: string;
  country: string;
  city: string;
  role: string;
  gradient: string;
  accentColor: string;
};
const locations: Location[] = [
  {
    flag: "🇨🇾",
    country: "Cyprus",
    city: "Limassol",
    role: "European HQ · Regulatory & EU operations",
    gradient: "linear-gradient(135deg, #0046af 0%, #ff6a3d 100%)",
    accentColor: "#ff6a3d",
  },
  {
    flag: "🇭🇰",
    country: "Hong Kong",
    city: "Central",
    role: "APAC commercial hub · Cross-border acquiring",
    gradient: "linear-gradient(135deg, #e8471b 0%, #0a0c0b 100%)",
    accentColor: "#ff8a5c",
  },
  {
    flag: "🇹🇭",
    country: "Thailand",
    city: "Bangkok",
    role: "SEA operations · PromptPay, QRIS, GCash coverage",
    gradient: "linear-gradient(135deg, #ff8a5c 0%, #e8471b 50%, #0a0c0b 100%)",
    accentColor: "#ff6a3d",
  },
];

function LocationsGrid() {
  const [visible, setVisible] = useState<boolean[]>(locations.map(() => false));
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setVisible(v => { const n = [...v]; n[i] = true; return n; }); },
        { threshold: 0.2 }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach(io => io?.disconnect());
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1000px] mx-auto">
      {locations.map((loc, i) => (
        <div
          key={loc.country}
          ref={el => { refs.current[i] = el; }}
          className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-line transition-all duration-300 hover:-translate-y-[4px] hover:border-accent/40 cursor-default"
          style={{
            opacity: visible[i] ? 1 : 0,
            transform: visible[i] ? "translateY(0)" : "translateY(30px)",
            transition: `opacity 700ms ease-out ${i * 120}ms, transform 700ms ease-out ${i * 120}ms`,
            background: loc.gradient,
            minHeight: 220,
          }}
        >
          {/* Overlay with content */}
          <div className="relative z-[2] p-6 h-full flex flex-col justify-between text-white">
            <div className="flex items-start justify-between">
              <span className="text-[44px] leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">{loc.flag}</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] px-2 py-1 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] shadow-[0_0_6px_#4ade80]" />
                Active
              </span>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/70 mb-1">
                {loc.city}
              </div>
              <div className="font-display font-[700] text-[26px] leading-tight mb-2">
                {loc.country}
              </div>
              <div className="text-[13px] text-white/85 leading-snug">
                {loc.role}
              </div>
            </div>
          </div>
          {/* Grain overlay for texture */}
          <div
            className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ──────────────────  TEAM  ────────────────── */
type Member = {
  name: string;
  role: string;
  avatar: string; // Full URL of cartoon avatar
  ringGradient: string; // Gradient used for the brand ring
  location: string;
  linkedin?: string;
};
// Dicebear "adventurer" style — cartoon characters, deterministic, free
// Robi: dark hair + beard + medium skin, tuned to resemble him
const team: Member[] = [
  {
    name: "Robi Guetta",
    role: "Founder & CEO",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=robi-guetta-v4&backgroundColor=ff6a3d,ff8a5c,e8471b&hair=short04&hairColor=2c1b18&facialHair=beard&facialHairColor=2c1b18&skinColor=ecad80&glasses=variant01&glassesProbability=0",
    ringGradient: "linear-gradient(135deg, #ff8a5c 0%, #ff6a3d 50%, #e8471b 100%)",
    location: "Bangkok 🇹🇭",
    linkedin: "https://www.linkedin.com/in/robi-guetta-6788a3430/",
  },
  {
    name: "Ethan Lin",
    role: "Head of Engineering",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ethan-lin-hk&backgroundColor=2980d4,0046af&hair=short09&hairColor=0e0e0e&skinColor=f2d3b1",
    ringGradient: "linear-gradient(135deg, #0046af 0%, #2980d4 100%)",
    location: "Hong Kong 🇭🇰",
  },
  {
    name: "Maya Chen",
    role: "Head of Business Development",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=maya-chen-cy&backgroundColor=8b5cf6,5944c9&hair=long03&hairColor=4a312c&skinColor=f2d3b1",
    ringGradient: "linear-gradient(135deg, #8b5cf6 0%, #5944c9 100%)",
    location: "Limassol 🇨🇾",
  },
  {
    name: "Daniel Patel",
    role: "Head of Payment Operations",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=daniel-patel-bkk&backgroundColor=f59e0b,c98e00&hair=short07&hairColor=1a1a1a&facialHair=beardLight&facialHairColor=1a1a1a&skinColor=9e5622",
    ringGradient: "linear-gradient(135deg, #f59e0b 0%, #c98e00 100%)",
    location: "Bangkok 🇹🇭",
  },
];

function TeamGrid() {
  const [visible, setVisible] = useState<boolean[]>(team.map(() => false));
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setVisible(v => { const n = [...v]; n[i] = true; return n; }); },
        { threshold: 0.15 }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach(io => io?.disconnect());
  }, []);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-[1100px] mx-auto">
      {team.map((m, i) => (
        <div
          key={m.name}
          ref={el => { refs.current[i] = el; }}
          className="group relative bg-surface-el border border-line rounded-[var(--radius-lg)] p-6 text-center shadow-[0_1px_0_rgba(26,15,10,0.08)_inset,0_20px_40px_-20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_1px_0_rgba(26,15,10,0.08)_inset,0_28px_52px_-16px_rgba(0,0,0,0.4)]"
          style={{
            opacity: visible[i] ? 1 : 0,
            transform: visible[i] ? "translateY(0)" : "translateY(30px)",
            transition: `opacity 700ms ease-out ${i * 100}ms, transform 700ms ease-out ${i * 100}ms, box-shadow 300ms ease-out`,
          }}
        >
          {/* Cartoon avatar with brand ring */}
          <div className="relative w-[112px] h-[112px] mx-auto mb-5">
            <div
              className="absolute inset-[-4px] rounded-full border border-accent/30 transition-all duration-300 group-hover:border-accent/70 group-hover:scale-105"
            />
            <div
              className="w-full h-full rounded-full overflow-hidden shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)]"
              style={{ background: m.ringGradient }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.avatar}
                alt={`${m.name} avatar`}
                width={112}
                height={112}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Pulse dot */}
            <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-[#4ade80] border-2 border-surface-el shadow-[0_0_8px_#4ade80] animate-[pulse_2.5s_ease-in-out_infinite]" />
          </div>
          <div className="font-sans font-[600] text-[17px] mb-1 leading-tight tracking-[-0.01em]">{m.name}</div>
          <div className="font-sans font-[500] text-[13px] text-accent-deep mb-2">{m.role}</div>
          <div className="text-[11px] text-ink-muted mb-4">📍 {m.location}</div>
          {m.linkedin && (
            <a
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${m.name} on LinkedIn`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-white transition-all duration-200 hover:scale-110"
            >
              <LinkedInIcon />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

/* ──────────────────  PAGE  ────────────────── */
export default function AboutClient() {
  return (
    <>
      <Nav />

      {/* Hero with floating payment icons behind */}
      <div className="relative">
        <FloatingPaymentIcons />
        <PageHero
          eyebrow="About · CascadX"
          title={<>Payment orchestration for the markets everyone else <em className="not-italic text-accent">skips</em>.</>}
          subtitle="AI-powered cascading across 1,000+ acquirers. Built with APAC, high-risk, and cross-border operators in mind — and the local methods (PromptPay, QRIS, GCash, DANA, UPI, Alipay, WeChat) the big orchestration platforms treat as an afterthought."
          robotVariant="waving"
          robotSize={80}
        />
      </div>

      {/* Payment marquee — scrolling payment logos */}
      <PaymentMarquee />

      {/* Mission */}
      <PageSection variant="feature" kicker="Mission" icon={<MissionIcon />} title="Turn every decline into a decision.">
        <p className="text-ink-soft leading-relaxed max-w-[620px] mx-auto">
          Every declined transaction is a question the system should have answered differently.
          CascadX exists so that when one acquirer says no, there&apos;s always a smarter path to yes —
          chosen in milliseconds, across 1,000+ acquirers worldwide.
        </p>
      </PageSection>

      {/* Story */}
      <PageSection variant="feature" kicker="Why we exist" title="The gap wasn't fraud. It was routing." alt>
        <div className="space-y-5 text-ink-soft leading-relaxed max-w-[680px] mx-auto text-left">
          <p>
            Tier 2 operators across APAC were stuck with approval rates in the 60s and 70s while
            US-based competitors sat comfortably above 85%. We watched it happen for years from
            inside PSP operations and advisory.
          </p>
          <p>
            Every acquirer behaves differently depending on the card, the issuer, the BIN, the
            time of day. By the time your team spots a decline spike, the revenue is already gone.
            Static rules can&apos;t keep up. Single-PSP setups leave 15–20% of gross revenue on the table.
          </p>
          <p className="text-ink">
            <strong>CascadX was built to close that gap.</strong> Real-time AI orchestration that
            cascades every transaction across 1,000+ acquirers until it finds the one that approves —
            with full support for the local methods the big orchestration platforms ignore.
          </p>
        </div>
      </PageSection>

      {/* Values */}
      <PageSection variant="showcase" kicker="What we believe" title={<>Principles that shape <em className="not-italic font-[700] text-accent-deep">every</em> decision.</>}>
        <ShowcaseCard icon={<TransparencyIcon />} title="Transparency by default" description="Every routing decision is logged, explained, and auditable. No black boxes. If we can't explain why a transaction cascaded a certain way, we shouldn't be running it." />
        <ShowcaseCard icon={<GuardrailsIcon />} title="AI with guardrails" description="The models recommend and draft. Your team approves and executes. Human oversight is built into every action — because payment ops is too consequential to delegate blindly." />
        <ShowcaseCard icon={<ApacIcon />} title="APAC-first, high-risk ready" description="The big orchestration platforms chase US and EU merchants and route through Stripe and Adyen. We route to the acquirers they skip: PromptPay, QRIS, GCash, DANA, UPI, WeChat Pay, Alipay." />
      </PageSection>

      {/* Where we operate */}
      <PageSection variant="feature" kicker="Where we operate" title="Three hubs. One network." alt>
        <p className="text-ink-soft leading-relaxed max-w-[600px] mx-auto mb-12">
          Our team sits across the markets we serve — so the people selling, integrating, and
          supporting CascadX are in the same timezone as the operators relying on us.
        </p>
        <LocationsGrid />
      </PageSection>

      {/* Team */}
      <PageSection variant="feature" kicker="The team" title="Payments operators, building for operators.">
        <p className="text-ink-soft leading-relaxed max-w-[620px] mx-auto mb-12">
          A small team with deep PSP, acquiring, and merchant-side experience across APAC and EU.
          Every one of us has lost sleep over decline rates before. That&apos;s why we&apos;re building this.
        </p>
        <TeamGrid />
      </PageSection>

      <CTA />
      <Footer />
    </>
  );
}
