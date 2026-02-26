import React, { useState } from 'react';

// This component receives the handleSubmit function from Dashboard.js
const ExpenseForm = ({ onSubmit }) => {
    const [newExpense, setNewExpense] = useState({
        category: 'Food', // Default category
        cost: '',
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
    });

    const handleFormChange = (e) => {
        setNewExpense({ ...newExpense, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Pass the new expense object up to the parent component (Dashboard)
        onSubmit(newExpense);
        
        // Reset form fields after submission
        setNewExpense({
            category: 'Food',
            cost: '',
            date: new Date().toISOString().split('T')[0],
        });
    };

    return (
        <div className="expense-form-container">
            <h3>Add New Expense</h3>
            <form onSubmit={handleSubmit} className="expense-form">
                <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <input 
                        type="date" 
                        id="date"
                        name="date" 
                        value={newExpense.date} 
                        onChange={handleFormChange} 
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select 
                        id="category"
                        name="category" 
                        value={newExpense.category} 
                        onChange={handleFormChange} 
                        required
                    >
                        <option value="Food">Food</option>
                        <option value="Rent">Rent</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="cost">Cost ($)</label>
                    <input 
                        type="number" 
                        id="cost"
                        name="cost" 
                        placeholder="e.g., 50.00" 
                        value={newExpense.cost} 
                        onChange={handleFormChange} 
                        required 
                        min="0.01" 
                        step="0.01" 
                    />
                </div>
                
                <button type="submit" className="btn btn-primary">Add Expense</button>
            </form>
        </div>
    );
};

export default ExpenseForm;