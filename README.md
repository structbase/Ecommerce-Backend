# 🛒 Zenith – Product API (Node.js + Express + Mongoose)

A clean and scalable **RESTful Product API** built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.
This API powers product inventory management for an e-commerce company and supports full CRUD operations plus advanced querying features like filtering, sorting, and pagination.

---

## 🎯 Project Objectives

The goal of this project is to demonstrate mastery of **backend fundamentals** using modern tooling, including:

- Express routing and middleware
- Mongoose schema design with validation
- Full CRUD API implementation
- Advanced querying (filtering, sorting, pagination)
- Environment-based configuration and secure secrets management
- Proper error handling and status codes

This project emphasizes **structure, clarity, and real-world API best practices**.

---

## 🧩 Users Can:

- **Create a new product**
- **View a single product by ID**
- **Update a product by ID**
- **Delete a product by ID**
- **View all products**
- **Filter products by category**
- **Filter products by price range**
- **Sort products by price (ascending/descending)**
- **Paginate results**

---

## 🚀 Live Demo

> ⚠️ This project is backend-only, so no live frontend demo is available.

> 💻 **Repository:** _[GitHub Repo](https://github.com/structbase/Ecommerce-Backend)_

---

## 📌 Features

### ✔ Product CRUD API

**Endpoints:**

| Method | Endpoint            | Description                                          |
| ------ | ------------------- | ---------------------------------------------------- |
| POST   | `/api/products`     | Create a new product                                 |
| GET    | `/api/products/:id` | Get a single product                                 |
| PUT    | `/api/products/:id` | Update a product                                     |
| DELETE | `/api/products/:id` | Delete a product                                     |
| GET    | `/api/products`     | Get all products (with filters, sorting, pagination) |

---

### ✔ Advanced Querying (`GET /api/products`)

Supports query parameters:

| Query      | Description                                 |
| ---------- | ------------------------------------------- |
| `category` | Filter by category                          |
| `minPrice` | Minimum price                               |
| `maxPrice` | Maximum price                               |
| `sortBy`   | Sort by price (`price_asc` or `price_desc`) |
| `page`     | Pagination page number                      |
| `limit`    | Number of results per page                  |

Example:

```
GET /api/products?category=electronics&minPrice=5&maxPrice=500&sortBy=price_desc&page=2&limit=5
```

---

## 🛠️ Built With

- **Node.js**
- **Express**
- **MongoDB Atlas**
- **Mongoose**
- **dotenv**
- **nodemon** (dev)

---

## 🌐 API Endpoints

### ➤ POST `/api/products`

Create a product.

**Request Body Example:**

```json
{
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse",
    "price": 29.99,
    "category": "electronics",
    "tags": ["accessories", "wireless"]
}
```

---

### ➤ GET `/api/products/:id`

Retrieve a product by its MongoDB ObjectId.

---

### ➤ PUT `/api/products/:id`

Update a product.

---

### ➤ DELETE `/api/products/:id`

Delete a product.

---

### ➤ GET `/api/products`

Retrieve products with advanced querying.

---

## 📂 Folder Structure

```
Ecommerce-Backend/
├── README.md
├── .env
├── .gitignore
├── package.json
├── server.js
├── config
│   └── connection.js
├── models
│   └── Product.js
└── routes
    └── productRoutes.js
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/structbase/Ecommerce-Backend
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env` file

Add:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

---

### 4️⃣ Run the server

```bash
npm run dev
```

The API will be available at:

```
http://localhost:3000/api/products
```

---

## 🧠 How It Works

### ➡ Database Connection (`config/connection.js`)

```js
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error(err));
```

---

### ➡ Mongoose Schema (`models/Product.js`)

```js
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    inStock: { type: Boolean, default: true },
    tags: [String],
    createdAt: { type: Date, default: Date.now },
});
```

---

### ➡ API Routing (`routes/productRoutes.js`)

Routes are defined using `express.Router()` and all CRUD logic is handled directly in the route file (as required for the SBA).

---

## 📣 Acknowledgements

- [**Express Documentation** – Routing, middleware, and server setup](https://expressjs.com/)
- [**Mongoose Documentation** – Schema design, validation, and querying](https://mongoosejs.com/)
- [**MongoDB Manual** – CRUD operations and data modeling](https://www.mongodb.com/docs/manual/)
- [**Node.js Documentation** – HTTP server, error handling, and async patterns](https://nodejs.org/en/docs/)
- [**Postman Documentation** – API testing and request workflows (also applies to Insomnia)](https://learning.postman.com/docs/getting-started/introduction/)
- [**MDN Web Docs** – JSON, HTTP methods, and REST fundamentals](https://developer.mozilla.org/)

---

## 📝 Reflection

This SBA was a great exercise in building a production-like API with real-world features such as:

- Proper validation and error handling
- Structured and modular project layout
- Advanced querying for scalable data retrieval
- Clear and correct HTTP status codes

The most challenging part was implementing the advanced querying logic while keeping the code clean and readable. Building the query dynamically and ensuring correct pagination took the most attention, but the final result is a solid and scalable API foundation.

---

## ✍️ Author

Developed by **Abenezer**

> Junior Developer

---
