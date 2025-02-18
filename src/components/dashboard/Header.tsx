'use client'
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,

} from "@/components/ui/dropdown-menu"
import { Bell, LogOutIcon, UserIcon } from 'lucide-react';
import useAuthentification from '@/lib/middleware/authentification';
import { useRouter } from 'next/navigation';
import { User } from '@/lib/shared/types';
import Link from 'next/link';

const Header = () => {



    return (

        <div className='w-full flex items-center gap-[10px]'>
            <div className='flex-1'>

            </div>
            <div>
                <Input type="text" placeholder="Recherche" className='w-[400px]' />
            </div>
            <Bell size={20} className='cursor-pointer' />

        </div>
    );
}

export default Header;

interface UserProfilProps extends User {

}

export function UserProfil(props: UserProfilProps) {
    const [openMenu, setOpenMenu] = React.useState(false);
    const authentification = useAuthentification();
    const router = useRouter();

    React.useEffect(() => {
        setOpenMenu(false)
    }, [])

    return <div className={`duration-300 w-full`}>
        <hr />
        <div className='p-[10px] text-[12px]'>
            <p className='text-sm'>{props.first_name} {props.last_name}</p>
            <p>{props.email}</p>
        </div>
        <div className={`duration-300 overflow-hidden ${openMenu === false ? `h-[0px]` : `h-[100px]`} w-[250px] mr-[10px]`}>
            <hr />
            <Link href={"/dashboard/profil"} className='flex items-center gap-[10px] text-[13px] py-[6px] text-gray-500 font-regular px-[20px] hover:bg-[rgba(0,0,0,0.03)] duration-300 cursor-pointer'>
                <UserIcon size={14} />
                <p>Profil</p>
            </Link>
            <div onClick={() => authentification.logout()} className='flex items-center gap-[10px] text-[13px] py-[6px] text-gray-500 font-regular px-[20px] hover:bg-[rgba(0,0,0,0.03)] duration-300 cursor-pointer'>
                <LogOutIcon size={14} />
                <p>Déconnexion</p>
            </div>
        </div>
        <div>
            <Avatar className='cursor-pointer w-[40px] h-[40px]' onClick={() => setOpenMenu(!openMenu)}>
                <AvatarImage src="https://github.com/shadcn.png" className='' />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        </div>

    </div>
}
