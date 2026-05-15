import { siteContent } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ImpactMetricsSection } from "@/components/sections/impact-metrics-section";
import { AboutSection } from "@/components/sections/about-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { AiLabSection } from "@/components/sections/ai-lab-section";
import { LeadershipCompetenciesSection } from "@/components/sections/leadership-competencies-section";
import { TechnicalExpertiseSection } from "@/components/sections/technical-expertise-section";
import { ThoughtLeadershipSection } from "@/components/sections/thought-leadership-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage(): JSX.Element {
  return (
    <>
      <a href="#main-content" className="focus-ring sr-only z-[100] rounded-md bg-card p-2 text-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        {siteContent.ui.skipToContent}
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <ImpactMetricsSection />
        <AboutSection />
        <CaseStudiesSection />
        <AiLabSection />
        <LeadershipCompetenciesSection />
        <TechnicalExpertiseSection />
        <ThoughtLeadershipSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
