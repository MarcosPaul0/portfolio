import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] border leading-none font-medium whitespace-nowrap transition-control select-none active:not-aria-disabled:translate-y-px motion-safe:active:not-aria-disabled:scale-97 active:duration-(--dur-instant) aria-busy:cursor-progress aria-disabled:cursor-not-allowed aria-disabled:border-dashed aria-disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:border-transparent hover:bg-[color-mix(in_oklch,var(--brand)_88%,white)] active:bg-[color-mix(in_oklch,var(--brand)_92%,black)]",
        outline:
          "border-input text-foreground not-aria-disabled:hover:border-primary/50 not-aria-disabled:hover:bg-muted",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "border-transparent hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
      // The pseudo-element keeps a 44px touch area where the design draws less (MOT-03).
      size: {
        default: "h-11 px-4.5 text-[15px]",
        sm: "h-10 px-4.5 text-sm/none after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2",
        xs: "h-9 px-3.5 text-sm/none after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
