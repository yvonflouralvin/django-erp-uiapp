'use client'
import { PageProps } from "@/lib/shared/types/config";
import { Input } from '@/components/ui/input'
import Breadcrumb from "@/components/ui/Breadcrumb";
import React from 'react'
import { EditIcon, MenuIcon, SaveIcon } from "lucide-react";
import { Spinner } from "@nextui-org/react";
import toastify from '@/lib/shared/toastify'
import api from "@/lib/network/api";
import cookies from "@/lib/shared/cookies";
import { Textarea } from "../ui/textarea";
import SearchSelected from "../ui/SearchSelected";
import { Popover, PopoverTrigger, PopoverContent, Button } from "@nextui-org/react";



interface Field {
    type: "text" | "number" | "search-select" | "row" | "text-area" | "date" | "checkbox" | "radio"
    field?: Field[]
    id: string
    defaultValue?: (e: any) => any
    options?: any
    className?: string
    required?: boolean
    label?: string
    placeholder?: string
    onSetValue?: (e: any) => any
}

export interface FormViewProps extends PageProps {
    fields: Field[]
    title: (e: any) => string
    getURL?: string
    postURL: string
    putURL: string
    deleteURL: string
    breadcrumb: {
        label: string
        link?: string
    }[]
    defaultValue?: any
    // for: "create" | "detail"
    tabs?: {
        id: string
        label: string
        children?: React.ReactNode
        renderChildren?: <T>(props: {
            defaultValue: T
            setDefaultValue: (e: T) => void
            updating: boolean
            setIsUpdating: (e: boolean) => void 
        }) => React.ReactNode
        allowEdit?: boolean
        saveTab?: (tab: string) => Promise<void>
    }[]
    options?: {
        label: string
        icon?: React.ReactNode
        action: ()=> any
    } []
    extraParams?: any
}

