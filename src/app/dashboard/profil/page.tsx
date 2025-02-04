
import api from "@/lib/network/api";
import { User } from "@/lib/shared/types";
import { EditIcon } from "lucide-react";
import { cookies } from "next/headers";
import UserProfilField from "./(components)/UserProfilField";
import UpdateUserProfil from "./(components)/UpdateUserProfil";


export default async function Page() {
    const user: User = (await api(cookies()).get('/auth/details/?permissions=true')).data

    return <div className="flex items-center flex-col">
        <div className="bg-white w-[700px] shadow rounded p-[20px] mt-[40px]">
            <h1>Profil utilisateur</h1>
            <p className="text-[12px] text-gray-400">Nom d'utilisateur : <span className="font-bold">{user.username}</span> </p>
            <hr className="my-[20px]" />
            <UserProfilField user={user} label="Nom" index="name" />
            <UserProfilField user={user} label="Postnom" index="last_name" />
            <UserProfilField user={user} label="Prenom" index="first_name" />
            <UserProfilField user={user} label="Téléphone" index="phone" />
            <UserProfilField user={user} label="Email" index="email" />

            <UpdateUserProfil />
            <hr className="my-[20px]" />
            <p className="flex items-center gap-[5px] cursor-pointer">Modifier mon mot de passe <EditIcon className="" size={"12px"} /> </p>
        </div>
    </div>
}