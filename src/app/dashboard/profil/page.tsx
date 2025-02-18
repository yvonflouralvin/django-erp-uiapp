
import api from "@/lib/network/api";
import { User } from "@/lib/shared/types";
import { EditIcon } from "lucide-react";
import { cookies } from "next/headers";
import UserProfilField from "./(components)/UserProfilField";
import UpdateUserProfil from "./(components)/UpdateUserProfil";
import EditPassword from "./(components)/EditPassword";
import { PageProps } from "@/lib/shared/types/config";
import Breadcrumb from "@/components/ui/Breadcrumb";


export default async function Page(props: any) {

    const user: User = (await api(cookies()).get('/auth/details/?permissions=true')).data
    const pageprops: PageProps = {
        ...props,
        user: user
    }
    return <div className="flex items-center flex-col w-screen">
        <div className="bg-white w-full  max-w-[700px] p-[20px] mt-[40px]">
            <Breadcrumb links={[
                {
                    label: "Mon Profil"
                }
            ]} />
            <div className="border-t border-inherent mt-[15px] pt-[15px] h-full">
                <h1>Profil utilisateur</h1>
                <p className="text-[12px] text-gray-400">Nom d'utilisateur : <span className="font-bold">{user.username}</span> </p>
                <hr className="my-[20px]" />
                <UpdateUserProfil  {...pageprops} />
                <hr className="my-[20px]" />
                <div>
                    <p className="flex items-center gap-[5px] cursor-pointer">Votre mot de passe</p>
                    <EditPassword {...pageprops} />
                </div>
            </div>

        </div>
    </div>
}