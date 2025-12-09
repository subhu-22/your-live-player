import React, { useState } from 'react';
import defaultLogo from './images/ZydusFooter.png'; // Assuming this is the correct path for your logo

// Use your Zydus Teal/Aqua colors
const DarkTeal = '#006064'; 
const LightAqua = '#4DB6AC'; 
const AccentWhite = '#FFFFFF';

// ⭐️ MODIFIED: Added onCloseComplete prop ⭐️
const CurtainOverlay = ({ 
    logoImage = defaultLogo, 
    clickText = "Click to open the screen", 
    liveTopic = "Future of Pharma: Innovations & Strategy", // Default topic
    liveTime = "Live Now | 1:30 PM IST", // Default time
    onCloseComplete // NEW: Function passed by the parent component
}) => {
    // State to track if the curtain is open or closed
    const [isOpen, setIsOpen] = useState(false);

    const handleCurtainClick = () => {
        // Only allow the click if the curtain is not already open
        if (!isOpen) {
            setIsOpen(true);

            // ⭐️ CRITICAL FIX: Signal the parent component to remove the overlay 
            // from the DOM after the 1000ms animation finishes. ⭐️
            const transitionDuration = 1000;
            setTimeout(() => {
                if (onCloseComplete) {
                    onCloseComplete();
                }
            }, transitionDuration); 
        }
    };

    // Tailwind classes for smooth transition
    const curtainTransitionClass = 'transition-transform ease-in-out duration-1000'; // Duration is 1000ms

    // Logic to determine the transform based on the state
    const leftCurtainStyle = isOpen ? 'translate-x-[-100%]' : 'translate-x-0';
    const rightCurtainStyle = isOpen ? 'translate-x-[100%]' : 'translate-x-0';

    // Vertical Stripe Gradient 
    const verticalStripeStyle = {
        backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 10%, rgba(255, 255, 255, 0.1) 10%, rgba(255, 255, 255, 0.1) 20%)'
    };

    // Outer Shadow Class 
    const curtainShadowClass = 'shadow-2xl';


    return (
        // The main container that covers the entire screen (z-index 99 is high enough)
        <div 
            className="fixed inset-0 w-full h-full z-[99]" 
            onClick={handleCurtainClick} >
            {/* Conditionally render the Logo/Button ONLY when the curtain is NOT open */}
            {!isOpen && ( 
                <>
                    {/* ⭐️ Animated Pull Cord/Handle ⭐️ */}
                    <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 z-[100] pointer-events-none">
                        <div className="w-1 h-12 bg-white opacity-80 rounded-xl animate-pulse shadow-xl"></div>
                        <div className="w-4 h-4 rounded-xl bg-white mx-auto mt-[-4px] shadow-xl"></div>
                    </div>

                    {/* ⭐️ CENTRAL PLAQUE: Using flex-col for stacked content ⭐️ */}
<div
  className="
    absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
    z-[100] p-8 rounded-xl shadow-2xl ring-1 ring-white
    transition-all duration-300 ease-in
    hover:scale-95 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]
    flex flex-col items-center justify-center
  "
  style={{ backgroundColor: AccentWhite }}
>
  {/* 1. Live Topic Name */}
  <h2 className="text-center text-xl sm:text-2xl font-bold mb-3" style={{ color: DarkTeal }}>
    {liveTopic}
  </h2>

  {/* 2. Live Time */}
  <p className="text-center text-sm font-semibold mb-4" style={{ color: LightAqua }}>
    {liveTime}
  </p>

  {/* 3. Logo Image */}
  <img
    src={logoImage}
    alt="Company Logo"
    className="w-24 h-24 sm:w-32 sm:h-32 mx-auto object-contain"
  />

  {/* 4. Click Instruction */}
  <p className="text-center text-base font-medium mt-3" style={{ color: DarkTeal }}>
    {clickText}
  </p>
</div>


                </>
            )}

            {/* Left Curtain */}
            <div 
                className={`absolute top-0 left-0 w-1/2 h-full ${leftCurtainStyle} ${curtainTransitionClass} ${curtainShadowClass}`}
                style={{ backgroundColor: DarkTeal }} 
            >
                <div 
                    className="absolute inset-0 bg-repeat-y opacity-50" 
                    style={verticalStripeStyle}
                />
                {/* Dark gradient on the right edge (seam) */}
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(to left, rgba(0, 0, 0, 0.4) 0%, transparent 10%)',
                }}/>
            </div>

            {/* Right Curtain */}
            <div 
                className={`absolute top-0 right-0 w-1/2 h-full ${rightCurtainStyle} ${curtainTransitionClass} ${curtainShadowClass}`}
                style={{ backgroundColor: DarkTeal }}
            >
                <div 
                    className="absolute inset-0 bg-repeat-y opacity-50" 
                    style={verticalStripeStyle}
                />
                {/* Dark gradient on the left edge (seam) */}
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.4) 0%, transparent 10%)',
                }}/>
            </div>
        </div>
    );
};

export default CurtainOverlay;