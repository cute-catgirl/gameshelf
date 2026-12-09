type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
type ButtonVariant = "default" | "confirm";

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    style?: keyof typeof buttonStyles;
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

const buttonStyles = {
    primary: "before:bg-blue-500 hover:before:bg-blue-600 text-white",
    danger: "before:bg-red-500 hover:before:bg-red-600 text-white",
    ghost: "hover:before:bg-slate-100 text-black",
};

export default function Button({
    children,
    type,
    style,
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
            className={`${style ? buttonStyles[style] : buttonStyles["primary"]} btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 w-full font-medium`}
        >
            {children}
        </button>
    );
}
