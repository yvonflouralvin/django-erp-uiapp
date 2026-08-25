'use client'
import React from 'react';
import { Pagination, Spinner } from '@nextui-org/react'
import { PlusIcon, SearchIcon } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import useEvent from '@/lib/hooks/useEvent';
import { ListViewLoadData, ListViewProps } from '.'; 

export default function ListViewCS(props: ListViewProps) {

    const [total_pages, setTotal_pages] = React.useState(0);
    const [count, setCount] = React.useState(0);
    const [results, setResults] = React.useState<any[]>([]);
    const [current_page, setCurrent_page] = React.useState(1);
    const [subtitle, setSubtitle] = React.useState<string>(``) 
    const [isLoading, setIsLoading] = React.useState(false)
    const [searchVersion, setSearchVersion] = React.useState(0)

    // Terme recherché conservé dans une ref : il doit être réappliqué lors d'un
    // changement de page ou de filtre, sans provoquer de rechargement en double.
    const searchRef = React.useRef<string | undefined>(undefined)
    const filtersKey = JSON.stringify(props.filters ?? {})

    const buildUrl = (page: number) => {
        const query = new URLSearchParams()
        query.set("page", `${page}`)
        if (searchRef.current) query.set("search", searchRef.current)
        Object.entries(props.filters ?? {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null && `${value}` !== "") query.set(key, `${value}`)
        })
        return `${props.url}${props.url.includes("?") ? "&" : "?"}${query.toString()}`
    }

    const load = async (page: number) => {
        setIsLoading(true)
        const url = buildUrl(page)
        try {
            const tmp: ListViewLoadData = (await api(cookies).get(url)).data;
            setResults(tmp.results);
            setCount(tmp.count);
            setTotal_pages(tmp.total_pages)
            setSubtitle(props.subtitle(tmp.results))
            if(props.onLoaded)props.onLoaded(tmp)
        } catch (e) {

        }
        setIsLoading(false)
    }

    const handleSearch = async () => {
        const input_value: any = document.getElementById("search-input")
        searchRef.current = input_value?.value ?? ""
        if (props.onSearch) props.onSearch(searchRef.current ?? "")
        setSearchVersion(v => v + 1)
    }

    const { } = useEvent((eventId, { }) => {
        if (eventId === props.sourceCreatedEvent) load(total_pages)
        if (eventId === props.sourceUpdateEvent) load(1)
    }, [props.sourceUpdateEvent, props.sourceCreatedEvent]);

    // Un changement de filtre ou de recherche renvoie sur la première page ;
    // le rechargement n'est déclenché qu'une seule fois (pas de requête en double).
    const reloadKey = React.useRef(`${filtersKey}|0`)
    React.useEffect(() => {
        const key = `${filtersKey}|${searchVersion}`
        if (key !== reloadKey.current) {
            reloadKey.current = key
            if (current_page !== 1) {
                setCurrent_page(1)
                return
            }
        }
        load(current_page);
    }, [current_page, filtersKey, searchVersion])

    React.useEffect(() => {
        console.log(results)
    }, [results])

    return <>
        <div className={`border-t border-inherent mt-[15px] ${props.padding === false ? `pt-[0px]`: `pt-[15px]`}  h-full ${props.className}`}>
        {
            props.showTitle !== false && 
        
        <div className="flex items-start">
            <div className='flex flex-col flex-1'>
                <p className='font-semibold text-[20px] m-0'>{props.title}</p>
                <p className='text-gray-500 font-light m-0 text-[13px]'>{subtitle}</p>
            </div>
            <div className="flex gap-[5px] items-center">
                {
                    props.createLink !== undefined && <>
                        <Link href={`${props.createLink}`} className='duration-300 flex items-center gap-[2px] text-[13px] text-white font-bold cursor-pointer rounded py-[5px] px-[15px] bg-primary/80 hover:bg-primary'>
                            <PlusIcon size={"12px"} color='white' />
                            <p>Nouveau</p>
                        </Link> 
                    </>
                }
                {props.rightOptions}
            </div>
        </div>
        }
        <div className="mt-[0px]"> <div>
            <div className="flex items-center w-full bg-[rgba(0,0,0,0.03)]  px-[20px] py-[10px] rounded mb-[10px]">
                <input id="search-input" onKeyUp={e => { if (e.key === "Enter") handleSearch() }} placeholder='Search' className='outline-none border-0 text-[13px] bg-transparent text-gray-500 flex-1' />
                {
                    isLoading === true ? <Spinner size='sm' /> : <SearchIcon size="13px" onClick={handleSearch} className="cursor-pointer" />
                }
            </div>
            <div>
                {
                    props.renderColumns !== undefined && <div className="flex gap-[2px] px-[20px] py-[10px] bg-[rgba(0,0,0,0.03)] font-light  my-[3px] rounded ">
                        {props.renderColumns()}
                    </div> 
                }
                {
                    isLoading === true ? <div className='flex w-[100px] h-[100px] items-center justify-center'>
                    <Spinner />
                    </div> : <>
                        <div className='flex flex-col divide-y-[1px] divide-y-slate-400'>
                            {
                                results.map((item, index) => {
                                    const style = `duration-300 flex gap-[2px] text-[13px] text-gray-500 px-[20px] py-[6px] my-[3px] cursor-pointer hover:bg-[rgba(0,0,0,0.02)]`
                                    if (props.detailsUrl)
                                        return <Link onClick={()=>{if (props.onClickItem)props.onClickItem(item)}} href={props.detailsUrl(item)} key={item.id} className={style}>
                                            {props.renderRow(item)}
                                        </Link>
                                    else {
                                        return <div onClick={()=>{if (props.onClickItem)props.onClickItem(item)}} key={item.id} className={style}>
                                            {props.renderRow(item)}
                                        </div>
                                    }
                                })
                            }
                        </div>
                </>
                }
            </div>
            <div className="mt-[10px]">
                {(total_pages > 1) && <Pagination total={total_pages} page={current_page} onChange={setCurrent_page} />}
            </div>
        </div>
        </div>
    </div>
    </>
}