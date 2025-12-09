// Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="bg-cyan-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
  {/* Replace SVG with Image */}
       <img
         src="src/images/RespirologyLogo.png"
    alt="Respiratory Logo"
    className="w-60 h-15 object-contain"
         />
          </div>

        
        <button className="bg-yellow-400 text-gray-800 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-yellow-500 transition-colors duration-200">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;