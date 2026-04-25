import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ChevronDown } from 'lucide-react';

const Login = () => {
    const { login, register, applyTheme } = useAuth();
    const [userType, setUserType] = useState('student');
    const [isRegistering, setIsRegistering] = useState(false);
    const [error, setError] = useState('');
    const [themeOpen, setThemeOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        roll: '',
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        dept: ''
    });

    const themes = [
        { name: 'blue', label: 'Blue Ocean', color: 'linear-gradient(135deg, #4f46e5, #06b6d4)' },
        { name: 'green', label: 'Green Forest', color: 'linear-gradient(135deg, #10b981, #84cc16)' },
        { name: 'purple', label: 'Purple Dream', color: 'linear-gradient(135deg, #8b5cf6, #d946ef)' },
        { name: 'orange', label: 'Orange Sunset', color: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
        { name: 'pink', label: 'Pink Blossom', color: 'linear-gradient(135deg, #ec4899, #db2777)' },
        { name: 'cyan', label: 'Cyan Sky', color: 'linear-gradient(135deg, #06b6d4, #0ea5e9)' },
    ];

    const depts = ['MCA', 'IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'MBA', 'MTech'];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isRegistering) {
            if (formData.password !== formData.confirmPassword) {
                setError("Passwords do not match");
                return;
            }
            if (formData.password.length < 6) {
                setError("Password must be at least 6 characters");
                return;
            }

            const res = register(userType, {
                name: formData.name,
                dept: formData.dept,
                password: formData.password,
                roll: userType === 'student' ? formData.roll : undefined,
                username: userType === 'lecturer' ? formData.username : undefined
            });

            if (res.success) {
                alert("Registration successful! Please sign in.");
                setIsRegistering(false);
            } else {
                setError(res.message);
            }
        } else {
            const identifier = userType === 'student' ? formData.roll : formData.username;
            const res = login(userType, identifier, formData.password);
            if (!res.success) {
                setError(res.message);
            }
        }
    };

    const switchMode = (mode) => {
        setUserType(mode);
        setIsRegistering(false);
        setError('');
        setFormData({ roll: '', username: '', password: '', confirmPassword: '', name: '', dept: '' });
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Welcome to MIC Fund Manager</h1>
                <p className="login-subtitle">Sign in to access the fund management system</p>

                <div className="user-type-selector">
                    <div
                        className={`user-type ${userType === 'student' ? 'selected' : ''}`}
                        onClick={() => switchMode('student')}
                    >
                        Student
                    </div>
                    <div
                        className={`user-type ${userType === 'lecturer' ? 'selected' : ''}`}
                        onClick={() => switchMode('lecturer')}
                    >
                        Lecturer
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {isRegistering && (
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="Enter your full name"
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">{userType === 'student' ? 'Roll Number' : 'Username'}</label>
                        <input
                            type="text"
                            name={userType === 'student' ? 'roll' : 'username'}
                            className="form-input"
                            placeholder={userType === 'student' ? 'Enter roll number' : 'Enter username'}
                            required
                            value={userType === 'student' ? formData.roll : formData.username}
                            onChange={handleInputChange}
                        />
                    </div>

                    {isRegistering && (
                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select
                                name="dept"
                                className="form-input"
                                required
                                value={formData.dept}
                                onChange={handleInputChange}
                            >
                                <option value="">Select Department</option>
                                {depts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-input"
                            placeholder={isRegistering ? "Create password" : "Enter password"}
                            required
                            value={formData.password}
                            onChange={handleInputChange}
                        />
                    </div>

                    {isRegistering && (
                        <div className="form-group">
                            <label className="form-label">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className="form-input"
                                placeholder="Confirm password"
                                required
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                            />
                        </div>
                    )}

                    {error && <div className="alert alert-error" style={{ marginBottom: '20px' }}>{error}</div>}

                    <button type="submit" className="btn">{isRegistering ? 'Register' : 'Sign In'}</button>

                    <div className="form-toggle">
                        <p>
                            {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
                            <span className="toggle-link" onClick={() => { setIsRegistering(!isRegistering); setError(''); }}>
                                {isRegistering ? 'Sign In' : 'Register'}
                            </span>
                        </p>
                    </div>
                </form>

                <div className="color-theme-selector">
                    <div className="theme-button" onClick={() => setThemeOpen(!themeOpen)}>
                        <span>Color Theme</span>
                        <ChevronDown size={14} />
                    </div>
                    <div className={`theme-dropdown ${themeOpen ? 'show' : ''}`}>
                        {themes.map((t) => (
                            <div key={t.name} className="theme-option" onClick={() => { applyTheme(t.name); setThemeOpen(false); }}>
                                <div className="theme-color" style={{ background: t.color }}></div>
                                <span>{t.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
