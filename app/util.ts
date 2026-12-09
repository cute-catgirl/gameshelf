// TYPES
export interface Game {
    id: string;
    title: string;
    cover_image: string;
    tasks_done: number;
    total_tasks: number;
}

export interface Tag {
    id: string;
    name: string;
    color: string;
}

// COLORS :3
interface Color {
    red: number;
    green: number;
    blue: number;
    alpha?: number;
}

function toColor(colorString: string) {
    const color: Color = {
        red: 0,
        green: 0,
        blue: 0
    }
    // Hex (full)
    if (colorString.startsWith("#") && [7, 9].includes(colorString.length)) {
        color.red = parseInt(colorString.slice(1, 3), 16);
        color.green = parseInt(colorString.slice(3, 5), 16);
        color.blue = parseInt(colorString.slice(5, 7), 16);
        if (colorString.length == 9) {
            color.alpha = parseInt(colorString.slice(7,9), 16);
        }
    }

    // Hex (short)
    if (colorString.startsWith("#") && [4, 5].includes(colorString.length)) {
        color.red = parseInt(colorString[1].repeat(2), 16);
        color.green = parseInt(colorString[2].repeat(2), 16);
        color.blue = parseInt(colorString[3].repeat(2), 16);
        if (colorString.length == 5) {
            color.alpha = parseInt(colorString[4].repeat(2), 16);
        }
    }

    return color;
}

export function luminance(color: string): number {
    const {red, green, blue} = toColor(color);
    const [r, g, b] = [red, green, blue].map((channel) => {
        const normalized = channel / 255;
        return normalized <= 0.04045
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function RGBString(color: string): string {
    const {red, green, blue} = toColor(color);
    return `rgb(${red},${green},${blue})`
}