"use server"

const AUTHOR_NEWS_PER_PAGE = 6;

export const getAuthorNews = async (authorId : string, page : number) => {
    const params = new URLSearchParams({
        authorId,
        status : "PUBLISHED",
        limit : String(AUTHOR_NEWS_PER_PAGE),
        page : String(Number.isInteger(page) && page > 0 ? page : 1)
    })

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts?${params.toString()}`, {
        next : {
            revalidate : 60 * 5, // 5 minute
            tags : ["public-posts"]
        }
    });

    const result = await res.json();

    return result
}
