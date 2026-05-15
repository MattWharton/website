import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AiLabSection(): JSX.Element {
  return (
    <section id="ai-lab" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.innovationLab.heading} intro={siteContent.innovationLab.intro} />
        <div className="grid gap-5 md:grid-cols-3">
          {siteContent.innovationLab.items.map((item) => (
            <Card key={item.title} className="h-full">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
