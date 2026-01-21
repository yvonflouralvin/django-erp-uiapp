import { Dispatch, SetStateAction } from "react"
import { AsyncTableColumn } from "../async-table/AsyncTable"


export type CrudTableMode = "details" | "edit" | "create" | undefined
export type CrudTableIDMode = "uuid" | "auto" | undefined

export interface UseCrudTableProps {
    model: string
    columns: AsyncTableColumn[]
    onItemClick?: (item: any) => any
    rowClassname?: string
    pagination?: boolean
    page_size?: number
    idIndex: string
    modalSize?: "2xl" | "xs" | "sm" | "md" | "lg" | "xl" | "3xl" | "4xl" | "5xl" | "full"
    crudTableID: string
    idMode?: CrudTableIDMode
    showDotOptions?: boolean
    renderItem?: (item: any) => React.ReactNode
    detailsFormExtra?: (item: any) => React.ReactNode
    condition?: string
    params?: any[]
    depth?: number
    onCreate?: (e: OnCreateProps) => Promise<any>
}

export type ColumnType = "string" | "number" | "date" | "relation"


export interface CrudTableProps extends UseCrudTableProps {
    updateItem?: (arg: {
        model: string;
        datas: any;
        condition: string;
    }) => Promise<any>
    mode: CrudTableMode
    setMode: Dispatch<SetStateAction<CrudTableMode>>
}


export interface CrudTableRelatedFieldProps extends AsyncTableColumn {
    row: any
    mode: CrudTableMode
    onChange?: (e: any) => any
}

export interface OnCreateProps {
    model: string;
    columns: string[];
    values: any[];
    idMode: CrudTableIDMode;
    natifOnCreate?: (arg: OnCreateProps)=> Promise<any>
}