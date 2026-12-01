# ONLINEBUY – API DOCUMENTATION

**Project Name:** OnlineBuy

**Document Version:** 2.2

**Backend:** Node.js + Express.js

**Database:** MongoDB + Mongoose

**Authentication:** JWT

**Password Hashing:** bcryptjs

**API Type:** REST API

**Related Documents:**

* SRS_Version_2.0.md

* PROJECT_MILESTONE_V2.md

* BRAND_KIT.md

## 1. Project Overview

OnlineBuy is a full-stack e-commerce application.
The backend provides APIs for:

* Customer registration and login.

* JWT authentication and authorization.

* User profile management.

* Password management.

* Product management.

* Product categories.

* Admin Dashboard.

* Product CRUD operations.

All product information is stored in the application's own MongoDB database.
DummyJSON is not used.
Initial products are inserted using a product seeder function.

## 2. Technology Stack

| Technology | Purpose |
| :--- | :--- |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database modeling |
| jsonwebtoken | JWT authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variables |
| cors | Frontend/backend communication |
| express-validator | API validation |
| Axios | Frontend API requests |

**Important:** `cookie-parser` is not used.

## 3. API Base URL

### Development

```text
http://localhost:5000/api
```

### Production

```text
https://your-backend-domain.onrender.com/api
```

## 4. Backend Health API

### Check Backend Status

`GET /api/health`

**Access:** Public

**Response:**

```json
{
  "success": true,
  "message": "OnlineBuy API is running"
}
```

**Purpose:**

* Verify backend availability.

* Verify Render deployment.

* Check application health.

## 5. Authentication APIs

Authentication APIs manage customer registration, login, logout and current-user information.

### 5.1 Register User

`POST /api/auth/register`

**Access:** Public

**Request:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Response – 201:**

```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Requirements:**

* Validate name, email and password.

* Check duplicate email.

* Hash password using bcryptjs.

* Assign user role by default.

* Never return password hashes.

* Do not allow public administrator registration.

* Confirm Password is not required.

### 5.2 Login User

`POST /api/auth/login`

**Access:** Public

**Request:**

```json
{
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Response – 200:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "JWT_ACCESS_TOKEN",
  "user": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Requirements:**

* Find user using email.

* Verify password using bcryptjs.

* Generate JWT using jsonwebtoken.

* Configure token expiration.

* Return JWT and safe user information.

### 5.3 Logout User

`POST /api/auth/logout`

**Access:** Authenticated

**Request Header:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "message": "Logout successful"
}
```

**Requirements:**

* Clear frontend authentication state.

* Remove the access token from memory.

* Implement backend token revocation if immediate invalidation is required.

A stateless JWT remains valid until expiration unless a revocation mechanism is implemented.

### 5.4 Get Current User

`GET /api/auth/me`

**Access:** Authenticated

**Request Header:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "user": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

## 6. Authentication & Authorization

OnlineBuy uses JWT Bearer Token authentication.

### Authorization Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication Middleware

**Responsibilities:**

* Read Authorization header.

* Verify JWT signature.

* Check token expiration.

* Identify authenticated user.

* Reject invalid tokens.

### Admin Authorization Middleware

**Responsibilities:**

* Check authenticated user role.

* Allow administrator access.

* Reject customer access.

* Protect administrator APIs.

### User Roles

| Role | Permissions |
| :--- | :--- |
| user | Browse products, manage profile and cart |
| admin | Access dashboard and manage products |

The backend must enforce authorization. Frontend route protection alone is insufficient.

## 7. User Profile APIs

User Profile APIs allow authenticated customers and administrators to view and manage their personal information.
All profile APIs identify the user through the authenticated JWT. The frontend must not supply another user's ID to access or update a profile.

### Profile API Summary

| Method | Endpoint | Access |
| :--- | :--- | :--- |
| GET | /api/users/profile | Authenticated |
| PUT | /api/users/profile | Authenticated |
| PATCH | /api/users/profile/password | Authenticated |

### 7.1 Get User Profile

`GET /api/users/profile`

**Access:** User/Admin

**Request Header:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "user": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "phone": "9876543210",
    "address": {
      "street": "Main Road",
      "city": "Coimbatore",
      "state": "Tamil Nadu",
      "postalCode": "641001",
      "country": "India"
    },
    "avatar": "https://example.com/avatar.jpg",
    "createdAt": "2026-11-30T10:00:00.000Z"
  }
}
```

