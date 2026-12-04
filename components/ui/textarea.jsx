import * as React from "react"
import { cn } from "cn"

function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-gray-300 bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-slate-500 focus-visible:border-[#1570EF] focus-visible:ring-3 focus-visible:ring-[#1570EF]/50 disabled:cursor-not-allowed disabled:bg-gray-300/50 disabled:opacity-50 aria-invalid:border-red-600 aria-invalid:ring-3 aria-invalid:ring-red-600/20",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
