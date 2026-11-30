# ONLINEBUY – PROJECT MILESTONE DOCUMENT

**Project Name:** OnlineBuy

**Document Version:** 2.1

**Target Release:** v2.0.0

**Related Documents:**

* SRS_Version_2.0.md

* BRAND_KIT.md

* API_DOCUMENTATION_V2.md

## 1. Project Overview

OnlineBuy is a full-stack e-commerce application that allows customers to browse products, explore categories, view product details and manage shopping carts.
Administrators can manage products through a protected Admin Dashboard.
The application uses React, Node.js, Express.js and MongoDB.
Authentication uses JWT and bcryptjs.
All product data is managed through the application's own MongoDB database. DummyJSON is not used.

## 2. Technology Stack

### Frontend

* React + Vite

* JavaScript

* Tailwind CSS

* Redux Toolkit

* React Redux

* React Router DOM

* Axios

* React Icons

### Backend

* Node.js

* Express.js

* MongoDB Atlas

* Mongoose

* jsonwebtoken

* bcryptjs

* dotenv

* cors

* express-validator

Note: cookie-parser is not used.

### Deployment

* Frontend: Render Static Site

* Backend: Render Web Service

* Database: MongoDB Atlas

* Source Control: GitHub

## 3. MILESTONE 2 – FULL-STACK APPLICATION DEVELOPMENT

**Target Release:** v2.0.0

### Issue 2.1 – Backend Project Setup

**Objective:** Initialize the Node.js and Express.js backend application.

**Tasks:**

* Create server directory.

* Initialize Node.js project.

* Install Express.js.

* Install required backend dependencies.

* Create backend folder structure.

* Configure Express server.

* Configure environment variables.

* Configure CORS.

* Configure JSON middleware.

* Create centralized error handling.

* Create health-check endpoint.

* Configure npm start script.

* Test backend locally.

**Deliverable:** Initial Express.js backend.

**Completion Criteria:**

* Backend starts successfully.

* Required dependencies are installed.

* Health-check endpoint works.

* Environment variables are configured.

### Issue 2.2 – Backend Deployment on Render

**Objective:** Deploy the initial backend application to Render before implementing the remaining backend modules.

**Tasks:**

* Connect GitHub repository to Render.

* Create Render Web Service.

* Configure backend root directory.

* Configure Node.js runtime.

* Configure build command.

* Configure start command.

* Configure production environment variables.

* Deploy backend application.

* Verify public backend URL.

* Test health-check endpoint.

* Enable automatic deployment.

**Deployment Configuration:**

| Configuration | Value | 
| ----- | ----- | 
| Platform | Render | 
| Service Type | Web Service | 
| Runtime | Node.js | 
| Build Command | npm install | 
| Start Command | npm start | 
| Health Endpoint | /api/health | 
| Source | GitHub Repository | 

**Deliverable:** Publicly accessible backend URL.

**Completion Criteria:**

* Backend deploys successfully.

* Public URL is accessible.

* Health-check endpoint returns success.

* Automatic deployment works.

### Issue 2.3 – Frontend Registration & Login Pages

**Objective:** Develop customer registration and login interfaces before backend user-module integration.

**Tasks:**

* Create Registration Page.

* Create Login Page.

* Create reusable authentication form components.

* Add name field.

* Add email field.

* Add password field.

* Implement password visibility toggle.

* Implement frontend form validation.

* Display validation messages.

* Display loading states.

* Display error messages.

* Add navigation between Login and Registration.

* Implement responsive layouts.

* Follow Brand Kit guidelines.

**Deliverable:** Responsive Registration and Login Pages.

**Completion Criteria:**

* Both pages render correctly.

* Form validation works.

* Navigation works.

* Responsive layouts are verified.

### Issue 2.4 – Backend User Module

**Objective:** Implement user management and authentication APIs.

**Tasks:**

* Create User model.

* Create user controller.

* Create user routes.

* Implement user registration API.

* Implement user login API.

* Implement current-user API.

* Implement logout API.

* Validate user information.

* Check duplicate email.

* Hash passwords using bcryptjs.

* Verify passwords using bcryptjs.

* Return safe user information.

* Test user APIs.

**Deliverable:** Backend User Module.

**Completion Criteria:**

* Registration API works.

* Login API works.

* Duplicate email is prevented.

* Passwords are hashed.

* User information is returned securely.

### Issue 2.5 – Authentication & Authorization

**Objective:** Implement JWT authentication and role-based authorization.

**Tasks:**

* Install and configure jsonwebtoken.

* Generate JWT access tokens.

* Configure token expiration.

* Verify JWT tokens.

* Create authentication middleware.

* Configure customer and admin roles.

* Create admin authorization middleware.

* Protect administrator APIs.

* Protect frontend admin routes.

* Configure Redux authentication state.

