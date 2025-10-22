# Backend Development Plan: wise-otter-bob

### 1️⃣ Executive Summary
- This document outlines the plan to build a FastAPI backend for the "wise-otter-bob" expense tracking application.
- The backend will support all features visible in the frontend, including expense and category management, monthly summaries, and user authentication.
- **Constraints:** The project will use Python 3.13, FastAPI, MongoDB Atlas with Motor, and Pydantic v2. Development will follow a single-branch (`main`) Git workflow. No Docker will be used. Testing will be performed manually through the frontend after every task.
- The development is broken down into dynamic sprints (S0...Sn) to cover all required features.

---

### 2️⃣ In-Scope & Success Criteria
- **In-Scope Features:**
  - User Authentication (Signup, Login, Logout)
  - Expense Management (CRUD)
  - Category Management (CRUD)
  - Monthly Expense Summary Chart Data Retrieval
- **Success Criteria:**
  - All frontend features are fully functional end-to-end, powered by the backend.
  - All task-level manual tests pass via UI interactions.
  - Each sprint's code is committed and pushed to the `main` branch after successful verification.

---

### 3️⃣ API Design
- **Base Path:** `/api/v1`
- **Error Envelope:** `{ "error": "message" }`

#### Auth Endpoints
- **`POST /api/v1/auth/signup`**
  - **Purpose:** Register a new user.
  - **Request:** `{ "email": "user@example.com", "password": "strongpassword" }`
  - **Response:** `{ "user_id": "...", "email": "..." }`
  - **Validation:** Email must be valid and unique. Password must be strong.
- **`POST /api/v1/auth/login`**
  - **Purpose:** Log in a user and issue a JWT.
  - **Request:** `{ "email": "user@example.com", "password": "strongpassword" }`
  - **Response:** `{ "access_token": "jwt_token", "token_type": "bearer" }`
- **`POST /api/v1/auth/logout`**
  - **Purpose:** Invalidate user session (conceptual, as JWT is client-side).
  - **Response:** `{ "message": "Logged out successfully" }`
- **`GET /api/v1/auth/me`**
  - **Purpose:** Get the current authenticated user's details.
  - **Response:** `{ "user_id": "...", "email": "..." }`

#### Category Endpoints
- **`GET /api/v1/categories`**
  - **Purpose:** Get all categories for the authenticated user.
  - **Response:** `[{ "category_id": "...", "name": "..." }]`
- **`POST /api/v1/categories`**
  - **Purpose:** Create a new category.
  - **Request:** `{ "name": "Groceries" }`
  - **Response:** `{ "category_id": "...", "name": "Groceries" }`
- **`PUT /api/v1/categories/{category_id}`**
  - **Purpose:** Update a category's name.
  - **Request:** `{ "name": "Food" }`
  - **Response:** `{ "category_id": "...", "name": "Food" }`
- **`DELETE /api/v1/categories/{category_id}`**
  - **Purpose:** Delete a category.
  - **Response:** `204 No Content`

#### Expense Endpoints
- **`GET /api/v1/expenses`**
  - **Purpose:** Get all expenses for the authenticated user.
  - **Response:** `[{ "expense_id": "...", "amount": 12.50, "date": "iso_string", "description": "...", "category_id": "..." }]`
- **`POST /api/v1/expenses`**
  - **Purpose:** Create a new expense.
  - **Request:** `{ "amount": 12.50, "date": "iso_string", "description": "...", "category_id": "..." }`
  - **Response:** `{ "expense_id": "...", "amount": 12.50, ... }`
- **`PUT /api/v1/expenses/{expense_id}`**
  - **Purpose:** Update an existing expense.
  - **Request:** `{ "amount": 15.00, "date": "iso_string", ... }`
  - **Response:** `{ "expense_id": "...", "amount": 15.00, ... }`
- **`DELETE /api/v1/expenses/{expense_id}`**
  - **Purpose:** Delete an expense.
  - **Response:** `204 No Content`

---

### 4️⃣ Data Model (MongoDB Atlas)
- **`users` collection**
  - `_id`: ObjectId (PK)
  - `email`: String (required, unique)
  - `password_hash`: String (required)
  - `created_date`: DateTime
  - `last_modified_date`: DateTime
  - **Example:** `{ "_id": ObjectId("..."), "email": "alex@example.com", "password_hash": "...", ... }`
- **`categories` collection**
  - `_id`: ObjectId (PK)
  - `user_id`: ObjectId (ref to users)
  - `name`: String (required, unique per user)
  - `created_date`: DateTime
  - `last_modified_date`: DateTime
  - **Example:** `{ "_id": ObjectId("..."), "user_id": ObjectId("..."), "name": "Groceries", ... }`
