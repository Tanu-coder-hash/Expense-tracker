const express = require('express');
const router = express.Router();
const { getExpenses, addExpense } = require('../controllers/expenseController');
const { protect } = require('../middleware/authMiddleware');

// The `protect` middleware ensures only logged-in users can hit these routes
router.route('/').get(protect, getExpenses).post(protect, addExpense);

// NOTE: Add routes for :id operations (PUT, DELETE) here

module.exports = router;