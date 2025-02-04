'use server'
import api from '@/lib/network/api'
import { cookies } from 'next/headers'
import * as React from 'react'
import { Application } from '../applications/types';
import UserGrant from './UserGrant';
import { User } from '@/lib/shared/types';

interface Props {
    user: User|undefined
}
export default async function UserPermissions(props: Props) {
    var applications: Application[] | undefined;
    try {
        applications = (await api(cookies()).get(`/tenant/applications/?statut=true`)).data;
    } catch (e) {
    }
    if (applications === undefined) return <div>Chargement...</div>;

    return <div>
        {
            applications.map(async app => {
                if(app.roles.length === 0) return <></>
                return <div key={app.id}>
                    <h3>{app.name}</h3>
                    <div>
                        {
                            app.roles.map(role => {
                                return <UserGrant user={props.user} key={role.id} name={role.name} id={role.id} description={role.description} defaultState={props.user?.permissions.find(e => e === role.id) !== undefined}  />
                            })
                        }
                    </div>
                </div>
            })
        }
    </div>
}