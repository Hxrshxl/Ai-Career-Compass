import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { REPO } from "@/data/landing";
import { Container } from "./section";

export default function FinalCta() {
  return (
    <section className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-compass-gold/30 bg-gradient-to-br from-compass-raised to-compass-night px-8 py-16 text-center sm:px-16">
          <div aria-hidden className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-compass-gold/20 blur-3xl" />
          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Your next role is a direction, not a guess.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-compass-mute">
            Set up your profile in two minutes and get your first industry report straight away.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-compass-gold px-6 py-3 font-semibold text-compass-night transition hover:brightness-110"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={REPO}
              className="inline-flex items-center gap-2 rounded-full border border-compass-line px-6 py-3 font-semibold text-white transition hover:bg-compass-raised"
            >
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
