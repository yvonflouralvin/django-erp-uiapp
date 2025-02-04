'use client'
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import { User } from '@/lib/shared/types';
import React from 'react';

interface Props {
    id: string
    name: string
    description: string
    defaultState: boolean
    user: User|undefined
}
export default function UserGrant(props: Props) {
    return <div key={props.id} className='flex items-center text-[12px] hover:bg-[rgba(0,0,0,0.05)] py-[2px] px-[5px]'>
        <p className='flex-1'>{props.name}</p>
        <input type="checkbox" defaultChecked={props.defaultState} id={props.id} onClick={async () => {
            const checkbox: any = document.getElementById(props.id)
            if (checkbox.checked) {
                await api(cookies).post(`/auth/add-permission-to-user/`, {
                    user_id: props.user?.id,
                    permission_id: props.id
                })
            } else {
                await api(cookies).post(`/auth/remove-permission-from-user/`, {
                    user_id: props.user?.id,
                    permission_id: props.id
                })
            }
        }} />
    </div>
}