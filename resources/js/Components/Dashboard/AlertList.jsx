const severityClasses = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    info: 'border-sky-200 bg-sky-50 text-sky-700',
    warning: 'border-amber-200 bg-amber-50 text-amber-700',
    danger: 'border-rose-200 bg-rose-50 text-rose-700',
};

export default function AlertList({ items }) {
    return (
        <ul className="space-y-4">
            {items.map((item) => (
                <li
                    key={item.title}
                    className={`rounded-2xl border p-4 ${severityClasses[item.severity]}`}
                >
                    <div className="text-sm font-semibold uppercase tracking-[0.2em]">
                        {item.severity}
                    </div>
                    <div className="mt-2 text-base font-semibold text-slate-900">
                        {item.title}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </li>
            ))}
        </ul>
    );
}
