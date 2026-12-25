import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="max-w-3xl space-y-6">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        Read the news. Write your own.
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        Browse stories from our writers, publish your own posts, and go premium
        for exclusive articles.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/news" className={buttonVariants({ size: "lg" })}>
          Browse news
        </Link>
        <Link
          href="/premium"
          className={buttonVariants({ size: "lg", variant: "outline" })}
        >
          Read premium
        </Link>
      </div>
    </section>
  );
}
