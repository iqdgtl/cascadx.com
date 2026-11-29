import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import PageSection, { ShowcaseCard } from "@/components/PageSection";

export const metadata: Metadata = {
  title: "About · The Founder's Story — CascadX",
  description: "Built in Bangkok by a solo founder for the APAC operators the big networks ignore. The story of why CascadX exists and what we're building.",
  alternates: { canonical: "/about" },
};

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
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <PageHero
        eyebrow="About · The Founder's Story"
        title={<>Built in Bangkok for the operators the big networks <em className="not-italic text-accent">ignore</em>.</>}
        subtitle="I'm Robi — solo founder, long-time payments guy. I moved to Bangkok to be closer to the APAC operators I'm trying to help. Here's what CascadX is and why I'm building it."
        robotVariant="waving"
        robotSize={80}
      />

      {/* Mission */}
      <PageSection variant="feature" kicker="Mission" icon={<MissionIcon />} title="Turn every decline into a decision.">
        <p className="text-ink-soft leading-relaxed max-w-[620px] mx-auto">
          Every declined transaction is a question the system should have answered differently.
          CascadX exists so that when one acquirer says no, there&apos;s always a smarter path to yes —
          chosen in milliseconds, across 1,000+ acquirers worldwide.
        </p>
      </PageSection>

      {/* Story — real, no fake milestones */}
      <PageSection variant="feature" kicker="Story" title="I built CascadX because I watched the revenue walk out the door." alt>
        <div className="space-y-5 text-ink-soft leading-relaxed max-w-[680px] mx-auto text-left">
          <p>
            I spent years inside payments — first running ops, then advising APAC operators
            trying to figure out why their approval rates were stuck in the 60s and 70s while
            US-based competitors sat comfortably above 85%.
          </p>
          <p>
            The gap wasn&apos;t fraud. It wasn&apos;t risk appetite. It was routing. Every acquirer
            behaves differently depending on the card, the issuer, the BIN, the time of day. By the
            time your ops team spots a decline spike, you&apos;ve already lost the revenue.
          </p>
          <p>
            So I moved to Bangkok to be closer to the operators I kept hearing from, and started
            building the platform I wished existed: real-time AI orchestration that cascades every
            transaction across 1,000+ acquirers until it finds the one that says yes.
          </p>
          <p className="text-ink">
            <strong>CascadX is early.</strong> We&apos;re running pilots in late 2026, and I&apos;m talking to
            Tier 2 operators in Thailand, Vietnam and the Philippines every week. The thesis is clear.
            The pain is real. The tech works. Now I&apos;m scaling.
          </p>
        </div>
      </PageSection>

      {/* Values */}
      <PageSection variant="showcase" kicker="What I believe" title={<>Principles that shape <em className="not-italic font-[700] text-accent-deep">every</em> decision.</>}>
        <ShowcaseCard icon={<TransparencyIcon />} title="Transparency by default" description="Every routing decision is logged, explained, and auditable. No black boxes. If I can't explain why a transaction cascaded a certain way, I shouldn't be running this." />
        <ShowcaseCard icon={<GuardrailsIcon />} title="AI with guardrails" description="The models recommend and draft. Your team approves and executes. Human oversight is built into every action — because payment ops is too consequential to delegate blindly." />
        <ShowcaseCard icon={<ApacIcon />} title="APAC-first" description="The big orchestration platforms chase US and EU merchants and route everything through Stripe and Adyen. CascadX is built for the markets they treat as an afterthought: QRIS, PromptPay, GCash, DANA, UPI, WeChat, Alipay." />
      </PageSection>

      {/* Founder — just me, no fake team */}
      <PageSection variant="feature" kicker="The Founder" title="Just me, for now." alt>
        <p className="text-ink-soft leading-relaxed max-w-[600px] mx-auto mb-12">
          I&apos;m a solo founder. No marketing team to polish this up. No fake headshots. Just the
          person building it — reachable, direct, and happy to answer honest questions about payments,
          APAC, or what we can do for you.
        </p>

        <div className="max-w-[460px] mx-auto bg-surface-el border border-line rounded-[var(--radius-lg)] p-8 text-center shadow-[0_1px_0_rgba(26,15,10,0.08)_inset,0_24px_48px_-20px_rgba(0,0,0,0.3)]">
          {/* Avatar with brand gradient + initials */}
          <div className="relative w-[96px] h-[96px] mx-auto mb-5">
            <div className="absolute inset-[-3px] rounded-full border border-accent/40" />
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#ff8a5c] via-[#ff6a3d] to-[#e8471b] flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(255,106,61,0.5)]">
              <span className="font-display font-[700] text-[36px] text-white leading-none">RG</span>
            </div>
          </div>

          <div className="font-display font-[700] text-[22px] mb-1">Robi Guetta</div>
          <div className="font-mono text-[11px] text-accent-deep uppercase tracking-[0.08em] mb-2">Founder · Bangkok</div>
          <p className="text-sm text-ink-muted leading-relaxed m-0 mb-6">
            Payments operator turned builder. Years inside PSP, acquiring, and routing. Moved to Bangkok to build what the APAC market needs.
          </p>

          <div className="flex items-center justify-center gap-4 pt-5 border-t border-line">
            <a
              href="https://www.linkedin.com/in/robi-guetta-6788a3430/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Robi Guetta on LinkedIn"
              className="flex items-center gap-2 text-ink-soft hover:text-accent transition-colors duration-200"
            >
              <LinkedInIcon />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <span className="text-line-strong">·</span>
            <a
              href="mailto:hello@cascadx.com"
              aria-label="Email Robi"
              className="flex items-center gap-2 text-ink-soft hover:text-accent transition-colors duration-200"
            >
              <EmailIcon />
              <span className="text-sm font-medium">hello@cascadx.com</span>
            </a>
          </div>
        </div>

        <p className="text-ink-muted text-sm max-w-[500px] mx-auto mt-10">
          <strong className="text-ink">Hiring:</strong> engineering and BD. If you ship payments infra
          or know APAC operators, <Link href="/contact" className="text-accent hover:text-accent-deep underline underline-offset-4">let&apos;s talk</Link>.
        </p>
      </PageSection>

      <CTA />
      <Footer />
    </>
  );
}
