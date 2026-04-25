import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Sidebar = ({ isOpen, closeMenu }) => {
    const { currentUser, logout, applyTheme } = useAuth();
    const [themeOpen, setThemeOpen] = useState(false);

    // Theme options
    const themes = [
        { name: 'blue', label: 'Blue Ocean', color: 'linear-gradient(135deg, #4f46e5, #06b6d4)' },
        { name: 'green', label: 'Green Forest', color: 'linear-gradient(135deg, #10b981, #84cc16)' },
        { name: 'purple', label: 'Purple Dream', color: 'linear-gradient(135deg, #8b5cf6, #d946ef)' },
        { name: 'orange', label: 'Orange Sunset', color: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
        { name: 'pink', label: 'Pink Blossom', color: 'linear-gradient(135deg, #ec4899, #db2777)' },
        { name: 'cyan', label: 'Cyan Sky', color: 'linear-gradient(135deg, #06b6d4, #0ea5e9)' },
    ];

    const handleLinkClick = () => {
        closeMenu();
    };

    return (
        <div className={`mobile-menu ${isOpen ? 'show' : ''}`}>
            <NavLink to="/" className="mobile-nav-link" onClick={handleLinkClick}>Home</NavLink>
            <NavLink to="/dashboard" className="mobile-nav-link" onClick={handleLinkClick}>Dashboard</NavLink>
            <NavLink to="/transactions" className="mobile-nav-link" onClick={handleLinkClick}>Transactions</NavLink>
            <NavLink to="/add" className="mobile-nav-link" onClick={handleLinkClick}>Add Funds</NavLink>
            <NavLink to="/reports" className="mobile-nav-link" onClick={handleLinkClick}>Reports</NavLink>
            {currentUser?.type === 'lecturer' && (
                <NavLink to="/students" className="mobile-nav-link" onClick={handleLinkClick}>Students</NavLink>
            )}
            <NavLink to="/about" className="mobile-nav-link" onClick={handleLinkClick}>About</NavLink>
            <NavLink to="/contact" className="mobile-nav-link" onClick={handleLinkClick}>Contact</NavLink>

            <div className="user-info" style={{ marginTop: '10px' }}>
                <div className="user-avatar">{currentUser?.name?.charAt(0).toUpperCase() || 'U'}</div>
                <span>{currentUser?.name || 'User'}</span>
            </div>

            <div className="color-theme-selector" style={{ marginTop: '10px' }}>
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

            <button className="btn btn-ghost" onClick={() => { logout(); closeMenu(); }} style={{ marginTop: '10px' }}>
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
