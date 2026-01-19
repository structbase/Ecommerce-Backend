require("dotenv").config();
const express = require("express");
const connectDB = require("./config/connection");

const app = express();
const PORT = process.env.PORT || 3001;

// Connection go MongoDB
connectDB();

// Middleware
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
