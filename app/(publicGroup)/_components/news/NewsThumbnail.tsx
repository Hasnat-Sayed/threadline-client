"use client"

import { cn } from "@/lib/utils";
import { NewspaperIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type NewsThumbnailProps = {
  src: string | null;
  alt: string;
  className?: string;
};

// Chobi na thakle ba link bhanga hole icon dekhay
export function NewsThumbnail({ src, alt, className }: NewsThumbnailProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative flex aspect-video w-full items-center justify-center overflow-hidden bg-muted",
        className,
      )}
    >
      {src && !failed ? (
        <Image
          src={src}
          unoptimized
          fill
          alt={alt}
          className="object-cover"
          onError={() => setFailed(true)}
          // React ready howar agei chobi fail korle onError chole na, tai ekhaneo check kori
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
        />
      ) : (
        <NewspaperIcon
          aria-hidden="true"
          className="size-10 text-muted-foreground/50"
        />
      )}
    </div>
  );
}
