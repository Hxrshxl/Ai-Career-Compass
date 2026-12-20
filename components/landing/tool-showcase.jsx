"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, FileText, GraduationCap, LineChart, PenLine } from "lucide-react";
import { tools } from "@/data/landing";
import { Container, SectionHeading } from "./section";
import InsightsMock from "./mocks/insights";
import ResumeMock from "./mocks/resume";
import CoverMock from "./mocks/cover";
import InterviewMock from "./mocks/interview";

const icons = { insights: LineChart, resume: FileText, cover: PenLine, interview: GraduationCap };
const mocks = { insights: InsightsMock, resume: ResumeMock, cover: CoverMock, interview: InterviewMock };

export default function ToolShowcase() {
  const [active, setActive] = useState(tools[0].id);
  const tool = tools.find((t) => t.id === active);
  const Mock = mocks[active];

  return (
    <section id="tools" className="scroll-mt-20 py-24">
      <Container>
        <SectionHeading eyebrow="The tools" title="Four tools, one profile">
          Everything works from the industry and skills you give at sign-up, so nothing starts from a blank page.
        </SectionHeading>

        <div role="tablist" className="mb-10 flex gap-2 overflow-x-auto pb-1">
          {tools.map((t) => {
            const Icon = icons[t.id];
            const on = t.id === active;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  on
                    ? "border-compass-gold bg-compass-gold/10 text-compass-gold"
                    : "border-compass-line text-compass-mute hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">{tool.name}</h3>
              <p className="mt-3 text-lg text-compass-mute">{tool.blurb}</p>
              <ul className="mt-6 space-y-3">
                {tool.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-white">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-compass-teal/15">
                      <Check className="h-3.5 w-3.5 text-compass-teal" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={tool.href}
                className="mt-8 inline-flex items-center gap-2 font-semibold text-compass-gold hover:underline"
              >
                Open {tool.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Mock />
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
