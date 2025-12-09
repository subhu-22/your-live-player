// src/admin/pages/Dashboard.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

// Import necessary components from the components directory
// Attempting fix 2: Removing the .jsx extension again, which usually works in modern React/Webpack setups
import TopStatsCard from '../components/dashboard/TopStatsCard'; 
import DashboardCharts from '../components/dashboard/Charts'; 

/**
 * The main page component for the Admin Dashboard route.
 * This file composes the overall layout using smaller, reusable components.
 * Path: src/admin/pages/Dashboard.jsx
 */
const Dashboard = () => {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 bg-purple-50/10 dark:bg-slate-900">
      {/* Header with Title, Subtitle, and Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="font-bold text-2xl sm:text-3xl text-cyan-700 dark:text-secondary">
        Dashboard
           </h1>
          <p className="text-gray-600 dark:text-white">
            Tracking user progress, registration, and platform access.
          </p>
        </div>
        

    
      </div>

      {/* 1. Stat Cards Component (Top row summary) */}
      <TopStatsCard />

      {/* 2. Charts Component (Visualizations and access details) */}
      <DashboardCharts />
    </div>
  );
};
export default Dashboard;