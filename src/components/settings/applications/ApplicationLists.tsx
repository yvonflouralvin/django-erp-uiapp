'use client'
import AsyncTable from '@/components/ui/async-table/AsyncTable';
import useCrudTable from '@/components/ui/CrudTable';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import { TenantApplication } from '@/lib/shared/types/tenant';
import React from 'react';

export default function ApplicationLists() {
    

    const handleChangeApplicationStatus = async (item: TenantApplication, statut: boolean)=> {
        await api(cookies).post("/graphql/tenant_application/put", {
            condition: "id = %s",
            set_values: {statut: statut},
            condition_values: [item.id]
        })
        window.location.reload();
    }

    return <AsyncTable
        model='tenant_application'
        columns={[
            { index: "name", label: "Application Name" },
        ]}
        condition='restrict_tenant like "%%s%"'
        idIndex='id'
        renderItem={(item: TenantApplication) => {
            return <div key={item.id} className='duration-300 cursor-pointer p-[10px] hover:bg-[rgba(0,0,0,0.07)] flex'>
                <div className='flex-1'>
                    <p className='font-semibold'>{item.name}</p>
                    <p className='font-light text-[12px]'>{item.description}</p>
                    <p className='text-[10px] text-gray-500'>Status: {item.statut ? "Active" : "Inactive"}</p>
                </div>
                <div>
                    {
                        item.statut ? <button className='bg-[green.400] text-gray-500 px-[10px] py-[5px] rounded-[5px]' onClick={()=> handleChangeApplicationStatus(item, false)}>Deactivate</button>
                            : <button className='bg-[red.400] text-gray-500 px-[10px] py-[5px] rounded-[5px]' onClick={()=> handleChangeApplicationStatus(item, true)}>Activate</button>
                    }
                </div>
            </div>
        }}
    />
}