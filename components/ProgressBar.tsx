// when using this component, use a div to determine it's size with tailwint\

interface ProgressBarProps {
    done: number;
    total: number;
}
export default function ProgressBar({done, total}: ProgressBarProps) {
    const percentCalc = ((done / total) * 100).toFixed(2);
    return (
        <div className="w-full h-full rounded-lg overflow-hidden bg-gray-300 border-2 border-gray-500">
            {done == total && <div className="w-full h-full bg-green-500" />
            || done != total && <div
                className="h-full bg-blue-500"
                style={{width: `${percentCalc}%`}}
            />}
        </div>
    )
}
