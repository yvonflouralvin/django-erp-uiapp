


export interface AuthentificationTokens {
    access: string
    refresh: string
}


export interface Event { 
    eventId: string, 
    payload: any, 
    uuid: string 
}

export interface LoginForm { 
    username: string
    password: string 
}

export type User  = {
    id: number
    username: string
    name: string
    first_name: string
    last_name: string
    email: string
    is_superuser: boolean
    is_staff: boolean
    permissions: string[]
    phone: string
}


export const  AnonymeUser: User = { email:"", first_name:"", id:0, is_staff:false, is_superuser:false, last_name:"", name:"", permissions: [], phone:"", username:"" }

export type FormViewModel = {
    id: string
    description : string
    controller: string
    ui: string
    addon: string
    dashboardLayouting: boolean
}