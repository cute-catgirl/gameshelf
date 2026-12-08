import { luminance } from "../app/util";

interface PillProps {
    children: React.ReactNode;
    color: string;
    fontSize: number;
}

export function Pill({ children, color, fontSize }: PillProps) {
    const textColor: string =
        luminance(color) > 0.3 ? "text-black" : "text-white";
    return (
        <div
            style={
                {
                    "--pillColor": color,
                    fontSize: fontSize,
                } as React.CSSProperties
            }
            className={`rounded-full text-center w-fit px-2 font-medium font-sans shadow-sm bg-(--pillColor) ${textColor}`}
        >
            {children}
        </div>
    );
}
