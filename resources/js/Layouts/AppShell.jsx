import { Link, usePage } from '@inertiajs/react';

const links = [
    { label: 'Enrollment overview', href: '/dashboard/enrollment' },
    { label: 'Finance', href: '#', disabled: true },
    { label: 'Operations', href: '#', disabled: true },
];

export default function AppShell({ title, subtitle, updatedAt, children }) {
    const { url } = usePage();

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.3),_transparent_45%),radial-gradient(circle_at_right,_rgba(129,140,248,0.18),_transparent_28%)]" />

            <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-8">
                <header className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 shadow-2xl shadow-slate-950/40 backdrop-blur">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="text-sm font-medium uppercase tracking-[0.28em] text-sky-300">
                                Centre for Continuing Education
                            </p>
                            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                                {title}
                            </h1>
                            <p className="mt-2 max-w-3xl text-sm text-slate-300">
                                {subtitle}
                            </p>
                        </div>

                        <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                                <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                                    Refresh status
                                </div>
                                <div className="mt-1 font-medium text-white">
                                    Placeholder analytics snapshot
                                </div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                                <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                                    Updated
                                </div>
                                <div className="mt-1 font-medium text-white">
                                    {new Date(updatedAt).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>

                    <nav className="mt-6 flex flex-wrap gap-3">
                        {links.map((link) => {
                            const isActive = !link.disabled && url.startsWith(link.href);
                            const classes = isActive
                                ? 'bg-sky-400/15 text-sky-200 ring-1 ring-inset ring-sky-300/40'
                                : 'bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10';

                            return link.disabled ? (
                                <span
                                    key={link.label}
                                    className={`${classes} cursor-not-allowed rounded-full px-4 py-2 text-sm`}
                                >
                                    {link.label} · soon
                                </span>
                            ) : (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className={`${classes} rounded-full px-4 py-2 text-sm transition hover:bg-white/10`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>
                </header>

                <main className="flex-1 py-8">{children}</main>
            </div>
        </div>
    );
}
