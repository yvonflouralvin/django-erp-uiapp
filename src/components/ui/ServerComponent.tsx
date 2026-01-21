'use server'

interface Props{
    children: any
}
export default function ServerComponent(props: Props){
    return props.children
}