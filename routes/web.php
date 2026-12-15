<?php

use App\Http\Controllers\CRUDController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware([])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';





Route::get('/Read',[CRUDController::class,"read"])->name('read');
Route::get('/Create',[CRUDController::class,"create"])->name('create');
Route::post('/Create/add',[CRUDController::class,"add"])->name('add');
Route::delete('/delete/{id}',[CRUDController::class,"delete"])->name('delete');
Route::get('/update/{person}', [CRUDController::class, 'edit'])->name('update.edit');
Route::put('/update/{person}', [CRUDController::class, 'update'])->name('update');