**Requirements:**

* Retrieve the authenticated user's information.

* Never return password or password hash.

* Return profile information from MongoDB.

### 7.2 Update User Profile

`PUT /api/users/profile`

**Access:** User/Admin

**Request Header:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Request:**

```json
{
  "name": "John Updated",
  "email": "johnupdated@example.com",
  "phone": "9876543210",
  "address": {
    "street": "Main Road",
    "city": "Coimbatore",
    "state": "Tamil Nadu",
    "postalCode": "641001",
    "country": "India"
  },
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "USER_ID",
    "name": "John Updated",
    "email": "johnupdated@example.com",
    "role": "user",
    "phone": "9876543210",
    "address": {
      "street": "Main Road",
      "city": "Coimbatore",
      "state": "Tamil Nadu",
      "postalCode": "641001",
      "country": "India"
    },
    "avatar": "https://example.com/avatar.jpg"
  }
}
```

**Requirements:**

* Update only the authenticated user's profile.

* Validate all profile fields.

* Check email uniqueness.

* Do not allow users to change their own role.

* Do not allow password changes through this API.

* Never return password hashes.

### 7.3 Change User Password

`PATCH /api/users/profile/password`

**Access:** User/Admin

**Request:**

```json
{
  "currentPassword": "Password@123",
  "newPassword": "NewPassword@123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

**Requirements:**

* Verify current password using bcryptjs.

* Hash the new password using bcryptjs.

* Reject incorrect current passwords.

* Validate new password strength.

* Never return password information.

* Consider invalidating existing tokens after password changes.

## 8. Product APIs

All product information is retrieved from MongoDB.

### Product API Summary

| Method | Endpoint | Access |
| :--- | :--- | :--- |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| GET | /api/categories | Public |
| GET | /api/products/category/:categoryName | Public |

### 8.1 Get All Products

`GET /api/products`

**Access:** Public

**Query parameters:**

| Parameter | Description |
| :--- | :--- |
| page | Page number |
| limit | Products per page |
| search | Search product name |
| category | Filter category |
| minPrice | Minimum price |
| maxPrice | Maximum price |
| sort | Sort products |

**Example:**

```text
/api/products?page=1&limit=12
```

**Response:**

```json
{
  "success": true,
  "total": 50,
  "page": 1,
  "limit": 12,
  "totalPages": 5,
  "products": []
}
```

### 8.2 Get Single Product

`GET /api/products/:id`

**Access:** Public

**Example:**

```text
/api/products/PRODUCT_ID
```

**Response:**

```json
{
  "success": true,
  "product": {
    "_id": "PRODUCT_ID",
    "sku": "ELEC-001",
    "title": "Wireless Headphones",
    "description": "High-quality wireless headphones",
    "price": 2499,
    "discountPercentage": 10,
    "rating": 4.5,
    "stock": 25,
    "category": "electronics",
    "thumbnail": "https://example.com/headphones.jpg",
    "images": [
      "https://example.com/headphones.jpg"
    ]
  }
}
```

### 8.3 Get All Categories

`GET /api/categories`

**Access:** Public

**Response:**

```json
{
  "success": true,
  "categories": [
    "electronics",
    "fashion",
    "furniture",
    "beauty"
  ]
}
```

Categories can be retrieved using distinct category values from MongoDB.

### 8.4 Get Products by Category

`GET /api/products/category/:categoryName`

**Access:** Public

**Example:**

```text
/api/products/category/electronics
```

Returns products belonging to the selected category.

## 9. Admin Product CRUD APIs

All product modification APIs require:

* Valid JWT.

* Authenticated user.

* Administrator role.

### Product API Summary

| Method | Endpoint | Access |
| :--- | :--- | :--- |
| GET | /api/admin/products | Admin |
| POST | /api/products | Admin |
| PUT | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |

### 9.1 Add Product

`POST /api/products`

**Access:** Admin only

**Request:**

```json
{
  "sku": "ELEC-001",
  "title": "Wireless Headphones",
  "description": "High-quality wireless headphones",
  "price": 2499,
  "discountPercentage": 10,
  "stock": 25,
  "category": "electronics",
  "thumbnail": "https://example.com/headphones.jpg",
  "images": [
    "https://example.com/headphones.jpg"
  ]
}
```

**Response:**

```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "_id": "PRODUCT_ID",
    "sku": "ELEC-001",
    "title": "Wireless Headphones",
    "price": 2499,
    "stock": 25
  }
}
```

**Requirements:**

* Validate product information.

* Ensure SKU uniqueness.

* Validate price and stock.

* Allow only administrators to create products.

### 9.2 Update Product

`PUT /api/products/:id`

**Access:** Admin only

**Request:**

```json
{
  "title": "Updated Wireless Headphones",
  "price": 2799,
  "stock": 30
}
```

**Response:**

```json
{
  "success": true,
  "message": "Product updated successfully",
  "product": {}
}
```

**Requirements:**

* Validate product ID.

* Validate updated fields.

* Prevent invalid price and stock.

* Do not allow unauthorized field changes.

### 9.3 Delete Product

`DELETE /api/products/:id`

**Access:** Admin only

**Response:**

```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Requirements:**

