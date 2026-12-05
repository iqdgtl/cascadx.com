import type { Metadata } from "next";
import CascadXAIClient from "./CascadXAIClient";

export const metadata: Metadata = {
  title: "CascadX AI — Two AIs in one platform",
  description: "A routing engine that learns from every transaction, and an agent that watches, suggests, and executes — with your approval, always. Alerts, recommendations, actions, and smarter cascading across 1,000+ acquirers.",
  alternates: { canonical: "/cascadx-ai" },
};

export default function CascadXAIPage() {
  return <CascadXAIClient />;
}
