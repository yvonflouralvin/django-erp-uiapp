'use client'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Popover, PopoverContent, PopoverTrigger, Spinner } from "@nextui-org/react";
import AsyncTable from '../async-table/AsyncTable';
import { CrudTableMode, CrudTableProps, CrudTableRelatedFieldProps } from './types';
import functions from './functions';
import { Input } from '../input';
import { Button } from '../button';
import useEvent from '@/lib/hooks/useEvent';
import { Trash2Icon } from 'lucide-react';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';



export function CrudTable(props: CrudTableProps) {

    const crud_updating_event_id = props.crudTableID;

    const {
        dispatch
    } = useEvent(undefined, [crud_updating_event_id])

    const updateItem = async (arg: {
        datas: any,
        condition: string,
        condition_values: any[]
    }) => {
        try {
            const result = await functions.update({
                ...arg,
                model: props.model
            });
            return Promise.resolve(result);
        } catch (e) {
            return Promise.reject(e)
        }
    }


    const [selectedItem, setSelectedItem] = useState<any>();
    const [editingValue, setEditingValue] = useState<any>();
    const [isSavingEditing, setIsSavingEditing] = useState<boolean>(false);


    useEffect(() => {
        if (props.mode === "create") {
            setSelectedItem({})
            setEditingValue({})
        }
    }, [props.mode])

    const handleEdit = () => {
        props.setMode("edit")
        const value: any = {}
        props.columns.map((column, index) => {
            value[column.index] = selectedItem[column.index];
        });
        setEditingValue(value);
    }

    const closeEditing = () => {
        setEditingValue({})
        props.setMode("details")
    }

    const onChange = (index: string, e: any) => {
        const value: any = {};
        props.columns.map((column) => {
            if (index === column.index) value[column.index] = e;
            else value[column.index] = editingValue[column.index];
        });
        setEditingValue(value);

    }

    const handleSaveEditing = () => {
        setIsSavingEditing(true)
        if (props.mode === "edit") {
            updateItem({
                datas: editingValue,
                condition: `${props.idIndex} = %s`,
                condition_values: [selectedItem[props.idIndex]]
            })
                .then((result) => {
                    dispatch(`${crud_updating_event_id}-update`, {
                        ...editingValue,
                        [props.idIndex]: selectedItem[props.idIndex]
                    })
                    setSelectedItem({
                        ...editingValue,
                        [props.idIndex]: selectedItem[props.idIndex]
                    })
                    setIsSavingEditing(false);
                    props.setMode("details")
                })
        } else if (props.mode === "create") {
            const arg = {
                idMode: props.idMode,
                columns: props.columns.map(col => col.index),
                model: props.model,
                values: Object.values(editingValue)
            };
            if(props.onCreate  !== undefined){
                props.onCreate({
                    ...arg,
                    natifOnCreate: functions.create
                })
                .then((result) => {
                    setIsSavingEditing(false);
                    props.setMode(undefined)
                    dispatch(`${crud_updating_event_id}-loadlast`, {})
                })
                
            }else{
                functions.create(arg)
                .then((result) => {
                    setIsSavingEditing(false);
                    props.setMode(undefined)
                    dispatch(`${crud_updating_event_id}-loadlast`, {})
                })
            }
            
            
        }
    }

    const handleClickItem = (data: any) => {
        setSelectedItem(data)
        if (props.onItemClick !== undefined) {
            props.onItemClick(data)
        } else {
            props.setMode("details")
        }
    }

    return <>
        <div className='flex'>
            <div className='duration-300 w-full'>
                <AsyncTable
                    idIndex={props.idIndex}
                    columns={props.columns}
                    model={props.model}
                    onClickItem={handleClickItem}
                    rowClassName={props.rowClassname}
                    eventToUpdatingItem={`${crud_updating_event_id}-update`}
                    eventToReloadPage={`${crud_updating_event_id}-reload`}
                    eventToLoadLastPage={`${crud_updating_event_id}-loadlast`}
                    condition={props.condition}
                    params={props.params}
                    depth={props.depth}
                    renderItem={props.renderItem}
                />
            </div>
        </div>
        <ModalItem
            {...props}
            onClose={() => props.setMode(undefined)}
            onChange={onChange}
            closeEditing={closeEditing}
            handleEdit={handleEdit}
            handleSaveEditing={handleSaveEditing}
            isSavingEditing={isSavingEditing}
            selectedItem={selectedItem}

        />
    </>
}



