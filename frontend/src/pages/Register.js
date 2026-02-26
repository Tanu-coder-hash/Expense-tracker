import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });

    const navigate = useNavigate();

    const { username, email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            const { data } = await axios.post(
                '/api/auth/register', // Ensure this matches your backend route
                { username, email, password },
                config
            );
            
            // On successful registration, store the token and redirect to the dashboard
            localStorage.setItem('userToken', data.token);
            navigate('/dashboard');

        } catch (error) {
            console.error('Registration error:', error.response.data.message);
            // Handle error (e.g., show a user-friendly alert)
            alert('Registration failed: ' + (error.response.data.message || 'Server Error'));
        }
    };

    return (
        <div className="form-container">
            <h2>Register</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <input type="text" placeholder="Username" name="username" value={username} onChange={onChange} required />
                </div>
                <div>
                    <input type="email" placeholder="Email Address" name="email" value={email} onChange={onChange} required />
                </div>
                <div>
                    <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;