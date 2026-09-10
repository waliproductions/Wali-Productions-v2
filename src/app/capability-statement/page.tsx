import { buildMetadata } from "@/lib/seo";
import { CapabilityStatementPage } from "@/components/capability-statement/CapabilityStatementPage";

export const metadata = buildMetadata({
  title: "Capability Statement",
  description:
    "Wali Productions LLC capability statement — SBA-certified SDVOSB and VOSB technology consulting. Core services: custom software, cybersecurity, AI integration, cloud solutions, IT consulting, and government IT. Actively registered in SAM.gov.",
  path: "/capability-statement",
});

export default function CapabilityStatement() {
  return <CapabilityStatementPage />;
}
