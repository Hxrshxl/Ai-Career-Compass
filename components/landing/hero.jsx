"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { tools } from "@/data/landing";
import Compass from "./compass";
import { Container, Eyebrow } from "./section";

export default function Hero() {
  const [active, setActive] = useState(tools[0].id);
  const [touched, setTouched] = useState(false);

  // Swing the needle round the tools until the visitor picks one.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActive((current) => tools[(tools.findIndex((t) => t.id === current) + 1) % tools.length].id);
    }, 3200);
    return () => clearInterval(id);
  }, [touched]);

  const tool = tools.find((t) => t.id === active);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      {/* faint star grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#1d2640_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow>AI career coach</Eyebrow>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Know where your career is <span className="text-compass-gold">heading.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-compass-mute">
            AI Career Compass reads your industry, then helps you act on it: a resume that gets past the filters, a cover
            letter for every role, mock interviews and a weekly view of salaries and in-demand skills.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-compass-gold px-6 py-3 font-semibold text-compass-night transition hover:brightness-110"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#tools"
              className="inline-flex items-center rounded-full border border-compass-line px-6 py-3 font-semibold text-white transition hover:bg-compass-raised"
            >
              See the tools
            </a>
          </div>
          <p className="mt-8 text-sm text-compass-mute">
            Powered by <span className="text-white">Claude</span> · open source on GitHub
          </p>
        </div>

        <div>
          <Compass
            active={active}
            onPick={(id) => {
              setTouched(true);
              setActive(id);
            }}
          />
          <div className="mx-auto mt-12 min-h-[92px] max-w-sm text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-display text-lg font-semibold text-white">{tool.name}</p>
                <p className="mt-1 text-sm text-compass-mute">{tool.blurb}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
