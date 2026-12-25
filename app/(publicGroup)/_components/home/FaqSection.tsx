import { ChevronDownIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    question: "Do I need an account to read the news?",
    answer:
      "No. Every story on the News page is open to everyone. You only need an account to comment, write posts or read premium stories.",
  },
  {
    question: "Who can publish a post?",
    answer:
      "Any member. Log in, open My Posts in your dashboard and choose Create Post.",
  },
  {
    question: "Can I edit or delete my post later?",
    answer:
      "Yes. My Posts has Edit and Delete buttons on every post. Deleting is permanent, so we ask you to confirm first.",
  },
  {
    question: "What do I get with premium?",
    answer:
      "You can read every premium story, and you can mark your own posts as premium.",
  },
];

export function FaqSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div>
        <SectionHeading title="Common questions" />
      </div>
      <div className="divide-y border-y lg:col-span-2">
        {/* details/summary HTML-er nijer accordion, tai JavaScript lage na */}
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pt-3 text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
