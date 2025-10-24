<?php

use Illuminate\Support\Facades\Route;

// SPA routes - all frontend routes should return the main view
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
