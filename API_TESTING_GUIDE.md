# API Testing Guide

## Base URL

```
http://127.0.0.1:8000/api
```

## Available Endpoints

### 1. Register User

**POST** `/api/register`

**Request Body:**

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "phone": "1234567890",
    "address": "123 Main St",
    "password": "password123",
    "password_confirmation": "password123",
    "role": "user"
}
```

**Response (201):**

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
        "access_token": "1|token_string_here",
        "token_type": "Bearer"
    }
}
```

### 2. Login

**POST** `/api/login`

**Request Body:**

```json
{
    "login": "john@example.com",
    "password": "password123"
}
```

_Note: `login` can be either email or username_

**Response (200):**

```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@example.com"
        },
        "access_token": "2|token_string_here",
        "token_type": "Bearer"
    }
}
```

### 3. Get Current User (/me)

**GET** `/api/me`

**Headers:**

```
Authorization: Bearer {your_access_token}
```

**Response (200):**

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

### 4. Logout

**POST** `/api/logout`

**Headers:**

```
Authorization: Bearer {your_access_token}
```

**Response (200):**

```json
{
    "success": true,
    "message": "Logged out successfully"
}
```

## Testing with cURL

### Register:

```bash
curl -X POST http://127.0.0.1:8000/api/register \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "phone": "1234567890",
    "address": "123 Main St",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

### Login:

```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "login": "john@example.com",
    "password": "password123"
  }'
```

### Get User (/me):

```bash
curl -X GET http://127.0.0.1:8000/api/me \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Logout:

```bash
curl -X POST http://127.0.0.1:8000/api/logout \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Testing with PowerShell

### Register:

```powershell
$body = @{
    name = "John Doe"
    email = "john@example.com"
    username = "johndoe"
    phone = "1234567890"
    address = "123 Main St"
    password = "password123"
    password_confirmation = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/register" -Method Post -Body $body -ContentType "application/json"
```

### Login:

```powershell
$body = @{
    login = "john@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/login" -Method Post -Body $body -ContentType "application/json"
$token = $response.data.access_token
```

### Get User (/me):

```powershell
$headers = @{
    "Authorization" = "Bearer $token"
    "Accept" = "application/json"
}

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/me" -Method Get -Headers $headers
```

### Logout:

```powershell
$headers = @{
    "Authorization" = "Bearer $token"
    "Accept" = "application/json"
}

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/logout" -Method Post -Headers $headers
```

## Testing with Postman

1. **Register/Login**: Send POST request with JSON body
2. **Copy the access_token** from the response
3. **For protected routes**:
    - Go to "Authorization" tab
    - Select "Bearer Token"
    - Paste your access_token

## Error Responses

### Validation Error (422):

```json
{
    "success": false,
    "message": "Validation failed",
    "errors": {
        "email": ["The email has already been taken."]
    }
}
```

### Unauthorized (401):

```json
{
    "success": false,
    "message": "Invalid credentials"
}
```

### Unauthenticated (401):

```json
{
    "message": "Unauthenticated."
}
```
