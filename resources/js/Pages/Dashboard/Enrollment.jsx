import AlertList from '@/Components/Dashboard/AlertList';
import ComparisonBars from '@/Components/Dashboard/ComparisonBars';
import KpiCard from '@/Components/Dashboard/KpiCard';
import Panel from '@/Components/Dashboard/Panel';
import ProgressList from '@/Components/Dashboard/ProgressList';
import AppShell from '@/Layouts/AppShell';
import { Head } from '@inertiajs/react';

export default function Enrollment({ dashboard }) {
    return (
        <>
            <Head title="Enrollment Dashboard" />

            <AppShell
                title={dashboard.snapshot.title}
                subtitle={dashboard.snapshot.description}
                updatedAt={dashboard.updatedAt}
            >
                <div className="space-y-6">
                    <section className="grid gap-6 xl:grid-cols-[1.8fr,1fr]">
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-xl shadow-slate-950/20 backdrop-blur">
                            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">
                                Dashboard foundation
                            </p>
                            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                                {dashboard.snapshot.subtitle}
                            </h2>
                            <p className="mt-3 max-w-3xl text-sm text-slate-300">
                                {dashboard.snapshot.headline}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                {dashboard.filters.map((filter) => (
                                    <div
                                        key={filter.label}
                                        className="rounded-full border border-white/10 bg-slate-950/40 px-4 py-2 text-sm text-slate-200"
                                    >
                                        <span className="font-medium text-white">
                                            {filter.label}:
                                        </span>{' '}
                                        {filter.value}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Panel
                            title="Scaffold highlights"
                            subtitle="Support classes and services are ready for live analytics feeds"
                        >
                            <dl className="space-y-4">
                                {dashboard.highlights.map((highlight) => (
                                    <div
                                        key={highlight.label}
                                        className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3"
                                    >
                                        <dt className="text-sm text-slate-500">
                                            {highlight.label}
                                        </dt>
                                        <dd className="text-sm font-semibold text-slate-900">
                                            {highlight.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </Panel>
                    </section>

                    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {dashboard.kpis.map((kpi) => (
                            <KpiCard key={kpi.label} {...kpi} />
                        ))}
                    </section>

                    <section className="grid gap-6 xl:grid-cols-[1.5fr,1fr]">
                        <Panel
                            title="Enrollment trend"
                            subtitle="Current intake compared with the same point last year"
                        >
                            <ComparisonBars items={dashboard.trend} />
                        </Panel>

                        <Panel
                            title="Enrollment funnel"
                            subtitle="Placeholder stages for future admissions analytics"
                        >
                            <ProgressList items={dashboard.funnel} accent="indigo" />
                        </Panel>
                    </section>

                    <section className="grid gap-6 lg:grid-cols-2">
                        <Panel
                            title="Program analytics"
                            subtitle="Priority program groupings to extend with live enrolment metrics"
                        >
                            <ProgressList
                                items={dashboard.programAnalytics}
                                accent="emerald"
                            />
                        </Panel>

                        <Panel
                            title="Course analytics"
                            subtitle="Top demand signals across individual course offerings"
                        >
                            <ProgressList
                                items={dashboard.courseAnalytics}
                                accent="amber"
                            />
                        </Panel>
                    </section>

                    <section className="grid gap-6 lg:grid-cols-2">
                        <Panel
                            title="Demographics"
                            subtitle="Initial placeholder learner segments and delivery preferences"
                        >
                            <div className="grid gap-6 md:grid-cols-2">
                                {dashboard.demographics.groups.map((group) => (
                                    <div key={group.title} className="space-y-4">
                                        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                                            {group.title}
                                        </h3>
                                        <ProgressList
                                            items={group.items}
                                            accent="violet"
                                            formatValue={(value) => `${value}%`}
                                        />
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        <Panel
                            title="Finance summary"
                            subtitle="Starter finance cards for receivables, billing, and refund visibility"
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                {dashboard.financeSummary.map((card) => (
                                    <KpiCard key={card.label} {...card} />
                                ))}
                            </div>
                        </Panel>
                    </section>

                    <Panel
                        title="Operational alerts"
                        subtitle="Action-oriented placeholders for the admissions and operations teams"
                    >
                        <AlertList items={dashboard.alerts} />
                    </Panel>
                </div>
            </AppShell>
        </>
    );
}
