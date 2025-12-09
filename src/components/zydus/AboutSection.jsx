import React from 'react';

// Placeholder URL for the CHEST logo (since local paths are not accessible)
// NOTE: Reverting to a proper placeholder URL here as local paths like "src/images/ChestLogo.png" do not work in this environment.
const CHEST_LOGO_URL = "src/images/ChestLogo.png"; 

const AboutSection = () => {
  return (
    // Main Container - Adds padding, centers content, and provides the white background space
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Two-Column Grid Layout */}
        {/* Using md:items-stretch to force the card and text to match height */}
        <div className="flex flex-col md:flex-row md:items-stretch items-center space-y-10 md:space-y-0 md:space-x-12">
          
          {/* Left Side: Logo (No Card Structure) */}
          {/* The h-full and flex properties ensure this column occupies the full height 
              of the text column and centers the image vertically within that space. */}
          <div className="flex-shrink-0 w-full max-w-sm md:w-1/3 h-full flex flex-col justify-center items-center">
            
            <img 
              // Using placeholder URL
              src={CHEST_LOGO_URL} 
              alt="CHEST - American College of Chest Physicians Logo" 
              // Image styling is updated: increased height to h-40 and set w-auto for proportional scaling.
              className="h-80 w-auto object-contain" 
              // Note: In your local setup, you must use the correct public path for the logo.
              onError={(e) => { e.target.onerror = null; e.target.src=CHEST_LOGO_URL}}
            />
          </div>
          
          {/* Right Side: Text Content */}
          <div className="w-full md:w-2/3 text-gray-800 min-h-48">
            
            {/* Header 1: Curated by Experts (Teal color) */}
            <h2 className="text-2xl font-semibold text-[#006975] mb-1">
              Curated by Experts
            </h2>
            
            {/* Header 2: Endorsed by CHEST (Bold) */}
            <h3 className="text-3xl font-semibold text-gray-900 mb-6">
              Endorsed by CHEST
            </h3>
            
            {/* Body Text */}
            <p className="text-lg leading-relaxed font-semibold">
              12 real world scenarios curated by leading Indian chest experts and endorsed by the American College of Chest Physicians (CHEST). The American College of Chest Physicians (CHEST) is the global leader in advancing best patient outcomes through innovative chest medicine education, clinical research, and team-based care. Its mission is to champion the prevention, diagnosis, and treatment of chest diseases through education, communication, and research.
            </p>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default AboutSection;