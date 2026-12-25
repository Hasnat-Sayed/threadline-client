"use server"

import { IPost } from "@/lib/types";
import { notFound } from "next/navigation";

export const getNewsById = async (id : string) : Promise<IPost> => {
    // Cache kori na: protibar backend views +1 kore, ar notun comment-o lagbe
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/${encodeURIComponent(id)}`, {
        cache : "no-store"
    });

    const result = await res.json();

    // Post na thakle (ba premium hole) backend statusCode 400 dey -> 404 page
    if(!result.success && result.statusCode === 400){
        notFound()
    }

    if(!result.success){
        throw new Error(result.message || "Failed to load news");
    }

    // Draft ba archived post public-e dekhabo na
    if(result.data.status !== "PUBLISHED"){
        notFound()
    }

    return result.data;
}
