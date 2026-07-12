'use server'
import { AppConfig, AppManifest, PageProps } from '@/lib/shared/types/config';
import React from 'react';
import AppMenu from './AppMenu';
import Header, { UserProfil } from './Header';
import DashboardHome from './DashboardHome';
import BtnGoSettings from './BtnGoSettings';
import api from '@/lib/network/api';
import { cookies } from 'next/headers';
import { TenantApplication } from '@/lib/shared/types/tenant';
import PermissionComponent from '../ui/PermissionComponent';
import { User } from '@/lib/shared/types';
import ResponsiveSideNavWrapper from './ResponsiveSideNavWrapper';
const manifest: AppManifest = require('/configs/manifest.json');

interface DashboardProps extends PageProps {
    children: any
    applications: TenantApplication[]
}

const LeftSideMenu = (props: DashboardProps) => {
    console.log(props.user)
    return <>
        <DashboardHome />
        <div className='flex-1 overflow-y-scroll px-[20px]'>
            <>
                {
                    props.applications.map(async (addon, index) => {
                        const addon_index: AppConfig = (await import(`/addons/${addon.id}/ui/`)).default;
                        if (addon_index.showInMainMenu === true) {
                            try {
                                return <>
                                    <PermissionComponent
                                        user={props.user}
                                        is_superuser={addon_index.is_superuser}
                                        permissions={addon_index.permissions}
                                        children={
                                            <>
                                                {/* {(addon_index.menu !== undefined && Array.isArray(addon_index.menu({...props})) === false) && <AppMenu permissions={Array.isArray(addon_index.menu({...props})) === false ? addon_index.menu({...props}).permissions : undefined} user={user} subItems={Array.isArray(addon_index.menu({...props})) === false ? addon_index.menu({...props}).subItems : undefined}  key={index + 1} label={addon_index.menu({...props}).label} path={addon_index.menu({...props}).link} />} */}

                                                {(addon_index.menu !== undefined) && <>
                                                    {(await addon_index.menu({ ...props, user: props.user })).map((subItem, _index) => {
                                                        return <AppMenu is_superuser={subItem.is_superuser} permissions={subItem.permissions} user={props.user} subItems={subItem.subItems} key={index + 1 + _index} label={subItem.label} path={subItem.link} />
                                                    })}
                                                </>}

                                                {addon_index.menu === undefined && <AppMenu is_superuser={addon_index.is_superuser} permissions={addon_index.permissions} user={props.user} key={index + 1} label={addon_index.label} path={`/apps/${addon.id}`} />}
                                            </>}
                                    />
                                </>
                            } catch (e) {
                                console.log(e)
                                return <></>
                            }
                        }
                        return <></>
                    })
                }
            </>
        </div>
        {
            props.user.is_superuser === true && <BtnGoSettings />
        }

        <div className='p-[20px]'>
            <UserProfil {...props.user} />
        </div>
    </>
}

const Dashboard = async (
    props: DashboardProps,
) => {

    try {

        return (
            <>
                <div className='flex gap-[10px] min-h-screen to_add_padding h-screen w-screen p-[10px] bg-white overflow-hidden'>
                    <div className={`duration-300 shadow-[20px] top-[10px]  mb-[10px]  h-full  overflow-y-hidden  bg-gray-100  w-[250px]  rounded-[10px]  hidden md:flex  flex-col  `}>
                        <LeftSideMenu {...props} />
                    </div>
                    <div className='flex flex-col flex-1 min-h-screen  to_add_padding h-screen gap-[10px] overflow-y-scroll'>
                        {/* <Header /> */}
                        <div className='flex-1'>
                            {props.children}
                        </div>
                    </div>
                </div>
                <ResponsiveSideNavWrapper>
                    <div className='max-w-[300px] bg-gray-100 rounded shadow h-full flex flex-col rounded-[10px]  '>
                        <LeftSideMenu {...props} />
                    </div>
                </ResponsiveSideNavWrapper>
            </>
        );
    } catch (e) {
        console.log(e)
    }


}

export default Dashboard;
