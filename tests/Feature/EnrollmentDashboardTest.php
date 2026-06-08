<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class EnrollmentDashboardTest extends TestCase
{
    public function test_root_redirects_to_the_enrollment_dashboard(): void
    {
        $this->withoutVite();

        $this->get('/')->assertRedirect('/dashboard/enrollment');
    }

    public function test_enrollment_dashboard_renders_expected_placeholder_sections(): void
    {
        $this->withoutVite();

        $this->get('/dashboard/enrollment')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard/Enrollment')
                ->where('dashboard.snapshot.title', 'CCE student enrolment dashboard')
                ->has('dashboard.filters', 5)
                ->has('dashboard.kpis', 6)
                ->has('dashboard.trend', 6)
                ->has('dashboard.funnel', 5)
                ->has('dashboard.programAnalytics', 4)
                ->has('dashboard.courseAnalytics', 4)
                ->has('dashboard.demographics.groups', 2)
                ->has('dashboard.financeSummary', 4)
                ->has('dashboard.alerts', 4));
    }
}
