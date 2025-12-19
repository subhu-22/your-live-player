import React from 'react';

// Placeholder URL for the CHEST logo 
const CHEST_LOGO_URL = "src/images/Chest-Logo-Latest.png"; 

const AboutSection = () => {
  return (
    // 1. Main Container: Add dark mode classes for background and default text
    <section className="py-20 md:py-60 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-500 dark:text-gray-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Two-Column Grid Layout */}
        <div className="flex flex-col md:flex-row md:items-stretch items-center space-y-10 md:space-y-0 md:space-x-12">
          
          {/* Left Side: Logo Card */}
         <div className="flex-shrink-0 w-full max-w-sm md:w-1/3 h-full flex flex-col justify-center items-center">
    
                {/* 4. UPDATED CARD/BOX WRAPPER: 
                 * Invert the card colors for dark mode.
                 * Use a lighter shadow (or no shadow) as dark backgrounds usually need less strong shadows.
                 */}
                <div className="
                    bg-white 
                    dark:bg-gray-800 
                    p-8 rounded-lg 
                    
                    /* Original Light Mode Shadow */
                    shadow-[0_20px_40px_-5px_rgba(0,0,0,0.2),_0_-20px_40px_-5px_rgba(0,0,0,0.2)] 
                    
                    /* Dark Mode Shadow (Optional: Subtle glow or dark border) */
                    dark:shadow-none dark:border dark:border-primary/50 
                    
                    transition-all duration-500
                    w-80 h-70 flex items-center justify-center
                ">
                    <img 
                        src={CHEST_LOGO_URL} 
                        alt="CHEST - American College of Chest Physicians Logo" 
                        className="max-h-full max-w-full object-contain" 
                        onError={(e) => { e.target.onerror = null; e.target.src=CHEST_LOGO_URL}}
                    />
                </div>
            </div>
          
          {/* Right Side: Text Content */}
          {/* 2. Text Color: Default text is now controlled by the parent dark:text-gray-300 */}
          <div className="w-full md:w-2/3 min-h-48">
            
            {/* Header 1: Curated by Experts (Kept primary color for visual consistency) */}
            <h2 className="text-2xl font-semibold text-[#006975] mb-1">
              Curated by Experts
            </h2>
            
            {/* 3. Header 2: Endorsed by CHEST */}
            <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              Endorsed by CHEST
            </h3>
            
            {/* Body Text (Inherits dark:text-gray-300 from section) */}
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