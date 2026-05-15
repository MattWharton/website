import { siteContent } from "@/content/site";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection(): JSX.Element {
  return (
    <section id="about" className="section-anchor py-16 sm:py-20">
      <div className="container grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <SectionHeading heading={siteContent.about.heading} />
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {siteContent.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{siteContent.ui.headshotPlaceholderLabel}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-[4/5] w-full rounded-xl border border-dashed border-border bg-gradient-to-br from-primary/15 via-primary/5 to-transparent" />
            <blockquote className="mt-5 border-l-2 border-primary pl-4 text-sm italic text-muted-foreground">
              {siteContent.about.quote}
            </blockquote>
            <p className="mt-2 text-sm text-foreground/80">{siteContent.about.quoteAttribution}</p>
          </CardContent>
        </Card>
      </div>

      <div className="container mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {siteContent.about.pillars.map((pillar) => (
          <Card key={pillar.title} className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">{pillar.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
