const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // Links this expense to a specific User document
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
    },
    cost: {
        type: Number,
        required: [true, 'Please add a cost amount'],
    },
    date: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
});

module.exports = mongoose.model('Expense', ExpenseSchema);