"use server"

import { IPostStatus } from "@/lib/types";
import { isAccessTokenExist } from "@/service/refreshToken";
import { revalidateTag } from "next/cache";

type ManagePostResult = {
    success : boolean,
    message : string
}

// Sends only the changed field, so the rest of the post stays as it is.
// The backend lets an ADMIN change any post, everyone else only their own.
const patchPost = async (postId : string, body : { status : IPostStatus } | { isFeatured : boolean }) : Promise<ManagePostResult> => {
    try {
        const accessToken = await isAccessTokenExist()

        const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/${encodeURIComponent(postId)}`, {
            method : "PATCH",
            headers : {
                Cookie : `accessToken=${accessToken}`,
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(body)
        });

        const result = await res.json();

        if(result.success){
            revalidateTag("my-posts", { expire : 0 })
            revalidateTag("premium-posts", { expire : 0 })
            revalidateTag("public-posts", { expire : 0 })
        }

        return { success : Boolean(result.success), message : String(result.message) }
    } catch {
        return { success : false, message : "Could not update the post. Please try again." }
    }
}

export const changePostStatus = async (postId : string, status : IPostStatus) => {
    return patchPost(postId, { status })
}

export const changePostFeatured = async (postId : string, isFeatured : boolean) => {
    return patchPost(postId, { isFeatured })
}
