"use server"

import { IComment } from "@/lib/types";

type PostCommentsResult = {
    success : boolean,
    data : IComment[]
}

// Unlike the post details API, this one also returns rejected comments
export const getPostComments = async (postId : string) : Promise<PostCommentsResult> => {
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/comments/${encodeURIComponent(postId)}`, {
        cache : "no-store"
    });

    const result = await res.json();

    return { success : Boolean(result.success), data : result.data ?? [] }
}
