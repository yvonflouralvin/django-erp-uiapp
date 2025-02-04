import { useRouter } from 'next/navigation';


const _useRouter = ()=>{
    const router = useRouter();

    const push = (path: string)=>{
        router.push(`/apps/${path}`)
    }

    const replace = (path: string) =>{
        router.replace(`/apps/${path}`)
    }

    const back = ()=>{
        router.back()
    }

    return {
        push,
        replace,
        back
    }
}

export default _useRouter;