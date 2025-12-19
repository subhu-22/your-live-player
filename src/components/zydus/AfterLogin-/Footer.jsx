import React from 'react';

// Placeholder URL for the IL PatSim logo 
// NOTE: Use the actual path that works in your local environment.
const ILPATSIM_LOGO_URL = "src/images/IL-PatSim-Logo.png"; 

const Footer = () => {
  return (
    <footer className="bg-white">
      {/* 1. Horizontal Dividing Line */}
      <div className="border-t border-teal-500 h-px w-full"></div>

      {/* 2. Footer Content Container */}
      <div className="max-w-7xl mx-auto py-6 px-0 sm:px-6 lg:px-4">
        
        {/* 3. Logo Container 
          - flex: Enables flexbox.
          - justify-center: CENTERS the logo on small screens (default).
          - sm:justify-start: ALIGNS the logo to the left (start) on small screens and up (tablets/desktops).
        */}
        <div className="flex justify-center sm:justify-start">
          <img 
            src={ILPATSIM_LOGO_URL} 
            alt="IL PatSim Logo" 
            // h-8: Sets a reasonable height for the logo. Adjust as needed.
            className="h-8 w-auto object-contain"
            onError={(e) => { e.target.onerror = null; e.target.src=ILPATSIM_LOGO_URL}}
          />
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;