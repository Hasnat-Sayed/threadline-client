"use server"

import { isAccessTokenExist } from "@/service/refreshToken";
import { refresh } from "next/cache";

export type CommentState = {
    success : boolean,
    message : string
} | null

const sendCommentRequest = async (path : string, method : "POST" | "PATCH" | "DELETE", body? : Record<string, string>) : Promise<CommentState> => {
    try {
        // Throws an error when nobody is logged in
        const accessToken = await isAccessTokenExist()

        const res = await fetch(`${process.env.BACKEND_API_URL}/api/comments${path}`, {
            method,
            headers : {
                Cookie : `accessToken=${accessToken}`,
                "Content-Type" : "application/json"
            },
            body : body ? JSON.stringify(body) : undefined
        });

        const result = await res.json();

        if(result.success){
            refresh() // loads the page's comment list again
        }

        return { success : Boolean(result.success), message : result.message }
    } catch {
        return { success : false, message : "Could not save. Please log in and try again." }
    }
}

export const createComment = async (postId : string, prevState : CommentState, formData : FormData) => {
    const content = String(formData.get("content") ?? "").trim()

    if(!content){
        return { success : false, message : "Comment can not be empty" }
    }

    return sendCommentRequest("", "POST", { postId, content })
}

export const updateComment = async (commentId : string, formData : FormData) => {
    const content = String(formData.get("content") ?? "").trim()

    if(!content){
        return { success : false, message : "Comment can not be empty" }
    }

    return sendCommentRequest(`/${encodeURIComponent(commentId)}`, "PATCH", { content })
}

export const deleteComment = async (commentId : string) => {
    return sendCommentRequest(`/${encodeURIComponent(commentId)}`, "DELETE")
}

// Only works for an ADMIN, the backend checks the role
export const moderateComment = async (commentId : string, status : "APPROVED" | "REJECT") => {
    return sendCommentRequest(`/${encodeURIComponent(commentId)}/moderate`, "PATCH", { status })
}
