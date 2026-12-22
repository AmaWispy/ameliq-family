<?php

use App\Http\Controllers\AccountController;
use App\Http\Controllers\AutoExpenseController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseCategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\IncomeController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\SecurityController;
use App\Http\Controllers\ShoppingItemController;
use App\Http\Controllers\ShoppingListController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::patch('/tasks/{task}/completion', [TaskController::class, 'toggleComplete'])->name('tasks.toggle-complete');
    Route::resource('tasks', TaskController::class)->except(['show']);
    Route::resource('expense-categories', ExpenseCategoryController::class)->except(['show']);
    Route::get('/expenses/duplicates', [ExpenseController::class, 'duplicates'])->name('expenses.duplicates');
    Route::resource('expenses', ExpenseController::class)->except(['show']);
    Route::resource('auto-expenses', AutoExpenseController::class)->except(['show']);
    Route::resource('incomes', IncomeController::class)->except(['show']);
    Route::patch('/accounts/{account}/favorite', [AccountController::class, 'toggleFavorite'])->name('accounts.toggle-favorite');
    Route::post('/accounts/{account}/transactions', [AccountController::class, 'storeTransaction'])->name('accounts.transactions.store');
    Route::delete('/accounts/{account}/transactions/{transaction}', [AccountController::class, 'destroyTransaction'])->name('accounts.transactions.destroy');
    Route::resource('accounts', AccountController::class);
    Route::get('/shopping-items/{shoppingItem}/edit', [ShoppingItemController::class, 'edit'])->name('shopping-items.edit');
    Route::resource('shopping-lists', ShoppingListController::class);
    Route::post('/shopping-lists/{shoppingList}/items', [ShoppingItemController::class, 'store'])->name('shopping-items.store');
    Route::post('/shopping-lists/{shoppingList}/items/bulk', [ShoppingItemController::class, 'storeBulk'])->name('shopping-items.store-bulk');
    Route::put('/shopping-items/{shoppingItem}', [ShoppingItemController::class, 'update'])->name('shopping-items.update');
    Route::delete('/shopping-items/{shoppingItem}', [ShoppingItemController::class, 'destroy'])->name('shopping-items.destroy');

    Route::resource('notes', NoteController::class);
    Route::post('/security/request-pin', [SecurityController::class, 'requestPin'])->name('security.request-pin');
    Route::post('/security/verify-pin', [SecurityController::class, 'verifyPin'])->name('security.verify-pin');
});

require __DIR__.'/auth.php';
