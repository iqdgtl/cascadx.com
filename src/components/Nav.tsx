"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, type ReactNode } from "react";
import Logo from "./ui/Logo";

/* ─────────── ICONS ─────────── */
const Ic = {
  routing: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h8a4 4 0 0 1 4 4v4a4 4 0 0 0 4 4h2M15 3l6 3-6 3M15 15l6 3-6 3"/></svg>),
  integration: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>),
  link: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7 0l4-4a5 5 0 1 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l1-1"/></svg>),
  cart: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 13h12l2-8H6"/></svg>),
  dice: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/><circle cx="16" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>),
  heart: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>),
  users: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>),
  mail: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>),
  shield: (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 5v6c0 5 3 9 8 11 5-2 8-6 8-11V5l-8-3z"/></svg>),
  lock: (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>),
  cookie: (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10c-2 0-3-1-3-3s-2-3-4-2-4-2-3-4 0-3-0-3z"/></svg>),
  sparkle: (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 7.2L22 10l-7.6 2.8L12 20l-2.4-7.2L2 10l7.6-2.8z"/></svg>),
};

/* ─────────── TYPES ─────────── */
type RichItem = {
  label: string;
  href: string;
  desc?: string;
  icon?: ReactNode;
  grad?: string;
  glow?: string;
};
type RichGroup = {
  label: string;
  kind: "wide" | "medium" | "tight";
  items: RichItem[];
  featured?: RichItem & { kicker?: string; badge?: string };
  showLive?: boolean;
};

const navGroups: RichGroup[] = [
  {
    label: "About Us",
    kind: "tight",
    items: [
      { label: "Who we are", href: "/about", desc: "Our story, mission, and team",
        icon: Ic.users, grad: "linear-gradient(135deg, #fbbf24, #f59e0b)", glow: "rgba(245,158,11,0.35)" },
      { label: "Contact us", href: "/contact", desc: "Book a demo or ask us anything",
        icon: Ic.mail, grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,106,61,0.35)" },
    ],
  },
  {
    label: "Our Solutions",
    kind: "medium",
    items: [
      { label: "E-Commerce", href: "/solutions/ecommerce", desc: "Recover revenue on every cart",
        icon: Ic.cart, grad: "linear-gradient(135deg, #60a5fa, #3b82f6)", glow: "rgba(59,130,246,0.4)" },
      { label: "iGaming", href: "/solutions/igaming", desc: "Built for high-risk, high-volume operators",
        icon: Ic.dice, grad: "linear-gradient(135deg, #f87171, #ef4444)", glow: "rgba(239,68,68,0.4)" },
      { label: "Dating", href: "/solutions/dating", desc: "Lower friction, higher retention",
        icon: Ic.heart, grad: "linear-gradient(135deg, #fb7185, #e11d48)", glow: "rgba(225,29,72,0.4)" },
    ],
  },
  {
    label: "Technology",
    kind: "wide",
    items: [
      { label: "AI Routing", href: "/technology/ai-routing", desc: "Cascading across 1,000+ acquirers in ms",
        icon: Ic.routing, grad: "linear-gradient(135deg, #ff8a5c, #e8471b)", glow: "rgba(255,106,61,0.45)" },
      { label: "Payment Links", href: "/technology/payment-link", desc: "Zero-code checkout with built-in cascade",
        icon: Ic.link, grad: "linear-gradient(135deg, #c084fc, #a855f7)", glow: "rgba(168,85,247,0.45)" },
      { label: "Integration", href: "/technology/integration", desc: "5 lines to live. REST, SDKs, webhooks",
        icon: Ic.integration, grad: "linear-gradient(135deg, #2dd4bf, #14b8a6)", glow: "rgba(20,184,166,0.45)" },
    ],
    featured: {
      label: "CascadX AI",
      href: "/cascadx-ai",
      kicker: "Introducing",
      desc: "Two AIs in one platform. One watches. One acts.",
      badge: "NEW",
    },
    showLive: true,
  },
  {
    label: "Terms",
    kind: "tight",
    items: [
      { label: "Terms and Conditions", href: "/terms", desc: "The legal bits",
        icon: Ic.shield, grad: "linear-gradient(135deg, #94a3b8, #64748b)", glow: "rgba(100,116,139,0.3)" },
      { label: "Privacy Policy", href: "/privacy", desc: "How we handle your data",
        icon: Ic.lock, grad: "linear-gradient(135deg, #94a3b8, #64748b)", glow: "rgba(100,116,139,0.3)" },
      { label: "Cookies Settings", href: "/cookies", desc: "Opt out of non-essentials",
        icon: Ic.cookie, grad: "linear-gradient(135deg, #94a3b8, #64748b)", glow: "rgba(100,116,139,0.3)" },
    ],
  },
];

/* ─────────── CHEVRON ─────────── */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={`opacity-50 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/* ─────────── ITEM CARD ─────────── */
function ItemCard({ item, onClick, compact = false }: { item: RichItem; onClick: () => void; compact?: boolean }) {
  const pathname = usePathname();
  const active = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className="group relative flex items-start gap-3 p-3 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-[1px]"
      style={active ? { background: "rgba(255,106,61,0.04)" } : undefined}
    >
      {/* Icon badge with glow on hover */}
      <div className="relative shrink-0">
        <div
          className="absolute inset-0 rounded-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 blur-md"
          style={{ background: item.grad }}
        />
        <div
          className={`relative ${compact ? "w-9 h-9" : "w-10 h-10"} rounded-[10px] flex items-center justify-center text-white transition-transform duration-400 group-hover:scale-105 group-hover:-rotate-6`}
          style={{ background: item.grad, boxShadow: `0 4px 12px -4px ${item.glow}` }}
        >
          {item.icon}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 pt-0.5">
        <div className={`font-display font-[700] ${compact ? "text-[14px]" : "text-[15px]"} text-ink leading-tight tracking-[-0.01em] flex items-center gap-1.5`}>
          {item.label}
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
            style={{ color: "#e8471b" }}
          >
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
        </div>
        {item.desc && (
          <div className={`${compact ? "text-[11.5px]" : "text-[12.5px]"} text-ink-muted leading-snug mt-0.5`}>{item.desc}</div>
        )}
      </div>
    </Link>
  );
}

/* ─────────── FEATURED AI ROW ─────────── */
function FeaturedAI({ item, onClick }: { item: NonNullable<RichGroup["featured"]>; onClick: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className="group relative block rounded-xl overflow-hidden transition-transform duration-300 hover:-translate-y-[1px]"
      style={{ background: "#0a0c0b" }}
    >
      {/* Gradient aurora bg */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(255,106,61,0.25), transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(168,85,247,0.2), transparent 50%)" }} />
      {/* Animated gradient bar on top */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, #ff6a3d, #a855f7, #14b8a6, #ff6a3d)", backgroundSize: "200% 100%", animation: "nav-grad-shift 4s linear infinite" }} />
      {/* Floating sparkles */}
      <div className="absolute top-3 right-20 opacity-40 text-white" style={{ animation: "nav-float 4s ease-in-out infinite" }}>
        <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 7.2L22 10l-7.6 2.8L12 20l-2.4-7.2L2 10l7.6-2.8z"/></svg>
      </div>
      <div className="absolute bottom-3 right-40 opacity-30 text-white" style={{ animation: "nav-float 5s ease-in-out infinite 1s" }}>
        <svg width="6" height="6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 7.2L22 10l-7.6 2.8L12 20l-2.4-7.2L2 10l7.6-2.8z"/></svg>
      </div>

      <div className="relative flex items-center gap-4 p-4">
        {/* Sparkle avatar with pulse */}
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-xl blur-lg opacity-60" style={{ background: "linear-gradient(135deg, #ff8a5c, #a855f7)", animation: "nav-pulse 2.5s ease-in-out infinite" }} />
          <div className="relative w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg, #ff8a5c, #e8471b)" }}>
            {Ic.sparkle}
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {item.kicker && (
              <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-white/60">{item.kicker}</span>
            )}
            {item.badge && (
              <span className="relative inline-flex items-center px-1.5 py-[2px] rounded-full text-[9px] font-bold tracking-wide text-[#0a0c0b]" style={{ background: "#4ade80" }}>
                <span className="absolute inset-0 rounded-full" style={{ background: "#4ade80", animation: "nav-pulse-ring 1.8s ease-out infinite" }} />
                <span className="relative">{item.badge}</span>
              </span>
            )}
          </div>
          <div className="font-display font-[800] text-[18px] leading-tight tracking-[-0.02em]" style={{
            background: "linear-gradient(90deg, #ff6a3d, #c084fc, #2dd4bf, #ff6a3d)",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            color: "transparent",
            animation: "nav-grad-shift 5s ease-in-out infinite",
          }}>
            {item.label}
          </div>
          <div className="text-[12.5px] text-white/60 leading-snug mt-0.5">{item.desc}</div>
        </div>

        {/* Arrow */}
        <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-white/15 text-white/70 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/10 group-hover:translate-x-0.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
        </div>
      </div>
    </Link>
  );
}

/* ─────────── LIVE BAR ─────────── */
function LiveBar() {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 border-t border-[rgba(26,15,10,0.08)] bg-[rgba(26,15,10,0.015)] rounded-b-2xl">
      <span className="relative inline-flex items-center justify-center shrink-0">
        <span className="absolute w-2 h-2 rounded-full" style={{ background: "#4ade80", animation: "nav-pulse-ring 1.8s ease-out infinite" }} />
        <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80", boxShadow: "0 0 6px #4ade80" }} />
      </span>
      <span className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-ink-muted">
        Live · <span className="text-ink-soft font-semibold">2,847</span> decisions/min across <span className="text-ink-soft font-semibold">1,000+</span> acquirers
      </span>
    </div>
  );
}

/* ─────────── DESKTOP DROPDOWN ─────────── */
function DesktopDropdown({ group }: { group: RichGroup }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const isGroupActive = group.items.some((item) => pathname === item.href) || (group.featured?.href === pathname);

  const widthClass =
    group.kind === "wide" ? "w-[720px]" :
    group.kind === "medium" ? "w-[480px]" :
    "w-[340px]";

  const gridClass = group.kind === "wide" ? "grid-cols-3" : group.kind === "medium" ? "grid-cols-1" : "grid-cols-1";

  return (
    <div className="relative"
      onMouseEnter={() => { clearTimeout(closeTimer.current); setOpen(true); }}
      onMouseLeave={() => { closeTimer.current = setTimeout(() => setOpen(false), 180); }}
    >
      <button
        className={`relative flex items-center gap-1.5 text-sm transition-colors duration-200 ${isGroupActive ? "text-ink" : "text-ink-soft hover:text-ink"}`}
        onClick={() => setOpen((p) => !p)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen((p) => !p); } }}
        aria-expanded={open} aria-haspopup="true"
      >
        {group.label}
        <Chevron open={open} />
        {isGroupActive && <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />}
      </button>

      <div className={`absolute top-full ${group.kind === "wide" ? "left-1/2 -translate-x-1/2" : "left-0"} pt-3 transition-all duration-250 ease-out ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}>
        <div
          className={`${widthClass} bg-surface-el border border-[rgba(26,15,10,0.08)] rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25),0_1px_0_rgba(255,255,255,0.4)_inset] overflow-hidden`}
          style={{ transformOrigin: group.kind === "wide" ? "top center" : "top left" }}
        >
          {/* Items grid */}
          <div className={`p-3 grid gap-1 ${gridClass}`}>
            {group.items.map((item) => (
              <ItemCard key={item.href} item={item} onClick={() => setOpen(false)} compact={group.kind === "tight"} />
            ))}
          </div>

          {/* Featured */}
          {group.featured && (
            <div className="px-3 pb-3">
              <FeaturedAI item={group.featured} onClick={() => setOpen(false)} />
            </div>
          )}

          {/* Live bar */}
          {group.showLive && <LiveBar />}
        </div>
      </div>
    </div>
  );
}

