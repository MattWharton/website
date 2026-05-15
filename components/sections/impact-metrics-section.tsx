"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/content/site";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ImpactMetricsSection(): JSX.Element {
  return (
    <section id="impact" className="section-anchor py-10 sm:py-14">
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {siteContent.metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-[family-name:var(--font-heading)] text-4xl font-semibold text-foreground">
                    <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
