# Category & Product API Documentation

## Base URL

```
http://127.0.0.1:8000/api
```

---

## Categories API

### 1. Get All Categories

**GET** `/api/categories`

**Headers:** None required (public)

**Response:**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Burgers",
            "slug": "burgers",
            "description": "Delicious beef, chicken, and veggie burgers",
            "image_url": null,
            "is_active": true,
            "products": [...]
        }
    ]
}
```

### 2. Get Single Category

**GET** `/api/categories/{id}`

**Response:** Returns category with products

### 3. Create Category (Protected)

**POST** `/api/categories`

**Headers:**

```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**

```json
{
    "name": "New Category",
    "description": "Category description",
    "image_url": "https://example.com/image.jpg",
    "is_active": true
}
```

### 4. Update Category (Protected)

**PUT** `/api/categories/{id}`

**Headers:** Authorization required

**Body:** Same as create (all fields optional)

### 5. Delete Category (Protected)

**DELETE** `/api/categories/{id}`

**Headers:** Authorization required

---

## Products API

### 1. Get All Products

**GET** `/api/products`

**Query Parameters:**

-   `category_id` - Filter by category
-   `in_stock` - Filter by stock status (true/false)

**Response:**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Classic Burger",
            "description": "Beef patty with lettuce, tomato, and cheese",
            "price": "8.99",
            "image_url": null,
            "category_id": 1,
            "in_stock": true,
            "category": {
                "id": 1,
                "name": "Burgers",
                "slug": "burgers"
            }
        }
    ]
}
```

### 2. Get Single Product

**GET** `/api/products/{id}`

**Response:** Returns product with category

### 3. Get Products by Category

**GET** `/api/categories/{id}/products`

**Response:** Returns all products in specified category

### 4. Create Product (Protected)

**POST** `/api/products`

**Headers:**

```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**

```json
{
    "name": "New Product",
    "description": "Product description",
    "price": 9.99,
    "image_url": "https://example.com/product.jpg",
    "category_id": 1,
    "in_stock": true
}
```

### 5. Update Product (Protected)

**PUT** `/api/products/{id}`

**Headers:** Authorization required

**Body:** Same as create (all fields optional except those marked required)

### 6. Delete Product (Protected)

**DELETE** `/api/products/{id}`

**Headers:** Authorization required

---

## Testing Examples

### PowerShell

**Get all categories:**

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/categories" -Method Get
```

**Get products by category:**

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/categories/1/products" -Method Get
```

**Create product (with auth):**

```powershell
$token = "your_token_here"
$body = @{
    name = "New Burger"
    description = "Delicious burger"
    price = 10.99
    category_id = 1
    in_stock = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/products" `
    -Method Post `
    -Body $body `
    -ContentType "application/json" `
    -Headers @{"Authorization"="Bearer $token"}
```

### cURL

**Get all products:**

```bash
curl http://127.0.0.1:8000/api/products
```

**Create category:**

```bash
curl -X POST http://127.0.0.1:8000/api/categories \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Drinks",
    "description": "Beverages and shakes"
  }'
```

---

## Response Format

### Success Response

```json
{
    "success": true,
    "message": "Operation successful",
    "data": {...}
}
```

### Error Response

```json
{
    "success": false,
    "message": "Error description",
    "error": "Detailed error message"
}
```

### Validation Error (422)

```json
{
    "success": false,
    "message": "Validation failed",
    "errors": {
        "name": ["The name field is required."]
    }
}
```

---

## Available Routes

```
GET    /api/categories              - List all categories
POST   /api/categories              - Create category (auth)
GET    /api/categories/{id}         - Get single category
PUT    /api/categories/{id}         - Update category (auth)
DELETE /api/categories/{id}         - Delete category (auth)
GET    /api/categories/{id}/products - Get products by category

GET    /api/products                - List all products
POST   /api/products                - Create product (auth)
GET    /api/products/{id}           - Get single product
PUT    /api/products/{id}           - Update product (auth)
DELETE /api/products/{id}           - Delete product (auth)
```

---

## Notes

-   **Public routes:** Categories and products listing/viewing
-   **Protected routes:** All create, update, delete operations
-   Get authentication token via `/api/login`
-   All responses include category relationships
-   Prices are stored as decimals with 2 decimal places
-   Slug is auto-generated from category name
