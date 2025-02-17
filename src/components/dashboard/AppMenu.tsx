'use client'
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { usePathname } from "next/navigation"
import { Menu } from "@/lib/shared/types/config"
import { ArrowDown, ChevronDown } from "lucide-react"
import PermissionComponent from "../ui/PermissionComponent"
import { User } from "@/lib/shared/types"

interface AppMenuProps {
    label: string
    path?: string
    subItems?: Menu[]
    permissions?: string[]
    user: User
    is_superuser?: boolean
}
export default function AppMenu(props: AppMenuProps) {
    const pathname = usePathname()
    const router = useRouter()
    const isSelected: boolean = pathname === props.path || (props.subItems !== undefined && props.subItems.find(subItem => subItem.link === pathname) !== undefined)
    const [isCollapse, setIsCollapse] = useState<boolean>(isSelected);
    
    const contents = <div>
        <div className={`duration-300 text-[13px] flex rounded items-center cursor-pointer font-regular py-[6px] text-gray-500 font-regular px-[20px] ${(isSelected && pathname === props.path) ? "bg-primary text-primary-foreground" : "hover:bg-[rgba(0,0,0,0.07)]"}  `} onClick={() => { if (props.path !== undefined) router.push(props.path) }} >
            <p className="flex-1">{props.label}</p>
            {
                (props.subItems !== undefined && props.subItems.length > 0) && <ChevronDown size={25}  
                    onClick={()=> setIsCollapse(!isCollapse)}
                    className={`
                    duration-300 p-[4px] cursor-pointer hover:bg-[rgba(0,0,0,0.07)] rounded
                    ${isCollapse? "rotate-180" : ""}
                    `}/>
            }
        </div>
        {
            props.subItems && <div className={`duration-300 pl-[20px] overflow-hidden
                ${isCollapse ? `` : `h-0`}
            `}>
                {
                    props.subItems.map((subItem, index) => (
                        <AppMenu is_superuser={subItem.is_superuser} key={index} label={subItem.label} path={subItem.link} user={props.user} permissions={subItem.permissions}/>
                    ))
                }
            </div>
        }
    </div>;

    if(props.permissions === undefined)
    return contents;

    var is_grant = false;

    if(props.permissions !== undefined){
        props.permissions.map(pr => {
            if(props.user.permissions.includes(pr)) is_grant = true ;
        })
    }

    if (is_grant === false && props.is_superuser === true && props.user.is_superuser === true){
        is_grant = true;
    }


    if(!is_grant) return <></> ;
    return contents;
}