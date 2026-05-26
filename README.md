# AuthApp Backend

## Overview

AuthApp Backend is a RESTful authentication system built using Node.js, Express, and MongoDB. It provides secure user authentication with role-based authorization using JSON Web Tokens (JWT).

The application supports user registration, login, and protected routes based on roles such as Admin and Student.

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt
* cookie-parser
* dotenv

---

## Features

* User Signup with encrypted passwords
* User Login with JWT authentication
* Role-based authorization (Admin, Student, Visitor)
* Protected routes using middleware
* Token stored in HTTP-only cookies
* Scalable and modular folder structure

---

## Project Structure

```
AUTHAPP_BACKEND/
│── config/
│   └── database.js
│── controllers/
│   └── Auth.js
│── middlewares/
│   └── auth.js
│── models/
│   └── User.js
│── routes/
│   └── user.js
│── .env
│── index.js
│── package.json
```

---

## Installation

1. Clone the repository:

```
git clone https://github.com/Arshnoor07/AuthApp-Backend.git
```

2. Navigate to the project directory:

```
cd AuthApp-Backend
```

3. Install dependencies:

```
npm install
```

4. Create a `.env` file:

```
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Run the server:

```
npm run dev
```

---

## API Endpoints

### Public Routes

#### Signup

```
POST /api/v1/signup
```

#### Login

```
POST /api/v1/login
```

---

### Protected Routes

#### Test Route

```
GET /api/v1/test
```

#### Student Route

```
GET /api/v1/student
```

#### Admin Route

```
GET /api/v1/admin
```

---

## Authentication Flow

* Passwords are hashed using bcrypt before storing in the database
* On login, JWT token is generated and sent via cookies
* Middleware verifies token for protected routes
* Role-based middleware restricts access to specific endpoints

---

## Key Implementation Details

* Database connection handled in `config/database.js`
* Authentication logic implemented in `controllers/Auth.js`
* Middleware for authorization in `middlewares/auth.js`
* User schema defined using Mongoose

---

## Screenshots

| Feature         | Preview                              |
| --------------- | ------------------------------------ |
| Signup API      | ![](screenshots/signup.png)          |
| Login API       | ![](screenshots/login.png)           |
| Protected Route | ![](screenshots/protected-route.png) |

---

## Future Improvements

* Refresh tokens implementation
* Email verification
* Password reset functionality
* Rate limiting and security enhancements

---

## Author

Arshnoor Singh
