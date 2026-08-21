# CodeAlpha E-commerce Store

## 📌 Project Overview

This project is a simple full-stack e-commerce web application developed as part of the CodeAlpha Full Stack Development Internship.

The application allows users to browse products, view product details, add products to a shopping cart, register and log in, place orders, and view their previous orders.

## 🚀 Features

* Product listing
* Product details
* Shopping cart
* Add and remove products from cart
* Increase and decrease product quantity
* User registration
* User login
* Password encryption
* JWT authentication
* Order processing
* Order history
* SQLite database
* Responsive design

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* SQLite

### Authentication

* bcrypt
* JSON Web Token (JWT)

## 📂 Project Structure

```text
CodeAlpha_EcommerceStore/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── database.db
│
├── frontend/
│   ├── index.html
│   ├── product.html
│   ├── cart.html
│   ├── login.html
│   ├── register.html
│   ├── orders.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── products.js
│       ├── product.js
│       ├── cart.js
│       ├── auth.js
│       └── orders.js
│
└── README.md
```

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the backend folder

```bash
cd CodeAlpha_EcommerceStore/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm start
```

### 5. Open the application

Open the following URL in your browser:

```text
http://localhost:3000
```

## 🗄️ Database

The application uses SQLite.

The database is automatically created when the server starts.

The following tables are created:

* `users`
* `products`
* `orders`
* `order_items`

Sample products are automatically inserted when the database is created.

## 🔐 Authentication

Users can create an account using the registration page.

Passwords are encrypted using bcrypt before being stored in the database.

After login, the application uses JWT authentication to authorize protected operations such as placing orders and viewing order history.

## 🛒 Application Flow

```text
Home
  ↓
Products
  ↓
Product Details
  ↓
Add to Cart
  ↓
Cart
  ↓
Login / Register
  ↓
Checkout
  ↓
Order Created
  ↓
My Orders
```

## 🎯 CodeAlpha Internship Task

**Task:** Task 1 - Simple E-commerce Store

The project implements the required features:

* Shopping cart
* Product details
* Order processing
* User registration/login
* Database for products, users and orders

## 👩‍💻 Developed By

CodeAlpha Full Stack Development Intern
