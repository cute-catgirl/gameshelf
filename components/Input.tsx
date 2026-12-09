import { InputHTMLAttributes, useId } from "react";

interface InputProps {
    name: string;
    label?: string;
    value?: string;
    secure?: boolean;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    onChange?: InputHTMLAttributes<HTMLInputElement>["onChange"];
}

export default function Input({
    name,
    label,
    value,
    secure,
    placeholder,
    required,
    disabled,
    onChange,
}: InputProps) {
    const id = useId();
    return (
        <div className="flex flex-col">
            {label && (
                <label htmlFor={id} className="font-medium pb-0.5">
                    {label}
                </label>
            )}
            <input
                className="py-1 px-2 rounded-full outline-none bg-slate-100 focus:ring-2 ring-blue-500 ring-offset-1 [label:not(:hover)+&:hover]:bg-slate-200 active:bg-slate-200 transition-all"
                name={name}
                value={value}
                onChange={onChange}
                type={secure ? "password" : "text"}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                id={id}
            ></input>
        </div>
    );
}
