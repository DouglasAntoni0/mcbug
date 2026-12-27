import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-base font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:scale-[1.02] hover:shadow-lg rounded-full",
        accent: "bg-accent text-accent-foreground hover:scale-[1.02] hover:shadow-lg rounded-full",
        destructive: "bg-destructive text-destructive-foreground hover:scale-[1.02] rounded-full",
        outline: "border-2 border-border bg-transparent hover:bg-secondary hover:scale-[1.02] rounded-full",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-full",
        ghost: "hover:bg-secondary hover:text-secondary-foreground rounded-lg",
        link: "text-primary underline-offset-4 hover:underline",
        success: "bg-success text-success-foreground hover:scale-[1.02] hover:shadow-lg rounded-full",
        icon: "bg-card text-foreground hover:bg-secondary shadow-soft rounded-full",
      },
      size: {
        default: "h-14 px-8 py-4",
        sm: "h-10 px-6 py-2 text-sm",
        lg: "h-16 px-10 py-5 text-lg",
        xl: "h-20 px-12 py-6 text-xl",
        icon: "h-12 w-12",
        "icon-sm": "h-10 w-10",
        "icon-lg": "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
