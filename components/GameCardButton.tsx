type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
type ButtonVariant = "default" | "delete";

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    variant?: ButtonVariant;
    className?: string;
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

export default function GameCardButton({
    children,
    type,
    variant = "default",
    className,
    onClick,
    formAction,
}: ButtonProps) {
    const variantClasses = variant === "delete"
        ? "hover:before:bg-red-500"
        : "hover:before:bg-blue-500";
    
    return (
        <button
            type={type}
            formAction={formAction}
            onClick={onClick}
            className={`${variantClasses} before:bg-gray-900/70 btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 text-white font-medium w-8`}
        >
            {children}
        </button>
    );
}
