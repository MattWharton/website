import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  heading: string;
  intro?: string;
  align?: "left" | "center";
}

export function SectionHeading({ id, heading, intro, align = "left" }: SectionHeadingProps): JSX.Element {
  return (
    <div id={id} className={cn("section-anchor space-y-3", align === "center" && "text-center")}>
      <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight sm:text-4xl">{heading}</h2>
      {intro ? <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p> : null}
    </div>
  );
}
