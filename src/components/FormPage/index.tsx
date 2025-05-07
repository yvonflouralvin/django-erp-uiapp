'use client'
import React from 'react';
import api from "@/lib/network/api"
import { FormViewModel } from "@/lib/shared/types"; 
import FormView, { FormViewProps } from "../FormView";
import { PageProps } from "@/lib/shared/types/config";
//import Dashboard from "../dashboard/Dashboard";
import { TenantApplication } from "@/lib/shared/types/tenant";
import SaaSLoadingLogo from '../ui/SaaSLoadingLogo';
import cookies from '@/lib/shared/cookies';

interface Props extends PageProps {
    formId: string
    applications: TenantApplication[]
}
export default function FormPage(props: Props) {

    const [compoment, setComponent] = React.useState<React.ReactNode>(<div className='h-screen w-screen flex items-center justify-center'>
        <SaaSLoadingLogo />
    </div>)

    const load = async () => {
        try {
            var form: FormViewModel | undefined = undefined;
            try { form = ((await api(cookies).get(`/form/${props.formId}/`))).data } catch (e) { console.log(e) }
            if (form === undefined) {setComponent(<h1>404</h1>); return;}

            const ui: FormViewProps = await ((await import(`/addons/${form.addon}/ui/src${form.ui}`)).default)();

            ui.defaultValue = {
                id: props.params.app[3],
                fullname: 'Yvon Flour Alvin',
                user: {
                    email: "mail@yvonflour.com",
                    phone: "940394309"
                }
            }

            const rendering = <FormServerComponent {...props} {...ui} />
            if (form.dashboardLayouting === false) setComponent(<>{rendering}</>)
            else setComponent(<>{rendering}</>)
        }
        catch (e) {

        }
    }

    React.useEffect(() => {
        load()
    }, [])

    return <>
        {compoment}
    </>
}


const FormServerComponent = (props: FormViewProps) => {
    return <FormView {...props} />
}