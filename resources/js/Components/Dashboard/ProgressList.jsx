const palettes = {
    sky: 'bg-sky-500',
    indigo: 'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    violet: 'bg-violet-500',
};

export default function ProgressList({
    items,
    formatValue = (value) => value.toLocaleString(),
    accent = 'sky',
}) {
    const maxValue = Math.max(...items.map((item) => item.value), 1);

    return (
        <ul className="space-y-4">
            {items.map((item) => (
                <li key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <div className="font-medium text-slate-900">
                                {item.label}
                            </div>
                            {item.detail ? (
                                <div className="text-sm text-slate-500">
                                    {item.detail}
                                </div>
                            ) : null}
                        </div>
                        <div className="text-sm font-semibold text-slate-700">
                            {formatValue(item.value)}
                        </div>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                        <div
                            className={`h-2 rounded-full ${palettes[accent]}`}
                            style={{ width: `${Math.max((item.value / maxValue) * 100, 8)}%` }}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
}
