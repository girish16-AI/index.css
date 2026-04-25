import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, User } from 'lucide-react';

const Header = ({ toggleMobileMenu }) => {
    const { currentUser, logout, theme, applyTheme } = useAuth();
    const [themeOpen, setThemeOpen] = useState(false);

    // Theme options matching CSS classes
    const themes = [
        { name: 'mic', label: 'MIC Official', color: 'linear-gradient(135deg, #1c2f6b, #e31e24)' },
        { name: 'blue', label: 'Blue Ocean', color: 'linear-gradient(135deg, #4f46e5, #06b6d4)' },
        { name: 'green', label: 'Green Forest', color: 'linear-gradient(135deg, #10b981, #84cc16)' },
        { name: 'purple', label: 'Purple Dream', color: 'linear-gradient(135deg, #8b5cf6, #d946ef)' },
        { name: 'orange', label: 'Orange Sunset', color: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
        { name: 'pink', label: 'Pink Blossom', color: 'linear-gradient(135deg, #ec4899, #db2777)' },
        { name: 'cyan', label: 'Cyan Sky', color: 'linear-gradient(135deg, #06b6d4, #0ea5e9)' },
    ];

    return (
        <header>
            <div className="brand">
                <div className="logo" style={{ padding: '2px', background: '#fff', width: 'auto' }}>
                    <img src="/mic-logo-wide.png" alt="MIC Logo" style={{ height: '100%', width: 'auto', objectFit: 'contain', borderRadius: '4px' }} />
                </div>
                <div>
                    <div className="title">MIC Fund Manager</div>
                    <div className="marquee">
                        <div className="text">DVR AND DR HS MIC COLLEGE OF TECHNOLOGY — Kanchikacherla • NTR District • Andhra Pradesh</div>
                    </div>
                </div>
            </div>

            <nav>
                <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink>
                <NavLink to="/transactions" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Transactions</NavLink>
                <NavLink to="/add" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Add Funds</NavLink>
                <NavLink to="/reports" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Reports</NavLink>
                {currentUser?.type === 'lecturer' && (
                    <NavLink to="/students" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Students</NavLink>
                )}
                <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>

                <div className="nav-right">
                    <div className="user-info">
                        <div className="user-avatar" id="userAvatar">
                            {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span id="userName">{currentUser?.name || 'User'}</span>
                    </div>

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

                    <button className="btn btn-ghost" onClick={logout} style={{ padding: '8px 16px', minWidth: 'auto' }}>Logout</button>
                </div>
            </nav>

            <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                <Menu />
            </button>
        </header>
    );
};

export default Header;
