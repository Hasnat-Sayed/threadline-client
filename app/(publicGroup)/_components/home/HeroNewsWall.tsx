import { cn } from "@/lib/utils";
import { IPost } from "@/lib/types";
import Link from "next/link";
import { getPublicNews } from "../../_actions/getPublicNews";
import { NewsThumbnail } from "../news/NewsThumbnail";

const MIN_POSTS = 4;
// Tiles needed in one list to fill the widest screen
const MIN_TILES = 5;

function NewsTile({ post, isCopy }: { post: IPost; isCopy: boolean }) {
  return (
    <li className="w-60 shrink-0 lg:w-auto">
      <Link
        href={`/news/${post.id}`}
        tabIndex={isCopy ? -1 : undefined}
        className="group/tile relative block overflow-hidden rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        <NewsThumbnail src={post.thumbnail} alt="" className="lg:aspect-4/3" />
        <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/60 to-transparent p-3 pt-10">
          <span className="line-clamp-2 text-sm font-medium text-white group-hover/tile:underline">
            {post.title}
          </span>
        </span>
      </Link>
    </li>
  );
}

// One moving track. The list is rendered an even number of times and the track
// moves by half, so the second half lands exactly where the first one was.
// With only a few posts it takes more copies to fill the screen.
function NewsTrack({
  posts,
  reverse = false,
}: {
  posts: IPost[];
  reverse?: boolean;
}) {
  const copies = 2 * Math.ceil(MIN_TILES / posts.length);

  return (
    <div
      className={cn(
        "hero-track flex w-max lg:w-auto lg:flex-1 lg:flex-col",
        reverse && "hero-track-reverse",
      )}
    >
      {Array.from({ length: copies }).map((_, copy) => (
        <ul
          key={copy}
          aria-hidden={copy > 0 || undefined}
          className="flex shrink-0 gap-4 pr-4 lg:flex-col lg:pr-0 lg:pb-4"
        >
          {posts.map((post) => (
            <NewsTile key={post.id} post={post} isCopy={copy > 0} />
          ))}
        </ul>
      ))}
    </div>
  );
}

// Phone: two rows sliding sideways. Large screens: two columns sliding up and down.
export async function HeroNewsWall() {
  const [latest, older] = await Promise.all([
    getPublicNews({}),
    getPublicNews({ query: { page: "2" } }),
  ]);
  const posts: IPost[] = [...(latest.data ?? []), ...(older.data ?? [])];

  if (posts.length < MIN_POSTS) return null;

  const first = posts.filter((_, i) => i % 2 === 0);
  const second = posts.filter((_, i) => i % 2 === 1);

  return (
    <div className="hero-wall flex h-full flex-col gap-4 overflow-hidden mask-x-from-90% mask-x-to-100% lg:flex-row lg:items-start lg:mask-x-from-100% lg:mask-y-from-80% lg:mask-y-to-100%">
      <NewsTrack posts={first} />
      <NewsTrack posts={second} reverse />
    </div>
  );
}
