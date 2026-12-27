"use server"

import { INotification, IPost } from "@/lib/types";
import { cookies } from "next/headers";
import { getMe } from "./getMe";

const MAX_NOTIFICATIONS = 10;

// The backend has no notification API, so a notification here is
// "someone else commented on one of my published posts".
export const getNotifications = async () : Promise<INotification[]> => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const user = await getMe();
    const userId = user.success ? user.data?.profile?.id : undefined;

    if(!accessToken || !userId){
        return []
    }

    try {
        // No cache: a new comment has to show up on the next page load
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/my-posts`, {
            headers : {
                Cookie : `accessToken=${accessToken}`
            },
            cache : "no-store"
        });

        const result = await res.json();
        const posts : IPost[] = result.success ? result.data : [];

        return posts
            .filter((post) => post.status === "PUBLISHED")
            .flatMap((post) =>
                (post.comments ?? [])
                    .filter((comment) => comment.authorId !== userId && comment.status === "APPROVED")
                    .map((comment) => ({
                        id : comment.id,
                        content : comment.content,
                        createdAt : comment.createdAt,
                        postTitle : post.title,
                        href : `${post.isPremium ? "/premium" : "/news"}/${post.id}`
                    }))
            )
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
            .slice(0, MAX_NOTIFICATIONS)
    } catch {
        // The bell must never break the whole page
        return []
    }
}
