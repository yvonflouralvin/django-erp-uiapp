'use client'
import React from 'react' 
import useCrudTable from '@/components/ui/CrudTable';
import { useRouter } from 'next/navigation';

export default function UserTable() {
    const router = useRouter()
    const {
        Table
    } = useCrudTable({
        columns: [
            {index: "username", label: "Nom d'utilisateur"},
            {index: "email", label: "Email"},
        ],
        crudTableID: "settings.user_tables",
        idIndex: 'id',
        pagination: true,
        page_size: 3,
        rowClassname: 'cursor-pointer',
        model: 'core_user',
        onItemClick: e => {
            router.push(`/dashboard/settings/users/${e.id}`)
        }
    })
    return <><Table /></>
    // return <CrudTable
    //     crudTableID='settings.user_tables'

    //     idIndex='id'
    //     pagination={true}
    //     page_size={3}
    //     rowClassname='cursor-pointer'
    //     model='estate_property'
    //     columns={[
    //         // {
    //         //     label: "ID",
    //         //     index: "id"
    //         // },
    //         {
    //             label: "Nom d'utilisateur",
    //             index: "name"
    //         },
    //     ]}
    // />
}