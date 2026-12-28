"use server"

import { IPost } from "@/lib/types";
import { cookies } from "next/headers";

const POSTS_PER_REQUEST = 100;

const fetchPage = async (path : string, page : number, accessToken? : string) => {
    const res = await fetch(`${process.env.BACKEND_API_URL}${path}?limit=${POSTS_PER_REQUEST}&page=${page}`, {
        headers : accessToken ? { Cookie : `accessToken=${accessToken}` } : undefined,
        cache : "no-store"
    });

    return res.json();
}

const fetchPosts = async (path : string, accessToken? : string) : Promise<IPost[]> => {
    try {
        const first = await fetchPage(path, 1, accessToken)

        if(!first.success){
            return []
        }

        // More than 100 posts: load the other pages too
        const otherPages = Array.from({ length : Math.max((first.meta?.totalPages ?? 1) - 1, 0) }, (_, i) => i + 2)
        const others = await Promise.all(otherPages.map((page) => fetchPage(path, page, accessToken)))

        return [first, ...others].flatMap((result) => result.data ?? [])
    } catch {
        return []
    }
}

// Public and premium posts come from two APIs, so both lists are joined here.
// The premium list stays empty for people without a subscription.
export const getAllPosts = async () : Promise<IPost[]> => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    const [publicPosts, premiumPosts] = await Promise.all([
        fetchPosts("/api/posts"),
        accessToken ? fetchPosts("/api/premium", accessToken) : []
    ])

    return [...publicPosts, ...premiumPosts]
}
