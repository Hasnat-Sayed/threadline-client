"use client"

import { Input } from "@/components/ui/input";
import { LoaderCircleIcon, SearchIcon } from "lucide-react";
import { useUpdateSearchParams } from "@/hooks/useUpdateSearchParams";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";

export function NewsSearchBar() {
    const searchParams = useSearchParams()
    const { updateParams, isPending } = useUpdateSearchParams()

    const debouncedReference = useRef<ReturnType<typeof setTimeout> | null>(null)

    const handleChange = (value : string) => {
        // console.log(value);

        // const params = new URLSearchParams()

        // if(value){
        //     params.set("searchTerm", value)
        // }else{
        //     params.delete("searchTerm")
        // }

        // router.replace(`${pathname}?${params.toString()}`)


        if(debouncedReference.current){
            clearTimeout(debouncedReference.current)
        }


        debouncedReference.current = setTimeout(() =>{
            // OLD: new URLSearchParams() fresh khali object banato,
            // tai search korle tags / sort / featured filter URL theke muche jeto.
            // NEW: hook ta ager params rekhe shudhu "searchTerm" bodlay.
            updateParams({ searchTerm: value })
        }, 500)


    }
   

    return (
        <div className="relative w-full max-w-sm">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
                {isPending ? (
                    <LoaderCircleIcon aria-label="Loading" className="size-4 animate-spin text-primary" />
                ) : (
                    <SearchIcon aria-hidden="true" className="size-4" />
                )}
            </span>
            <Input
                defaultValue={searchParams.get("searchTerm") ? searchParams.get("searchTerm")?.toString() : ""}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Search news..."
                className="pl-9"
            />
        </div>
    )
}