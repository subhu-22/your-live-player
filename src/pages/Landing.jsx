// src/admin/pages/Landing.jsx
import React from 'react';

// 1. Import the specific components from the 'landing' folder
import AdminLayout from '../components/AdminLayout';
import WelcomeHeader from '../components/landing/WelcomeHeader'; 
import FeatureCardsContainer from '../components/landing/FeatureCardsContainer'; 

/**
 * The main page component for the Admin Landing route (e.g., /admin).
 * It assembles the final view by combining the header and the core navigation cards.
 * The AdminNavbar is provided by the parent AdminLayout component.
 */
const Landing = () => {
    return (
        // Wrapper for the content, ensuring it's centered and has a comfortable minimum height.
        // The background color is handled by the AdminLayout.
        <div className="flex flex-col items-center justify-center p-4 min-h-[80vh]">
            
            {/* 1. Renders the "Welcome to the Admin Panel" title and subtitle */}
            <WelcomeHeader name="Dr. Alex" /> 
            
            {/* 2. Renders the container holding the three navigation cards */}
            <FeatureCardsContainer />
            
        </div>
    );
};

export default Landing;