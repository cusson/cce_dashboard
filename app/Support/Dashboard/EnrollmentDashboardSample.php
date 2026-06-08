<?php

namespace App\Support\Dashboard;

class EnrollmentDashboardSample
{
    public static function make(): array
    {
        return [
            'snapshot' => [
                'title' => 'CCE student enrolment dashboard',
                'subtitle' => 'Inertia-powered scaffold for continuing education analytics',
                'description' => 'A pragmatic starter experience for enrolment, finance, and operations teams with extendable analytics services and reusable React UI building blocks.',
            ],
            'filters' => [
                ['label' => 'Academic year', 'value' => '2026 / 2027'],
                ['label' => 'Intake', 'value' => 'Fall'],
                ['label' => 'Campus', 'value' => 'All locations'],
                ['label' => 'Student type', 'value' => 'Domestic + International'],
                ['label' => 'Delivery mode', 'value' => 'Online, hybrid, in-person'],
            ],
            'kpis' => [
                ['label' => 'Total inquiries', 'value' => '4,820', 'detail' => '+8.4% vs target', 'accent' => 'sky'],
                ['label' => 'Applications', 'value' => '3,410', 'detail' => '71% of inquiries', 'accent' => 'indigo'],
                ['label' => 'Enrolled', 'value' => '2,275', 'detail' => '66.7% application conversion', 'accent' => 'emerald'],
                ['label' => 'Revenue', 'value' => '$1.24M', 'detail' => '12% above forecast', 'accent' => 'amber'],
                ['label' => 'Waitlist', 'value' => '186', 'detail' => '4 high-demand offerings', 'accent' => 'rose'],
                ['label' => 'Returning learners', 'value' => '914', 'detail' => '40.2% of enrolments', 'accent' => 'violet'],
            ],
            'trend' => [
                ['label' => 'Jan', 'value' => 280, 'comparison' => 236],
                ['label' => 'Feb', 'value' => 325, 'comparison' => 278],
                ['label' => 'Mar', 'value' => 348, 'comparison' => 301],
                ['label' => 'Apr', 'value' => 391, 'comparison' => 330],
                ['label' => 'May', 'value' => 432, 'comparison' => 358],
                ['label' => 'Jun', 'value' => 499, 'comparison' => 401],
            ],
            'funnel' => [
                ['label' => 'Inquiries', 'value' => 4820, 'detail' => 'Lead capture across web, phone, and partner referrals'],
                ['label' => 'Applications', 'value' => 3410, 'detail' => 'Document collection and admissions review'],
                ['label' => 'Offers', 'value' => 2895, 'detail' => 'Applicants approved for placement'],
                ['label' => 'Payments', 'value' => 2418, 'detail' => 'Deposits or full tuition received'],
                ['label' => 'Enrolled', 'value' => 2275, 'detail' => 'Learners confirmed into active sections'],
            ],
            'programAnalytics' => [
                ['label' => 'Business & Leadership', 'value' => 820, 'detail' => '91% fill rate · 3 waitlisted sections'],
                ['label' => 'Technology & Data', 'value' => 640, 'detail' => 'Highest YoY growth at +14%'],
                ['label' => 'Health & Community Care', 'value' => 410, 'detail' => 'Stable pipeline with evening demand'],
                ['label' => 'Languages & Communication', 'value' => 265, 'detail' => 'Marketing campaign scheduled next week'],
            ],
            'courseAnalytics' => [
                ['label' => 'Project Management Essentials', 'value' => 120, 'detail' => '12 seat waitlist'],
                ['label' => 'Cybersecurity Foundations', 'value' => 115, 'detail' => 'Corporate cohort interest rising'],
                ['label' => 'Medical Office Procedures', 'value' => 102, 'detail' => 'Strong retention into level two'],
                ['label' => 'Business Writing for Professionals', 'value' => 96, 'detail' => 'High completion-to-repeat signal'],
            ],
            'demographics' => [
                'groups' => [
                    [
                        'title' => 'Learner mix',
                        'items' => [
                            ['label' => 'Domestic', 'value' => 74, 'detail' => '74% of current enrolments'],
                            ['label' => 'International', 'value' => 26, 'detail' => 'Strongest growth in tech programs'],
                            ['label' => 'Returning', 'value' => 40, 'detail' => 'Cross-program repeat learners'],
                        ],
                    ],
                    [
                        'title' => 'Delivery preferences',
                        'items' => [
                            ['label' => 'Online', 'value' => 46, 'detail' => 'Preferred for weekday evening courses'],
                            ['label' => 'Hybrid', 'value' => 34, 'detail' => 'Best conversion in leadership programs'],
                            ['label' => 'In-person', 'value' => 20, 'detail' => 'Higher demand for labs and practica'],
                        ],
                    ],
                ],
            ],
            'financeSummary' => [
                ['label' => 'Tuition billed', 'value' => '$1.24M', 'detail' => '$180K still pending invoicing', 'accent' => 'sky'],
                ['label' => 'Collected', 'value' => '$1.08M', 'detail' => '87% collection rate', 'accent' => 'emerald'],
                ['label' => 'Outstanding balance', 'value' => '$160K', 'detail' => '97 learners need follow-up', 'accent' => 'amber'],
                ['label' => 'Refunds', 'value' => '$24K', 'detail' => 'Mostly schedule changes and withdrawals', 'accent' => 'rose'],
            ],
            'alerts' => [
                ['severity' => 'warning', 'title' => '8 courses below minimum enrolment', 'detail' => 'Review promotional activity or consolidate underfilled weekend sections.'],
                ['severity' => 'danger', 'title' => '3 courses above planned capacity', 'detail' => 'Additional sections may be required for project management and cybersecurity.'],
                ['severity' => 'info', 'title' => '54 applications are pending documents', 'detail' => 'Admissions can likely unlock conversions with a focused outreach campaign.'],
                ['severity' => 'success', 'title' => 'Finance collections are ahead of pace', 'detail' => 'Collections are tracking 6 points above the previous intake at this checkpoint.'],
            ],
        ];
    }
}
