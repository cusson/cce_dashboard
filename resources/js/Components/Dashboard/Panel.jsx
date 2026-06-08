export default function Panel({ title, subtitle, children, className = '' }) {
    return (
        <section
            className={`rounded-3xl border border-slate-200/10 bg-white p-6 shadow-xl shadow-slate-950/10 ${className}`}
        >
            <div className="flex flex-col gap-2 border-b border-slate-200 pb-4">
                <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                {subtitle ? (
                    <p className="text-sm text-slate-500">{subtitle}</p>
                ) : null}
            </div>
            <div className="pt-5">{children}</div>
        </section>
    );
}
