import { PageConfig, PageProps } from "@/lib/shared/types/config";
import ModelPageListCS, { ModelPageListCSProps } from "./ModelPageListCS";
import ModelFormCS, { ModelFormCSProps } from "./ModelFormCS";
import api from "@/lib/network/api";
import { cookies } from "next/headers";

interface modelFormCSPropsExtended extends ModelFormCSProps {

}
interface Props extends PageProps {
    root: string
    modelPageListCSProps: ModelPageListCSProps
    modelFormCSProps: modelFormCSPropsExtended
}
export default async function modelPage(props: Props): Promise<PageConfig>{
    // Add use server directive for any functions being passed to client components
    const serverFunctions = {
        ...props.modelPageListCSProps,
        renderRow: (async (...args: any[]) => {
            'use server'
            const result = await props.modelPageListCSProps.renderRow(args)
            return result
        }) as unknown as (...args: any[]) => React.ReactNode
    }

    if(props.params.app.length >= 3 && props.params.app[2] === props.root){

        // List
        if(props.params.app.length === 3 && props.params.app[2] === props.root){
            return {
                dashboardLayouting: true,
                render: ()=> <ModelPageListCS  {...serverFunctions}/>
            }
        }

        if(props.params.app.length === 4 && props.params.app[2] === props.root && props.params.app[3] === "create"){
            return {
                dashboardLayouting: true,
                render: ()=> <ModelFormCS  {...props.modelFormCSProps} />
            }
        }

        if(props.params.app.length === 4 && props.params.app[2] === props.root && props.params.app[3] !== "create"){
            const defaultValue = ((await api(await cookies()).get(`${props.modelFormCSProps.getURL}${props.params.app[3]}/`)).data)
            return {
                dashboardLayouting: true,
                render: ()=> <ModelFormCS  {...props.modelFormCSProps} defaultValue={defaultValue} />
            }
        }

    }
    return {
        render: ()=> <></>
    }
}