const accents = {
    sky: 'from-sky-400/20 to-sky-500/5 text-sky-100 ring-sky-300/20',
    indigo: 'from-indigo-400/20 to-indigo-500/5 text-indigo-100 ring-indigo-300/20',
    emerald: 'from-emerald-400/20 to-emerald-500/5 text-emerald-100 ring-emerald-300/20',
    amber: 'from-amber-400/20 to-amber-500/5 text-amber-100 ring-amber-300/20',
    rose: 'from-rose-400/20 to-rose-500/5 text-rose-100 ring-rose-300/20',
    violet: 'from-violet-400/20 to-violet-500/5 text-violet-100 ring-violet-300/20',
};

export default function KpiCard({ label, value, detail, accent = 'sky' }) {
    return (
        <article
            className={`rounded-3xl bg-gradient-to-br ${accents[accent]} border border-white/10 p-5 shadow-lg ring-1 backdrop-blur`}
        >
            <p className="text-sm font-medium text-slate-300">{label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
                {value}
            </p>
            <p className="mt-3 text-sm text-slate-300">{detail}</p>
        </article>
    );
}
