import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            const { data } = await axios.post(
                '/api/auth/login', // Your backend login route
                { email, password },
                config
            );
            
            // Success: Store token and user info, then redirect
            localStorage.setItem('userToken', data.token);
            // Optionally store user details if needed:
            // localStorage.setItem('userInfo', JSON.stringify(data));
            
            navigate('/dashboard');

        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Server error. Please try again.';
            setError(errorMessage);
            console.error('Login error:', errorMessage);
        }
    };

    return (
        <div className="auth-container">
            <h2>Sign In</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" value={email} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" value={password} onChange={onChange} required />
                </div>
                <button type="submit" className="btn">Login</button>
            </form>
            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
};

export default Login;