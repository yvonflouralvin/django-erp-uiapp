import cookies from '@/lib/shared/cookies';
import api from '../../../lib/network/api';
import { CrudTableIDMode } from './types';

async function load(arg: {
    model: string,
    pagination?: boolean,
    page_size?: number,
    page_number?: number,
    columns?: string[]
    idIndex: string
}) {

    try {
        var params = ``;
        if (arg.pagination === true && arg.page_number !== undefined && arg.page_size !== undefined) params = `${params}?page_size=${arg.page_size}&page_number=${arg.page_number}`;
        if (arg.columns !== undefined) {
            if (params !== ``) params = `${params}&`
            else params = `${params}?`
            params = `${params}columns=${JSON.stringify([...arg.columns, arg.idIndex])}`
        }
        const result = await api(cookies).get(`/graphql/${arg.model}${params}`);
        return Promise.resolve(result.data)
    } catch (e) { 
        return Promise.reject(e)
    }
}

async function update(arg: {
    model: string,
    datas: any,
    condition: string
    condition_values: any[]
}) {

    try {
        const result = await api(cookies).post(`/graphql/${arg.model}/put`, {
            set_values: arg.datas,
            condition: arg.condition,
            condition_values: arg.condition_values
        });
        return Promise.resolve(result.data);
    } catch (e) { 
        return Promise.reject(e)
    }
}


async function create(arg: {
    model: string,
    columns: string[],
    values: any[],
    idMode: CrudTableIDMode
}) {

    try {
        const result = await api(cookies).post(`/graphql/${arg.model}/post`, {
            columns: arg.columns,
            values: [arg.values],
            id:arg.idMode
        });
        return Promise.resolve(result.data);
    } catch (e) { 
        return Promise.reject(e)
    }
}

async function del(arg: {
    model: string,
    condition: string,
    params: string[]
}) {
    try{    
        const result = await api(cookies).post(`/graphql/${arg.model}/delete`, {
            condition: arg.condition,
            params: arg.params
        })
    }catch(e){
        return Promise.reject(e)
    }
}

export default {
    load,
    update,
    create,
    del
}