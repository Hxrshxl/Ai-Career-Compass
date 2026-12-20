import { steps } from "@/data/landing";
import { Container, SectionHeading } from "./section";

export default function HowItWorks() {
  return (
    <section className="border-y border-compass-line bg-compass-panel/50 py-24">
      <Container>
        <SectionHeading eyebrow="How it works" title="From sign-up to interview-ready" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-compass-line bg-compass-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-compass-night p-7">
              <span className="font-mono text-sm text-compass-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-compass-mute">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