export interface ModalItemProps extends CrudTableProps {
    onClose: () => any
    selectedItem?: any
    onChange: (index: string, e: any) => void
    isSavingEditing: boolean
    closeEditing: () => void
    handleEdit: () => void
    handleSaveEditing: () => void
}

export const ModalItem = (props: ModalItemProps) => {

    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [deletingProgess, setDeletingProgress] = useState<boolean>(false);
    const { dispatch } = useEvent(undefined, [])
    const handleDelete = () => {
        try {
            setDeletingProgress(true)
            functions.del({
                model: props.model,
                condition: ` ${props.idIndex} = %s `,
                params: [
                    props.selectedItem[props.idIndex]
                ]
            })
                .then(() => {
                    props.onClose();
                    setDeletingProgress(false)
                    dispatch(`${props.crudTableID}-reload`, {})
                    setIsDeleting(false)
                })
        } catch (e) {

        }
    }

    return <Modal isOpen={props.mode !== undefined} onClose={props.onClose} isDismissable={true} size={props.modalSize}>
        <ModalContent>
            <ModalHeader>
                {props.mode === "details" && <p>Détails</p>}
                {props.mode === "edit" && <p>Modifier</p>}
                {props.mode === "create" && <p>Nouveau</p>}
            </ModalHeader>
            <ModalBody>
                <div>
                    {
                        props.selectedItem !== undefined && <div>
                            {
                                props.columns.map((column, index) => {
                                    return <div className='mt-[10px]' key={column.index}>
                                        <p className='text-[12px] font-semibold text-gray-400'>{column.label}</p>
                                        {
                                            (props.mode !== "edit" && props.mode !== "create") ? <>
                                                {
                                                    column.type !== "relation" ? <p className='font-light'>{props.selectedItem[column.index]}</p>
                                                        : <CrudTableRelatedField {...column} row={props.selectedItem} mode='details' />
                                                }
                                            </> : <div>
                                                {
                                                    column.type === "relation" ? <CrudTableRelatedField {...column} row={props.selectedItem} mode={props.mode} onChange={(e: any) => props.onChange(column.index, e.target.value)} />
                                                        : <Input defaultValue={props.mode !== "create" ? props.selectedItem[column.index] : ""} placeholder={column.label} onChange={(e: any) => props.onChange(column.index, e.target.value)} />
                                                }

                                            </div>
                                        }

                                    </div>
                                })
                            }
                            {
                                (props.mode === "details" && props.detailsFormExtra !== undefined) && props.detailsFormExtra(props.selectedItem)
                            }
                        </div>
                    }

                </div>
            </ModalBody>
            <ModalFooter
                className={`${isDeleting === true ? "justify-start" : "justify-end"}`}
            >
                {
                    (props.mode !== "edit" && props.mode !== "create") ? <div className='flex items-center gap-[15px]'>
                        {
                            isDeleting === false ? <>
                                <Trash2Icon size={20} className='cursor-pointer' onClick={() => setIsDeleting(true)} />
                                <Button className='border-[1px] rounded border-primary text-[12px] px-[20px] py-[5px]' onClick={props.handleEdit}>
                                    Modifier
                                </Button>
                            </> : <>
                                {
                                    deletingProgess === false ? <div className='bg-red/20'>
                                        <p>Vous etes sur le point de supprimer cet élément, voulez-vous poursuivre ?</p>
                                        <div className='flex items-center gap-[15px] text-[14px] mt-[10px]'>
                                            <p className='cursor-pointer text-gray-400' onClick={() => setIsDeleting(false)}>Annuler</p>
                                            <Button onClick={handleDelete}>Supprimer</Button>
                                        </div>
                                    </div> : <>
                                        <div className='flex items-center gap-[15px]'>
                                            <Spinner size='md' />
                                            <p>Supression de l'élément en cours...</p>
                                        </div>
                                    </>
                                }

                            </>
                        }
                    </div> : <div className='flex gap-[10px] items-center'>
                        {
                            props.isSavingEditing === false ? <>
                                <p className='cursor-pointer' onClick={() => {
                                    if (props.mode === "create") {
                                        props.onClose()
                                    } else {
                                        props.closeEditing
                                    }
                                }}>Annuler</p>
                                <Button className='border-[1px] rounded border-primary text-[12px] px-[20px] py-[5px]' onClick={props.handleSaveEditing}>
                                    Enregistrer
                                </Button>
                            </> : <div className={`flex items-center gap-[10px]`}>
                                <Spinner />
                                <p>Entregistrement en cours...</p>
                            </div>
                        }
                    </div>
                }
            </ModalFooter>
        </ModalContent>
    </Modal>
}




