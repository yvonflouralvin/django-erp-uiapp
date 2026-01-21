import React from "react"
import { User } from "." 
export interface Menu {
    label: string
    link?: string
    onClick?: ()=> void
    subItems?: Menu[]
    render?: ()=> React.ReactNode
    permissions?: string[]
    is_superuser?: boolean
}

export interface AppConfig {
    showInMainMenu: boolean
    icon?: string
    label: string
    page: (props:PageProps)=> Promise<PageConfig>
    dashboardLayouting?: boolean
    menu?: (props: PageProps) => Promise<Menu[]>
    dashboardWidget?: (props: PageProps) => Promise<React.ReactNode|any[]|any>
    permissions?: string[]
    is_superuser?: boolean 
}

export interface Addon {
    name: string
}

export interface AppManifest {
    addons: Addon[]
}

export interface PageProps {
    searchParams: any,
    params: {
        app: string[]
    },
    user: User
    employee?: any
}

export interface PageConfig {
    dashboardLayouting?: boolean
    render: ()=> React.ReactNode | Promise<React.ReactNode>
}