const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expense.controller");

router.post("/", expenseController.addExpense);

module.exports = router;
