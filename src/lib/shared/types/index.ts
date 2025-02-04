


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