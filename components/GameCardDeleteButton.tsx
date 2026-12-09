type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

export default function GameCardDeleteButton({
    children,
    type,
    onClick,
    formAction,
}: ButtonProps) {
    return (
        <button
            type={type}
            formAction={formAction}
            onClick={onClick}
            className="before:bg-gray-900/70 hover:before:bg-red-600 btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 text-white font-medium w-8"
        >
            {children}
        </button>
    );
}
