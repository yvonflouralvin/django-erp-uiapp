import Dashboard from '@/components/dashboard/Dashboard';
import Settings from '@/components/pages/Settings';
import { AppConfig, PageProps } from '@/lib/shared/types/config';
import React from 'react';
import { TenantApplication } from '@/lib/shared/types/tenant';
import api from '@/lib/network/api';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { User } from '@/lib/shared/types';


export default async function Page(props: any) {
    const render = async (): Promise<React.ReactDOM|React.ReactNode> => {
        try {
            const applications: TenantApplication[] = (await api(cookies()).post("/graphql/tenant_application/get", {
                condition: "statut = %s",
                params: [true]
            })).data.datas;

            const user: User = (await api(cookies()).get('/auth/details/?permissions=true')).data

            const addon_index: AppConfig = (await import(`/addons/${props.params.app[1]}/ui/`)).default;
            const pageConfig = addon_index.page({ ...props, user: user });
            if (pageConfig.dashboardLayouting !== false) {
                return <Dashboard {...props} user={user} applications={applications}>
                    {pageConfig.render()}
                </Dashboard>
            }
            return pageConfig.render()
        } catch (e) {
            return redirect("/login");
            // console.error(e);
            // return <div>
            //     <p>404</p>
            // </div>
        }
    }

    if (props.params.app[0] === "apps" || props.params.app.length > 1) {
        return await render()
    } else if (props.params.app[0] === "settings") return <Settings />

    return <div>
        <p>404</p>
    </div>
}
