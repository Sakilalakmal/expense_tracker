const express = require("express");
const { sql } = require("../config/database");

const transactionsControllers = {
  createTransaction: async (req, res) => {
    //title , amount , category , user_id
    try {
      const { title, amount, category, user_id } = req.body;

      if (!title || amount === undefined || !category || !user_id) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const transaction =
        await sql`INSERT INTO transactions (title, amount, category, user_id) 
              VALUES (${title}, ${amount}, ${category}, ${user_id})
              RETURNING *`;

      res.status(201).json(transaction[0]);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },

  getAllTransactions: async (req, res) => {
    try {
      const { userId } = req.params;

      const transactions =
        await sql`SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC`;
      res.status(200).json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },

  deleteSpecificTransaction: async (req, res) => {
    try {
      const { id } = req.params;

      const result =
        await sql`DELETE FROM transactions WHERE id = ${id} RETURNING *`;
      if (result.length === 0) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      res.status(200).json({ message: "Transaction deleted successfully" });
    } catch (error) {
      console.error("Error deleting transaction:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },

  getaSummaryAboutTransactions: async (req, res) => {
    try {
      const { userId } = req.params;

      const balanceResult = await sql`SELECT COALESCE(SUM(amount), 0) AS balance
                                    FROM transactions
                                    WHERE user_id = ${userId}`;
      const incomeResult = await sql`SELECT COALESCE(SUM(amount), 0) AS income
                                   FROM transactions
                                   WHERE user_id = ${userId} AND amount > 0`;
      const expenseResult = await sql`SELECT COALESCE(SUM(amount), 0) AS expense
                                    FROM transactions
                                    WHERE user_id = ${userId} AND amount < 0`;

      res.status(200).json({
        balance: parseFloat(balanceResult[0].balance),
        income: parseFloat(incomeResult[0].income),
        expense: parseFloat(expenseResult[0].expense),
      });
    } catch (error) {
      console.error("Error fetching transaction summary:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },
};

module.exports = transactionsControllers;
