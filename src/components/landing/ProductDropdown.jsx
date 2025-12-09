// ProductDropdown.js
import React from 'react';
import { X, Cpu, Package, Truck, Heart } from 'lucide-react'; 

// Data for the Product Cards (Your Projects)
const recentLaunches = [
  { 
    name: 'Alembic', 
    icon: Cpu, 
    description: 'AI-powered data analytics platform for deep insights.',
    status: 'TRY NOW'
  },
  { 
    name: 'Ilpatsim', 
    icon: Package, 
    description: 'Integrated process and transition simulation tool.',
    status: 'LEARN MORE'
  },
  { 
    name: 'Endo', 
    icon: Truck, 
    description: 'Unified-based sustainable platform for endocrinology.',
    status: 'TRY NOW'
  },
  { 
    name: 'Nephro', 
    icon: Heart, 
    description: 'Specialized management system for nephrology clinics.',
    status: 'LEARN MORE'
  },
];

// Data for the Sidebar Categories
const sidebarCategories = [
  'Recent Launches', 'AI & Analytics', 'Marketing', 'Commerce & POS', 
  'Service', 'Finance', 'Human Resources', 'Security & IT Management', 
  'Project Management'
];

const ProductDropdown = ({ isOpen, onClose }) => {
  return (
    <div
      className={`absolute w-full bg-white shadow-xl transform transition-all duration-300 ease-in-out ${
        isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex">
        
        {/* Left Sidebar (Content Options) */}
        <div className="w-1/4 pr-8 border-r border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Apps</h3>
          <ul className="space-y-1">
            {sidebarCategories.map((category, index) => (
              <li key={category}>
                <a
                  href="#"
                  className={`block p-2 text-sm font-medium rounded-lg transition-colors ${
                    index === 0 // Highlight "Recent Launches"
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Content Area (Recent Launches) */}
        <div className="w-3/4 pl-8 relative">
          
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-0 right-0 p-1 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
          
          <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Launches</h3>
          
          {/* The Project Cards Grid */}
          <div className="grid grid-cols-3 gap-6">
            {recentLaunches.map((project) => (
              <div 
                key={project.name} 
                className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow"
              >
                <project.icon className="text-blue-600 mb-3" size={30} />
                <h4 className="text-lg font-semibold text-gray-900 mb-1">
                  {project.name}
                </h4>
                <p className="text-sm text-gray-500 mb-4 h-10">
                  {project.description}
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  {project.status} &rarr;
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDropdown;