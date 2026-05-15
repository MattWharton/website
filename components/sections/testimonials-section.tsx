import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";

export function TestimonialsSection(): JSX.Element {
  return (
    <section id="testimonials" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.testimonials.heading} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {siteContent.testimonials.items.map((item) => (
            <Card key={`${item.name}-${item.company}`} className="h-full">
              <CardContent className="space-y-4 pt-6">
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  {siteContent.labels.testimonialQuotePrefix}
                  {item.quote}
                  {siteContent.labels.testimonialQuoteSuffix}
                </blockquote>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.title}
                  {siteContent.labels.footerRoleSeparator}
                  {item.company}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
