'use client'
import { Skeleton, Spinner } from "@nextui-org/react"


export default function Loading() {
    // return <div className="flex  w-screen h-screen gap-[10px] items-center justify-center">
    //     <Skeleton className="w-[200px] h-full" />
    //     <div className="w-full h-full gap-[10px]">
    //         <Skeleton className={`w-full h-[50px]`} />
    //         <Skeleton className="w-full h-full" />
    //     </div>
    // </div>
    return <div className="flex w-screen min-h-screen to_add_padding items-center justify-center">
        <Spinner />
    </div>
}