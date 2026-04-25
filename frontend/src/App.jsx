import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddFund from './pages/AddFund';
import Reports from './pages/Reports';
import Students from './pages/Students';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const { currentUser, theme, applyTheme } = useAuth();

  useEffect(() => {
    // Ensure theme is applied on mount
    applyTheme(theme);
  }, [theme]);

  if (!currentUser) {
    return <Login />;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/add" element={<AddFund />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/students" element={currentUser.type === 'lecturer' ? <Students /> : <Navigate to="/" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