export default function  FormView(props: FormViewProps) {

    const [updating, setIsUpdating] = React.useState(props.defaultValue === undefined)

    const [selectedTab, setSelectedTab] = React.useState('general')
    const [isSaving, setIsSaving] = React.useState<boolean>(false);
    const [values, setValues] = React.useState<any>({})
    const [defaultValue, setDefaultValue] = React.useState<any>(props.defaultValue)
    const [title, setTitle] = React.useState<string|undefined>(undefined)
    const datas_ref = React.useRef<any>({})

    React.useEffect(()=>{ datas_ref.current = values;}, [values, updating])

    const checkRequiredField = (field: Field): Field | undefined => {
        if (field.required === true) {
            if (datas_ref.current[field.id] === undefined || datas_ref.current[field.id] === "") {
                if (props.defaultValue !== undefined && (
                    field.type === "number" ||
                    field.type === "text" ||
                    field.type === "date" ||
                    field.type === "text-area" ||
                    field.type === "checkbox" ||
                    field.type === "radio"
                ) && field.defaultValue !== undefined) {
                    datas_ref.current[field.id] = field.defaultValue(props.defaultValue);
                    return undefined;
                }else if (props.defaultValue !== undefined && (
                    field.type === "search-select"
                ) && field.options.defaultValue !== undefined) {
                    datas_ref.current[field.id] = field.options.defaultValue(props.defaultValue)
                    return undefined;
                }
                return field;
            }
        }
        if (field.field !== undefined) return checkRequiredFields(field.field)
        return undefined;
    }

    const checkRequiredFields = (fields: Field[]): Field | undefined => {
        for (let i = 0; i < fields.length; i++) {
            const result = checkRequiredField(fields[i])
            if (result !== undefined) return result;
        }
        return undefined;
    }

    const saveTab = async (tab: string) => {
        if (isSaving === true) return;
        try{
            setIsSaving(true)
            await props.tabs?.find(tab => tab.id === selectedTab)?.saveTab?.(tab)
            setIsSaving(false)
        }catch(e){
            console.error(e)
        }   
        setIsSaving(false)
        setIsUpdating(false)
    }

    const save = async () => {
        datas_ref.current = values
        console.log(datas_ref.current)
        if (isSaving === true) return;
        try {
            
            const undefined_field: Field | undefined = checkRequiredFields(props.fields);
            if (undefined_field !== undefined) {
                toastify(`Le champ ${undefined_field.label} ne peut pas être vide !`, { type: "warning" })
                return; 
            }

            const datas = {...datas_ref.current} ; 

            setIsSaving(true)

            if (defaultValue === undefined) {
                const result = await api(cookies).post(props.postURL, {...datas, ...props.extraParams});
                setDefaultValue(result.data)
            } else {
                const result = await api(cookies).put(`${props.putURL}${defaultValue.id}/`, {...datas, ...props.extraParams});
                setDefaultValue(result.data)
            }

        } catch (e) {
            console.error(e)
        }
        setIsSaving(false)
        setIsUpdating(false)
    }


    const renderField = (field: Field) => {
        if (field.type === "text-area") return <Textarea 
            editing={updating} 
            defaultValue={(defaultValue !== undefined && field.defaultValue !== undefined) ? field.defaultValue(defaultValue) : undefined} 
            onChange={(e) => {
                if (field.onSetValue !== undefined) setValues({ ...values, [field.id]: field.onSetValue(e) })
                else setValues({ ...values, [field.id]: e.target.value })
            }} 
            className={field.className} 
            key={field.id} 
            required={field.required} 
            label={field.label} 
            placeholder={field.placeholder ? field.placeholder : ""} />
        if (field.type === "text" || field.type === "number"  || field.type === "date") return <Input 
            editing={updating} 
            defaultValue={(defaultValue !== undefined && field.defaultValue !== undefined) ? field.defaultValue(defaultValue) : undefined} 
            onChange={(e) => {
                if (field.onSetValue !== undefined) setValues({ ...values, [field.id]: field.onSetValue(e) })
                else setValues({ ...values, [field.id]: e.target.value })
            }} 
            className={field.className} 
            key={field.id} 
            type={field.type} 
            required={field.required} 
            label={field.label} 
            placeholder={field.placeholder ? field.placeholder : ""} />
        if (field.type === "checkbox" || field.type === "radio") return <div>
                {
                    field.label !== undefined && <p className="text-[13px]">{field.label}</p>
                }
                {
                    field.options !== undefined && <div className="flex gap-[10px] flex-wrap">
                        {
                            field.options.map((option: any, index: number) => {
                                return <div key={index} className="flex items-center gap-[10px]" onClick={()=>{
                                    if (field.type === "checkbox") setValues({ ...values, [field.id]: option.value })
                                    else setValues({ ...values, [field.id]: option.value })
                                }}>
                                    <input type={field.type === "checkbox" ? "checkbox" : "radio"} id={option.id} name={field.id} />
                                    <p className="text-[13px]">{option.label}</p>
                                </div>
                            })
                        }
                    </div>
                }
            </div>
        if (field.type === "row") return <div key={field.id} className={`flex items-end gap-[10px] ${field.className}`}>
            {
                field.field !== undefined && <>
                    {
                        field.field.map((fi: Field, index_1: number) => {
                            return renderField(fi)
                        })
                    }
                </>
            }
        </div>
        if(field.type === "search-select") return <SearchSelected 
            editing={updating} 
            defaultValue={(defaultValue !== undefined && field.defaultValue !== undefined) ? field.defaultValue(defaultValue) : undefined} 
            onChange={(e) => {
                if (field.onSetValue !== undefined) setValues({ ...values, [field.id]: field.onSetValue(e) })
                else setValues({ ...values, [field.id]: e.target.value })
            }} 
            url={field.options !== undefined ? field.options?.url : ""}
            index={field.options !== undefined ?  field.options?.id : ""}           
            render={field.options !== undefined ? field.options?.render : (e: any)=> JSON.stringify(e)}
            label={field.label}
            placeholder={field.placeholder}
            selectedFirstDefault={field.options !== undefined ? field.options.selectedFirstDefault : undefined}
            extraparams={field.options !== undefined ? field.options.extraparams : undefined}
            enableShowSelected={field.options !== undefined ? field.options.enableShowSelected : undefined}
            />
    }

    // React.useEffect(() => {
    //     if (defaultValue !== undefined) setTitle(props.title(defaultValue))
    // }, [defaultValue])

    return <>
        <div className='flex w-full h-full flex-col bg-white rounded shadow p-[5px] md:p-[20px]'>
            <Breadcrumb links={[
                ...props.breadcrumb,
                {
                    label: (title !== undefined) ? title : `Nouveau`,
                }
            ]} />
            <div>
                <div className='border-t border-inherent mt-[15px] pt-[15px]'>
                    <div className="flex items-start">
                        <div className='flex flex-col flex-1'>
                            <p className='font-semibold text-[20px] m-0'>{(defaultValue !== undefined) ? title : `Nouveau`}</p>
                        </div>
                        <div>

                        <Popover placement="left-end">
                            <PopoverTrigger>
                                <p className="text-[13px] gap-[2px] flex items-center cursor-pointer"><MenuIcon size={"13px"}/> Options</p>
                            </PopoverTrigger>
                            <PopoverContent className='rounded-md'>
                                <div className="px-1 py-2">
                                {
                        (selectedTab === "general" || props.tabs?.find(tab => tab.id === selectedTab)?.allowEdit === true) && <>
                                {
                                    props.defaultValue !== undefined && updating === false ? <>
                                        <button   onClick={()=>setIsUpdating(true)} className='duration-300 text-gray-500 flex items-center gap-[10px] text-[13px] cursor-pointer py-[5px] px-[15px]'>
                                            <EditIcon size={"13px"} color="gray" /> Modifier
                                        </button>
                                    </> :  <button onClick={()=>{
                                        if(selectedTab === "general") save()
                                        else saveTab(selectedTab)
                                    }} className='duration-300 text-white flex items-center gap-[10px] w-full text-[13px] cursor-pointer py-[2px] px-[15px] rounded bg-primary/60 hover:bg-primary'>
                                        {isSaving === false ? <><SaveIcon size={"13px"} color="white" /> Enregistrer</> : <Spinner size='sm' />}
                                    </button>
                                } 
                                </>
                                }
                                {
                                    props.options !== undefined && <>
                                        {
                                            props.options.map((option: {label: string, icon?: React.ReactNode, action: ()=> any}, index: number) => {
                                                return <button key={index} onClick={option.action} className='duration-300 text-gray-500 flex items-center gap-[10px] text-[13px] cursor-pointer py-[5px] px-[15px]'>
                                                    {option.icon} {option.label}
                                                </button>
                                            })
                                        }
                                    </>
                                }
                                </div>
                            </PopoverContent>
                        </Popover>

                     


                        </div>
                    </div>
                </div> 
            {
                    (props.defaultValue !== undefined && props.tabs !== undefined) && <div className='flex flex-wrap border-b border-inherent mt-[10px] divide-x-[1px] mb-[10px]'>
                        <div onClick={()=>setSelectedTab("general")} className={`duration-300 cursor-pointer px-[15px] py-[5px] border-b-[3px] ${selectedTab === "general" ? "font-bold  border-b-primary text-primary text-[13px]" : "text-gray-500  text-[12px] font-normal border-transparent"}`}>
                            <p className=''>Informations Générales</p>
                        </div>
                    {
                        props.tabs?.map(tab => {
                            const content = <div key={tab.id} onClick={()=>setSelectedTab(tab.id)} className={`duration-300 cursor-pointer px-[15px] py-[5px] border-b-[3px] ${selectedTab === tab.id ? "font-bold  border-b-primary text-primary text-[13px]" : "text-gray-500  text-[12px] font-normal border-transparent"}`}>
                            <p className=''>{tab.label}</p>
                        </div>
                            return content;
                        })
                    }
                </div>
            }

            </div>
             <div className="flex flex-col gap-[10px]">
             {
                    props.fields.map((field: Field, index: number) => {
                        return <div key={index+1} className={`w-full duration-300  ${selectedTab === "general" ? "opacity-1 block h-auto" : "hidden opacity-0 h-0"}`}>
                        {renderField(field)}
                        </div>
                    })
                }
                </div>
            {
                props.tabs !== undefined && <>
                    {
                props.tabs.map(tab => {
                    return <div key={tab.id} className={`w-full duration-300  ${selectedTab === tab.id ? "opacity-1 block h-auto" : "hidden opacity-0 h-0"}`}>
                        {tab.renderChildren !== undefined ? tab.renderChildren({defaultValue, setDefaultValue, updating, setIsUpdating}) : tab.children}
                    </div>
                })
            }
                </>
            }
        </div>
    </>
}