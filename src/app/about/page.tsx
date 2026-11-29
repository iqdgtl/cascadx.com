import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About · CascadX — Payment orchestration for APAC and high-risk operators",
  description: "AI-powered payment orchestration across 1,000+ acquirers. Built for APAC, high-risk, and cross-border operators with first-class support for PromptPay, QRIS, GCash, DANA, UPI, Alipay and WeChat Pay.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutClient />;
}
