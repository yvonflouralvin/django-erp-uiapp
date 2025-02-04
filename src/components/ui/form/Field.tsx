
export interface FieldProps {
    label: string
    value: string
    className?: string
}
export default function Field(props: FieldProps) {
    return <div className={`flex items-end px-[0px] py-[2px] text-gray-400 ${props.className}`}>
        <p className='text-[12px] font-light w-[200px]'>{props.label} : </p>
        <p>{props.value}</p>
    </div>
}