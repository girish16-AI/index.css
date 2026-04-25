import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="main-app" style={{ display: 'block' }}>
            <Header toggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />
            <Sidebar isOpen={mobileMenuOpen} closeMenu={() => setMobileMenuOpen(false)} />

            <div className="container">
                <main id="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
