<?php

use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('login', [UserController::class, 'login']);
    Route::post('forgot-password-request', [UserController::class, 'forgotPasswordRequest']);
    Route::get('forgot-password-token-verify/{token}', [UserController::class, 'forgotPasswordTokenVerify']);
    Route::put('reset-password/{token}', [UserController::class, 'resetPassword']);

    Route::middleware('jwt-auth')->group(function () {
        Route::get('verifyAccount', [UserController::class, 'sendEmailConfirmMail']);
        Route::delete('logout', [UserController::class, 'deAuthenticate']);

        Route::prefix('profile')->group(function () {
            Route::get('edit', [UserController::class, 'edit']);
            Route::post('update', [UserController::class, 'update']);
            Route::get('invoice-list/{type}', [UserController::class, 'invoiceList']);
        });
    });
});

Route::prefix('invoice')->group(function () {
    Route::get('list', [InvoiceController::class, 'index']);
    Route::post('save', [InvoiceController::class, 'store']);
    Route::get('edit/{id}', [InvoiceController::class, 'edit']);
    Route::post('update/{id}', [InvoiceController::class, 'update']);
    Route::delete('delete/{id}', [InvoiceController::class, 'delete']);
    Route::post('download', [InvoiceController::class, 'download']);
    Route::post('email', [InvoiceController::class, 'email']);
});