* Validate product ID.

* Check product existence.

* Delete selected product.

* Return appropriate error if product does not exist.

### 9.4 Get Admin Products

`GET /api/admin/products`

**Access:** Admin only

**Supports:**

* Search.

* Pagination.

* Category filtering.

* Sorting.

## 10. Admin Dashboard API

### Get Dashboard Statistics

`GET /api/admin/dashboard`

**Access:** Admin only

**Response:**

```json
{
  "success": true,
  "statistics": {
    "totalProducts": 50,
    "totalCategories": 8,
    "totalStock": 500
  }
}
```

Statistics must be calculated using MongoDB queries.

## 11. Product Seeder

### Seeder Location:

```text
server/seeders/productSeeder.js
```

### Seeder Requirements

* Create initial product dataset.

* Add product information.

* Add category information.

* Add product image URLs.

* Assign unique SKU values.

* Insert products into MongoDB.

* Prevent duplicate insertion.

* Preserve administrator-created products.

* Allow independent execution.

### Example Product Data

```javascript
const products = [
  {
    sku: "ELEC-001",
    title: "Wireless Headphones",
    description: "High-quality wireless headphones",
    price: 2499,
    discountPercentage: 10,
    rating: 4.5,
    stock: 25,
    category: "electronics",
    thumbnail: "https://example.com/headphones.jpg",
    images: [
      "https://example.com/headphones.jpg"
    ]
  }
];
```

### Package Script

```json
{
  "scripts": {
    "seed": "node seeders/productSeeder.js"
  }
}
```

### Execute Seeder

```bash
npm run seed
```

### Requirements:

* Use unique SKU values.

* Insert only missing products.

* Do not delete existing products.

* Do not overwrite administrator-created or updated products.

* Close database connections after execution.

## 12. Database Models

### 12.1 User Model

| Field | Type | Description |
| :--- | :--- | :--- |
| name | String | User name |
| email | String | Unique email |
| password | String | Hashed password |
| role | String | user/admin |
| phone | String | Phone number |
| address.street | String | Street |
| address.city | String | City |
| address.state | String | State |
| address.postalCode | String | Postal code |
| address.country | String | Country |
| avatar | String | Profile image URL |
| createdAt | Date | Account creation |
| updatedAt | Date | Last update |

**Requirements:**

* Email must be unique.

* Password must be hashed.

* Default role must be user.

* Password must never appear in API responses.

* Role must not be editable through customer profile APIs.

### 12.2 Product Model

| Field | Type | Description |
| :--- | :--- | :--- |
| sku | String | Unique product SKU |
| title | String | Product name |
| description | String | Product description |
| price | Number | Product price |
| discountPercentage | Number | Discount |
| rating | Number | Product rating |
| stock | Number | Available quantity |
| category | String | Product category |
| thumbnail | String | Main image |
| images | Array | Product images |
| createdAt | Date | Creation date |
| updatedAt | Date | Update date |

## 13. Environment Variables

### Backend .env

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d

