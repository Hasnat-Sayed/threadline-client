import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "About" };

const features = [
  {
    title: "Read",
    text: "Search public news, filter it by tag, and sort by date, views or title.",
  },
  {
    title: "Write",
    text: "Every member gets a dashboard to create, edit and delete their own posts.",
  },
  {
    title: "Discuss",
    text: "Log in to comment on any story and remove your own comments later.",
  },
  {
    title: "Go premium",
    text: "Subscribers can read premium stories and publish premium posts of their own.",
  },
];

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          About NextJs Press
        </h1>
        <p className="text-lg text-muted-foreground">
          NextJs Press is a news and blogging site where anyone can read, and
          any member can publish.
        </p>
      </div>

      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {features.map((feature) => (
          <div key={feature.title} className="space-y-1.5 border-t pt-4">
            <dt className="font-semibold">{feature.title}</dt>
            <dd className="text-muted-foreground">{feature.text}</dd>
          </div>
        ))}
      </dl>

      <Link href="/news" className={buttonVariants({ size: "lg" })}>
        Browse news
      </Link>
    </div>
  );
};

export default AboutPage;
