<?php

use App\Http\Controllers\CartsController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\MyOrdersController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WishlistController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public routes (no authentication required)
Route::post('/register', [UserController::class, 'register']);
Route::post('/login', [UserController::class, 'login']);

// Public API routes for categories and products
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/products', [ProductsController::class, 'index']);
Route::get('/products/{id}', [ProductsController::class, 'show']);
Route::get('/categories/{id}/products', [ProductsController::class, 'byCategory']);

// Protected routes (authentication required - users and admins)
Route::middleware('auth:sanctum')->group(function () {
    // User auth
    Route::post('/logout', [UserController::class, 'logout']);
    Route::get('/me', [UserController::class, 'me']);
    
    // Cart management
    Route::get('/cart', [CartsController::class, 'index']);
    Route::post('/cart', [CartsController::class, 'store']);
    Route::put('/cart/{id}', [CartsController::class, 'update']);
    Route::delete('/cart/{id}', [CartsController::class, 'destroy']);
    Route::delete('/cart', [CartsController::class, 'clear']);
    
    // Wishlist management
    Route::get('/wishlist', [WishlistController::class, 'index']);
    Route::post('/wishlist', [WishlistController::class, 'store']);
    Route::delete('/wishlist/{id}', [WishlistController::class, 'destroy']);
    
    // Checkout
    Route::post('/checkout', [CheckoutController::class, 'checkout']);
    
    // Payment
    Route::post('/payment/create-intent', [PaymentController::class, 'createPaymentIntent']);
    Route::post('/payment/confirm', [PaymentController::class, 'confirmPayment']);
    
    // User orders
    Route::get('/orders', [MyOrdersController::class, 'index']);
    Route::get('/orders/{id}', [MyOrdersController::class, 'show']);
    
    // Legacy route
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});

// Admin only routes
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    // Category management
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::put('/categories/{id}', [CategoryController::class, 'update']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
    
    // Product management
    Route::post('/products', [ProductsController::class, 'store']);
    Route::put('/products/{id}', [ProductsController::class, 'update']);
    Route::delete('/products/{id}', [ProductsController::class, 'destroy']);
    
    // Order management
    Route::get('/admin/orders', [MyOrdersController::class, 'allOrders']);
    Route::put('/admin/orders/{id}/status', [MyOrdersController::class, 'updateStatus']);
    Route::get('/admin/orders/search', [MyOrdersController::class, 'searchOrders']);
    
    // Admin dashboard stats
    Route::get('/admin/stats', [MyOrdersController::class, 'getStats']);
    
    // User management
    Route::get('/admin/users', [UserController::class, 'getAllUsers']);
    Route::get('/admin/users/search', [UserController::class, 'searchUsers']);
    
    // User management
    Route::get('/admin/users', [UserController::class, 'getAllUsers']);
    Route::get('/admin/users/search', [UserController::class, 'searchUsers']);
    Route::put('/admin/users/{id}/role', [UserController::class, 'updateRole']);
    Route::delete('/admin/users/{id}', [UserController::class, 'deleteUser']);
    
    // Dashboard stats
    Route::get('/admin/stats', [MyOrdersController::class, 'dashboardStats']);
});
