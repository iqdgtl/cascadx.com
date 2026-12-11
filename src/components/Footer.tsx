import Link from "next/link";
import Logo from "./ui/Logo";

/* ================================================================
   Trust/Security Badges — monochrome SVGs for dark footer
   ================================================================ */
const trustBadges = [
  {
    label: "PCI DSS",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8">
        <path d="M16 2 L6 7 v8 c0 7 4.2 11.5 10 14 5.8-2.5 10-7 10-14V7z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <text x="16" y="19" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="700" fontFamily="Inter, sans-serif">PCI</text>
      </svg>
    ),
  },
  {
    label: "Verified by Visa",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" className="h-8">
        <text x="20" y="14" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">VISA</text>
        <path d="M14 20l3 3.5 7-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    label: "Mastercard SecureCode",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" className="h-8">
        <circle cx="15" cy="12" r="7" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="25" cy="12" r="7" stroke="currentColor" strokeWidth="1" fill="none" />
        <path d="M14 22l3 3.5 7-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    label: "SSL Secured",
    icon: (
      <svg viewBox="0 0 28 32" fill="none" className="h-8">
        <rect x="4" y="14" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <path d="M8 14v-4a6 6 0 1 1 12 0v4" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <circle cx="14" cy="21.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "3D Secure",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8">
        <path d="M16 2 L6 7 v8 c0 7 4.2 11.5 10 14 5.8-2.5 10-7 10-14V7z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <text x="16" y="19" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="700" fontFamily="Inter, sans-serif">3DS</text>
      </svg>
    ),
  },
  {
    label: "GDPR Ready",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8">
        <circle cx="16" cy="14" r="10" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="16" cy="14" r="4" stroke="currentColor" strokeWidth="0.8" fill="none" />
        <path d="M16 4v3M16 21v3M6 14h3M23 14h3" stroke="currentColor" strokeWidth="0.8" />
        <text x="16" y="30" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="Inter, sans-serif">GDPR</text>
      </svg>
    ),
  },
];

/* ================================================================
   Social Icons — inline SVGs
   ================================================================ */
const socials = [
  {
    label: "CascadX on Instagram",
    href: "https://www.instagram.com/cascadx_official/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "CascadX on Facebook",
    href: "https://www.facebook.com/cascadx",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "CascadX on LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

/* ================================================================
   Footer link columns
   ================================================================ */
const footerColumns = [
  { title: "Company", links: [
    { label: "Who we are", href: "/about" },
    { label: "Contact us", href: "/contact" },
  ]},
  { title: "Solutions", links: [
    { label: "E-Commerce", href: "/solutions/ecommerce" },
    { label: "iGaming", href: "/solutions/igaming" },
    { label: "Dating", href: "/solutions/dating" },
  ]},
  { title: "Technology", links: [
    { label: "Orchestration", href: "/technology/orchestration" },
    { label: "Integration", href: "/technology/integration" },
    { label: "Payment Links", href: "/technology/payment-link" },
    { label: "CascadX AI", href: "/cascadx-ai" },
  ]},
  { title: "Legal", links: [
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookies Settings", href: "/cookies" },
  ]},
];

export default function Footer() {
  return (
    <footer className="relative z-[2] bg-[#050606] text-white/60 border-t border-line">
      {/* 4-column link grid */}
      <div className="px-5 md:px-7 pt-14 pb-10">
        <div className="max-w-[var(--max)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-[600] text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-5">
                {col.title}
              </h4>
              <ul className="space-y-0">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 py-2 text-[14px] font-medium text-ink-muted hover:text-ink transition-colors leading-relaxed min-h-[44px]"
                    >
                      <span className="w-0 group-hover:w-1 h-1 rounded-full bg-accent transition-all duration-200 shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 md:mx-7">
        <div className="max-w-[var(--max)] mx-auto border-t border-white/[0.08]" />
      </div>

      {/* Trust badges */}
      <div className="px-5 md:px-7 py-6">
        <div className="max-w-[var(--max)] mx-auto flex flex-wrap justify-center gap-3">
          {trustBadges.map((badge) => (
            <span key={badge.label} title={badge.label} className="text-white/80 hover:text-white transition-all duration-250 cursor-default">{badge.icon}</span>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 md:mx-7">
        <div className="max-w-[var(--max)] mx-auto border-t border-white/[0.08]" />
      </div>

      {/* Bottom bar: logo + disclaimer + socials */}
      <div className="px-5 md:px-7 pt-8 pb-5">
        <div className="max-w-[var(--max)] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col gap-2">
            <Link href="/">
              <Logo className="text-[26px] !text-accent" dotSize={8} />
            </Link>
            <p className="text-[12px] font-medium text-white/50 max-w-[320px] leading-relaxed">
              Our services do not include transaction processing and/or handling clients&apos; funds.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                className="text-white/50 hover:text-accent transition-all duration-250 hover:scale-110 [&_svg]:w-[22px] [&_svg]:h-[22px] p-2 -m-2">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Legal bottom strip */}
      <div className="px-5 md:px-7 pb-8">
        <div className="max-w-[var(--max)] mx-auto border-t border-white/[0.06] pt-5 flex flex-col md:flex-row justify-between items-center gap-3 font-mono text-[11px] tracking-[0.04em] text-white/35">
          <span>&copy; 2026 IQDGTL LTD. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <span className="text-white/20">·</span>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Service</Link>
            <span className="text-white/20">·</span>
            <Link href="/cookies" className="hover:text-white/60 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
