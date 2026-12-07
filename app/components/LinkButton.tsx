interface LinkButtonProps {
    children: React.ReactNode;
    href: string;
}

export default function LinkButton({ children, href }: LinkButtonProps) {
    return (
        <a
            href={href}
            className=" hover:before:bg-slate-100 btn-grow hover:btn-grow-3 before:rounded-full before:transition-all p-1 w-full text-center text-rose-500 font-medium"
        >
            {children}
        </a>
    );
}
