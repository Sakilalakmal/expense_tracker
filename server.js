const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const rateLimiter = require("./middleware/rateLimiter");
const router = require("./routes/transaction");
const { sql } = require("./config/database");

const PORT = process.env.PORT || 8000;

const app = express();

app.use(express.json());
app.use(rateLimiter);

//initialize database

async function initDatabase() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions (
            id SERIAL PRIMARY KEY,
            user_id VARCHAR(255) NOT NULL,
            title VARCHAR(255) NOT NULL,
            amount DECIMAL(10, 2) NOT NULL,
            category VARCHAR(100) NOT NULL,
            created_at DATE NOT NULL DEFAULT CURRENT_DATE )`;

    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1); // status code one to failure , 0 success
  }
}

app.use("/api/transactions", router);

initDatabase()
  .then(() => {
    //start the server
    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  })
  .catch(() => {});
