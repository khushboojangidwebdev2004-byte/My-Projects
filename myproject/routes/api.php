<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AdminAuthController;

Route::prefix('admin')->group(function () {

    // Public APIs
    Route::post('/register', [
        AdminAuthController::class,
        'register'
    ]);

    Route::post('/login', [
        AdminAuthController::class,
        'login'
    ]);

    // Protected APIs
    Route::middleware('auth:sanctum')->group(function () {

        Route::get('/profile', [
            AdminAuthController::class,
            'profile'
        ]);

        Route::post('/logout', [
            AdminAuthController::class,
            'logout'
        ]);

    });
});
