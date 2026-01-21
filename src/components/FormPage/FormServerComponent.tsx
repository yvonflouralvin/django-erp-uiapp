import api from "@/lib/network/api";
import { FormViewModel } from "@/lib/shared/types";
import { cookies } from "next/headers";
// import { FormViewProps } from "../FormView";
// import FormClientComponent from "./FormClientComponent";


export default async function FormServerComponent(props: any) {
    try{
        var form: FormViewModel | undefined = undefined;
        try { form = ((await api(await cookies()).get(`/form/${props.formId}/`))).data } catch (e) { console.log(e) }
        if (form === undefined) {
            return <p>No Form found !!</p>
        }else{
            
        }   

        return <p>FormServerComponent</p>
        // const formViewProps: FormViewProps | undefined = await ((await import(`/addons/${form.addon}/ui/src/${form.ui}`)).default)()
        // if (formViewProps === undefined) {
        //     return <p>No FormViewProps found !!</p>
        // }
        // return <FormClientComponent {...form} />
    }catch(e){
        return <p>Error</p>
    }


}