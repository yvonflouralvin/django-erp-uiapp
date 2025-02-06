import AppMenu from "@/components/dashboard/AppMenu"
import GoHomeBtn from "@/components/settings/GoHomeBtn"
import SettingMenuItem from "@/components/settings/SettingMenuItem"
import api from "@/lib/network/api"
import { User } from "@/lib/shared/types"
import { Users2Icon } from "lucide-react"
import { cookies } from "next/headers"

interface LayoutProps {
    children: React.ReactNode
}
export default async function Layout(props: LayoutProps) {

    const user: User = (await api(cookies()).get('/auth/details/?permissions=true')).data

    return <div className="p-[20px] h-screen w-screen flex flex-col">
        <div>
            <GoHomeBtn />
            <hr />
        </div>
        <div className="flex flex-1 pt-[10px]">
            <div className="border-r border-inherent w-[200px] h-full">
                <AppMenu user={user}  label="Rôles & Utilisateurs"  subItems={[
                    {label:"Utilisateurs", link:"/dashboard/settings/users"},
                    {label:"Roles", link:"/dashboard/settings/roles"},
                ]}/>
                <AppMenu user={user} label="Applications Installées" subItems={[
                    {label:"Applications", link:"/dashboard/settings/applications"},
                    {label:"Paramètres", link:"/dashboard/settings/settings"},
                ]}/>
                {/* <SettingMenuItem label="Rôles & Utilisateurs" icon={<Users2Icon size={14} />} target="roles-users"/>
                <SettingMenuItem label="Applications Installées" icon={<Users2Icon size={14} />} target="applications"/> */}
            </div>
            <div className="flex-1 h-full px-[10px]">
                {props.children}
            </div>
        </div>
    </div>
}