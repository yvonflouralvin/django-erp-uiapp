import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  editing?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <div className="flex flex-col w-full">
        {
          props.label !== undefined && <p className="text-[12px] font-light text-gray-400 px-[15px] py-[4px]">{props.label}</p>
        }
        {
          props.editing === false ? <p className={`duration-300 border-0 outline-none w-full bg-transparent text-[13px] border-b border-inherent focus:border-primary px-[15px] py-[4px] ${className}`}>
            {props.defaultValue}
          </p> : <input 
          type={type}
          className={cn(
            "duration-300 border-0 outline-none w-full bg-transparent text-[13px] border-b border-inherent focus:border-primary px-[15px] py-[4px]",
            className
          )}
          ref={ref}
          {...props}
        />
        }
        
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
