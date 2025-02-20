
import { HomeIcon } from 'lucide-react';
import Link from 'next/link';
interface Props {
    links: { label: string, link?: string }[]
}

export default function Breadcrumb(props: Props) {
    return <div className='flex gap-[2px] items-center flex-wrap ml-[40px] md:ml-[0px]'>
        <HomeIcon size={"12px"} className='' />
        <Link href="/dashboard" className='font-light text-black text-[12px]'>Dashboard</Link>
        {
            props.links.map((breadCrumb, index) => {
                if (breadCrumb.link !== undefined) return <Link key={index+1} className={`font-light ${(index+1) === props.links.length ? `text-gray-500` : `text-black`} text-[12px]`} href={breadCrumb.link}>{">"} {breadCrumb.label}</Link>
                else return <p  key={index+1} className={`font-light ${(index+1) === props.links.length ? `text-gray-500` : `text-black`} text-[12px]`}>{">"} {breadCrumb.label}</p>
            })
        }
    </div>
}