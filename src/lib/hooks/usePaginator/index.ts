'use client'
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import { useState, useEffect } from 'react';

type PaginatedResult = {
    total_pages: number
    count: number
    datas: any[]
}
type UsePaginatorProps = {
    model: string
    page_size: number
    condition?: string
    params?: any[]
    depth?: number
}
const usePaginator = (props?: UsePaginatorProps) => {

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPage, setTotalPage] = useState<number>(1);
    const [datas, setDatas] = useState<any[]>([]);

    const loadDatas = async (page: number) => {
        try {
            
            const arg: any  = {}
            arg.page_number = page;
            arg.page_size = props?.page_size;

            if(props?.condition !== undefined && props.params !== undefined){
                arg.condition = props.condition;
                arg.params = props.params;
            }
            if(props?.depth !== undefined){
                arg.depth = props.depth;
            }

            setCurrentPage(page);
            
            const response: PaginatedResult = (await api(cookies).post(`/graphql/${props?.model}/get`, arg)).data;
            setDatas(response.datas);
            setTotalPage(response.total_pages);
        } catch (e) {
            console.error(e)
        }
    }


    const prevPage = () => {
        if (currentPage > 1) {
            loadDatas(currentPage - 1);
        }
    }
    const nextPage = () => {
        if (currentPage < totalPage) {
            loadDatas(currentPage + 1);
        }
    }

    useEffect(() => {
        loadDatas(currentPage)
    }, [currentPage])


    return {
        setCurrentPage,
        currentPage,
        totalPage,
        datas,
        prevPage,
        nextPage,
        loadDatas,
        setDatas
    }
}


export default usePaginator;