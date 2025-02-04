import ApplicationLists from '@/components/settings/applications/ApplicationLists'
import React from 'react'

interface PageProps {

}

export default function Page(props: PageProps) {
    return <div>
        <div className='flex'>
            <div className='flex-1'>
                <h1 className='font-bold text-[20px]'>Applications</h1>
            </div>
            <div>

            </div>
        </div>
        <ApplicationLists />
    </div>
}