* Configure JWT Authorization header.

* Implement logout state clearing.

* Test customer and admin permissions.

**Deliverable:** JWT Authentication and Role-Based Authorization.

**Completion Criteria:**

* JWT generation works.

* JWT verification works.

* Protected APIs work.

* Customer and administrator permissions work.

* Unauthorized access is rejected.

### Issue 2.6 – Product API CRUD Operations

**Objective:** Implement product management APIs using MongoDB.

**Tasks:**

* Create Product model.

* Create product controller.

* Create product routes.

* Implement Get All Products API.

* Implement Get Single Product API.

* Implement Get Categories API.

* Implement Category Products API.

* Implement Add Product API.

* Implement Update Product API.

* Implement Delete Product API.

* Implement product validation.

* Implement search.

* Implement category filtering.

* Implement pagination.

* Implement sorting.

* Protect product modification APIs using admin middleware.

* Test product APIs.

**Deliverable:** MongoDB Product CRUD REST APIs.

**Completion Criteria:**

* Product listing works.

* Product details work.

* Product creation works.

* Product updates work.

* Product deletion works.

* Admin authorization is verified.

### Issue 2.7 – Product Seeder Function

**Objective:** Populate the MongoDB Product collection with initial product information.

**Tasks:**

* Create initial product dataset.

* Create productSeeder.js.

* Add product names and descriptions.

* Add product prices.

* Add product categories.

* Add product stock.

* Add product image URLs.

* Add unique SKU values.

* Implement duplicate prevention.

* Preserve administrator-created products.

* Configure npm seed command.

* Execute seeder.

* Verify inserted products.

**Seeder Location:**
`server/seeders/productSeeder.js`

**Deliverable:** Initial product data in MongoDB.

**Completion Criteria:**

* Seeder inserts initial products.

* Duplicate products are prevented.

* Repeated execution does not duplicate products.

* Existing admin-created products are preserved.

### Issue 2.8 – Frontend API Integration

**Objective:** Connect the React application with the deployed Express backend.

**Tasks:**

* Install Axios.

* Create Axios instance.

* Configure backend API base URL.

* Configure JWT Authorization header.

* Integrate Registration API.

* Integrate Login API.

* Integrate Logout API.

* Integrate Current User API.

* Integrate Get All Products API.

* Integrate Get Product Details API.

* Integrate Get Categories API.

* Integrate Category Products API.

* Integrate Admin Product CRUD APIs.

* Handle loading states.

* Handle API errors.

* Verify frontend and backend communication.

**Deliverable:** Frontend and backend API integration.

**Completion Criteria:**

* Frontend communicates with backend.

* Authentication APIs work.

* Product APIs work.

* JWT headers work for protected APIs.

* API errors are handled.

### Issue 2.9 – Customer Pages Development

**Objective:** Develop the main customer-facing shopping pages.

**Tasks:**

* Develop Navbar.

* Develop Footer.

* Develop ProductCard.

* Develop CategoryCard.

* Develop ProductGrid.

* Develop Home Page.

* Display products from MongoDB.

* Display product categories.

* Develop Product Details Page.

* Display product images and information.

* Develop Category Products Page.

* Implement product navigation.

* Implement Add to Cart.

* Implement responsive layouts.

**Deliverable:** Functional customer shopping pages.

**Completion Criteria:**

* Home Page works.

* Product Details Page works.

* Category Products Page works.

* Product navigation works.

* Product information loads from MongoDB.

### Issue 2.10 – Redux Toolkit & Cart Management

**Objective:** Implement shopping cart functionality.

**Tasks:**

* Configure Redux Store.

* Create Cart Slice.

* Implement Add to Cart.

* Implement Remove from Cart.

* Implement Increase Quantity.

* Implement Decrease Quantity.

* Calculate total cart amount.

* Calculate total item count.

* Save cart in Local Storage.

* Retrieve cart from Local Storage.

* Validate product stock.

* Develop Cart Page.

* Display cart products.

* Display product subtotals.

* Display total amount.

* Implement empty cart state.

* Implement Continue Shopping.

**Deliverable:** Redux Toolkit cart management.

**Completion Criteria:**

* Cart operations work.

* Total amount calculates correctly.

* Cart persists after browser refresh.

* Stock validation works.

### Issue 2.11 – Admin Dashboard Development

**Objective:** Develop a protected dashboard for administrator product management.

**Tasks:**

* Create Admin Dashboard layout.

* Create Admin Sidebar.

* Create Admin Navbar.

* Create Dashboard Overview.

* Display total products.

* Display total categories.

* Display total stock.

* Develop Product Management page.

* Display products in a table.

* Implement Add Product form.

* Implement Edit Product form.

* Implement Delete Product.

* Implement search.

* Implement filtering.

* Implement pagination.

* Implement form validation.

