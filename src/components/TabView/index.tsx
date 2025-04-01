'use client'
import React from 'react';

interface Tab {
    key: string|number
    label: string
}
interface Props {
    tabs: Tab[]
    onChange: (e: string|number|undefined ) => any
}
export default function TabView(props: Props){

    const [
        selectedTab, setSelectedTab
    ] = React.useState<string|number|undefined>(props.tabs.length > 0 ? props.tabs[0].key : undefined)

    return <div className='flex flex-wrap border-b border-inherent mt-[10px] divide-x-[1px]'>
        {
            props.tabs.map((tab)=>{
                return <div key={tab.key} onClick={()=>{
                    setSelectedTab(tab.key)
                    props.onChange(tab.key)
                }} className={`duration-300 cursor-pointer px-[15px] py-[5px] border-b-[3px] ${selectedTab === tab.key ? "font-bold  border-b-primary text-primary text-[13px]" : "text-gray-500  text-[12px] font-normal border-transparent"}`}>
                <p className=''>{tab.label}</p>
            </div>
            })
        }
    </div>
}