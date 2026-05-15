import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TechnicalExpertiseSection(): JSX.Element {
  return (
    <section id="expertise" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.expertise.heading} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteContent.expertise.categories.map((category) => (
            <Card key={category.title} className="h-full">
              <CardHeader>
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
