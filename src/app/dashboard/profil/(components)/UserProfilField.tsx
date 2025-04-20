import React from 'react'

interface Props {
    user: any
    label: string
    index: string
    isEditing: boolean
    onChange?: (e: any) => any
}
export default function UserProfilField(props: Props) {
    return <div className="mt-[10px]">
        <div className='mt-[15px]'>
            <p className='text-[12px] text-gray-400'>{props.label}</p>
            {/* {
                props.isEditing === true ?
                    <input onChange={props.onChange ? props.onChange : () => { }} defaultValue={props.user[props.index]} className={`duration-300 border-0 outline-none border-b border-inherent focus:border-primary w-full pb-[2px] pt-[5px]`} />
                    :
                    <p>{props.user[props.index]}</p>
            } */}
             
            <p>{props.user[props.index]}</p> 
        </div>
    </div>
}