# Complete E-Commerce API Documentation

## Overview

Complete burger shop API with user authentication, cart, wishlist, orders, and admin management.

**Base URL:** `http://127.0.0.1:8000/api`

---

## Authentication

### Public Routes

-   ✅ `POST /register` - User registration
-   ✅ `POST /login` - User login
-   ✅ `GET /categories` - List categories
-   ✅ `GET /products` - List products

### User Routes (requires `auth:sanctum`)

-   ✅ Cart management
-   ✅ Wishlist management
-   ✅ Checkout & Orders
-   ✅ Profile management

### Admin Routes (requires `auth:sanctum` + `admin` role)

-   ✅ Category management (create, update, delete)
-   ✅ Product management (create, update, delete)
-   ✅ Order management (view all, update status)

---

## Cart API

### Get Cart

**GET** `/api/cart`  
**Auth:** Required

**Response:**

```json
{
    "success": true,
    "data": {
        "items": [
            {
                "id": 1,
                "product_id": 1,
                "quantity": 2,
                "price": "8.99",
                "product": {
                    "id": 1,
                    "name": "Classic Burger",
                    "price": "8.99"
                }
            }
        ],
        "total": "17.98",
        "count": 1
    }
}
```

### Add to Cart

**POST** `/api/cart`  
**Auth:** Required

**Body:**

```json
{
    "product_id": 1,
    "quantity": 2
}
```

### Update Cart Item

**PUT** `/api/cart/{id}`  
**Auth:** Required

**Body:**

```json
{
    "quantity": 3
}
```

### Remove Cart Item

**DELETE** `/api/cart/{id}`  
**Auth:** Required

### Clear Cart

**DELETE** `/api/cart`  
**Auth:** Required

---

## Wishlist API

### Get Wishlist

**GET** `/api/wishlist`  
**Auth:** Required

**Response:**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "product_id": 2,
            "product": {
                "id": 2,
                "name": "Chicken Burger",
                "price": "7.99"
            }
        }
    ]
}
```

### Add to Wishlist

**POST** `/api/wishlist`  
**Auth:** Required

**Body:**

```json
{
    "product_id": 2
}
```

### Remove from Wishlist

**DELETE** `/api/wishlist/{id}`  
**Auth:** Required

---

## Checkout & Orders

### Checkout

**POST** `/api/checkout`  
**Auth:** Required

**Body:**

```json
{
    "delivery_address": "123 Main St, City",
    "phone": "1234567890",
    "notes": "Please ring doorbell"
}
```

**Response:**

```json
{
    "success": true,
    "message": "Order placed successfully",
    "data": {
        "id": 1,
        "order_number": "ORD-1765011198-1",
        "total_amount": "17.98",
        "status": "pending",
        "delivery_address": "123 Main St, City",
        "phone": "1234567890",
        "items": [
            {
                "id": 1,
                "product_name": "Classic Burger",
                "quantity": 2,
                "price": "8.99",
                "subtotal": "17.98"
            }
        ]
    }
}
```

### Get My Orders

**GET** `/api/orders`  
**Auth:** Required

### Get Single Order

**GET** `/api/orders/{id}`  
**Auth:** Required

---

## Admin Order Management

### Get All Orders (Admin)

**GET** `/api/admin/orders`  
**Auth:** Required (Admin only)

**Response:**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "order_number": "ORD-1765011198-1",
            "total_amount": "17.98",
            "status": "pending",
            "user": {
                "id": 1,
                "name": "Test User",
                "email": "test@example.com"
            },
            "items": [...]
        }
    ]
}
```

### Update Order Status (Admin)

**PUT** `/api/admin/orders/{id}/status`  
**Auth:** Required (Admin only)

**Body:**

```json
{
    "status": "processing"
}
```

**Status values:** `pending`, `processing`, `completed`, `cancelled`

---

## Middleware

### IsAdmin Middleware

**File:** `app/Http/Middleware/IsAdmin.php`

Checks if authenticated user has `role = 'admin'`.  
Returns 403 if not admin.

**Usage in routes:**

```php
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    // Admin routes
});
```

---

## Database Schema

### carts

-   `id`, `user_id`, `product_id`, `quantity`, `price`
-   Unique constraint on `(user_id, product_id)`

### wishlists

-   `id`, `user_id`, `product_id`
-   Unique constraint on `(user_id, product_id)`

### orders

-   `id`, `user_id`, `order_number`, `total_amount`, `status`
-   `delivery_address`, `phone`, `notes`

