"use server"

import { cookies } from "next/headers";

const PREMIUM_NEWS_PER_PAGE = 6;

export const getPremiumNews = async ({query } : { query?: { [key: string]: string | string[] | undefined } }) => {

    // Bad Approach
    // const searchTerm = `${search?.searchTerm ? `?searchTerm=${search.searchTerm}` : ""}`;

    const params = new URLSearchParams()

    if(query && query.searchTerm){
        params.set("searchTerm", query.searchTerm as string)
    }

    // ---------- Filters ----------
    // Shudhu ei key gulo backend-e pathai (allow-list). URL-e onno kichu
    // (jemon ?hack=...) thakleo seta backend-e jabe na.

    // Featured: URL "?isFeatured=true" -> backend "isFeatured=true"
    if(query?.isFeatured === "true"){
        params.set("isFeatured", "true")
    }

    // Tags: URL "?tags=nextjs,prisma" -> backend chay JSON array: tags=["nextjs","prisma"]
    // (backend JSON.parse(query.tags) kore)
    if(typeof query?.tags === "string" && query.tags.trim()){
        const tagsArray = query.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        params.set("tags", JSON.stringify(tagsArray))
    }

    // Sort: backend sortBy diye sorasori orderBy banay, tai shudhu chena field gulo allow kori
    const allowedSortBy = ["createdAt", "views", "title"]
    const allowedSortOrder = ["asc", "desc"]

    if(typeof query?.sortBy === "string" && allowedSortBy.includes(query.sortBy)){
        params.set("sortBy", query.sortBy)
    }
    if(typeof query?.sortOrder === "string" && allowedSortOrder.includes(query.sortOrder)){
        params.set("sortOrder", query.sortOrder)
    }

    // ---------- Pagination ----------
    // URL "?page=2" -> backend "page=2". Shudhu 1, 2, 3... er moto shothik number allow.
    // ("abc", "-5", "0" hole pathai na -> backend default page 1 dhore)
    const page = Number(query?.page)
    if(Number.isInteger(page) && page > 0){
        params.set("page", String(page))
    }

    // Protita page-e koyta news (grid-e 3 column, tai 6 = 2 sari)
    params.set("limit", String(PREMIUM_NEWS_PER_PAGE))

    // Draft ba archived premium post jeno list-e na ashe
    params.set("status", "PUBLISHED")

    //  /premium?searchTerm=nextjs
     const cookieStore = await cookies();
    
        const accessToken = cookieStore.get("accessToken")?.value || null;
    
        if(!accessToken){
            // throw new Error("User Not Logged In!");
    
            return {
                success : false,
                message : "User not logged in!"
            }
        }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/premium?${params.toString()}`, {
        headers: {
            // Authorization : accessToken as unknown as string,
            // Authorization : `${accessToken}`,
            // Authorization : `Bearer ${accessToken}`

            Cookie: `accessToken=${accessToken}`
        },
        cache : "no-cache",
        next : {
            revalidate : 60 * 60 * 6,
            tags : ["premium-posts"]
        }
    });

    const result = await res.json();

    return result;
}