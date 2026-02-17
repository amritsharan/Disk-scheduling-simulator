import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExplanationSection() {
  const explanations = [
    {
      title: "Why can SSTF cause starvation?",
      content: "SSTF (Shortest Seek Time First) favors requests closest to the current head position. If a continuous stream of requests arrives near the current head, requests that are further away might never be serviced, leading to starvation. This is because the algorithm always prioritizes minimizing seek time locally, without considering the waiting time of distant requests.",
    },
    {
      title: "Why is C-SCAN more fair than SCAN?",
      content: "C-SCAN (Circular SCAN) provides more uniform wait times. In SCAN, the head moves back and forth. Requests at the edges of the disk are serviced less frequently than those in the middle. C-SCAN improves on this by moving the head in one direction only. After reaching the end, it jumps back to the beginning without servicing any requests on the return trip. This ensures that all requests get a more equitable chance of being serviced, preventing a bias against the outermost and innermost tracks.",
    },
    {
      title: "What is the difference between SCAN and LOOK?",
      content: "The main difference is that SCAN moves the disk head across the full width of the disk, from one end to the other. LOOK is an optimization of SCAN. The head only travels as far as the last request in each direction. It 'looks' ahead for a request before moving to the very end of the disk. This avoids unnecessary travel to the disk's extremities when no requests are pending there, resulting in lower total head movement.",
    },
    {
      title: "Why is disk scheduling less relevant for SSDs?",
      content: "Disk scheduling is crucial for Hard Disk Drives (HDDs) because they have mechanical components: a spinning platter and a moving read/write head. The time taken to move the head (seek time) and for the platter to rotate to the correct sector (rotational latency) are significant performance bottlenecks. Solid State Drives (SSDs), on the other hand, have no moving parts. They use flash memory, and any data block can be accessed directly in roughly the same amount of time. Therefore, the concept of 'seek time' is irrelevant, and complex scheduling algorithms to minimize head movement are not needed.",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Core Concepts Explained</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {explanations.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>{item.title}</AccordionTrigger>
              <AccordionContent>
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
