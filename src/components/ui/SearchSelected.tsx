'use client'
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import { Spinner } from '@nextui-org/react';
import { SearchIcon } from 'lucide-react';
import React from 'react';

interface Props {
    url: string
    render: (e: any) => string
    index: string
    label?: string
    placeholder?: string
    onChange?: (e: any) => any
    defaultValue?: string
    extraparams?: string 
    selectedFirstDefault?: boolean
    enableShowSelected?: boolean
    editing?: boolean
    processResult?: (e: any) => any[]
}
export default function SearchSelected(props: Props) {

    const [isSearching, setIsSearching] = React.useState(false);
    const [results, setResults] = React.useState<any[]>([]);
    const [isMouseOver, setIsMouseOver] = React.useState(false);
    const [searchKey, setSearchKey] = React.useState( props.defaultValue ?? "");
    const [selectedValue, setSelectedValue] = React.useState<any>();
    const input = React.useRef<any>(); 

    const handleSearch = async () => {
        searchKey
        if (searchKey === "" || searchKey === undefined) return;
        setIsMouseOver(false);
        setIsSearching(true);
        try {
            const tmps: any = await api(cookies).get(`${props.url}?search=${searchKey}${ props.extraparams ? props.extraparams : ""}`);
            const results = props.processResult ? props.processResult(tmps.data) : tmps.data.results;
            console.log('results', results)
            setResults(results);
            if (results.length > 0) { 
                if (props.onChange) {
                    if(props.selectedFirstDefault !== false){
                        props.onChange(results[0]); 
                        setSelectedValue(results[0])
                    }
                } 
            }
            if (tmps.data.results.length === 0) { if (props.onChange) {props.onChange(undefined); if(props.selectedFirstDefault !== false) setSelectedValue(undefined)} }
            setIsMouseOver(true)
        } catch (e) {

        }
        setIsSearching(false)
    }

    const onKeyUp = (e: any) => {
        if (e.key === "Enter") handleSearch();
        if (e.target.value === "") setIsMouseOver(false);
        setSelectedValue(e.target.value)
    }

   

    return <div className="w-full">
        {
            props.label !== undefined && <p className='w-full font-light text-[12px] text-gray-500 px-[15px] py-[4px]'>{props.label}</p>
        }
        {
          props.editing === false ? <p className={`duration-300 border-0 outline-none w-full bg-transparent text-[13px] border-b border-inherent focus:border-primary px-[15px] py-[4px]`}>
            {searchKey}
          </p> :
        <div className='flex w-full items-center gap-[10px] border-b border-inherent px-[15px] py-[4px]'>
            <input value={searchKey}  placeholder={props.placeholder} ref={input} onChange={(e: any) => setSearchKey(e.target.value)} className="outline-none border-0 text-[13px] flex-1" id="search-input" onKeyUp={onKeyUp} />
            {isSearching === true ? <Spinner size='sm' /> : <>{props.defaultValue === undefined || props.defaultValue === "" ? <SearchIcon size={"12px"} onClick={handleSearch} /> : <></>}</>}
        </div> }
        <>
            {
                isMouseOver === true && <>
                    {
                        results.length > 0 && <div className={`duration-300 w-full max-h-[300px] overflow-y-scroll shadow rounded ${isMouseOver === true ? `opacity-1` : `opacity-0`}`}>
                            {
                                results.map((el: any, index: number) => {
                                    return <div className="duration-300 hover:bg-[rgba(0,0,0,0.02)] p-[10px] text-[13px] cursor-pointer" onClick={() => {
                                        if (props.onChange) props.onChange(el);
                                        setIsMouseOver(false)
                                        setSelectedValue(el)
                                        if (input.current && props.enableShowSelected !== false) {  input.current.value = props.render(el); setSearchKey(props.render(el)) } 
                                        if (input.current && props.enableShowSelected === false) { input.current.value = "" ; setSearchKey(props.render(el)) } 
                                    }} key={el[props.index]}>{props.render(el)}</div>
                                })
                            }
                        </div>
                    }
                </>
            }
        </>
    </div>
}