"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="#top" className="focus-ring rounded-sm font-[family-name:var(--font-heading)] text-lg font-semibold">
          {siteContent.name}
        </Link>

        <nav aria-label={siteContent.labels.primaryNavAria} className="hidden items-center gap-6 md:flex">
          {siteContent.nav.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-sm text-sm text-muted-foreground hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            className="md:hidden"
            variant="ghost"
            size="sm"
            aria-label={siteContent.ui.mobileMenuLabel}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {isOpen ? (
        <nav aria-label={siteContent.labels.mobileNavAria} className="container space-y-3 border-t border-border/60 py-4 md:hidden">
          {siteContent.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
