import React, { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

const Dashboard = () => {
    const navigate = useNavigate();
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const userToken = localStorage.getItem('userToken');
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentMonthName = today.toLocaleString('default', { month: 'long' });

    // Memoized Axios configuration with JWT
    const config = useMemo(() => ({
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
        },
    }), [userToken]);

    // Function to fetch expenses from the backend
    const fetchExpenses = useCallback(async () => {
        if (!userToken) {
            navigate('/login');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const { data } = await axios.get('/api/expenses', config);
            // Ensure expenses are numbers and sorted by date
            const formattedData = data.map(expense => ({
                ...expense,
                cost: parseFloat(expense.cost),
            }));
            setExpenses(formattedData);
        } catch (err) {
            console.error('Error fetching expenses:', err);
            const errorMessage = err.response?.data?.message || 'Failed to connect to API.';
            setError(errorMessage);
            
            // If the token is invalid (401), redirect to login
            if (err.response && err.response.status === 401) {
                localStorage.removeItem('userToken');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [userToken, navigate, config]);

    useEffect(() => {
        fetchExpenses();
    }, [fetchExpenses]);


    // CALCULATE MONTHLY SPEND (using Memo for performance)
    const monthlySpend = useMemo(() => {
        let total = 0;
        expenses.forEach(expense => {
            const expenseDate = new Date(expense.date);
            // Check if the expense falls within the current month and year
            if (expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear) {
                total += expense.cost;
            }
        });
        return total.toFixed(2);
    }, [expenses, currentMonth, currentYear]);


    // Handler for ExpenseForm submission
    const handleAddExpenseSubmit = async (expenseData) => {
        try {
            // Send new expense data to the backend
            await axios.post('/api/expenses', expenseData, config);
            
            // Re-fetch the list to update the state and the dashboard view
            fetchExpenses(); 
        } catch (err) {
            console.error('Error adding expense:', err.response?.data?.message);
            alert('Failed to add expense. Check console for details.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        navigate('/login');
    };

    if (loading) return <div className="loading-state"><h2>Loading Expenses...</h2></div>;
    
    return (
        <div className="dashboard-container">
            {/* Using the Header component */}
            <Header title="Expense Dashboard" showLogout={true} onLogout={handleLogout} />

            {error && <p className="error-message">{error}</p>}

            {/* MONTHLY SUMMARY */}
            <div className="summary-box">
                <h2>{currentMonthName} Spend:</h2>
                <p className="monthly-total">
                    ${monthlySpend}
                </p>
                <p className="year-display">
                    ({currentYear})
                </p>
            </div>

            {/* Using the ExpenseForm component */}
            <ExpenseForm onSubmit={handleAddExpenseSubmit} />

            <hr/>

            {/* Using the ExpenseList component */}
            <ExpenseList expenses={expenses} />
            
        </div>
    );
};

export default Dashboard;