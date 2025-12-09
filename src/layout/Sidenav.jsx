import React from 'react';
// You'll need to install react-icons: npm install react-icons
import { 
  MdDashboard, 
  MdBarChart // Using a chart icon for Reports
} from 'react-icons/md';

// Define your specific navigation items
const navItems = [
  { name: 'Dashboard', icon: MdDashboard, href: '#dashboard' },
  { name: 'Reports', icon: MdBarChart, href: '#reports' },
];

// Placeholder for the currently active link (set to Dashboard for visual example)
const activeLink = 'Dashboard';

const Sidenav = () => {
  return (
    <div className="flex flex-col h-screen w-64 bg-white text-white fixed top-0 left-0">
      
      {/* 🚀 Logo/Title Section */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-fuchsia-700">iLPATSIM</h1>
      </div>
      
      {/* 🧭 Navigation Links */}
      <nav className="flex-grow p-4 space-y-2">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className={`
              flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200
              ${item.name === activeLink
                ? 'bg-fuchsia-600 text-white shadow-lg' // Active link style
                : 'hover:bg-fuchsia-100 text-gray-800' // Inactive link style
              }
            `}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-sm font-medium">{item.name}</span>
          </a>
        ))}
      </nav>
      
      {/* ⚙️ Footer (Optional: You can remove this if not needed) */}
      <div className="p-4 border-t border-gray-700">
        <p className="text-xs text-gray-500">© 2025 MedDash Platform</p>
      </div>
    </div>
  );
};

export default Sidenav;