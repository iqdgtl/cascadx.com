import type { Metadata } from "next";
import OrchestrationClient from "./OrchestrationClient";

export const metadata: Metadata = {
  title: "Payment Orchestration — CascadX",
  description: "One API into 1,000+ acquirers. Smart cascading, invisible failover, and a unified dashboard across every PSP you use. The orchestration layer, tuned for APAC.",
  alternates: { canonical: "/technology/orchestration" },
};

export default function OrchestrationPage() {
  return <OrchestrationClient />;
}
