export default function ComparisonBars({ items }) {
    const maxValue = Math.max(
        ...items.flatMap((item) => [item.value, item.comparison]),
        1,
    );

    return (
        <div className="space-y-5">
            {items.map((item) => (
                <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-900">
                            {item.label}
                        </span>
                        <span className="text-slate-500">
                            {item.value.toLocaleString()} / {item.comparison.toLocaleString()}
                        </span>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <span className="w-16 text-xs uppercase tracking-wide text-slate-400">
                                Current
                            </span>
                            <div className="h-2 flex-1 rounded-full bg-slate-100">
                                <div
                                    className="h-2 rounded-full bg-sky-500"
                                    style={{ width: `${(item.value / maxValue) * 100}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-16 text-xs uppercase tracking-wide text-slate-400">
                                Prior
                            </span>
                            <div className="h-2 flex-1 rounded-full bg-slate-100">
                                <div
                                    className="h-2 rounded-full bg-slate-300"
                                    style={{ width: `${(item.comparison / maxValue) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
