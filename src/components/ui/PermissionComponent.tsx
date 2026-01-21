import { User } from '@/lib/shared/types'; 
import React from 'react';

interface Props {
    children: React.ReactNode
    permissions?: string[]
    onRender? : ()=> any
    notGranted?: React.ReactNode
    user: User
    is_superuser?: boolean
    is_staff?: boolean
}

const PermissionComponent =  (props: Props) => {

    if(props.permissions === undefined)return props.children ;
    if(props.is_superuser === props.user.is_superuser && props.user.is_superuser !== undefined) return props.children ;
    if(props.is_staff === props.user.is_staff) return props.children ;
    

    try{ 
        var is_grant = false ;
        
        if(props.permissions !== undefined){
            props.permissions.map(pr => {
                if(props.user.permissions.includes(pr)) is_grant = true ;
            })
        }
       
        if(!is_grant) { 
            if(props.onRender) props.onRender();
            return <>{props.notGranted !== undefined && props.notGranted }</>;
        } 
        if(props.onRender) props.onRender();
        return props.children ;
    }catch(e){ 
    }
    return <>{props.notGranted !== undefined && props.notGranted }</> ;
}

export default PermissionComponent;