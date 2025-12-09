import React, { useState } from 'react';
import { LogIn, Mail, Lock } from 'lucide-react'; // Using lucide-react for icons


// Placeholder URL for the Respirology Logo (since local paths are not accessible)
const LOGO_URL = "src/images/RespirologyLogo.png"; 

// Placeholder URL for the background graphic (since local paths are not accessible)
// We use a different color here to show the overlay effect
const BACKGROUND_GRAPHIC_URL = "src/images/herosection.png"; 


const MainHeader = ({ onLoginClick }) => {
    // Define the custom style object here
    const headerStyle = {
        background: '#006975', // Solid deep teal background
        borderBottomLeftRadius: '90px', // Applying the custom rounding as requested
    };

    return (
      <header 
        className="relative min-h-[92vh] overflow-hidden text-white" 
        style={headerStyle} // Apply the background color and rounding here
      >
        
        {/* 4. Background Graphic Placeholder (Lungs and Digital Pattern) */}
        <div className="absolute inset-0 z-0 opacity-70 ">
          <div 
            className="w-full h-full " 
            style={{ 
              // Using placeholder URL and correct JS style format
              backgroundImage: `url(${BACKGROUND_GRAPHIC_URL})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'right center',
            }}
          ></div>
        </div>

        {/* Content Wrapper (to ensure content sits above the background graphic) */}
        <div className="relative z-10 p-8 mx-20 md:p-12 lg:p-16">

          {/* 2. Navigation Bar (Logo and Buttons) */}
          <nav className="flex justify-between items-center">
            
            {/* Logo Area */}
            <div className="flex items-center space-x-2">
              <img 
                src={LOGO_URL} // Using placeholder URL
                alt="Respirology Logo" 
                className="h-16 w-auto ml-5" 
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/150x50/FFFFFF/006975?text=RESPIR+LOGO"}}
              />
            </div>

            {/* Login/Registration Button */}
            <button onClick={onLoginClick} className="px-4 py-2 text-sm font-semibold text-gray-800 bg-[#FFD700] rounded-full shadow-lg hover:bg-yellow-300 transition-colors">
              Login / Registration
            </button>
          </nav>

          {/* 3. Main Content Area (Title and Description) */}
          {/* <div className="mt-20 md:mt-32 lg:mt-48 max-w-2xl text-white">
            <h1 className="text-5xl md:text-7xl font-light leading-tight">
              Advanced Respiratory Case-Based Learning
            </h1>
            <p className="mt-6 text-lg font-light text-gray-200">
              Respirology’s interactive simulations enhance diagnostic reasoning, clinical decision-making, and evidence-based management skills.
            </p>
          </div> */}
        </div>
      </header>
    );
};

export default MainHeader;