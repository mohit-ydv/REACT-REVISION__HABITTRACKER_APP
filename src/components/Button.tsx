import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "ghost-destructive";
type ButtonProps = {
    children: React.ReactNode
    variant?: Variant
} & ComponentProps<"button">

export default function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
    return <button {...props} className={twMerge(
        "transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed",
        getVariantStyles(variant),
        className,
    )}>{children}</button>;
}

function getVariantStyles(variant: Variant) {

    switch (variant) {
        case "primary":
            return "bg-violet-600 hover:bg-violet-500"
        case "secondary":
            return "bg-zinc-700 hover:bg-zinc-600 text-zinc-400"
        case "ghost-destructive":
            return "hover:bg-red-800 text-red-500 hover:text-red-200"
        default:
            throw new Error(`Invalid variant: ${variant}`)
    }
}
