"use server"

import { IMyComment } from "@/lib/types";
import { getMe } from "@/service/getMe";

type MyCommentsResult = {
    success : boolean,
    data : IMyComment[]
}

export const getMyComments = async () : Promise<MyCommentsResult> => {
    const user = await getMe();
    const userId = user.success ? user.data?.profile?.id : undefined;

    if(!userId){
        return { success : false, data : [] }
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/comments/author/${encodeURIComponent(userId)}`, {
        cache : "no-store"
    });

    const result = await res.json();

    return { success : Boolean(result.success), data : result.data ?? [] }
}
