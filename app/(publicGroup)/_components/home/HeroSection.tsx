import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";
import { HeroNewsWall } from "./HeroNewsWall";

export function HeroSection() {
  return (
    <section className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
      <div className="space-y-6 lg:flex-1">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Read the news. Write your own.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Browse stories from our writers, publish your own posts, and go
          premium for exclusive articles.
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
      </div>

      {/* The fixed height keeps the page from jumping while the news loads */}
      <div className="-mx-4 h-[17.875rem] sm:-mx-6 lg:mx-0 lg:h-[34rem] lg:w-1/2">
        <Suspense>
          <HeroNewsWall />
        </Suspense>
      </div>
    </section>
  );
}
