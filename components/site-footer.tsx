import { siteContent } from "@/content/site";

export function SiteFooter(): JSX.Element {
  return (
    <footer className="border-t border-border/70 py-8">
      <div className="container flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {siteContent.name}
          {siteContent.labels.footerRoleSeparator}
          {siteContent.role}
        </p>
        <p>{siteContent.location}</p>
      </div>
    </footer>
  );
}
