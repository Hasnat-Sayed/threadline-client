"use server"

const PUBLIC_NEWS_PER_PAGE = 6;

export const getPublicNews = async ({query } : { query?: { [key: string]: string | string[] | undefined } }) => {

    const params = new URLSearchParams()

    // Backend draft post-o pathay, tai shudhu published gulo chai
    params.set("status", "PUBLISHED")

    if(typeof query?.searchTerm === "string" && query.searchTerm){
        params.set("searchTerm", query.searchTerm)
    }

    // ---------- Filters ----------
    if(query?.isFeatured === "true"){
        params.set("isFeatured", "true")
    }

    // URL "?tags=nextjs,prisma" -> backend chay JSON array: tags=["nextjs","prisma"]
    if(typeof query?.tags === "string" && query.tags.trim()){
        const tagsArray = query.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        params.set("tags", JSON.stringify(tagsArray))
    }

    const allowedSortBy = ["createdAt", "views", "title"]
    const allowedSortOrder = ["asc", "desc"]

    if(typeof query?.sortBy === "string" && allowedSortBy.includes(query.sortBy)){
        params.set("sortBy", query.sortBy)
    }
    if(typeof query?.sortOrder === "string" && allowedSortOrder.includes(query.sortOrder)){
        params.set("sortOrder", query.sortOrder)
    }

    // ---------- Pagination ----------
    const page = Number(query?.page)
    if(Number.isInteger(page) && page > 0){
        params.set("page", String(page))
    }

    params.set("limit", String(PUBLIC_NEWS_PER_PAGE))

    // Public API: login / cookie lage na
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts?${params.toString()}`, {
        next : {
            revalidate : 60 * 5, // 5 minute
            tags : ["public-posts"]
        }
    });

    const result = await res.json();

    return result;
}
