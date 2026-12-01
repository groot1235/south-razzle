import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-[var(--brand-primary)]/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--brand-primary)] text-white shadow-sm shadow-blue-600/20 hover:bg-[var(--brand-hover)] hover:shadow-md hover:shadow-blue-600/25",
        outline:
          "border-[var(--border-soft)] bg-white text-[var(--ink-primary)] shadow-xs hover:border-slate-300 hover:bg-slate-100",
        secondary:
          "bg-[var(--brand-soft)] text-[var(--brand-primary)] hover:bg-blue-200/80",
        ghost:
          "text-[var(--ink-muted)] hover:bg-[var(--bg-mist)] hover:text-[var(--ink-primary)]",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-[var(--brand-primary)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 gap-2 px-4",
        xs: "h-7 gap-1 px-2.5 text-xs",
        sm: "h-8 gap-1.5 px-3 text-xs",
        lg: "h-11 gap-2 px-6 text-sm",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
