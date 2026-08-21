const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");

const app = express();

const PORT = 3000;
const SECRET_KEY = "codealpha_secret_key";


// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// SERVE FRONTEND
// ===============================

app.use(express.static(path.join(__dirname, "../frontend")));


// ===============================
// DATABASE
// ===============================

const db = new sqlite3.Database("./database.db", (err) => {

    if (err) {
        console.error("Database connection error:", err.message);
    } else {
        console.log("Connected to SQLite database.");
    }

});


// ===============================
// CREATE DATABASE TABLES
// ===============================

db.serialize(() => {

    // USERS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `);


    // PRODUCTS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            image TEXT
        )
    `);


    // ORDERS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            total REAL NOT NULL,
            order_date DATETIME DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id)
            REFERENCES users(id)
        )
    `);


    // ORDER ITEMS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            price REAL NOT NULL,

            FOREIGN KEY(order_id)
            REFERENCES orders(id),

            FOREIGN KEY(product_id)
            REFERENCES products(id)
        )
    `);


    // ===============================
    // ADD SAMPLE PRODUCTS
    // ===============================

    db.get(
        "SELECT COUNT(*) AS count FROM products",
        (err, row) => {

            if (err) {
                console.error(err.message);
                return;
            }


            // Add products only if database is empty
            if (row.count === 0) {

                const products = [

                    [
                        "Wireless Headphones",
                        "Comfortable wireless headphones with clear sound.",
                        1499,
                        "/images/headphones.jpg"
                    ],

                    [
                        "Smart Watch",
                        "Smart watch with fitness tracking and notifications.",
                        2499,
                        "/images/smartwatch.jpg"
                    ],

                    [
                        "Running Shoes",
                        "Lightweight running shoes for everyday use.",
                        1999,
                        "/images/shoes.jpg"
                    ],

                    [
                        "Backpack",
                        "Stylish backpack suitable for college and travel.",
                        999,
                        "/images/backpack.jpg"
                    ],

                    [
                        "Bluetooth Speaker",
                        "Portable Bluetooth speaker with powerful sound.",
                        1299,
                        "/images/speaker.jpg"
                    ],

                    [
                        "Sunglasses",
                        "Modern sunglasses with UV protection.",
                        799,
                        "/images/sunglasses.jpg"
                    ]

                ];


                const statement = db.prepare(`
                    INSERT INTO products
                    (name, description, price, image)
                    VALUES (?, ?, ?, ?)
                `);


                products.forEach(product => {

                    statement.run(product);

                });


                statement.finalize();

                console.log("Sample products added.");

            }

        }
    );

});


// ===============================
// GET ALL PRODUCTS
// ===============================

app.get("/api/products", (req, res) => {

    db.all(
        "SELECT * FROM products",
        [],
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    error: err.message
                });

            }

            res.json(rows);

        }
    );

});


// ===============================
// GET SINGLE PRODUCT
// ===============================

app.get("/api/products/:id", (req, res) => {

    const id = req.params.id;


    db.get(
        "SELECT * FROM products WHERE id = ?",
        [id],
        (err, row) => {

            if (err) {

                return res.status(500).json({
                    error: err.message
                });

            }


            if (!row) {

                return res.status(404).json({
                    message: "Product not found"
                });

            }


            res.json(row);

        }
    );

});


// ===============================
// REGISTER USER
// ===============================

app.post("/api/register", async (req, res) => {

    const {
        name,
        email,
        password
    } = req.body;


    if (!name || !email || !password) {

        return res.status(400).json({
            message: "All fields are required"
        });

    }


    try {

        const hashedPassword =
            await bcrypt.hash(password, 10);


        db.run(
            `
            INSERT INTO users
            (name, email, password)
            VALUES (?, ?, ?)
            `,
            [
                name,
                email,
                hashedPassword
            ],

            function (err) {

                if (err) {

                    if (err.message.includes("UNIQUE")) {

                        return res.status(400).json({
                            message: "Email already registered"
                        });

                    }


                    return res.status(500).json({
                        message: err.message
                    });

                }


                res.json({
                    message: "Registration successful"
                });

            }
        );

    } catch (error) {

        res.status(500).json({
            message: "Registration failed"
        });

    }

});


// ===============================
// LOGIN USER
// ===============================

app.post("/api/login", (req, res) => {

    const {
        email,
        password
    } = req.body;


    if (!email || !password) {

        return res.status(400).json({
            message: "Email and password are required"
        });

    }


    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],

        async (err, user) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });

            }


            if (!user) {

                return res.status(401).json({
                    message: "Invalid email or password"
                });

            }


            const validPassword =
                await bcrypt.compare(
                    password,
                    user.password
                );


            if (!validPassword) {

                return res.status(401).json({
                    message: "Invalid email or password"
                });

            }


            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email
                },

                SECRET_KEY,

                {
                    expiresIn: "2h"
                }
            );


            res.json({

                message: "Login successful",

                token: token,

                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }

            });

        }
    );

});


// ===============================
// AUTHENTICATION MIDDLEWARE
// ===============================

function authenticateToken(req, res, next) {

    const authHeader =
        req.headers["authorization"];


    const token =
        authHeader &&
        authHeader.split(" ")[1];


    if (!token) {

        return res.status(401).json({
            message: "Access denied. Please login."
        });

    }


    jwt.verify(
        token,
        SECRET_KEY,

        (err, user) => {

            if (err) {

                return res.status(403).json({
                    message: "Invalid or expired token"
                });

            }


            req.user = user;

            next();

        }
    );

}


// ===============================
// PLACE ORDER
// ===============================

app.post(
    "/api/orders",
    authenticateToken,
    (req, res) => {

        const {
            items,
            total
        } = req.body;


        if (!items || items.length === 0) {

            return res.status(400).json({
                message: "Cart is empty"
            });

        }


        db.run(
            `
            INSERT INTO orders
            (user_id, total)
            VALUES (?, ?)
            `,

            [
                req.user.id,
                total
            ],

            function (err) {

                if (err) {

                    return res.status(500).json({
                        message: err.message
                    });

                }


                const orderId = this.lastID;


                const statement =
                    db.prepare(`
                        INSERT INTO order_items
                        (order_id, product_id, quantity, price)
                        VALUES (?, ?, ?, ?)
                    `);


                items.forEach(item => {

                    statement.run(
                        orderId,
                        item.id,
                        item.quantity,
                        item.price
                    );

                });


                statement.finalize();


                res.json({

                    message:
                        "Order placed successfully",

                    orderId:
                        orderId

                });

            }
        );

    }
);


// ===============================
// GET USER ORDERS
// ===============================

app.get(
    "/api/orders",
    authenticateToken,
    (req, res) => {

        db.all(
            `
            SELECT *
            FROM orders
            WHERE user_id = ?
            ORDER BY order_date DESC
            `,

            [req.user.id],

            (err, rows) => {

                if (err) {

                    return res.status(500).json({
                        message: err.message
                    });

                }


                res.json(rows);

            }
        );

    }
);


// ===============================
// START SERVER
// ===============================

app.listen(
    PORT,
    () => {

        console.log(
            `Server running at http://localhost:${PORT}`
        );

    }
);