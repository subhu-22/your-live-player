// src/admin/components/AdminLayout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/adminNavbar/AdminNavbar'; 

// ... (Theme state and logic) ...

const AdminLayout = () => {
    // ... (isDarkMode, toggleTheme logic) ...

    return (
        <div className={`min-h-screen ... theme classes ...`}>
            {/* 1. Admin Navbar is rendered globally */}
            <AdminNavbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            
            <main className="max-w-7xl mx-auto p-4 ...">
                {/* 2. Outlet renders the specific page content (Landing, Controlpanel, etc.) */}
                <Outlet /> 
            </main>
        </div>
    );
};

export default AdminLayout;