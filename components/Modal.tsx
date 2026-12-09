"use client";

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
    isOpen: boolean;
    children: ReactNode;
}

export default function Modal({ isOpen, children }: ModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!isOpen || !mounted) {
        return null;
    }

    return createPortal(
        <div className={`fixed inset-0 z-9999 flex h-screen w-screen bg-slate-900/50 ${isOpen ? "fixed" : "hidden"}`}>
            <div className="relative z-10000 m-auto min-h-20 min-w-sm rounded-lg bg-white p-2">
                {children}
            </div>
        </div>,
        document.body
    );
}
