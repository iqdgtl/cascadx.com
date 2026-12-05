import type { Metadata } from "next";
import HostedCheckoutClient from "./HostedCheckoutClient";

export const metadata: Metadata = {
  title: "Hosted Checkout — CascadX",
  description: "Zero-code, branded, PCI-safe checkout page with built-in cascading across 1,000+ acquirers. APAC payment methods first-class: PromptPay, QRIS, GCash, DANA, UPI, Alipay, WeChat Pay.",
  alternates: { canonical: "/technology/hosted-payment" },
};

export default function HostedPaymentPage() {
  return <HostedCheckoutClient />;
}
