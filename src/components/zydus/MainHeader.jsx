import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react'; 

// === URL CONSTANTS ===
const LOGO_URL = "src/images/RespirologyLogo.png"; 
const LUNGS_GRAPHIC_URL = "src/images/c.png"; 

const FixedNavbar = ({ onLoginClick, currentTheme, onToggleTheme }) => {
    const ThemeIcon = currentTheme === 'dark' ? Sun : Moon;
    const navClasses = currentTheme === 'dark' ? 'bg-gray-800 text-white shadow-xl' : 'bg-[#00999e] text-white shadow-lg'; 
    const iconClasses = currentTheme === 'dark' ? 'text-yellow-400 hover:text-yellow-200' : 'text-white hover:text-teal-200'; 

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClasses}`}>
            <div className="flex justify-between items-center h-16 px-4 md:px-12 lg:px-20">
                <div className="flex items-center space-x-2">
                    <img src={LOGO_URL} alt="Respirology Logo" className="h-8 w-auto" />
                </div>
                <div className="flex items-center space-x-3">
                    <button className={`p-2 transition-colors ${iconClasses}`} onClick={onToggleTheme}>
                        <ThemeIcon size={24} />
                    </button>
                    <button onClick={onLoginClick} className="px-4 py-2 text-sm font-semibold text-gray-800 bg-[#F5DF4D] rounded-full shadow-md hover:bg-yellow-400 transition-colors">
                        Login / Registration
                    </button>
                </div>
            </div>
        </nav>
    );
};

const MainHeader = ({ onLoginClick, currentTheme, onToggleTheme }) => { 
    const [isFixedNavVisible, setIsFixedNavVisible] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            setIsFixedNavVisible(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []); 

    return (
        <>
            {isFixedNavVisible && 
                <FixedNavbar onLoginClick={onLoginClick} currentTheme={currentTheme} onToggleTheme={onToggleTheme} />
            }

            <header 
                className="relative min-h-[60vh] md:min-h-[90vh] flex flex-col overflow-hidden text-white  transition-colors duration-500"
                style={{ 
                borderBottomLeftRadius: '90px',
                background: currentTheme === 'dark' 
                    ? 'linear-gradient(135deg, #006975 0%, #01191C 100%)' 
                    : 'linear-gradient(135deg, #00999e 0%, #01191C 100%)'
            }} 
            > 
                {/* --- MANUAL GRAPHIC LAYER --- */}
           {/* --- MANUAL GRAPHIC LAYER --- */}
<div className="absolute inset-0 z-0 flex justify-end items-center pointer-events-none">
    {/* Increased width from w-1/2 to w-3/4 to allow the image more room to grow */}
  <div className="w-full md:w-3/4 h-full relative transition-opacity">
  <img 
    src={LUNGS_GRAPHIC_URL} 
    alt="Lungs Graphic"
    className="w-full h-full object-contain object-right  scale-125 md:scale-150  translate-x-12  origin-right  filter   opacity-30"
  />
</div>
</div>

                {/* --- CONTENT LAYER --- */}
                {/* We use flex-col and h-full to distribute nav at top and text in middle */}
                <div className="relative z-10 w-full flex-grow flex flex-col px-4 md:px-12 lg:px-20">
                    
                    {/* Top Nav: Removed 'absolute' so it sits exactly at the top of the padding */}
                    <nav className="w-full flex justify-between items-center pt-8 pb-4">
                     <div className="flex items-center">
                {/* Smaller, cleaner logo */}
                    <img src={LOGO_URL}
                    alt="Respirology Logo"
                          className="h-9 md:h-14 w-auto"
                          />
                    </div>

  {/* Smaller, balanced login button */}
            <button onClick={onLoginClick}
    className=" px-4 py-2 text-xs md:text-sm font-semibold text-gray-800 bg-[#F5DF4D] rounded-full shadow-md hover:bg-yellow-400 transition-transform  active:scale-95
    ">Login / Registration
                  </button>
</nav>

                    {/* Main Text Content: Centered vertically in the remaining space */}
                   <div className="flex-grow flex items-center pb-8 lg:pb-24 mt-12 md:mt-0">
                    <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl">
    
                          <h1 className=" text-3xl sm:text-4xl md:text-5xl lg:text-[45px] font-normal leading-tight text-white tracking-tight mb-6 sm:mb-8 max-w-[18ch] sm:max-w-[26ch]">
                              Advanced Respiratory Case-Based Learning
                           </h1>

    {/* Description */}
  <p className="text-base sm:text-lg md:text-xl font-medium text-gray-100 leading-relaxed tracking-tight opacity-90 max-w-[46ch]">
              Respirology&apos;s interactive simulations enhance diagnostic reasoning, clinical decision-making, and evidence-based management skills.
    </p>


</div>
                      </div>
                      </div>
            </header>
        </>
    );
};

export default MainHeader;