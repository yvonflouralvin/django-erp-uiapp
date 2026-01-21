import Dashboard from '@/components/dashboard/Dashboard';
import Settings from '@/components/pages/Settings';
import { AppConfig } from '@/lib/shared/types/config';
import React from 'react';
import { TenantApplication } from '@/lib/shared/types/tenant';
import api from '@/lib/network/api';
import { cookies } from 'next/headers';
import { User } from '@/lib/shared/types';
import FormServerComponent from '@/components/FormPage/FormServerComponent';
// import FormPage from '@/components/FormPage'; 

export default async function Page(props: any) {
    var user: User | undefined = undefined;
    var employee: any | undefined = undefined;
    var applications: TenantApplication[] = []
    const render = async (): Promise<React.ReactDOM | React.ReactNode> => {
        try{
            employee = (await api(await cookies()).get(`/hr/employees/me/`)).data
        }catch(e){}
        try {
            const applications = (await api(await cookies()).post("/graphql/tenant_application/get", {
                condition: "statut = %s",
                params: [true]
            })).data.datas;

            const user = (await api(await cookies()).get('/auth/details/?permissions=true')).data

            const addon_index: AppConfig = (await import(`/addons/${await props.params.app[1]}/ui/`)).default;
            const pageConfig = addon_index.page({ ...await props, user: user, employee: employee });
            if ((await pageConfig).dashboardLayouting !== false) {
                return <Dashboard {...props} user={user} applications={applications}>
                    {(await pageConfig).render()}
                </Dashboard>
            }
            return (await pageConfig).render()
        } catch (e) {
            console.log(e)
            return <div>
                <p>404 : Module Not Found</p>
            </div>
        }
    }

    try{
        user = (await api(await cookies()).get('/auth/details/?permissions=true')).data;
        applications = (await api(await cookies()).post("/graphql/tenant_application/get", {
            condition: "statut = %s",
            params: [true]
        })).data.datas;
    }catch(e){}

    if (await props.params.app[0] === "apps" || await props.params.app.length > 1) {
        if (props.params.app[1] === "form") {
            // return <FormPage {...await props} user={user} formId={props.params.app[2]} applications={applications} />
            return <FormServerComponent {...await props} user={user} formId={props.params.app[2]} applications={applications} />
        }
        return await render()
    } else if (props.params.app[0] === "settings") return <Settings />

    return <div>
        <p>404</p>
    </div>
}
