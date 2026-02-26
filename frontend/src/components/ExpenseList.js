import React from 'react';

// This component receives the list of expenses from Dashboard.js
const ExpenseList = ({ expenses }) => {
    if (expenses.length === 0) {
        return <p>No expenses recorded yet.</p>;
    }

    return (
        <div className="expense-list-container">
            <h3>All Recorded Expenses</h3>
            <ul className="expense-list">
                {expenses.map((expense) => (
                    <li key={expense._id} className="expense-item">
                        <span className="expense-date">
                            {new Date(expense.date).toLocaleDateString()}
                        </span>
                        <span className="expense-category">
                            {expense.category}
                        </span>
                        <span className="expense-cost">
                            ${parseFloat(expense.cost).toFixed(2)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ExpenseList;