"use server"

export const getSiteStats = async () => {
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/stats`, {
        next : {
            revalidate : 60 * 5, // 5 minute
            tags : ["public-posts"]
        }
    });

    const result = await res.json();

    return result
}
