# Thunder Client Testing Guide

## Important Configuration for Thunder Client

### Common 405 Error Fixes

1. **Make sure you're using the correct HTTP method:**

    - Register: `POST`
    - Login: `POST`
    - Logout: `POST`
    - Get User (/me): `GET`

2. **Always include these headers:**

    ```
    Content-Type: application/json
    Accept: application/json
    ```

3. **For protected routes, add:**

    ```
    Authorization: Bearer YOUR_TOKEN_HERE
    ```

4. **URL Format (NO trailing slash):**
    ```
    http://127.0.0.1:8000/api/register
    http://127.0.0.1:8000/api/login
    http://127.0.0.1:8000/api/me
    http://127.0.0.1:8000/api/logout
    ```

---

## Step-by-Step Thunder Client Setup

### 1. Register User

**Method:** `POST`  
**URL:** `http://127.0.0.1:8000/api/register`

**Headers:**

```
Content-Type: application/json
Accept: application/json
```

**Body (JSON):**

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "phone": "1234567890",
    "address": "123 Main St",
    "password": "password123",
    "password_confirmation": "password123"
}
```

**Expected Response (201):**

```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@example.com",
            "username": "johndoe",
            "phone": "1234567890",
            "address": "123 Main St",
            "role": "user"
        },
        "access_token": "1|xxxxxxxxxxxxxxxxxxxxx",
        "token_type": "Bearer"
    }
}
```

**⚠️ Copy the `access_token` from the response!**

---

### 2. Login

**Method:** `POST`  
**URL:** `http://127.0.0.1:8000/api/login`

**Headers:**

```
Content-Type: application/json
Accept: application/json
```

**Body (JSON) - Using Email:**

```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

**OR Using Username:**

```json
{
    "email": "johndoe",
    "password": "password123"
}
```

**Note:** The field is named `email` but accepts both email addresses and usernames. The system automatically detects which one you're using.

**Expected Response (200):**

```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": { ... },
        "access_token": "2|xxxxxxxxxxxxxxxxxxxxx",
        "token_type": "Bearer"
    }
}
```

---

### 3. Get Current User (/me)

**Method:** `GET`  
**URL:** `http://127.0.0.1:8000/api/me`

**Headers:**

```
Accept: application/json
Authorization: Bearer YOUR_TOKEN_HERE
```

**Body:** _(None - this is a GET request)_

**Expected Response (200):**

```json
{
    "success": true,
    "data": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "username": "johndoe",
        "phone": "1234567890",
        "address": "123 Main St",
        "role": "user"
    }
}
```

---

### 4. Logout

**Method:** `POST`  
**URL:** `http://127.0.0.1:8000/api/logout`

**Headers:**

```
Accept: application/json
Authorization: Bearer YOUR_TOKEN_HERE
```

**Body:** _(None required)_

**Expected Response (200):**

```json
{
    "success": true,
    "message": "Logged out successfully"
}
```

---

## Thunder Client Settings (Visual Guide)

### For Register/Login Requests:

1. **Select Method:** `POST` from dropdown
2. **Enter URL:** `http://127.0.0.1:8000/api/register` (or `/login`)
3. **Click "Body" tab**
4. **Select "JSON" content type**
5. **Paste JSON body**
6. **Click "Headers" tab**
7. **Add headers:**
    - Key: `Content-Type`, Value: `application/json`
    - Key: `Accept`, Value: `application/json`
8. **Click "Send"**

### For Protected Routes (/me, /logout):

1. **Select Method:** `GET` (for /me) or `POST` (for /logout)
2. **Enter URL:** `http://127.0.0.1:8000/api/me` (or `/logout`)
3. **Click "Auth" tab**
4. **Select "Bearer Token"**
5. **Paste your token** (from login/register response)
6. **Click "Headers" tab**
7. **Add header:**
    - Key: `Accept`, Value: `application/json`
8. **Click "Send"**

---

## Troubleshooting 405 Errors

### ❌ Wrong Method

```
Using GET on /api/register → 405 Error
Solution: Use POST
```

### ❌ Trailing Slash

```
http://127.0.0.1:8000/api/register/ → May cause issues
Solution: http://127.0.0.1:8000/api/register (no trailing slash)
```

### ❌ Missing Headers

```
Not including Accept: application/json
Solution: Always add both Content-Type and Accept headers
```

### ❌ Wrong URL

```
http://127.0.0.1:8000/register (missing /api/)
Solution: http://127.0.0.1:8000/api/register
```

---

## Quick Checklist Before Sending Request

-   [ ] Server is running (`php artisan serve`)
-   [ ] Correct HTTP method (POST for register/login/logout, GET for /me)
-   [ ] URL includes `/api/` prefix
-   [ ] No trailing slash in URL
-   [ ] Headers include `Accept: application/json`
-   [ ] For POST requests: Headers include `Content-Type: application/json`
-   [ ] For protected routes: Authorization header with Bearer token
-   [ ] JSON body is valid (use Thunder Client's JSON validator)

---

## Testing Pre-configured Users

You can login with these seeded users:

**Admin User:**

```json
{
    "login": "testuser123",
    "password": "password"
}
```

**Regular User:**

```json
{
    "login": "testuser",
    "password": "password"
}
```

---

## Common Error Responses

### 405 Method Not Allowed

```json
{
    "message": "The GET method is not supported for this route. Supported methods: POST."
}
```

**Fix:** Use the correct HTTP method

### 401 Unauthorized

```json
{
    "message": "Unauthenticated."
}
```

**Fix:** Add valid Bearer token to Authorization header

### 422 Validation Error

```json
{
    "success": false,
    "message": "Validation failed",
    "errors": {
        "email": ["The email has already been taken."]
    }
}
```

**Fix:** Check your input data

### 500 Server Error

**Fix:** Check Laravel logs in `storage/logs/laravel.log`

---

## Environment Setup

1. **Start Laravel Server:**

    ```bash
    php artisan serve
    ```

2. **Verify Server is Running:**

    - Open browser: `http://127.0.0.1:8000`
    - Should see Laravel welcome page

3. **Clear Cache (if needed):**
    ```bash
    php artisan config:clear
    php artisan route:clear
    php artisan cache:clear
    ```

---

## Thunder Client Collection (Import This)

You can create a collection in Thunder Client with these requests:

1. **Register** - POST `/api/register`
2. **Login** - POST `/api/login`
3. **Get Me** - GET `/api/me`
4. **Logout** - POST `/api/logout`

Set environment variables:

-   `base_url`: `http://127.0.0.1:8000`
-   `token`: (save from login response)

Then use `{{base_url}}/api/register` format in your requests.
