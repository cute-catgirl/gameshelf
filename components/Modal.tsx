"use client";
import { ReactNode, useEffect, useRef } from "react";

interface ModalProps {
    isOpen: boolean;
    children: ReactNode;
}

export default function Modal({ isOpen, children }: ModalProps) {
    return (
        <div
            className={`bg-slate-900/50 w-screen h-screen z-10 inset-0 flex ${isOpen ? "fixed" : "hidden"}`}
        >
            <div className="m-auto bg-white rounded-lg min-w-sm min-h-20 p-2">
                {children}
            </div>
        </div>
    );
}