CLIENT_URL=http://localhost:5173
```

### Frontend .env

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Production Configuration

Configure production values through Render environment settings.

**Requirements:**

* Keep JWT_SECRET private.

* Keep MONGO_URI private.

* Configure production CLIENT_URL.

* Configure frontend production API URL.

* Never commit actual .env files to GitHub.

## 14. Frontend API Integration

Frontend API integration uses Axios.

### Axios Configuration

**Responsibilities:**

* Configure API base URL.

* Send JSON requests.

* Attach JWT to protected requests.

* Handle API responses.

* Handle unauthorized responses.

* Handle network errors.

The access token should be kept in memory rather than Local Storage for this project. Redux authentication state can hold the current user and authentication status.

### Frontend API Mapping

| Frontend Feature | Backend API |
| :--- | :--- |
| Register Page | POST /auth/register |
| Login Page | POST /auth/login |
| Current User | GET /auth/me |
| Logout | POST /auth/logout |
| View Profile | GET /users/profile |
| Update Profile | PUT /users/profile |
| Change Password | PATCH /users/profile/password |
| Home Page | GET /products |
| Product Details | GET /products/:id |
| Category List | GET /categories |
| Category Products | GET /products/category/:categoryName |
| Admin Product List | GET /admin/products |
| Add Product | POST /products |
| Update Product | PUT /products/:id |
| Delete Product | DELETE /products/:id |
| Dashboard | GET /admin/dashboard |

### Frontend Profile Page

The Profile Page must support:

* View personal information.

* Edit name.

* Edit email.

* Update phone number.

* Update address.

* Update profile image.

* Change password.

* Display success and error messages.

## 15. API Error Handling

| HTTP Status | Description |
| :--- | :--- |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 500 | Internal Server Error |

### Example Error Response

```json
{
  "success": false,
  "message": "Invalid request data"
}
```

### Authentication Error

```json
{
  "success": false,
  "message": "Authentication required"
}
```

### Authorization Error

```json
{
  "success": false,
  "message": "Access denied"
}
```

Production responses must not expose database credentials, stack traces or sensitive server information.

## 16. API Testing

Use Postman or Thunder Client.

### Authentication Testing

* User registration.

* Duplicate email validation.

* User login.

* Invalid credentials.

* JWT verification.

* Expired token.

* Current user.

* Logout.

### Profile Testing

* Get profile.

* Update profile.

* Update email.

* Duplicate email validation.

* Update phone number.

* Update address.

* Change password.

* Incorrect current password.

* Verify unauthorized profile access.

### Authorization Testing

* Unauthenticated access.

* Customer access to admin APIs.

* Admin access to admin APIs.

* Unauthorized product modification.

* Prevent role modification through profile API.

### Product Testing

* Get all products.

* Get product details.

* Get categories.

* Get category products.

* Add product.

* Update product.

* Delete product.

* Search and pagination.

### Seeder Testing

* Initial product insertion.

* Duplicate prevention.

* Repeated seeder execution.

* Preservation of administrator-created products.

### Deployment Testing

* Backend health check.

* Production database connection.

* Production API availability.

* Frontend/backend communication.

## 17. Security Requirements

* Use bcryptjs for password hashing.

* Use JWT for authentication.

* Verify JWT signature and expiration.

* Protect administrator APIs.

* Validate all incoming requests.

* Do not allow public administrator registration.

* Do not expose password hashes.

* Do not allow profile APIs to modify user roles.

* Store secrets in environment variables.

* Use HTTPS in production.

* Do not store access tokens in Local Storage.

* Do not use cookie-parser.

## 18. API Documentation Completion Criteria

* Backend health API works.

* Registration and login APIs work.

* JWT authentication works.

* Role-based authorization works.

* User Profile API works.

* Profile update API works.

* Password change API works.

* Product CRUD APIs work.

* MongoDB integration works.

* Product seeder works.

* Category APIs work.

* Admin Dashboard API works.

* Frontend API integration works.

* API errors are handled correctly.

* Production endpoints work.

## 19. Conclusion

The OnlineBuy REST API provides customer authentication, JWT authorization, user profile management, password management, MongoDB product management, product seeding and administrator product CRUD operations.
All frontend API integrations must follow the endpoints and request/response structures documented here.
DummyJSON, Confirm Password and cookie-parser are not part of the OnlineBuy architecture.