const asyncHandler = require('express-async-handler');
const Expense = require('../models/Expense');

// @desc    Get all expenses for the logged-in user
// @route   GET /api/expenses
// @access  Private (Requires JWT protection)
const getExpenses = asyncHandler(async (req, res) => {
    // req.user is set by the protect middleware
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    res.json(expenses);
});

// @desc    Add a new expense
// @route   POST /api/expenses
// @access  Private
const addExpense = asyncHandler(async (req, res) => {
    const { category, cost, date } = req.body;

    if (!category || !cost) {
        res.status(400);
        throw new Error('Please include a category and cost');
    }

    const expense = await Expense.create({
        user: req.user._id, // Assign the expense to the current user
        category,
        cost,
        date: date || Date.now(),
    });

    res.status(201).json(expense);
});

// NOTE: You would add updateExpense and deleteExpense here.

module.exports = { getExpenses, addExpense };