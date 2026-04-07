import { cn } from "@/lib/utils";

type BackgroundGlowProps = {
  className?: string;
  variant?: "hero" | "section" | "cta";
};

export function BackgroundGlow({
  className,
  variant = "section",
}: BackgroundGlowProps) {
  const variants = {
    hero: "from-cyan-400/20 via-sky-500/12 to-violet-500/20",
    section: "from-cyan-300/12 via-transparent to-violet-400/12",
    cta: "from-sky-500/22 via-cyan-300/16 to-violet-500/22",
  } as const;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br blur-3xl",
          variants[variant],
        )}
      />
      <div className="absolute left-12 top-12 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
    </div>
  );
}
