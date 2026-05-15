import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CaseStudiesSection(): JSX.Element {
  return (
    <section id="case-studies" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.labels.caseStudiesHeading} />

        <div className="grid gap-5 xl:grid-cols-2">
          {siteContent.caseStudies.map((caseStudy) => (
            <Card key={caseStudy.title} className="h-full">
              <CardHeader>
                <CardTitle>{caseStudy.title}</CardTitle>
                <CardDescription>{caseStudy.challenge}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold">{siteContent.labels.approachPrefix} </span>
                  <span className="text-muted-foreground">{caseStudy.approach}</span>
                </p>
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold">{siteContent.labels.outcomePrefix} </span>
                  <span className="text-muted-foreground">{caseStudy.outcome}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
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
