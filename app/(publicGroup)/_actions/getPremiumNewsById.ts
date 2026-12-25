"use server"

import { IPost } from "@/lib/types";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

const POSTS_PER_REQUEST = 100;

// Backend-e ekta premium post anar alada API nei,
// tai premium list-er page gulo ghure id diye post ta khuji.
export const getPremiumNewsById = async (id : string) : Promise<IPost> => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value || null;

    if(!accessToken){
        throw new Error("User not logged in!");
    }

    let page = 1;
    let totalPages = 1;

    while(page <= totalPages){
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/premium?limit=${POSTS_PER_REQUEST}&page=${page}`, {
            headers : {
                Cookie : `accessToken=${accessToken}`
            },
            cache : "no-store"
        });

        const result = await res.json();

        if(!result.success){
            throw new Error(result.message || "Failed to load premium news");
        }

        const post = result.data.find((item : IPost) => item.id === id && item.status === "PUBLISHED");

        if(post){
            return {
                ...post,
                // Premium API rejected comment-o pathay, segulo bad dei
                comments : post.comments?.filter((comment : { status : string }) => comment.status === "APPROVED")
            };
        }

        totalPages = result.meta.totalPages;
        page++;
    }

    notFound()
}
