import { getTopics } from "@/app/(publicGroup)/_actions/getTopics";
import { Command } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type FooterLink = { label: string; href: string };

const exploreLinks: FooterLink[] = [
  { label: "All news", href: "/news" },
  { label: "Most read", href: "/news?sortBy=views&sortOrder=desc" },
  { label: "Topics", href: "/topics" },
  { label: "About", href: "/about" },
];

const memberLinks: FooterLink[] = [
  { label: "Premium news", href: "/premium" },
  { label: "Premium plan", href: "/payment" },
  { label: "Log in", href: "/login" },
  { label: "Create an account", href: "/register" },
];

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title} className="space-y-4">
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-muted-foreground hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function FooterTopics() {
  const topics = await getTopics();

  if (!topics.length) return null;

  const links = topics.slice(0, 4).map((topic) => ({
    label: topic.name.charAt(0).toUpperCase() + topic.name.slice(1),
    href: `/news?tags=${encodeURIComponent(topic.name)}`,
  }));

  return <FooterColumn title="Popular topics" links={links} />;
}

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-5">
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Command aria-hidden="true" className="size-4" />
              </span>
              <span className="font-semibold tracking-tight">NextJs Press</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              A news site where anyone can read, and every member can publish
              their own stories.
            </p>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Members" links={memberLinks} />
          <Suspense>
            <FooterTopics />
          </Suspense>
        </div>

        <p className="border-t py-6 text-sm text-muted-foreground">
          © 2026 NextJs Press
        </p>
      </div>
    </footer>
  );
}
