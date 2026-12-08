type ButtonType = React.ButtonHTMLAttributes<HTMLButtonElement>["type"];

interface ButtonProps {
    children: React.ReactNode;
    type?: ButtonType;
    formAction?: React.ButtonHTMLAttributes<HTMLButtonElement>["formAction"];
}

export default function Button({ children, type, formAction }: ButtonProps) {
    return (
        <button
            type={type}
            formAction={formAction}
            className="before:bg-blue-500 hover:before:bg-blue-600 btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 text-white w-full font-medium"
        >
            {children}
        </button>
    );
}
