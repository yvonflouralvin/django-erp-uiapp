'use client'
import { Settings2Icon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BtnGoSettings() {
    const router = useRouter()
    return <div className='flex items-center gap-[10px] text-[13px] py-[6px] text-gray-500 font-regular px-[20px] hover:bg-[rgba(0,0,0,0.03)] duration-300 cursor-pointer' onClick={() => router.push("/dashboard/settings")}>
        <Settings2Icon size={13} />
        <p>Paramettres</p>
    </div>
}