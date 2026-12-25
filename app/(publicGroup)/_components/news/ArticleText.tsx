// Lekhar bhitorer http/https link gulo clickable kore
export function ArticleText({ content }: { content: string }) {
  // split-er regex-e () thakle link gulo-o array-te thake
  const parts = content.split(/(https?:\/\/\S+)/g);

  return (
    <div className="text-base leading-7 break-words whitespace-pre-line">
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="break-all text-primary underline underline-offset-4"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </div>
  );
}
