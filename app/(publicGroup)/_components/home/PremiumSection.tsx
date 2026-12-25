import { buttonVariants } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";
import Link from "next/link";

const benefits = [
  "Read every premium story",
  "Publish premium posts of your own",
  "Search and filter the premium library",
];

export function PremiumSection() {
  return (
    <section className="grid items-center gap-8 rounded-2xl bg-primary p-8 text-primary-foreground sm:p-12 lg:grid-cols-2">
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          Go further with premium
        </h2>
        <p>Subscribe to unlock the stories that are only for members.</p>
        <Link
          href="/payment"
          className={buttonVariants({ size: "lg", variant: "secondary" })}
        >
          See the plan
        </Link>
      </div>
      <ul className="space-y-3">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3">
            <CheckIcon aria-hidden="true" className="size-5 shrink-0" />
            {benefit}
          </li>
        ))}
      </ul>
    </section>
  );
}
