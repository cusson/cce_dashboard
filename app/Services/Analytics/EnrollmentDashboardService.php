<?php

namespace App\Services\Analytics;

use App\Support\Dashboard\EnrollmentDashboardSample;
use Illuminate\Support\Collection;

class EnrollmentDashboardService
{
    public function build(): array
    {
        $dashboard = EnrollmentDashboardSample::make();
        $topProgram = collect($dashboard['programAnalytics'])->sortByDesc('value')->first();
        $topCourse = collect($dashboard['courseAnalytics'])->sortByDesc('value')->first();
        $funnel = collect($dashboard['funnel']);

        return [
            ...$dashboard,
            'snapshot' => [
                ...$dashboard['snapshot'],
                'headline' => sprintf(
                    '%s is leading demand with %s enrolments while %s remains the top individual course.',
                    $topProgram['label'],
                    number_format($topProgram['value']),
                    $topCourse['label'],
                ),
            ],
            'highlights' => [
                [
                    'label' => 'Inquiry to enrolment',
                    'value' => $this->toPercentage(
                        $this->lookupStage($funnel, 'Enrolled'),
                        $this->lookupStage($funnel, 'Inquiries'),
                    ),
                ],
                [
                    'label' => 'Payment capture',
                    'value' => $this->toPercentage(
                        $this->lookupStage($funnel, 'Payments'),
                        $this->lookupStage($funnel, 'Applications'),
                    ),
                ],
                [
                    'label' => 'Next milestone',
                    'value' => 'Launch live data connectors',
                ],
            ],
            'updatedAt' => now()->toIso8601String(),
        ];
    }

    private function lookupStage(Collection $funnel, string $label): int
    {
        return (int) $funnel->firstWhere('label', $label)['value'];
    }

    private function toPercentage(int $numerator, int $denominator): string
    {
        if ($denominator === 0) {
            return '0%';
        }

        return number_format(($numerator / $denominator) * 100, 1).'%';
    }
}
