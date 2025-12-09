// src/admin/components/AdminNavbar.jsx
import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box'; 
// --- CORRECT Lucide Imports ---
import { Sun, Moon, User } from "lucide-react";

const AdminNavbar = ({ isDarkMode, toggleTheme }) => {
  const brandColor = '#6D28D9'; // Deep Purple for accents

  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: 'white', 
        color: '#333',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)', 
      }}
    >
      <Toolbar className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        {/* === Left: Logo === */}
        <Box sx={{ flexGrow: 0, minWidth: '100px' }}>
          <Typography 
            variant="h6" 
            noWrap 
            component="div"     
            className="font-bold text-lg cursor-pointer"
            sx={{ color: '#312E81' }} 
          >
            ILGNE
          </Typography>
        </Box>

        {/* === Center: Title === */}
        <Box sx={{ flexGrow: 1, textAlign: 'center' }}>
          <Typography 
            variant="subtitle1" 
            component="div" 
            className="hidden sm:block font-medium"
            sx={{ color: '#1F2937' }}
          >
            Welcome to the Admin Panel
          </Typography>
        </Box>

        {/* === Right: Actions (Toggle and Profile) === */}
        <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', minWidth: '100px', justifyContent: 'flex-end' }}>
          
          {/* Color Toggle Button */}
          <IconButton 
            color="inherit" 
            aria-label="toggle dark mode"
            onClick={toggleTheme}
            sx={{ color: brandColor }} 
          >
                {/* FIX: Use Lucide's Sun/Moon */}
                {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </IconButton>

          {/* Profile Icon */}
          <IconButton 
            color="inherit" 
            aria-label="profile"
            sx={{ color: brandColor }}
          >
                {/* FIX: Use Lucide's User and set size */}
                <User size={28} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
 );
};

export default AdminNavbar;