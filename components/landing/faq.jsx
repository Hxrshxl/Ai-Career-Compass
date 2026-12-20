import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/landing";
import { Container, SectionHeading } from "./section";

export default function Faq() {
  return (
    <section className="py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" center />
        <Accordion type="single" collapsible className="rounded-2xl border border-compass-line bg-compass-panel px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-compass-line last:border-b-0">
              <AccordionTrigger className="text-left text-base font-medium text-white hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-compass-mute">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