- **`expenses` collection**
  - `_id`: ObjectId (PK)
  - `user_id`: ObjectId (ref to users)
  - `category_id`: ObjectId (ref to categories)
  - `amount`: Number (required)
  - `date`: DateTime (required)
  - `description`: String (optional)
  - `created_date`: DateTime
  - `last_modified_date`: DateTime
  - **Example:** `{ "_id": ObjectId("..."), "user_id": ObjectId("..."), "category_id": ObjectId("..."), "amount": 25.50, ... }`

---

### 5️⃣ Frontend Audit & Feature Map
- **`/expenses` (ExpensesPage.tsx)**
  - **Purpose:** CRUD operations for expenses.
  - **Endpoints:** `GET /expenses`, `POST /expenses`, `PUT /expenses/{id}`, `DELETE /expenses/{id}`, `GET /categories` (for dropdown).
  - **Models:** `Expense`, `Category`.
- **`/categories` (CategoriesPage.tsx)**
  - **Purpose:** CRUD operations for categories.
  - **Endpoints:** `GET /categories`, `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}`.
  - **Models:** `Category`.
- **`/monthly-summary` (MonthlySummaryPage.tsx)**
  - **Purpose:** Display monthly spending chart.
  - **Endpoints:** `GET /expenses`, `GET /categories`. Data is aggregated on the client.
  - **Models:** `Expense`, `Category`.

---

### 6️⃣ Configuration & ENV Vars
- `APP_ENV`: `development` or `production`
- `PORT`: `8000`
- `MONGODB_URI`: MongoDB Atlas connection string.
- `JWT_SECRET`: Secret key for signing JWTs.
- `JWT_EXPIRES_IN`: `3600` (in seconds, e.g., 1 hour)
- `CORS_ORIGINS`: Frontend URL (e.g., `http://localhost:5173`)

---

### 7️⃣ Testing Strategy (Manual via Frontend)
- All backend functionality will be validated by interacting with the connected frontend UI.
- Every task includes a specific **Manual Test Step** and a **User Test Prompt**.
- After all tasks in a sprint are tested and pass, the code will be committed and pushed to the `main` branch.
- If any test fails, the issue must be fixed and re-tested before pushing.

---

### 8️⃣ Dynamic Sprint Plan & Backlog

---

### S0 – Environment Setup & Frontend Connection

- **Objectives:**
  - Create a basic FastAPI application skeleton with `/api/v1` base path and a `/healthz` endpoint.
  - Establish a connection to MongoDB Atlas using the `MONGODB_URI` env var.
  - Implement the `/healthz` endpoint to perform a database ping and return a JSON status.
  - Configure CORS to allow requests from the frontend application.
  - Replace all dummy API URLs in the frontend with the real backend URLs.
  - Initialize a Git repository at the project root, set the default branch to `main`, and create an initial commit.
  - Create a single `.gitignore` file at the root to ignore common Python and environment files (`__pycache__`, `.env`, `*.pyc`).
- **Definition of Done:**
  - The backend server runs locally and successfully connects to the MongoDB Atlas instance.
  - The `/api/v1/healthz` endpoint returns a `200 OK` response with a successful DB connection status.
  - The frontend application successfully fetches data from the backend (e.g., an empty list of expenses).
  - The project is a Git repository with an initial commit on the `main` branch.
- **Tasks:**
  - **Task 1: Setup FastAPI Project**
    - **Manual Test Step:** Run the backend server. Access `http://localhost:8000/api/v1/healthz` in a browser.
    - **Expected Result:** See a JSON response like `{ "status": "ok", "db_connection": "successful" }`.
    - **User Test Prompt:** "Start the backend server and visit the `/api/v1/healthz` URL. Confirm you see a success message."
  - **Task 2: Connect Frontend to Backend**
    - **Manual Test Step:** Update API URLs in the frontend. Run both frontend and backend. Open the "Expenses" page.
    - **Expected Result:** The page loads without errors, and the network tab shows successful requests to the backend (even if they return empty arrays).
    - **User Test Prompt:** "Run both frontend and backend. Open the app and check if the expenses page loads correctly without any data."
- **Post-sprint:**
  - Commit and push to `main`.

---

### S1 – Basic Auth (Signup / Login / Logout)

- **Objectives:**
  - Implement JWT-based user authentication.
  - Create endpoints for user signup, login, and logout.
  - Secure all category and expense endpoints, requiring a valid JWT.
  - Update the frontend to handle the auth flow (signup/login forms, storing token, adding token to requests).
