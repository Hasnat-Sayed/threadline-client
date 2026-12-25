import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Create an account",
    text: "Register with your name, email and a password.",
  },
  {
    title: "Write your post",
    text: "Add a title, an image and tags. Save it as a draft if it isn't ready.",
  },
  {
    title: "Publish and hear from readers",
    text: "Your story appears on the news page, where members can comment.",
  },
];

export function HowItWorks() {
  return (
    <section className="space-y-6">
      <SectionHeading title="Publish your first story" />
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="space-y-2">
            <span className="flex size-9 items-center justify-center rounded-full bg-secondary font-semibold">
              {i + 1}
            </span>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
      <Link href="/register" className={buttonVariants({ variant: "outline" })}>
        Start writing
      </Link>
    </section>
  );
}
