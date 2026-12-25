import { MyPostsBrowser } from "./MyPostsBrowser";
import { getMyPosts } from "../_actions/myPostsActions";

export async function MyPostsList() {
  const result = await getMyPosts();

  if (!result.success || !result.data?.length) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        You haven&apos;t created any posts yet.
      </p>
    );
  }

  return (
    <MyPostsBrowser posts={result.data} />
  );
}