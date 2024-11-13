import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-auto">
      <AccordionItem value="item-1" className="w-1/5">
        <AccordionTrigger>More</AccordionTrigger>
        <AccordionContent>
          <ul>
            <li>DFI Data Overview</li>
            <li>Metrics Directory</li>
            <li>Case Studies & Reports</li>
            <li>FAQs</li>
            <li>How-to Guide</li>
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
