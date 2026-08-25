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
    /**
     * Paramètres de requête additionnels (filtres) ajoutés à l'URL de la liste.
     * Les entrées vides (undefined, null, "") sont ignorées. Un changement de
     * `filters` recharge la liste en repartant de la page 1.
     */
    filters?: Record<string, any>
    /** Appelé avec le terme recherché, pour que le parent puisse le réutiliser (exports…). */
    onSearch?: (search: string)=> any
}

export default function ListView(props: ListViewProps){
    return <div className={`flex w-full h-full flex-col bg-white rounded shadow ${props.padding !== false ? `p-[5px] md:p-[20px]` : ``}`}>
            { props.showBreadcrumb !== false &&  <Breadcrumb links={props.breadcrumb} /> }
            <ListViewCS {...props}/>
    </div>
}