* Implement deletion confirmation.

* Implement loading and error states.

* Implement responsive dashboard.

**Dashboard Routes:**

| Route | Purpose | 
| ----- | ----- | 
| /admin/dashboard | Dashboard Overview | 
| /admin/products | Product Management | 
| /admin/products/add | Add Product | 
| /admin/products/edit/:id | Edit Product | 

**Deliverable:** Functional Admin Dashboard.

**Completion Criteria:**

* Only administrators can access dashboard.

* Dashboard statistics display correctly.

* Admin can add products.

* Admin can edit products.

* Admin can delete products.

* Changes persist in MongoDB.

### Issue 2.12 – Testing & Bug Fixing

**Objective:** Test the complete application and fix identified issues.

**Tasks:**

* Test backend health endpoint.

* Test registration and login.

* Test JWT authentication.

* Test password hashing.

* Test role-based authorization.

* Test product APIs.

* Test product seeder.

* Test duplicate prevention.

* Test product CRUD.

* Test frontend API integration.

* Test Home Page.

* Test Product Details Page.

* Test Category Products Page.

* Test Cart Page.

* Test Admin Dashboard.

* Test cart quantity updates.

* Test Local Storage persistence.

* Test responsive layouts.

* Fix identified bugs.

**Deliverable:** Tested and verified application.

**Completion Criteria:**

* All customer pages work.

* Authentication works.

* Admin product CRUD works.

* Cart functionality works.

* No critical bugs remain.

### Issue 2.13 – Final Deployment & Production Verification

**Objective:** Verify and deploy the complete OnlineBuy application.

**Tasks:**

* Generate frontend production build.

* Verify production build locally.

* Configure Render Static Site.

* Configure Render Web Service.

* Configure MongoDB Atlas.

* Configure production environment variables.

* Configure production CORS.

* Configure frontend API URL.

* Deploy latest backend.

* Deploy latest frontend.

* Verify public application URL.

* Verify backend health endpoint.

* Verify database connectivity.

* Verify JWT authentication.

* Verify customer/admin authorization.

* Verify product CRUD.

* Verify product seeder.

* Verify Admin Dashboard.

* Verify customer pages.

* Verify cart functionality.

* Verify Local Storage persistence.

* Fix production issues.

* Create annotated Git tag v2.0.0.

* Publish official GitHub Release.

**Deliverable:** Fully deployed OnlineBuy application.

**Completion Criteria:**

* Frontend deployment works.

* Backend deployment works.

* MongoDB connection works.

* Authentication works in production.

* Product APIs work in production.

* Admin Dashboard works in production.

* Cart functionality works in production.

* GitHub Release v2.0.0 is published.

## 4. GitHub Issues Summary

| Issue | Title | 
| ----- | ----- | 
| 2.1 | Backend Project Setup | 
| 2.2 | Backend Deployment on Render | 
| 2.3 | Frontend Registration & Login Pages | 
| 2.4 | Backend User Module | 
| 2.5 | Authentication & Authorization | 
| 2.6 | Product API CRUD Operations | 
| 2.7 | Product Seeder Function | 
| 2.8 | Frontend API Integration | 
| 2.9 | Customer Pages Development | 
| 2.10 | Redux Toolkit & Cart Management | 
| 2.11 | Admin Dashboard Development | 
| 2.12 | Testing & Bug Fixing | 
| 2.13 | Final Deployment & Production Verification | 

## 5. Git Release Strategy

| Milestone | Tag | Release Type | Scope | 
| ----- | ----- | ----- | ----- | 
| Initial Setup | v0.1.0 | Pre-release | React setup and initial deployment | 
| Previous Checkpoint | v0.5.0 | Pre-release | Original frontend checkpoint, if completed | 
| Full-Stack Release | v2.0.0 | Production | Backend, authentication, product management, seeder, customer pages, admin dashboard and deployment | 

## 6. Final Project Deliverables

 1. React + Vite frontend.

 2. Node.js + Express backend.

 3. MongoDB database integration.

 4. Product seeder function.

 5. JWT authentication.

 6. bcryptjs password hashing.

 7. Role-based authorization.

 8. Customer registration and login.

 9. Product REST APIs.

10. Admin Dashboard with product CRUD.

11. Three main customer shopping pages and Cart Page.

12. Redux Toolkit cart management.

13. Local Storage persistence.

14. Responsive application.

15. Frontend and backend Render deployments.

16. GitHub Release v2.0.0.

## 7. Conclusion

OnlineBuy Version 2.0 will be developed through 13 GitHub issues, starting with backend setup and initial Render deployment, followed by frontend authentication pages, backend user management, security, product APIs, seeding, frontend integration, shopping features, Admin Dashboard, testing and final production deployment.
All development must follow the SRS, Brand Kit and API Documentation.