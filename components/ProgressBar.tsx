// when using this component, use a div to determine it's size with tailwint\

interface ProgressBarProps {
    done: number;
    total: number;
}
export default function ProgressBar({done, total}: ProgressBarProps) {
    const safeDone = Math.max(0, done);
    const safeTotal = Math.max(0, total);
    const percent = safeTotal === 0
        ? 0
        : Math.min(100, (safeDone / safeTotal) * 100);

    return (
        <div className="w-full h-full rounded-lg overflow-hidden bg-gray-300 border-2 border-gray-500">
            {percent >= 100 && safeTotal > 0 ? (
                <div className="w-full h-full bg-green-500" />
            ) : (
                <div
                    className="h-full bg-blue-500"
                    style={{ width: `${percent}%` }}
                />
            )}
        </div>
    );
}
