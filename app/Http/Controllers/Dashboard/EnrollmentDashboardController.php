<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Services\Analytics\EnrollmentDashboardService;
use Inertia\Inertia;
use Inertia\Response;

class EnrollmentDashboardController extends Controller
{
    public function __construct(private readonly EnrollmentDashboardService $dashboardService)
    {
    }

    public function __invoke(): Response
    {
        return Inertia::render('Dashboard/Enrollment', [
            'dashboard' => $this->dashboardService->build(),
        ]);
    }
}
