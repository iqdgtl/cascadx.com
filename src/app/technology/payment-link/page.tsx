import type { Metadata } from "next";
import PaymentLinkClient from "./PaymentLinkClient";

export const metadata: Metadata = {
  title: "Payment Links — CascadX",
  description: "Zero-code, branded, PCI-safe checkout page with built-in cascading across 1,000+ acquirers. APAC payment methods first-class: PromptPay, QRIS, GCash, DANA, UPI, Alipay, WeChat Pay.",
  alternates: { canonical: "/technology/payment-link" },
};

export default function PaymentLinkPage() {
  return <PaymentLinkClient />;
}