- **User Stories:**
  - As a user, I want to sign up for an account so I can save my expenses.
  - As a user, I want to log in to access my personal expense data.
  - As a user, I want to log out to secure my account.
- **Definition of Done:**
  - The full authentication flow works end-to-end in the frontend.
  - Unauthenticated users cannot access data-related endpoints.
- **Tasks:**
  - **Task 1: Implement User Model and Signup**
    - **Manual Test Step:** Use a tool like Postman or curl to send a `POST` request to `/api/v1/auth/signup` with an email and password.
    - **Expected Result:** A new user is created in the `users` collection with a hashed password.
    - **User Test Prompt:** "Use an API tool to create a new user via the signup endpoint. Check your MongoDB database to confirm the user was added."
  - **Task 2: Implement Login and JWT Generation**
    - **Manual Test Step:** Send a `POST` request to `/api/v1/auth/login` with valid credentials.
    - **Expected Result:** Receive a JWT access token in the response.
    - **User Test Prompt:** "Log in via the API using the credentials from the previous step. Confirm you receive an access token."
  - **Task 3: Secure Endpoints**
    - **Manual Test Step:** Attempt to access `GET /api/v1/expenses` without an `Authorization` header.
    - **Expected Result:** Receive a `401 Unauthorized` error.
    - **User Test Prompt:** "Try to fetch expenses via the API without a token. Verify that you get an unauthorized error."
- **Post-sprint:**
  - Commit and push to `main`.

---

### S2 – Category Management (CRUD)

- **Objectives:**
  - Implement all CRUD endpoints for managing categories.
  - Ensure all category operations are tied to the authenticated user.
  - Connect the "Categories" page in the frontend to these new endpoints.
- **User Stories:**
  - As a user, I want to create custom categories to organize my expenses.
  - As a user, I want to view, edit, and delete my categories.
- **Definition of Done:**
  - A logged-in user can create, view, update, and delete their own categories through the frontend UI.
- **Tasks:**
  - **Task 1: Create & List Categories**
    - **Manual Test Step:** On the "Categories" page, create a new category (e.g., "Transport").
    - **Expected Result:** The new category appears in the list of existing categories.
    - **User Test Prompt:** "Log in, go to the Categories page, and create a new category. Confirm it appears in the list."
  - **Task 2: Update Category**
    - **Manual Test Step:** Edit the "Transport" category and rename it to "Transportation".
    - **Expected Result:** The category's name is updated in the list.
    - **User Test Prompt:** "Edit the category you just created. Confirm the name changes in the UI."
  - **Task 3: Delete Category**
    - **Manual Test Step:** Delete the "Transportation" category.
    - **Expected Result:** The category is removed from the list.
    - **User Test Prompt:** "Delete the category. Verify it is removed from the list."
- **Post-sprint:**
  - Commit and push to `main`.

---

### S3 – Expense Management (CRUD) & Summary View

- **Objectives:**
  - Implement all CRUD endpoints for managing expenses.
  - Ensure expenses are linked to the user and a category.
  - Connect the "Expenses" and "Monthly Summary" pages to the backend.
- **User Stories:**
  - As a user, I want to add, view, edit, and delete my expenses.
  - As a user, I want to see a monthly summary of my spending by category.
- **Definition of Done:**
  - A logged-in user can fully manage their expenses through the UI.
  - The monthly summary chart accurately reflects the user's expense data for the selected month.
- **Tasks:**
  - **Task 1: Create & List Expenses**
    - **Manual Test Step:** On the "Expenses" page, add a new expense, assigning it to a category.
    - **Expected Result:** The new expense appears in the "Recent Expenses" table.
    - **User Test Prompt:** "Add a new expense. Confirm it shows up in the list with the correct details."
  - **Task 2: Update Expense**
    - **Manual Test Step:** Edit the expense you just created (e.g., change the amount).
    - **Expected Result:** The expense details are updated in the table.
    - **User Test Prompt:** "Edit the expense you just added. Verify the changes are reflected in the list."
  - **Task 3: Delete Expense**
    - **Manual Test Step:** Delete the expense.
    - **Expected Result:** The expense is removed from the table.
    - **User Test Prompt:** "Delete the expense. Confirm it disappears from the list."
  - **Task 4: Verify Monthly Summary**
    - **Manual Test Step:** Add several expenses across different categories. Navigate to the "Monthly Summary" page.
    - **Expected Result:** The chart displays the correct total spending and breakdown by category for the current month.
    - **User Test Prompt:** "Add a few expenses. Go to the Monthly Summary page and confirm the chart accurately represents your spending."
- **Post-sprint:**
  - Commit and push to `main`.