"use server"

import { getNewAccessToken, isAccessTokenExist } from "@/service/refreshToken";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

export type ProfileState = {
    success : boolean,
    message : string
} | null

export const updateProfile = async (prevState : ProfileState, formData : FormData) : Promise<ProfileState> => {
    const name = String(formData.get("name") ?? "").trim()
    const bio = String(formData.get("bio") ?? "").trim()
    const profilePhoto = String(formData.get("profilePhoto") ?? "").trim()

    if(!name){
        return { success : false, message : "Name is required" }
    }

    try {
        const accessToken = await isAccessTokenExist()

        const res = await fetch(`${process.env.BACKEND_API_URL}/api/users/my-profile`, {
            method : "PUT",
            headers : {
                Cookie : `accessToken=${accessToken}`,
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({ name, bio, profilePhoto })
        });

        const result = await res.json();

        if(!result.success){
            return { success : false, message : result.message || "Failed to update profile" }
        }

        // Token-er bhitore purono naam ache, ar backend token-er naam database-er shathe melay.
        // Tai naam bodlanor por notun token na nile shob request fail korbe.
        const tokenResult = await getNewAccessToken()

        if(!tokenResult.success){
            return { success : false, message : "Profile saved. Please sign out and log in again." }
        }

        const cookieStore = await cookies()
        cookieStore.set("accessToken", tokenResult.data.accessToken, {
            httpOnly : true,
            maxAge : 60 * 60 * 24,
            sameSite : "lax",
        });

        revalidateTag("my-profile", { expire : 0 })

        return { success : true, message : "Profile updated successfully" }
    } catch {
        return { success : false, message : "Could not update the profile. Please try again." }
    }
}
