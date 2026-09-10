import { governmentContent } from "@/config/government";
import { PageHero } from "@/components/ui/PageHero";

export function GovernmentHero() {
  const { identity, headline, subhead } = governmentContent.hero;
  return (
    <PageHero
      headingId="government-hero-heading"
      identity={identity}
      headline={headline}
      subhead={subhead}
      badges={[
        "SBA-Certified SDVOSB",
        "SBA-Certified VOSB",
        "SAM.gov Registered",
        "Security-First Delivery",
      ]}
    />
  );
}
