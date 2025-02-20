'use client'
import { AlignLeftIcon } from 'lucide-react';
import React from 'react';
interface Props {
    children: React.ReactNode
}
export default function ResponsiveSideNavWrapper(props: Props) {
    const [isOpen, setIsOpen] = React.useState(false)

    return <>
        <div className={`
        duration-300 
        shadow-[20px]
        
        mb-[10px] 
        h-screen
        w-screen 
        overflow-y-hidden 
         
        
        flex 
        flex-col
        items-start
        justify-start
        
        bg-[rgba(0,0,0,0.05)]
        backdrop-blur-sm

        md:hidden
        fixed
        p-[10px]
        top-[0px]
        z-[1000000]
        ${isOpen === true ? "left-[0px]" : "left-[-100%]"}
 

    `}>
            {props.children}
        </div>

        <div className={`duration-300  z-[1000001] fixed pl-[10px] md:hidden cursor-pointer top-[15px]  ${isOpen === true ? "left-[310px]" : "left-[10px]"}`}>
            <AlignLeftIcon size={"20px"} onClick={() => {
                console.log("Menu!!")
                setIsOpen(!isOpen)
            }} className={`duration-300 ${isOpen === true ? "rotate-[90deg]" : "rotate-[0deg]"}`} />
        </div>
    </>
}