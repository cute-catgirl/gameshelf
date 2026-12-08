interface LinkButtonProps {
    children: React.ReactNode;
    href: string;
    color?: keyof typeof colors;
}

const colors = {
    rose: "text-rose-500",
    black: "text-black",
};

export default function LinkButton({ children, color, href }: LinkButtonProps) {
    return (
        <a
            href={href}
            className={`hover:before:bg-slate-100 btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 text-center font-medium ${colors[color || "black"]}`}
        >
            {children}
        </a>
    );
}
