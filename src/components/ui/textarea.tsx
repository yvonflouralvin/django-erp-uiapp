import * as React from "react"
import { cn } from "@/lib/utils"

// Définir une interface pour les props qui inclut label
interface TextareaProps extends React.ComponentProps<"textarea"> {
  label?: string;
  editing?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="flex flex-col w-full">
        {label !== undefined && (
          <p className="text-[12px] font-light text-gray-400 px-[15px] py-[4px]">
            {label}
          </p>
        )}
       {
          props.editing === false ? <p className={`duration-300 border-0 outline-none w-full bg-transparent text-[13px] border-b border-inherent focus:border-primary px-[15px] py-[4px] ${className}`}>
            {props.defaultValue}
          </p> : <textarea
          className={cn(
            "duration-300 border-0 outline-none w-full bg-transparent text-[13px] border-b border-inherent focus:border-primary px-[15px] py-[4px]",
            className
          )}
          ref={ref}
          {...props}
        /> }
      </div>
    )
  }
)

Textarea.displayName = "Textarea"

export { Textarea }