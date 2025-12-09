// Header.js
import React, { useState } from 'react';
import ProductDropdown from './ProductDropdown';
import { Menu, Search, User } from 'lucide-react'; // Using Lucide for icons

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navItems = [
    { name: 'Products', handler: () => setIsDropdownOpen(!isDropdownOpen) },
    { name: 'Enterprise', href: '#' },
    { name: 'Customers', href: '#' },
    { name: 'Partners', href: '#' },
    { name: 'Resources', href: '#' },
  ];

  return (
    <header className="relative border-b border-gray-100 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Side: Logo and Main Links */}
        <div className="flex items-center space-x-8">
          {/* Logo Placeholder */}
          <div className="text-xl font-bold text-blue-600">
            [Your Logo]
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={item.handler}
                className={`py-2 text-sm font-medium transition-colors ${
                  item.name === 'Products' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Search and Profile */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-blue-600 rounded-full">
            <Search size={20} />
          </button>
          
          <button className="w-8 h-8 flex items-center justify-center text-white bg-blue-600 rounded-full hover:bg-blue-700">
            <User size={18} />
          </button>
          
          <button className="lg:hidden p-2 text-gray-500 hover:text-blue-600 rounded-full">
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Products Dropdown Overlay */}
      <ProductDropdown 
        isOpen={isDropdownOpen} 
        onClose={() => setIsDropdownOpen(false)} 
      />
    </header>
  );
};

export default Header;