import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tactical'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest px-8 py-4",
          variant === 'primary' && "bg-neon-green text-obsidian hover:brightness-110",
          variant === 'secondary' && "bg-white/5 text-white border border-white/10 hover:bg-white/10",
          variant === 'tactical' && "bg-transparent text-neon-green border border-neon-green/30 hover:bg-neon-green/5",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
