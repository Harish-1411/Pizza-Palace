# 🍕 Pizza Palace — MERN Stack Online Food Ordering Platform

> **Student Developer Edition** · Production-grade full-stack web application built with React, Node.js, Express, MongoDB, and JWT.

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Tech Stack](#-tech-stack)
3. [Features](#-features)
4. [Project Structure](#-project-structure)
5. [Prerequisites](#-prerequisites)
6. [Installation & Setup](#-installation--setup)
7. [Environment Variables](#-environment-variables)
8. [Running the Application](#-running-the-application)
9. [API Endpoints](#-api-endpoints)
10. [Database Seeding](#-database-seeding)
11. [Deployment](#-deployment)
12. [Pages & Routes](#-pages--routes)
13. [Authentication Flow](#-authentication-flow)

---

## 🚀 Project Overview

Pizza Palace is a production-style, end-to-end MERN stack web application simulating a real-world online pizza restaurant. It features:

- **JWT-secured REST API** with role-based access control
- **React SPA** with Context API for global state
- **MongoDB Atlas** with Mongoose schemas and indexes
- **Admin dashboard** with full pizza CRUD and order management
- **Fully responsive** mobile-first UI with Tailwind CSS
- **Framer Motion** animations and toast notifications

---

## 🛠 Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Frontend    | React 18 · Tailwind CSS · React Router v6 · Framer Motion |
| Backend     | Node.js · Express.js · MVC Architecture |
| Database    | MongoDB Atlas · Mongoose ODM            |
| Auth        | JWT (HS256, 24h expiry) · bcryptjs (saltRounds: 12) |
| HTTP Client | Axios with interceptors                 |
| Deployment  | Vercel (FE) · Render (BE) · MongoDB Atlas (DB) |

---

## ✨ Features

### Customer
- ✅ Register & Login with JWT authentication
- ✅ Browse pizza catalogue with category filter & search
- ✅ Pizza detail page with quantity selector
- ✅ Cart — add, update quantity, remove, real-time total
- ✅ Cart persistence across page reloads (localStorage)
- ✅ Checkout with delivery address form
- ✅ Order history with live status tracking
- ✅ Cancel pending orders

### Admin
- ✅ Admin dashboard with stats (revenue, order counts)
- ✅ Pizza CRUD — create, edit, delete, toggle availability
- ✅ Order management — view all orders, update status
- ✅ Paginated orders with status filtering
- ✅ Expandable order rows with full details

### System
- ✅ Role-based route protection (ProtectedRoute + AdminRoute)
- ✅ Centralized error handling with structured JSON
- ✅ Input validation (express-validator + frontend)
- ✅ CORS whitelist, Helmet.js security headers
- ✅ Loading skeletons and empty states

---

## 📁 Project Structure

```
pizza-palace/
├── backend/
│   ├── config/
│   │   └── seeder.js           # DB seeder (sample data)
│   ├── controllers/
│   │   ├── authController.js   # Register, login, profile
│   │   ├── pizzaController.js  # CRUD for pizzas
│   │   └── orderController.js  # Place, track, update orders
│   ├── middleware/
│   │   ├── auth.js             # verifyToken + isAdmin guards
│   │   └── errorHandler.js     # Centralized error formatting
│   ├── models/
│   │   ├── User.js             # Schema: name, email, password, role
│   │   ├── Pizza.js            # Schema: name, price, category, etc.
│   │   └── Order.js            # Schema: customer, items, status
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   ├── pizzaRoutes.js      # /api/pizzas/*
│   │   └── orderRoutes.js      # /api/orders/*
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── LoadingSpinner.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── OrderStatusBadge.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   └── Skeletons.jsx
│   │   │   └── customer/
│   │   │       └── PizzaCard.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx  # Global auth state + JWT
│   │   │   └── CartContext.jsx  # Cart state + localStorage
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── AdminOrders.jsx
│   │   │   │   └── AdminPizzas.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── MenuPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── OrdersPage.jsx
│   │   │   └── PizzaDetailPage.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios instance + all API calls
│   │   ├── App.jsx             # Routes configuration
│   │   ├── index.css           # Tailwind + global styles
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── tailwind.config.js
│
├── .gitignore
└── README.md
```

---

## 📦 Prerequisites

Make sure you have the following installed:

- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- **npm** v9+ (comes with Node.js)
- **MongoDB Atlas** account — [mongodb.com/atlas](https://www.mongodb.com/atlas)
- **Git** — [git-scm.com](https://git-scm.com)

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/pizza-palace.git
cd pizza-palace
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret (see below)
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
# Edit .env — set REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🔐 Environment Variables

### Backend — `backend/.env`

```env
PORT=5000
NODE_ENV=development

# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/pizzapalace?retryWrites=true&w=majority

# JWT Secret — generate with: node -e "require('crypto').randomBytes(64).toString('hex')"
JWT_SECRET=your_64_character_random_secret_here
JWT_EXPIRES_IN=24h

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

### Frontend — `frontend/.env`

```env
REACT_APP_API_URL=http://localhost:5000/api
```

> **⚠️ Security:** Never commit `.env` files. They are listed in `.gitignore`.

---

## ▶️ Running the Application

### Development Mode (two terminals)

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev       # nodemon auto-restarts on changes
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start         # React dev server on http://localhost:3000
```

### Production Mode

```bash
# Backend
cd backend
npm start

# Frontend (build for Vercel)
cd frontend
npm run build
```

---

## 🌱 Database Seeding

Seed the database with sample admin user and 8 pizzas:

```bash
cd backend
node config/seeder.js
```

This creates:

| Role     | Email                         | Password       |
|----------|-------------------------------|----------------|
| Admin    | admin@pizzapalace.com         | admin123456    |
| Customer | customer@test.com             | customer123    |

---

## 📡 API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint              | Auth    | Description                        |
|--------|-----------------------|---------|------------------------------------|
| POST   | `/auth/register`      | Public  | Register new customer account      |
| POST   | `/auth/login`         | Public  | Login, receive JWT token           |
| GET    | `/auth/profile`       | JWT     | Get current user profile           |
| PUT    | `/auth/profile`       | JWT     | Update name or password            |

### Pizza Catalogue

| Method | Endpoint              | Auth    | Description                        |
|--------|-----------------------|---------|------------------------------------|
| GET    | `/pizzas`             | Public  | Get all available pizzas (`?category=Veg&search=margh`) |
| GET    | `/pizzas/:id`         | Public  | Get single pizza by ID             |
| POST   | `/pizzas`             | Admin   | Create new pizza                   |
| PUT    | `/pizzas/:id`         | Admin   | Update pizza or toggle availability|
| DELETE | `/pizzas/:id`         | Admin   | Delete pizza                       |

### Orders

| Method | Endpoint                  | Auth    | Description                      |
|--------|---------------------------|---------|----------------------------------|
| POST   | `/orders`                 | JWT     | Place new order                  |
| GET    | `/orders/my`              | JWT     | Customer's own order history     |
| GET    | `/orders`                 | Admin   | All orders (`?status=Pending&page=1`) |
| GET    | `/orders/stats`           | Admin   | Dashboard statistics             |
| PUT    | `/orders/:id/status`      | Admin   | Update order status              |
| DELETE | `/orders/:id`             | JWT     | Cancel a Pending order           |

### Error Response Format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Valid email is required" }
  ]
}
```

---

## 🗺 Pages & Routes

| Route              | Access    | Page                     |
|--------------------|-----------|--------------------------|
| `/`                | Public    | Home — hero + featured pizzas |
| `/menu`            | Public    | Pizza catalogue with filters |
| `/pizza/:id`       | Public    | Pizza detail + add to cart |
| `/auth`            | Guest     | Login / Register tabs    |
| `/cart`            | Customer  | Shopping cart            |
| `/checkout`        | Customer  | Delivery address + order placement |
| `/orders`          | Customer  | Order history + status   |
| `/admin`           | Admin     | Dashboard with stats     |
| `/admin/pizzas`    | Admin     | Pizza CRUD table + modal |
| `/admin/orders`    | Admin     | All orders + status management |

---

## 🔒 Authentication Flow

```
1. User submits credentials → POST /api/auth/login
2. Server validates → bcrypt.compare(password, hash)
3. Server signs JWT → { id, email, role }, expiresIn: 24h
4. Client stores token → localStorage('pp_token')
5. Axios interceptor → attaches Authorization: Bearer <token>
6. verifyToken middleware → jwt.verify() on protected routes
7. isAdmin middleware → checks req.user.role === 'admin'
8. 401 response → client clears token, redirects to /auth
```

---

## 🚀 Deployment

### Frontend → Vercel

```bash
# Install Vercel CLI
npm i -g vercel

cd frontend
npm run build
vercel --prod
```

Set environment variable in Vercel dashboard:
- `REACT_APP_API_URL` = `https://your-backend.onrender.com/api`

### Backend → Render

1. Push code to GitHub
2. Create new **Web Service** on [render.com](https://render.com)
3. Connect your GitHub repo, set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables in Render dashboard (from `.env`)

### Database → MongoDB Atlas

1. Create free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create database user with read/write permissions
3. Add `0.0.0.0/0` to IP whitelist (or specific Render IP)
4. Copy connection string → paste into `MONGO_URI` env var

---

## 🧪 Testing

```bash
# Backend unit + integration tests
cd backend
npm test

# Frontend component tests
cd frontend
npm test
```

---

## 📈 Future Enhancements (Roadmap)

- [ ] **Phase 2:** Razorpay/Stripe payment gateway
- [ ] **Phase 2:** Google OAuth (Passport.js)
- [ ] **Phase 2:** Email/SMS OTP verification
- [ ] **Phase 3:** Real-time GPS tracking (Socket.IO)
- [ ] **Phase 3:** AI pizza recommendations (ML model)
- [ ] **Phase 3:** Customer loyalty points system
- [ ] **Phase 4:** React Native mobile apps

---

## 👨‍💻 Developer Reference

```
Stack:      React · Tailwind CSS · Node.js · Express.js · MongoDB · JWT
Backend:    npm run dev (port 5000)
Frontend:   npm start (port 3000)
DB:         MongoDB Atlas (set MONGO_URI in backend/.env)
API URL:    http://localhost:5000/api
Auth:       Authorization: Bearer <token>
Admin:      admin@pizzapalace.com / admin123456
```

---

*Pizza Palace — MERN Stack Student Developer Edition · Built with ❤️ and 🍕*
