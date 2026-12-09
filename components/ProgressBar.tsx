// when using this component, use a div to determine it's size with tailwint\

interface ProgressBarProps {
    done: number;
    total: number;
}
export default function ProgressBar({ done, total }: ProgressBarProps) {
    const safeDone = Math.max(0, done);
    const safeTotal = Math.max(0, total);
    const percent =
        safeTotal === 0 ? 0 : Math.min(100, (safeDone / safeTotal) * 100);

    return (
        <div className="w-full h-full rounded-full overflow-hidden bg-slate-300">
            <div
                className={`h-full ${percent >= 100 && safeTotal > 0 ? "bg-green-500" : "bg-blue-500"} transition-all`}
                style={{ width: `${percent}%` }}
            />
        </div>
    );
}
