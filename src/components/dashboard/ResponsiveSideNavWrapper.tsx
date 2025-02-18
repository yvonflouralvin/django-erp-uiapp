'use client'
import { AlignLeftIcon } from 'lucide-react';
import React from 'react';
interface Props {
    children: React.ReactNode
}
export default function ResponsiveSideNavWrapper(props: Props) {
    const [isOpen, setIsOpen] = React.useState(true)
    React.useEffect(() => {
        if (window.innerWidth <= 768) setIsOpen(false);
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) setIsOpen(false);
            else setIsOpen(true);
        })
    }, [])
    return <>
        <div className={`
        duration-300 
        md:shadow-0
        shadow-[20px]
        md:left-[10px]
        top-[10px] 
        mb-[10px] 
        h-full 
        overflow-y-hidden 
        bg-gray-100 
        w-[250px] 
        rounded-[10px] 
        flex 
        flex-col
    `}>
            {props.children}
        </div>
        {/* <div className={`
            duration-300 fixed flex md:hidden cursor-pointer z-[+10000000]  top-[10px]  ${isOpen ? `left-[280px]` : `left-[10px]`}
        `}>
            <AlignLeftIcon size={"30px"} onClick={()=>setIsOpen(!isOpen)} className={`duration-300 ${isOpen === true ? `rotate-[90deg]` : `rotate-0`}`}/>
        </div> */}
    </>
}