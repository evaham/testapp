import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-md border border-gray-300 bg-white px-2.5 py-1 text-body/normal transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-body/normal file:font-medium file:text-neutral-800 placeholder:text-slate-500 focus-visible:border-[#1570EF] focus-visible:ring-3 focus-visible:ring-[#1570EF]/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-300/50 disabled:opacity-50 aria-invalid:border-red-600 aria-invalid:ring-3 aria-invalid:ring-red-600/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }
