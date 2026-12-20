import { cooking, ready, stack } from "@/data/landing";
import { Container, SectionHeading } from "./section";

export default function Status() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading eyebrow="Status" title="What's ready, and what's cooking" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-compass-line bg-compass-panel p-7">
            <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-compass-teal" /> Ready
            </h3>
            <ul className="divide-y divide-compass-line">
              {ready.map((item) => (
                <li key={item} className="py-3 text-compass-mute first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-compass-line bg-compass-panel p-7">
            <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-compass-gold" /> Cooking
            </h3>
            <ul className="divide-y divide-compass-line">
              {cooking.map((item) => (
                <li key={item} className="flex items-center justify-between gap-4 py-3 text-compass-mute first:pt-0 last:pb-0">
                  {item}
                  <span className="shrink-0 rounded-full bg-compass-gold/15 px-2.5 py-0.5 font-mono text-[11px] text-compass-gold">
                    cooking
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-compass-mute">
          <span className="font-mono text-xs uppercase tracking-[0.2em]">Built with</span>
          {stack.map((s) => (
            <span key={s} className="font-medium text-white/80">
              {s}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
