import {
  GraduationCap,
  Handshake,
  MessageSquare,
  Route,
  ShieldCheck,
  Shuffle,
  Users,
  Wallet
} from "lucide-react";
import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const competencyIcons = {
  users: Users,
  "message-square": MessageSquare,
  route: Route,
  shuffle: Shuffle,
  "graduation-cap": GraduationCap,
  wallet: Wallet,
  handshake: Handshake,
  "shield-check": ShieldCheck
} as const;

export function LeadershipCompetenciesSection(): JSX.Element {
  return (
    <section id="competencies" className="section-anchor py-16 sm:py-20">
      <div className="container space-y-8">
        <SectionHeading heading={siteContent.competencies.heading} />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {siteContent.competencies.items.map((item) => {
            const Icon = competencyIcons[item.icon as keyof typeof competencyIcons] ?? Users;
            return (
              <Card key={item.title} className="h-full">
                <CardHeader className="space-y-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
