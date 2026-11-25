import { Color, RGBString, luminance } from "../util";

interface PillProps {
    children: React.ReactNode;
    color: Color;
    fontSize: number;
}

export function Pill({ children, color, fontSize }: PillProps) {
    const textColor: string = luminance(color) > 0.25 ? "text-black" : "text-white"
    return <div style={{"--pillColor": RGBString(color), "fontSize": fontSize} as React.CSSProperties} className={`rounded-full text-center w-fit px-2 font-medium font-sans bg-(--pillColor) ${textColor}`}>
        {children}
    </div>
}