import { User } from '@/lib/shared/types'
import React from 'react'

interface Props {
    user: any
    label: string
    index: string
}
export default function UserProfilField(props: Props) {
    return <div className="mt-[10px]">
        <p className="text-gray-500 font-regular text-[12px] m-0">{props.label} : </p>
        <div className='flex items-center gap-[20px]'>
            <p className="m-0">{props.user[`${props.index}`] ? props.user[`${props.index}`] : "---"}</p>
        </div>
    </div>
}