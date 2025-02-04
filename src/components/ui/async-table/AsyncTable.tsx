'use client'
import React, { useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
} from "@/components/ui/table";
import { Pagination, PaginationItem, PaginationCursor } from "@nextui-org/pagination";
import usePaginator from '@/lib/hooks/usePaginator';
import useEvent from '@/lib/hooks/useEvent';
import { ColumnType } from '../CrudTable/types';


export type AsyncTableColumn = {
    label: string
    index: string
    renderColumn?: (item: any) => React.ReactNode
    type?: ColumnType
    relation?: {
        model: string
        render: (e: any)=> React.ReactNode
        idIndex: string
        depth?: number
    }
}

export type AsyncTableProps = {
    model: string
    columns: AsyncTableColumn[] 
    eventToReloadPage?: string
    eventToLoadLastPage?: string
    eventToUpdatingItem?: string
    rowClassName?: string
    onClickItem?: (item: any)=> any
    idIndex: string
    renderItem?: (item: any) => React.ReactNode
    condition?: string
    params?: any[]
    depth?: number
}
export default function AsyncTable(props: AsyncTableProps) {


    const {
        currentPage,
        datas,
        loadDatas,
        totalPage,
        setCurrentPage,
        setDatas
    } = usePaginator({ model: props?.model, page_size: 10, condition: props.condition, params: props.params, depth: props.depth  });

    if (props.eventToReloadPage !== undefined) {
        useEvent((eventId, payload) => {
            if (eventId === props.eventToReloadPage) {
                loadDatas(currentPage)
            }
        }, [props.eventToReloadPage]);
    }

    if (props.eventToLoadLastPage !== undefined) {
        useEvent((eventId, payload) => {
            if (eventId === props.eventToLoadLastPage) {
                loadDatas(totalPage)
            }
        }, [props.eventToLoadLastPage]);
    }

    if (props.eventToUpdatingItem !== undefined) {
        useEvent((eventId, payload) => {
            if (eventId === props.eventToUpdatingItem) {
                setDatas(datas.map(item => {
                    if(item[props.idIndex] === payload[props.idIndex]){
                        return {
                            ...item,
                            ...payload
                        }
                    }else return item;
                }))
            }
        }, [props.eventToUpdatingItem]);
    }else{
        
    }



    useEffect(()=>{
        if(props.model !== undefined){
            loadDatas(1);
        } 
    }, [props.model])

    return <div>
        {
            props.renderItem === undefined ? <Table>
            <TableHeader>
                <TableRow>
                    {
                        props?.columns.map((column, index) => {
                            return <TableHead key={column.index}>
                                {column.label}
                            </TableHead>
                        })
                    }
                </TableRow>
            </TableHeader>
            <TableBody>
                {
                    datas.map((data, index) => {
                        return <TableRow key={index + 1} className={`${props.rowClassName}`} onClick={()=>{
                            if(props.onClickItem !== undefined){
                                props.onClickItem(data);
                            }
                        }}>
                        {
                            props?.columns.map((column, pndex) => {
                                if (column.renderColumn) {
                                    return <TableCell key={`${index}-${column.index}`}>{column.renderColumn(data)}</TableCell>
                                } else {
                                    return <TableCell key={`${index}-${column.index}`}>{data[column.index]}</TableCell>
                                }
                            })
                        }
                        </TableRow>
                    })
                }
            </TableBody>
        </Table> : datas.map((data, index) => {
                    if(props.renderItem !== undefined) return props.renderItem(data)
                    else return <></>
                })
        }
        
        {
            totalPage > 1 && <div className='flex justify-end mt-[10px]'>
                <Pagination total={totalPage} initialPage={currentPage} page={currentPage} onChange={setCurrentPage} />
            </div>
        }

    </div>
}