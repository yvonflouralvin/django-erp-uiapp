'use server'
import Error404 from '@/components/pages/Error404'
import api from '@/lib/network/api'
import { User } from '@/lib/shared/types'
import { cookies } from 'next/headers'
import Link from 'next/link'
import React from 'react' 
import UserDetails from '@/components/settings/users/UserDetails' 
import UserPermissions from '@/components/settings/users/UserPermissions'

interface PageProps {
    params: {
        id: number
    }
}
export default async function Page(props: PageProps) {
    var user: User | undefined = undefined;
    try {
        user = (await api(cookies()).get(`/auth/details/${props.params.id}?permissions=true`)).data; 
    } catch (e) {

    }
    if (user === undefined) return <Error404 />

    return <div>
        <div className='flex items-center gap-[5px] text-[10px] py-[10px]'>
            <Link href={"/dashboard/settings/"} className='text-gray-400'>Paramètres</Link>
            <p>/</p>
            <Link href={"/dashboard/settings/users"} className='text-gray-400'>Utilisateurs</Link>
            <p>/</p>
            <p className='font-semibold'>Utilisateurs</p>
            <p>/</p>
        </div>
        <UserDetails {...user} />
        <div className='mt-[10px] border-t-[0px] border-inherent'>
            <h1 className='text-[12px]'>Droits de l'utilisateur</h1>
        </div>
        <UserPermissions user={user}/>
    </div>
}