### order_items

-   `id`, `order_id`, `product_id`, `product_name`
-   `quantity`, `price`, `subtotal`

---

## Models

### Cart Model

**File:** `app/Models/Cart.php`

**Relationships:**

-   `belongsTo(User)`
-   `belongsTo(Product)`

### Wishlist Model

**File:** `app/Models/Wishlist.php`

**Relationships:**

-   `belongsTo(User)`
-   `belongsTo(Product)`

### Order Model

**File:** `app/Models/Order.php`

**Relationships:**

-   `belongsTo(User)`
-   `hasMany(OrderItem)`

### OrderItem Model

**File:** `app/Models/OrderItem.php`

**Relationships:**

-   `belongsTo(Order)`
-   `belongsTo(Product)`

---

## Complete API Routes (29 total)

### Public (5)

```
POST   /api/register
POST   /api/login
GET    /api/categories
GET    /api/categories/{id}
GET    /api/categories/{id}/products
GET    /api/products
GET    /api/products/{id}
```

### User Protected (13)

```
POST   /api/logout
GET    /api/me
GET    /api/cart
POST   /api/cart
PUT    /api/cart/{id}
DELETE /api/cart/{id}
DELETE /api/cart
GET    /api/wishlist
POST   /api/wishlist
DELETE /api/wishlist/{id}
POST   /api/checkout
GET    /api/orders
GET    /api/orders/{id}
```

### Admin Protected (11)

```
POST   /api/categories
PUT    /api/categories/{id}
DELETE /api/categories/{id}
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}
GET    /api/admin/orders
PUT    /api/admin/orders/{id}/status
```

---

## Testing Examples

### Complete User Flow

```powershell
# 1. Login
$login = @{ email = "test@example.com"; password = "password" } | ConvertTo-Json
$resp = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/login" -Method Post -Body $login -ContentType "application/json"
$token = $resp.data.access_token

# 2. Add to cart
$cart = @{ product_id = 1; quantity = 2 } | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/cart" -Method Post -Body $cart -ContentType "application/json" -Headers @{"Authorization"="Bearer $token"}

# 3. View cart
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/cart" -Method Get -Headers @{"Authorization"="Bearer $token"}

# 4. Checkout
$checkout = @{ delivery_address = "123 Main St"; phone = "1234567890" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/checkout" -Method Post -Body $checkout -ContentType "application/json" -Headers @{"Authorization"="Bearer $token"}

# 5. View orders
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/orders" -Method Get -Headers @{"Authorization"="Bearer $token"}
```

### Admin Operations

```powershell
# Login as admin
$adminLogin = @{ email = "test123@example.com"; password = "password" } | ConvertTo-Json
$adminResp = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/login" -Method Post -Body $adminLogin -ContentType "application/json"
$adminToken = $adminResp.data.access_token

# View all orders
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/admin/orders" -Method Get -Headers @{"Authorization"="Bearer $adminToken"}

# Update order status
$status = @{ status = "processing" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/admin/orders/1/status" -Method Put -Body $status -ContentType "application/json" -Headers @{"Authorization"="Bearer $adminToken"}
```

---

## Error Handling

All endpoints return consistent error responses:

**403 Forbidden (Admin required):**

```json
{
    "success": false,
    "message": "Unauthorized. Admin access required."
}
```

**401 Unauthorized:**

```json
{
    "message": "Unauthenticated."
}
```

**422 Validation Error:**

```json
{
    "success": false,
    "message": "Validation failed",
    "errors": {
        "product_id": ["The product id field is required."]
    }
}
```

**400 Bad Request:**

```json
{
    "success": false,
    "message": "Cart is empty"
}
```

---

## ✅ Features Implemented

-   [x] User authentication (register, login, logout)
-   [x] Cart management (add, update, remove, clear)
-   [x] Wishlist management
-   [x] Checkout process
-   [x] Order tracking
-   [x] Admin order management
-   [x] Admin middleware
-   [x] Category & Product CRUD (admin only)
-   [x] Proper relationships between models
-   [x] Transaction safety in checkout
-   [x] Unique constraints to prevent duplicates
-   [x] Complete error handling

---

## Seeded Data

**Users:**

-   Regular: `test@example.com` / `password` (role: user)
-   Admin: `test123@example.com` / `password` (role: admin)

**Categories:** Burgers, Sides, Drinks, Desserts

**Products:** Classic Burger, Chicken Burger, French Fries
