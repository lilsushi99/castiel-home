import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[9px] text-[14.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "castiel-btn px-5 py-2.5",
        dark: "bg-[#0f1620] text-white border border-[#0f1620] hover:bg-[#1e293b] active:translate-y-[1px] px-4 py-2",
        outline:
          "border border-[#dfe4ec] bg-white text-[#0f1620] hover:bg-[#eef0f3] px-4 py-2",
        ghost:
          "text-[#4a5462] hover:bg-[#eef0f3] hover:text-[#0f1620] px-3 py-2",
      },
      size: {
        default: "min-h-[44px] px-5 py-2.5",
        sm: "min-h-[44px] px-4 py-2 text-[14px]",
        lg: "min-h-[48px] px-6 py-3 text-[15px]",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
