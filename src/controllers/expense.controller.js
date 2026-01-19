const expenseService = require("../services/expense.service");

exports.addExpense = async (req, res) => {
  try {
    const expense = await expenseService.addExpense(req.body);
    res.status(201).json(expense);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
