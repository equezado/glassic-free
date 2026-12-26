import {
  GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger,
} from '../../components/glass/glass-accordion'

const ASKED = [
  ['Can I bring my dog?', 'Yes, on a lead near the lake.'],
  ['Is there a kitchen?', 'Two gas rings, pots and a sink.'],
  ['When can we arrive?', 'From three until nine in the evening.'],
]

export function Questions() {
  return (
    <GlassAccordion variant="tiles" className="max-w-88">
      {ASKED.map(([question, answer]) => (
        <GlassAccordionItem key={question} value={question}>
          <GlassAccordionTrigger>{question}</GlassAccordionTrigger>
          <GlassAccordionContent>{answer}</GlassAccordionContent>
        </GlassAccordionItem>
      ))}
    </GlassAccordion>
  )
}
