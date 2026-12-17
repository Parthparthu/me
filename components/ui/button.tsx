import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-sm,8px)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring,#FFC928)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 touch-action-manipulation",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent-vivid,#FFC928)] text-[#1C1D20] hover:bg-[var(--accent-vivid-hover,#FFD65C)] font-semibold shadow-sm",
        destructive:
          "bg-[var(--destructive,#ef4444)] text-white hover:bg-red-600/90 shadow-sm",
        outline:
          "border border-[var(--separator-strong,rgba(242,244,241,0.17))] bg-transparent text-[var(--label-primary,#F2F4F1)] hover:bg-[var(--bg-hover,rgba(242,244,241,0.06))]",
        secondary:
          "bg-[var(--bg-elevated,#2D2F34)] text-[var(--label-primary,#F2F4F1)] hover:bg-[var(--bg-hover,rgba(242,244,241,0.06))] border border-[var(--separator,rgba(242,244,241,0.09))]",
        ghost:
          "text-[var(--label-secondary,#C6C9C4)] hover:text-[var(--label-primary,#F2F4F1)] hover:bg-[var(--bg-hover,rgba(242,244,241,0.06))]",
        link:
          "text-[var(--accent,#FFC928)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-[var(--radius-xs,4px)] px-3 text-xs",
        lg: "h-11 rounded-[var(--radius-md,12px)] px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