/* ─────────── NAV ─────────── */
export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => { setMobileOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Keyframes */}
      <style jsx global>{`
        @keyframes nav-grad-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes nav-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes nav-pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes nav-float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-6px, -4px); }
        }
      `}</style>

      <nav className="sticky top-0 z-50 backdrop-blur-[14px] bg-[rgba(250,248,242,0.85)] border-b border-[rgba(26,15,10,0.08)]">
        <div className="max-w-[var(--max)] mx-auto px-5 md:px-7 py-3 md:py-4 flex items-center justify-between">
          <Link href="/" className="text-ink">
            <Logo className="text-[20px] md:text-[22px]" dotSize={6} />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navGroups.map((group) => (
              <DesktopDropdown key={group.label} group={group} />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-[10px] bg-accent text-[#faf8f2] rounded-full text-[13px] font-semibold shadow-[0_6px_30px_-10px_rgba(255,106,61,0.5)] transition-all duration-250 ease-out hover:bg-accent-deep hover:-translate-y-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#faf8f2]" />
              Contact us
            </Link>

            <Link href="/contact"
              className="lg:hidden inline-flex items-center px-3.5 py-1.5 bg-accent text-[#faf8f2] rounded-full text-[12px] font-semibold h-8">
              Contact us
            </Link>

            <button
              className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu" aria-expanded={mobileOpen}
            >
              <span className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 origin-center ${mobileOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
              <span className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[rgba(13,15,14,0.97)] backdrop-blur-[20px] overflow-y-auto lg:hidden"
          style={{ animation: "msgIn 0.28s ease forwards" }}
        >
          <div className="flex justify-end px-5 pt-4">
            <button onClick={() => setMobileOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/[0.06] transition-colors" aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="px-8 py-6">
            {navGroups.map((group, gi) => (
              <div key={group.label}
                className="border-b border-[rgba(26,15,10,0.08)] opacity-0 translate-y-2"
                style={{ animation: `msgIn 0.3s ease ${gi * 80}ms forwards` }}
              >
                <button
                  className="flex items-center justify-between w-full py-5 text-left text-accent font-display font-[700] text-[22px] tracking-[-0.02em]"
                  onClick={() => setExpandedGroup(expandedGroup === group.label ? null : group.label)}
                >
                  {group.label}
                  <Chevron open={expandedGroup === group.label} />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: expandedGroup === group.label ? "500px" : "0", opacity: expandedGroup === group.label ? 1 : 0 }}
                >
                  <div className="pb-5 pl-2 flex flex-col gap-1">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 py-3 px-3 rounded-lg ${pathname === item.href ? "text-accent font-medium" : "text-ink-soft active:text-ink"}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.icon && (
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0" style={{ background: item.grad }}>
                            {item.icon}
                          </div>
                        )}
                        <span className="text-[16px]">{item.label}</span>
                      </Link>
                    ))}
                    {group.featured && (
                      <Link href={group.featured.href} onClick={() => setMobileOpen(false)}
                        className="mt-2 flex items-center gap-3 p-3 rounded-xl relative overflow-hidden" style={{ background: "#0a0c0b" }}>
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0" style={{ background: "linear-gradient(135deg, #ff8a5c, #e8471b)" }}>
                          {Ic.sparkle}
                        </div>
                        <div className="flex-1">
                          <div className="font-display font-[700] text-[15px] text-white flex items-center gap-2">
                            {group.featured.label}
                            {group.featured.badge && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full text-[#0a0c0b]" style={{ background: "#4ade80" }}>{group.featured.badge}</span>}
                          </div>
                          <div className="text-[12px] text-white/60 mt-0.5">{group.featured.desc}</div>
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-10">
              <Link href="/contact" className="flex items-center justify-center w-full py-4 bg-accent text-[#faf8f2] rounded-full text-[16px] font-semibold active:bg-accent-deep" onClick={() => setMobileOpen(false)}>Contact us</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
