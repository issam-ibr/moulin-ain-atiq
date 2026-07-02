"use client";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const RED = "#8B1E23";
const RED_DARK = "#6B1519";
const GOLD = "#D4AF37";
const GOLD_LIGHT = "#E8C94A";
const BROWN = "#5C3D1E";

type Variant = "default" | "gold" | "outline" | "outline-gold" | "ghost" | "ghost-white" | "secondary" | "link";
type Size = "sm" | "default" | "lg" | "xl" | "icon";

const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

function getVariantStyles(variant: Variant): React.CSSProperties {
  switch (variant) {
    case "default":
      return { background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`, color: "white", boxShadow: "0 4px 14px rgba(139,30,35,0.3)" };
    case "gold":
      return { background: `linear-gradient(135deg, ${GOLD}, #B8950F)`, color: BROWN, boxShadow: "0 4px 14px rgba(212,175,55,0.3)" };
    case "outline":
      return { border: `2px solid ${RED}`, color: RED, background: "transparent" };
    case "outline-gold":
      return { border: `2px solid ${GOLD}`, color: GOLD, background: "transparent" };
    case "ghost":
      return { background: "transparent", color: RED };
    case "ghost-white":
      return { border: "2px solid white", color: "white", background: "transparent" };
    case "secondary":
      return { background: "#F0EAD6", color: BROWN };
    case "link":
      return { background: "transparent", color: RED, textDecoration: "underline", padding: 0, borderRadius: 0 };
    default:
      return {};
  }
}

function getSizeStyles(size: Size): string {
  switch (size) {
    case "sm": return "h-9 px-5 text-sm rounded-full";
    case "default": return "h-11 px-7 text-sm rounded-full";
    case "lg": return "h-12 px-8 text-base rounded-full";
    case "xl": return "h-14 px-10 text-base rounded-full";
    case "icon": return "h-10 w-10 rounded-full";
    default: return "h-11 px-7 text-sm rounded-full";
  }
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, style, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(baseStyles, getSizeStyles(size), "hover:-translate-y-0.5", className)}
        style={{ ...getVariantStyles(variant), ...style }}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
