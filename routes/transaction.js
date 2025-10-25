const express = require("express");
const transactionsControllers = require("../controllers/transactionsController");
const router = express.Router();

router.post("/", transactionsControllers.createTransaction);

router.get("/:userId", transactionsControllers.getAllTransactions);

router.delete("/:id", transactionsControllers.deleteSpecificTransaction);

//get a summary about transactions
router.get(
  "/summary/:userId",
  transactionsControllers.getaSummaryAboutTransactions
);

module.exports = router;
