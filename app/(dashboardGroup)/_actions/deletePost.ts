"use server"

import { isAccessTokenExist } from "@/service/refreshToken";
import { revalidateTag } from "next/cache";

export const deletePost = async (postId : string) => {
    try {
        const accessToken = await isAccessTokenExist()

        const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/${encodeURIComponent(postId)}`, {
            method : "DELETE",
            headers : {
                Cookie : `accessToken=${accessToken}`
            }
        });

        const result = await res.json();

        if(result.success){
            // Post ta je list-ei thakuk, shob list refresh kori
            revalidateTag("my-posts", { expire : 0 })
            revalidateTag("premium-posts", { expire : 0 })
            revalidateTag("public-posts", { expire : 0 })
        }

        return { success : Boolean(result.success), message : String(result.message) }
    } catch {
        return { success : false, message : "Could not delete the post. Please try again." }
    }
}
