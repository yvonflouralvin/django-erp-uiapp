'use client'
import { useState } from "react"
import { CrudTable } from "./components"
import functions from "./functions"
import { CrudTableMode, UseCrudTableProps } from "./types"




const useCrudTable = (props: UseCrudTableProps) => {

    const [mode, setMode] = useState<CrudTableMode>(undefined)

    const updateItem = async (arg:{
        model: string,
        datas: any,
        condition: string,
        condition_values: any[]
    })=>{
        try{
            const result = await functions.update({
                ...arg,
                model: props.model
            });
            return Promise.resolve(result);
        }catch(e){
            return Promise.reject(e)
        }
    }

    const handleCreate = ()=>{
        setMode("create");
    }

    return {
        handleCreate,
        updateItem,
        Table: ()=> <CrudTable {...props} mode={mode} setMode={setMode}/>
    }
}


export default useCrudTable;