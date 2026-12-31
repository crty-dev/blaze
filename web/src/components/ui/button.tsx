import { cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactElement } from "react"
import { cn } from "@/lib/utils"
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean; variant?: "link" | "default"; size?: "sm" | "default" }
export function Button({ asChild, variant, size, className, children, ...props }: ButtonProps) {
  const classes = cn("inline-flex items-center justify-center gap-2 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-orange-400", variant === "link" ? "text-orange-300 hover:underline" : "bg-orange-600 text-white", size === "sm" ? "text-sm" : "text-base", className)
  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>
    return cloneElement(child, {className: cn(classes, child.props.className)})
  }
  return <button className={classes} {...props}>{children}</button>
}
