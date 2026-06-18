import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "bg-acid px-6 py-3 text-black hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(183,255,60,.3)]",
      outline: "border border-white/15 bg-white/5 px-6 py-3 hover:border-white/30 hover:bg-white/10",
      ghost: "px-4 py-2 hover:bg-white/10"
    }
  }, defaultVariants: { variant: "default" }
});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, className }))} {...props} />;
}
