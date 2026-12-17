import * as React from "react"

import { cn } from "@/lib/utils"

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-[var(--radius-sm,8px)] border border-[var(--separator-strong,rgba(242,244,241,0.17))] bg-[var(--bg-secondary,#242529)] px-3 py-2 text-sm text-[var(--label-primary,#F2F4F1)] placeholder:text-[var(--label-quaternary,#80837F)] transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring,#FFC928)] focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 touch-action-manipulation",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
