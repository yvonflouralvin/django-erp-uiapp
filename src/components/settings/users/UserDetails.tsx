'use client'

import { User } from "@/lib/shared/types"
import EditUserModal from "./EditUserModal"
import React from 'react';
import Field from "@/components/ui/form/Field";

interface Props extends User {

}
export default function UserDetails(props: Props) {
    const [user, setUser] = React.useState({ ...props });
    return <>
        <div className='flex'>
            <div className='flex-1'>
                <h1 className="text-[12px]">Détails de l'utilisateur</h1>
            </div>
            <div>
                <EditUserModal user={user} setUser={setUser} />
            </div>
        </div> 
        <div>
            <Field label={"Prenom"} value={user.first_name} className='' />
            <Field label={"Nom"} value={user.last_name} className='' />
            <Field label={"Email"} value={user.email} className='' />
        </div>
    </>
}