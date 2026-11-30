# ONLINEBUY – SOFTWARE REQUIREMENTS SPECIFICATION

**Version:** 2.0  
**Project:** OnlineBuy  
**Application Type:** Full-Stack E-Commerce Application  

## 1. Introduction
OnlineBuy is a responsive e-commerce application where customers can browse products, view categories, view product details and manage their shopping cart.
Administrators can manage products through a protected Admin Dashboard.
The application uses its own MongoDB database. DummyJSON is not used.

## 2. Project Objectives
- Develop a responsive e-commerce frontend.
- Develop a REST API using Node.js and Express.js.
- Store products and users in MongoDB.
- Implement JWT authentication.
- Secure passwords using bcryptjs.
- Implement customer and admin roles.
- Develop Admin Dashboard with product CRUD.
- Manage shopping cart using Redux Toolkit.
- Deploy frontend and backend on Render.

## 3. Technology Requirements

### Frontend
- React + Vite
- JavaScript
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- jsonwebtoken
- bcryptjs
- dotenv
- cors
- express-validator

cookie-parser is not used.

## 4. User Roles

### 4.1 Customer
- Register an account.
- Log in and log out.
- Browse products.
- View product details.
- Browse product categories.
- Add products to cart.
- Update product quantities.
- Remove products from cart.
- View cart total.

### 4.2 Administrator
- Log in to the admin account.
- Access Admin Dashboard.
- View dashboard statistics.
- View all products.
- Add products.
- Edit products.
- Delete products.
- Search and filter products.

## 5. Functional Requirements

### FR-01: User Registration
- Users can register with name, email and password.
- Email must be unique.
- Passwords must be hashed using bcryptjs.
- Public registration must create customer accounts only.

### FR-02: User Login
- Users can log in using email and password.
- Passwords must be verified using bcryptjs.
- Backend must generate JWT access tokens.
- Invalid credentials must return an error.

### FR-03: Authentication and Authorization
- Protected APIs must verify JWT tokens.
- Customers and administrators must have separate permissions.
- Only administrators can access product modification APIs.
- Frontend admin routes must be protected.
- Backend authorization is mandatory regardless of frontend route protection.

### FR-04: Product Management
- Products must be stored in MongoDB.
- Products must be retrieved through backend APIs.
- Administrators can create, update and delete products.
- Customers can view available products.
- Product information must include title, description, price, category, stock and images.

### FR-05: Product Seeder
- Initial products must be inserted using a seeder function.
- Seeder must prevent duplicate products using unique SKU.
- Running the seeder repeatedly must not duplicate products.
- Existing administrator-created products must be preserved.

### FR-06: Home Page
- Display products.
- Display categories.
- Display product images, names and prices.
- Navigate to product details.
- Navigate to category products.
- Add products to cart.

### FR-07: Product Details
- Display product information.
- Display images, price, description and stock.
- Allow quantity selection.
- Allow products to be added to cart.

### FR-08: Category Products
- Display selected category.
- Fetch products by category.
- Allow navigation to product details.
- Allow adding products to cart.

### FR-09: Shopping Cart
- Display cart products.
- Increase and decrease quantity.
- Remove products.
- Calculate item subtotal.
- Calculate total cart amount.
- Save cart data in Local Storage.
- Restore cart after refreshing the browser.

### FR-10: Admin Dashboard
- Provide protected dashboard access.
- Display total products, categories and stock.
- Display product management table.
- Provide Add, Edit and Delete operations.
- Provide search, filtering and pagination.
- Display validation and error messages.

## 6. Non-Functional Requirements

### Performance
- APIs should return data efficiently.
- Product listing must support pagination.
- Frontend should provide loading indicators.

### Security
- Passwords must never be stored as plain text.
- JWT secrets must be stored in environment variables.
- Admin privileges must be checked on the backend.
- API inputs must be validated.
- Production communication must use HTTPS.
- Authentication tokens must not be stored in Local Storage.

### Responsiveness
- Application must support desktop, tablet and mobile devices.
- Admin Dashboard must also be responsive.

### Reliability
- API errors must be handled properly.
- Database connection errors must be handled.
- Deleted or unavailable products must be handled safely.

## 7. Database Requirements

### User Collection
- name
- email
- password
- role
- createdAt
- updatedAt

### Product Collection
- sku
- title
- description
- price
- discountPercentage
- rating
- stock
- category
- thumbnail
- images
- createdAt
- updatedAt

Email and SKU must have appropriate unique constraints.

## 8. Application Pages

### Customer Pages
- Home Page
- Login Page
- Registration Page
- Product Details Page
- Category Products Page
- Cart Page

### Admin Pages
- Admin Dashboard
- Product Management
- Add Product
- Edit Product

## 9. External Services
- MongoDB Atlas for database hosting.
- Render for frontend and backend deployment.

No DummyJSON product API integration is required.

## 10. Project Completion Criteria
The project is complete when:
- User registration and login work.
- JWT authentication works.
- bcryptjs password hashing works.
- Customer and admin permissions work.
- Products load from MongoDB.
- Product seeder works.
- Admin product CRUD works.
- All customer pages work.
- Cart operations work.
- Cart persists after refresh.
- Responsive design is verified.
- Frontend and backend are deployed successfully.

## 11. Conclusion
OnlineBuy Version 2.0 is a full-stack e-commerce application with customer authentication, MongoDB product management, an Admin Dashboard and shopping cart functionality.
Development must follow this SRS, the Brand Kit, API Documentation and Project Milestone Document.