export function CrudTableRelatedField(props: CrudTableRelatedFieldProps) {

    const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
    const [data, setData] = useState<any | undefined>(undefined);
    const [relatedDatas, setRelatedDatas] = useState<any[]>([]);
    const [selected, setSelected] = useState<any | undefined>(props.mode !== "create" ? props.row[props.index] : undefined);

    const load = async () => {
        if (props.relation === undefined) return;
        try {
            const result = (await api(cookies).post(`/graphql/${props.relation?.model}/get`, {
                depth: props.relation?.depth,
                condition: props.relation?.idIndex + " = %s",
                params: [
                    props.row[props.index]
                ]
            })).data.datas[0]
            setData(result)

            const relatedResult = (await api(cookies).post(`/graphql/${props.relation?.model}/get`, { depth: props.relation?.depth })).data.datas;
            setRelatedDatas(relatedResult)

        } catch (e) {

        }
        setIsLoadingData(false);
    }
    useEffect(() => {
        load()
    }, [])

    if(props.relation !== undefined && props.relation?.idIndex !== undefined)
    return <>
        {
            props.mode === "details" && <> {
                isLoadingData === true ? <Spinner /> : <>
                    {
                        data !== undefined ? props.relation?.render(data) : <p className='text-red-500'>Erreur lors du chargement...</p>
                    }
                </>
            }</>
        }
        {
            (props.mode !== "details") && <Popover placement='bottom-start' className='p-0'>
                <PopoverTrigger>
                    <div className='rounded p-[10px] border border-inherent cursor-pointer'>
                        {
                            (isLoadingData === true  ) ? <Spinner /> : <>
                                {
                                    (relatedDatas.length > 0 && props.relation !== undefined && selected !== undefined ) ? props.relation?.render(relatedDatas.find((rd:any) => props.relation !== undefined && rd[props.relation?.idIndex] === selected)) : <p className='text-gray-500'>---</p>
                                }
                            </>
                        }
                    </div>
                </PopoverTrigger>
                <PopoverContent className='p-[0px]'>
                    <div className='m-h-[400px] overflow-y-scroll'>
                        {
                            relatedDatas.map((e: any, index) => {
                                return <div onClick={() => {
                                    if(props.relation !== undefined && props.onChange !== undefined){
                                        setSelected(e[props.relation?.idIndex])
                                        props.onChange({
                                            target: {
                                                name: props.index,
                                                value: e[props.relation?.idIndex]
                                            }
                                        })
                                    }
                                    
                                }} key={index + 1} className='p-[10px] px-[20px] border-b border-[rgba(0,0,0,0.05)] cursor-pointer hover:bg-[rgba(0,0,0,0.05)]'>
                                    {props.relation?.render(e)}
                                </div>
                            })
                        }
                    </div>
                </PopoverContent>
            </Popover>
        }
    </>
}