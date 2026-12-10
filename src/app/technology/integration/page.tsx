import type { Metadata } from "next";
import IntegrationClient from "./IntegrationClient";

export const metadata: Metadata = {
  title: "Integration — CascadX",
  description: "One API. Every payment method. Integrate CascadX with 1,000+ acquirers across APAC, EU and LATAM. Node, Python, Go, Ruby SDKs. Sandbox-to-live in under a day.",
  alternates: { canonical: "/technology/integration" },
};

export default function IntegrationPage() {
  return <IntegrationClient />;
}
