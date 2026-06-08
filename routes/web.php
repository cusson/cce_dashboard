<?php

use App\Http\Controllers\Dashboard\EnrollmentDashboardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/dashboard/enrollment');
Route::redirect('/dashboard', '/dashboard/enrollment')->name('dashboard');
Route::get('/dashboard/enrollment', EnrollmentDashboardController::class)->name('dashboard.enrollment');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
