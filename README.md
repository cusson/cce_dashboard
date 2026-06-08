# CCE Dashboard

A lightweight Laravel + Inertia.js + React scaffold for a Centre for Continuing Education (CCE) student enrolment dashboard.

## Stack

- Laravel 13
- Inertia.js + React
- Tailwind CSS + Vite

## Setup

1. Install PHP dependencies:
   ```bash
   composer install
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Prepare the environment:
   ```bash
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   ```
4. Start the app:
   ```bash
   composer run dev
   ```
5. Open the initial dashboard at `/dashboard/enrollment`.

## Project structure

- `/app/Http/Controllers/Dashboard` — dashboard entry controllers
- `/app/Services/Analytics` — analytics orchestration and future domain logic
- `/app/Support/Dashboard` — sample placeholder datasets and support classes
- `/resources/js/Pages/Dashboard` — dashboard page-level Inertia views
- `/resources/js/Components/Dashboard` — reusable dashboard UI components
- `/routes/web.php` — public dashboard routes plus auth/profile scaffolding

## Current scaffold

The initial implementation includes a starter enrolment dashboard with placeholder sections for:

- KPI cards
- enrolment trend
- enrolment funnel
- program analytics
- course analytics
- demographics
- finance summary
- operational alerts

Sample placeholder data is supplied by `App\Support\Dashboard\EnrollmentDashboardSample` and assembled for the page through `App\Services\Analytics\EnrollmentDashboardService`, giving you a clean place to replace static data with live queries, APIs, or warehouse-backed analytics later.

## Validation

Use the existing project commands to verify the scaffold:

```bash
php artisan test
npm run build
```
