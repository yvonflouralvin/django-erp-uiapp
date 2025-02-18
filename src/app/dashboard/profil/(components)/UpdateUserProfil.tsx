'use client'
import React from 'react';
import UserProfilField from './UserProfilField';
import { PageProps } from '@/lib/shared/types/config';
import { User } from '@/lib/shared/types';
import { SaveAllIcon } from 'lucide-react';
import { Spinner } from '@nextui-org/react';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';


export default function UpdateUserProfil(props: PageProps) {
    const [user, setUser] = React.useState<User>(props.user)
    const [isEditing, setIsEditing] = React.useState(false);
    const [isEditingValue, setIsEditingValue] = React.useState<User>(props.user);
    const [isSaving, setIsSaving] = React.useState(false);
    const handleSave = async () => {
        setIsSaving(true);
        try {
            const result: User = (await api(cookies).put(`/auth/me/`, {
                first_name: isEditingValue.first_name,
                last_name: isEditingValue.last_name,
                name: isEditingValue.name,
                phone: isEditingValue.phone,
                email: isEditingValue.email,
            })).data
            setUser(result);
            setIsEditing(false);
        } catch (e) {
            alert("Use erreur est survenue ! ");
            setIsEditingValue(user);
        }
        setIsSaving(false);
    }

    return <>
        <UserProfilField isEditing={isEditing} onChange={(e: any)=>setIsEditingValue({...isEditingValue, name: e.target.value})} user={user} label="Nom" index="name" />
        <UserProfilField isEditing={isEditing} onChange={(e: any)=>setIsEditingValue({...isEditingValue, last_name: e.target.value})}  user={user} label="Postnom" index="last_name" />
        <UserProfilField isEditing={isEditing} onChange={(e: any)=>setIsEditingValue({...isEditingValue, first_name: e.target.value})}  user={user} label="Prenom" index="first_name" />
        <UserProfilField isEditing={isEditing} onChange={(e: any)=>setIsEditingValue({...isEditingValue, phone: e.target.value})}  user={user} label="Téléphone" index="phone" />
        <UserProfilField isEditing={isEditing} onChange={(e: any)=>setIsEditingValue({...isEditingValue, email: e.target.value})}  user={user} label="Email" index="email" />
        <div className="flex justify-end">
            {
                isSaving === true ? <Spinner size="sm" /> : <>
                    {
                        isEditing === false ? <button onClick={() => setIsEditing(true)} className='text-[10px] font-bold text-gray-700 bg-gray-100 rounded px-[15px] py-[3px] cursor-pointer'>Modifier</button> : <>
                            <p className='text-gray-500 cursor-pointer mr-[10px] text-[13px]' onClick={() => {
                                setIsEditingValue(user);
                                setIsEditing(false);
                            }}>Annuler</p>
                            <button onClick={handleSave} className='text-[13px]  flex items-center gap-[7px] font-bold text-gray-700 bg-gray-100 rounded px-[15px] py-[3px] cursor-pointer'>
                                <SaveAllIcon size={"12px"} /> Enregistrer
                            </button>
                        </>
                    }
                </>
            }
        </div>
    </>
}