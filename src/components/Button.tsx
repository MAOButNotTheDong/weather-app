import { cn } from "../lib/utils";

type Variant = "primary" | "secondary";
type Size = "none" | "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}

const variants: Record<Variant, string> = {
    secondary:
        "bg-neutral-800 text-neutral-0 active:bg-neutral-700 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-3",
    primary:
        "bg-blue-500 text-neutral-0 active:bg-blue-700 hover:bg-blue-700  focus-visible:outline-2 focus-visible:outline-offset-3",
};

const sizes: Record<Size, string> = {
    none: "",
    sm: "h-8 px-2.5 py-2 gap-1.5 rounded-md text-sm",
    md: "h-10.5 px-4 py-3 gap-2.5 rounded-lg text-base",
    lg: "h-14 px-6 py-4 gap-4 rounded-xl text-xl",
};

const Button = ({
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
}: ButtonProps) => {
    return (
        <button
            className={cn(
                "inline-flex items-center justify-center font-sans text-base hover:cursor-pointer",
                "transition-colors duration-100",
                "disabled:pointer-events-none disabled:opacity-50",
                variants[variant],
                sizes[size],
                className,
            )}
            {...rest}
        >
            {children}
        </button>
    );
};

export default Button;
