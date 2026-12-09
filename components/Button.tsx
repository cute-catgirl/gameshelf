type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
type ButtonVariant = "default" | "confirm";

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    variant?: ButtonVariant;
    className?: string;
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

export default function Button({
    children,
    type,
    variant = "default",
    onClick,
    formAction,
}: ButtonProps) {
    const variantClasses = variant === "confirm"
        ? "before:bg-green-500 hover:before:bg-green-600"
        : "before:bg-blue-500 hover:before:bg-blue-600";

    return (
        <button
            type={type}
            formAction={formAction}
            onClick={onClick}
            className={`${variantClasses} btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 text-white w-full font-medium`}
        >
            {children}
        </button>
    );
}
