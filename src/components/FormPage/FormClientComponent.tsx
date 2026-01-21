'use client'


import React from "react";
import FormView, { FormViewProps } from "../FormView";
import { FormViewModel } from "@/lib/shared/types";
import SaaSLoadingLogo from "../ui/SaaSLoadingLogo";
export default function FormClientComponent(props: FormViewModel) {
    const [isLoading, setIsLoading] = React.useState(false);
    const [form, setForm] = React.useState<FormViewProps | undefined>(undefined);
    React.useEffect(() => {
        setIsLoading(true);
        const exec = async () => {
            const formViewProps: FormViewProps | undefined = await ((await import(`/addons/${props.addon}/ui/src/${props.ui}`)).default)()
            setForm(formViewProps)
            setIsLoading(false);
        }
        exec()
    }, [props]);
    return <>
        {
            isLoading ? <div className="flex justify-center items-center h-full w-full">
                <SaaSLoadingLogo />
            </div> : <>
                {
                    form !== undefined ? <FormView {...form} /> : <p>No Form found !!</p>
                }
            </>
        }
    </>
}
