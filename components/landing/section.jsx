import { cn } from "@/lib/utils";

export function Container({ className, children, ...props }) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }) {
  return (
    <p className={cn("mb-4 font-mono text-xs uppercase tracking-[0.2em] text-compass-gold", className)}>{children}</p>
  );
}

export function SectionHeading({ eyebrow, title, children, center = false }) {
  return (
    <div className={cn("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-compass-mute">{children}</p>}
    </div>
  );
}
