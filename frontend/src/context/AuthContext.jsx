import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const STUDENT_USERS_KEY = 'mic_student_users';
const LECTURER_USERS_KEY = 'mic_lecturer_users';
const CURRENT_USER_KEY = 'mic_current_user';
const THEME_STORAGE_KEY = 'mic_theme';

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [studentUsers, setStudentUsers] = useState([]);
    const [lecturerUsers, setLecturerUsers] = useState([]);
    const [theme, setTheme] = useState('mic');

    useEffect(() => {
        // Load initial data
        const savedUser = localStorage.getItem(CURRENT_USER_KEY);
        const savedStudents = localStorage.getItem(STUDENT_USERS_KEY);
        const savedLecturers = localStorage.getItem(LECTURER_USERS_KEY);
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'mic';

        if (savedUser) setCurrentUser(JSON.parse(savedUser));
        if (savedStudents) setStudentUsers(JSON.parse(savedStudents));
        if (savedLecturers) setLecturerUsers(JSON.parse(savedLecturers));
        setTheme(savedTheme);
        applyTheme(savedTheme);
    }, []);

    const themeParams = {
        mic: {
            primary: '#1c2f6b', // Logo Navy Blue
            primaryDark: '#12204a',
            primaryLight: '#2c489e',
            secondary: '#e31e24', // Logo Red
            secondaryDark: '#b8161b',
            accent: '#ff8c00', // Sun Gradient Orange
            accentDark: '#cc7000',
            gradient: 'linear-gradient(135deg, #1c2f6b, #2c489e)' // Beautiful blue gradient for backgrounds, keeping red for highlights
        },
        blue: {
            primary: '#4f46e5',
            primaryDark: '#4338ca',
            primaryLight: '#818cf8',
            secondary: '#06b6d4',
            secondaryDark: '#0891b2',
            accent: '#f59e0b',
            accentDark: '#d97706'
        },
        green: {
            primary: '#10b981',
            primaryDark: '#059669',
            primaryLight: '#34d399',
            secondary: '#84cc16',
            secondaryDark: '#65a30d',
            accent: '#f59e0b',
            accentDark: '#d97706'
        },
        purple: {
            primary: '#8b5cf6',
            primaryDark: '#7c3aed',
            primaryLight: '#a78bfa',
            secondary: '#d946ef',
            secondaryDark: '#c026d3',
            accent: '#f59e0b',
            accentDark: '#d97706'
        },
        orange: {
            primary: '#f59e0b',
            primaryDark: '#d97706',
            primaryLight: '#fbbf24',
            secondary: '#ea580c',
            secondaryDark: '#c2410c',
            accent: '#8b5cf6',
            accentDark: '#7c3aed'
        },
        pink: {
            primary: '#ec4899',
            primaryDark: '#db2777',
            primaryLight: '#f472b6',
            secondary: '#d946ef',
            secondaryDark: '#c026d3',
            accent: '#8b5cf6',
            accentDark: '#7c3aed'
        },
        cyan: {
            primary: '#06b6d4',
            primaryDark: '#0891b2',
            primaryLight: '#22d3ee',
            secondary: '#0ea5e9',
            secondaryDark: '#0284c7',
            accent: '#8b5cf6',
            accentDark: '#7c3aed'
        }
    };

    const applyTheme = (themeName) => {
        const t = themeParams[themeName] || themeParams['mic'];

        // Update CSS variables mechanism
        const root = document.documentElement;
        root.style.setProperty('--primary', t.primary);
        root.style.setProperty('--primary-dark', t.primaryDark);
        root.style.setProperty('--primary-light', t.primaryLight);
        root.style.setProperty('--secondary', t.secondary);
        root.style.setProperty('--secondary-dark', t.secondaryDark);
        root.style.setProperty('--accent', t.accent);
        root.style.setProperty('--accent-dark', t.accentDark);
        root.style.setProperty('--gradient-primary', t.gradient || `linear-gradient(135deg, ${t.primary}, ${t.secondary})`);

        document.body.className = `theme-${themeName}`;
        localStorage.setItem(THEME_STORAGE_KEY, themeName);
        setTheme(themeName);
    };

    const login = (type, identifier, password) => {
        let user = null;
        if (type === 'student') {
            user = studentUsers.find(u => u.roll === identifier && u.password === password);
        } else {
            user = lecturerUsers.find(u => u.username === identifier && u.password === password);
        }

        if (user) {
            const sessionUser = { ...user, type };
            setCurrentUser(sessionUser);
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
            // Add admin class for CSS if lecturer
            if (type === 'lecturer') {
                document.body.classList.add('admin-logged-in');
            } else {
                document.body.classList.remove('admin-logged-in');
            }
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const register = (type, userData) => {
        if (type === 'student') {
            if (studentUsers.find(u => u.roll === userData.roll)) {
                return { success: false, message: 'Roll number already registered' };
            }
            const newStudents = [...studentUsers, userData];
            setStudentUsers(newStudents);
            localStorage.setItem(STUDENT_USERS_KEY, JSON.stringify(newStudents));
        } else {
            if (lecturerUsers.find(u => u.username === userData.username)) {
                return { success: false, message: 'Username already taken' };
            }
            const newLecturers = [...lecturerUsers, userData];
            setLecturerUsers(newLecturers);
            localStorage.setItem(LECTURER_USERS_KEY, JSON.stringify(newLecturers));
        }
        return { success: true };
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem(CURRENT_USER_KEY);
        document.body.classList.remove('admin-logged-in');
    };

    const value = {
        currentUser,
        login,
        register,
        logout,
        theme,
        applyTheme
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
