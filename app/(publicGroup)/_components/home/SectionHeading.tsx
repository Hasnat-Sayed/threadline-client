import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  href?: string;
  linkText?: string;
};

export function SectionHeading({ title, href, linkText }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          className="shrink-0 text-sm font-medium text-primary hover:underline"
        >
          {linkText}
        </Link>
      )}
    </div>
  );
}
