import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority";
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-[#1570EF] focus-visible:ring-[3px] focus-visible:ring-[#1570EF]/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-red-600 aria-invalid:ring-red-600/20 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-[#26499D] text-white [a]:hover:bg-[#26499D]/80",
        secondary:
          "bg-gray-100 text-neutral-800 [a]:hover:bg-gray-100/80",
        destructive:
          "bg-red-600/10 text-red-600 focus-visible:ring-red-600/20 [a]:hover:bg-red-600/20",
        outline:
          "border-gray-300 text-neutral-800 [a]:hover:bg-gray-100 [a]:hover:text-slate-500",
        ghost:
          "hover:bg-gray-100 hover:text-slate-500",
        link: "text-[#26499D] underline-offset-4 hover:underline",
        info: "bg-blue-600/10 text-blue-600 [a]:hover:bg-blue-600/20",
        success: "bg-green-700/10 text-green-600 [a]:hover:bg-green-700/20",
        warning: "bg-amber-600/15 text-neutral-800 [a]:hover:bg-amber-600/25",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn(badgeVariants({ variant }), className),
    }, props),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants }
