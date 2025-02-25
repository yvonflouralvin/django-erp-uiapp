'use client'
import { AlignLeftIcon } from 'lucide-react';
import React from 'react';
interface Props {
    children: React.ReactNode
}
export default function ResponsiveSideNavWrapper(props: Props) {
    const [isOpen, setIsOpen] = React.useState(false)
    function ajouterPaddingPourIphone(classe: string, padding: string) {
        // Vérifie si l'utilisateur est sur un iPhone
        if (/iPhone/i.test(navigator.userAgent)) {
            // Sélectionne tous les éléments ayant la classe spécifiée
            const elements = document.querySelectorAll(`.${classe}`);
            
            // Ajoute un padding-bottom à chaque élément
            elements.forEach((element: any) => {
                element.style.paddingBottom = padding;
            });
        }
    }
    React.useEffect(()=>{
        ajouterPaddingPourIphone("to_add_padding", "70px")
    },[])
    return <>
        <div className={`
        duration-300 
        shadow-[20px]
        
        mb-[10px] 
        min-h-screen  h-screen
        w-screen 
        overflow-y-hidden 
        
        to_add_padding
        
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