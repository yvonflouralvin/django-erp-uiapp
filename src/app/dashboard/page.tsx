import Dashboard from '@/components/dashboard/Dashboard';
import api from '@/lib/network/api';
import { AppConfig } from '@/lib/shared/types/config';
import { TenantApplication } from '@/lib/shared/types/tenant';
import { cookies } from 'next/headers';
import React from 'react';
import { redirect } from 'next/navigation'
import { User } from '@/lib/shared/types';
import { Mail, Phone } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';

export default async function Page(props: any) {
    try {
        const applications: TenantApplication[] = (await api(await cookies()).post("/graphql/tenant_application/get", {
            condition: "statut = %s",
            params: [true]
        })).data.datas;

        console.log("Result of Get Application =>> ", applications)

        const user: User = (await api(await cookies()).get('/auth/details/?permissions=true')).data
        console.log("Result User Details =>>", user)

        return <Dashboard {...props} applications={applications} user={user}>
            <div className='mt-[5px]'>
            <Breadcrumb links={[]} />
            </div>
            <div className='bg-white rounded shadow p-[5px] md:p-[20px]'>
                <div>
                    <h1 className='font-semibold text-[18px]'>Wellcome {user.name} {user.first_name}!</h1>
                    <p className="text-gray-400 text-[14px] flex items-center gap-[12px]"> <Mail size={"14px"} /> {user.email}</p>
                    <p className="text-gray-400 text-[14px] flex items-center gap-[12px]"> <Phone size={"14px"} /> {user.phone}</p>
                </div>
                {/* <TestWebSocket /> */}
            </div>

            {
                applications.map(async (addon, index) => {
                    const addon_index: AppConfig = (await import(`/addons/${addon.id}/ui/`)).default;
                    if (addon_index.dashboardWidget !== undefined) {
                        return await addon_index.dashboardWidget({ ...props, user: user });
                    }
                    return <></>
                })
            }
        </Dashboard>
    } catch (e) {
        console.log(e)
        return <div>
            <p>Une erreur ici : </p>
            <p>{JSON.stringify(e)}</p>
        </div>
        //return redirect("/login");
        // return <div>
        //     <p>Error</p>
        // </div>
    }

}

// export default Page;
