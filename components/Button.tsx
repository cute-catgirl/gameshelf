type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    style?: keyof typeof buttonStyles;
    square?: boolean;
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

const buttonStyles = {
    primary: "before:bg-blue-500 hover:before:bg-blue-600 text-white",
    confirm: "before:bg-green-500 hover:before:bg-green-600 text-white",
    danger: "before:bg-red-500 hover:before:bg-red-600 text-white",
    ghost: "hover:before:bg-slate-100 text-black",
};

export default function Button({
    children,
    type,
    style,
    square,
    onClick,
    formAction,
}: ButtonProps) {
    return (
        <button
            type={type}
            formAction={formAction}
            onClick={onClick}
            className={`${style ? buttonStyles[style] : buttonStyles["primary"]} ${square ? "aspect-square size-8" : "w-full"} btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 font-medium flex justify-center items-center`}
        >
            {children}
        </button>
    );
}
