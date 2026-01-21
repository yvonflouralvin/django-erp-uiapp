'use client'

import Breadcrumb from "@/components/ui/Breadcrumb";
import { PageProps } from "@/lib/shared/types/config";
import ListViewCS from "./ListViewCS";
import { FormViewProps } from "../FormView";

export interface ListViewLoadData {
    results: any[]
    count: number
    total_pages: number
}
export interface ListViewProps extends PageProps {
    title: string
    subtitle: (e: any[]) => string
    url: string
    sourceCreatedEvent?: string
    sourceUpdateEvent?: string
    rightOptions?: React.ReactNode
    renderColumns?: () => React.ReactNode
    renderRow: (e: any) => React.ReactNode
    detailsUrl?: (e: any) => string
    breadcrumb : {
        label: string
        link?: string
    }[]
    showBreadcrumb?: boolean
    showTitle?: boolean
    padding?: boolean
    onClickItem?: (e: any)=> any
    className?: string
    form?: FormViewProps
    allowCreateInPopup?: boolean
    createLink?: string
    onLoaded?: (data: ListViewLoadData)=> any
}

export default function ListView(props: ListViewProps){
    return <div className={`flex w-full h-full flex-col bg-white rounded shadow ${props.padding !== false ? `p-[5px] md:p-[20px]` : ``}`}>
            { props.showBreadcrumb !== false &&  <Breadcrumb links={props.breadcrumb} /> }
            <ListViewCS {...props}/>
    </div>
}