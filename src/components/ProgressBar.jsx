export default function ProgressBar({ value, max = 100, size = 'md', showLabel = true, colorClass = '' }) {
    const percent = Math.min(Math.round((value / max) * 100), 100);

    const getColor = () => {
        if (colorClass) return colorClass;
        if (percent >= 70) return 'bg-emerald-500';
        if (percent >= 40) return 'bg-amber-500';
        return 'bg-red-500';
    };

    const getHeight = () => {
        if (size === 'sm') return 'h-1.5';
        if (size === 'lg') return 'h-4';
        return 'h-2.5';
    };

    return (
        <div className="w-full">
            <div className={`w-full bg-slate-100 rounded-full ${getHeight()} overflow-hidden`}>
                <div
                    className={`${getColor()} ${getHeight()} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${percent}%` }}
                />
            </div>
            {showLabel && (
                <p className="text-xs text-slate-500 mt-1 text-right">{percent}%</p>
            )}
        </div>
    );
}
