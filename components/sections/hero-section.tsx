"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";

export function HeroSection(): JSX.Element {
  return (
    <section id="top" className="relative overflow-hidden py-20 sm:py-28">
      <motion.div
        className="absolute -left-24 top-0 h-60 w-60 rounded-full bg-primary/25 blur-3xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-28 top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="container relative z-10 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-[0.12em] text-primary">
            {siteContent.hero.eybrow}
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {siteContent.hero.title}
          </h1>
          <p className="max-w-2xl text-xl text-foreground/90">{siteContent.hero.subtitle}</p>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{siteContent.hero.description}</p>

          <div className="flex flex-wrap gap-3">
            {siteContent.hero.ctas.map((cta) => (
              <Button key={cta.href} variant={cta.variant} size="lg" asChild>
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-lg backdrop-blur"
        >
          <p className="text-sm uppercase tracking-[0.12em] text-primary">{siteContent.labels.strategyBadge}</p>
          <p className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight">{siteContent.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{siteContent.location}</p>
        </motion.div>
      </div>
    </section>
  );
}
