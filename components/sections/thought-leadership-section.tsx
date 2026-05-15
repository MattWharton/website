import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ThoughtLeadershipSection(): JSX.Element {
  return (
    <section id="insights" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.thoughtLeadership.heading} intro={siteContent.thoughtLeadership.intro} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {siteContent.thoughtLeadership.items.map((item) => (
            <Card key={item.title} className="h-full">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  {item.type}
                </Badge>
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
