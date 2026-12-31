import * as React from "react";
import { cn } from "../../lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] transition-colors focus:border-[#2c46d1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/25 disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  />
));

Input.displayName = "Input";
