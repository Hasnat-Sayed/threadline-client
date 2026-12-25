"use server"

import { IPost } from "@/lib/types";

export type Topic = {
    name : string,
    count : number
}

// Backend-e alada tag API nei, tai public post gulo theke tag gune ber kori
export const getTopics = async () : Promise<Topic[]> => {
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts?status=PUBLISHED&limit=100`, {
        next : {
            revalidate : 60 * 5, // 5 minute
            tags : ["public-posts"]
        }
    });

    const result = await res.json();

    if(!result.success){
        return []
    }

    const counts = new Map<string, number>()

    result.data.forEach((post : IPost) => {
        // Set: ek post-e ek-i tag dui bar thakleo ekbar gone
        new Set(post.tags).forEach((tag) => {
            counts.set(tag, (counts.get(tag) ?? 0) + 1)
        })
    })

    return [...counts]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}
