import React, { useState, useEffect } from 'react';
import CinematicBackground from './images/teal-bg.png';
import CurtainOverlay from './CurtainOverlay';
import LogoA from './images/iL-Logo.png'; 
import LogoB from './images/iL-Logo.png'; 


// ----------------- Helper Component for Unfurling Banners -----------------
const UnfoldingBanner = ({ logos, isRight = false }) => {
 // State to trigger the animation
 const [isUnfolded, setIsUnfolded] = useState(false);
 const sideOffset = isRight ? 'translate-x-[100%]' : '-translate-x-[100%]';


 useEffect(() => {
  // Trigger the unfolding animation shortly after the component mounts
  const timer = setTimeout(() => setIsUnfolded(true), 50);
  return () => clearTimeout(timer);
 }, []);

 // Width is kept at w-40 (160px)
 const bannerWidth = 'w-60';

 // Taller banner height (h-[40rem] = 640px)
 const bannerHeightClass = 'h-[40rem]';
 const bannerMaxHeightClass = 'max-h-[40rem]';

 // Position classes relative to the main screen container
 const positionClass = isRight ? 'right-0' : 'left-0';

 // Animates the 'max-height' property from 0 to the large max-height value.
 const unfoldingClass = isUnfolded
  ? `${bannerMaxHeightClass} transition-[max-height] duration-[1500ms] ease-out` // Final height with slow transition
  : 'max-h-0 transition-[max-height] duration-0'; // Start at max-h-0 (rolled up)

 return (
  <div
  className={`
    absolute top-[15%] ${positionClass} ${sideOffset}
    ${bannerWidth} ${unfoldingClass}
    z-50 shadow-xl overflow-hidden rounded-b-lg
    flex flex-col items-center justify-start py-6 pointer-events-auto
  `}
  style={{ backgroundColor: 'white' }}
>

   {/* This inner div holds the actual content and defines the visible height */}
   <div className={`flex flex-col space-y-4 items-center w-full ${bannerHeightClass}`}>
    {logos.map((logo, index) => (
     <img
      key={index}
      src={logo.src}
      alt={logo.alt}
      className="h-10 w-auto object-contain p-1"
      loading="lazy"
     />
    ))}
   </div>
  </div>
 );
};
// --------------------------------------------------------------

const MovieTheatre = ({
 vimeoEmbedUrl = 'https://player.vimeo.com/video/90617432' // Re-included the vimeo prop
}) => {
 // Keep the curtain state for the main curtain
 const [curtainVisible, setCurtainVisible] = useState(true);
 // NEW STATE: Control when banners are rendered/mounted
 const [bannersVisible, setBannersVisible] = useState(false);

 const handleAskQuestions = () => console.log("Ask Questions clicked.");
 const handleVoteInPoll = () => console.log("Vote in Poll clicked.");

 // Function to remove the curtain component from the DOM
 const handleCurtainClose = () => {
  // Prevent double-call if somehow invoked multiple times
  setCurtainVisible(prev => {
   if (!prev) return prev;
   // 1. Remove the curtain from the DOM
   // 2. Start the banner animation (by mounting the component)
   // A slight delay (e.g., 100ms) after the curtain is removed can look smoother.
   setTimeout(() => {
    setBannersVisible(true);
   }, 100);

   console.log("Curtains closed. Video and buttons are now clickable.");
   return false;
  });
 };

 const DarkTeal = '#006064';
 const LightAqua = '#4DB6AC';
 const AccentWhite = '#FFFFFF';
 const buttonSize = 'w-28 h-28';

 // Logos data for the banners
 const leftLogos = [{ src: LogoA, alt: 'iL Logo' }];
 const rightLogos = [{ src: LogoB, alt: 'Respiverse Logo' }];

 // Vimeo embed source with params
 const embedSrc = vimeoEmbedUrl.includes('?')
  ? `${vimeoEmbedUrl}&muted=0&autoplay=0`
  : `${vimeoEmbedUrl}?muted=0&autoplay=0`;

 return (
  <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center font-sans overflow-hidden">

   {/* Zydus iL badge at the top */}
   <div className="w-full max-w-screen-xl flex justify-center mb-4 absolute top-4 z-30">
    <div className="px-4 py-2 text-white text-sm font-bold rounded-lg shadow-xl" style={{ backgroundColor: DarkTeal }}>
     Zydus iL
    </div>
   </div>

   <div
    className="relative w-full max-w-full shadow-2xl overflow-hidden mx-auto"
    style={{
     backgroundImage: `url(${CinematicBackground})`,
     backgroundSize: 'cover',
     backgroundRepeat: 'no-repeat',
     backgroundPosition: 'center top',
    }}
   >
    {/* UNWRAPPED BANNERS CONTAINER: Removed px-40. Uses default inset-0 positioning. */}
    {bannersVisible && (
     <div className="absolute inset-0 w-full max-w-screen-xl mx-auto flex justify-between z-50 pointer-events-none px-40">
      {/* Left Banner (iL Logo) */}
      <UnfoldingBanner logos={leftLogos} isRight={false} />

      {/* Right Banner (Respiverse Logo) */}
      <UnfoldingBanner logos={rightLogos} isRight={true} />
     </div>
    )}
    {/* ---------------------------------- */}

    {/* Responsive aspect box (16:9) */}
    <div className="w-full" style={{ position: 'relative', paddingTop: '56.25%' /* 16:9 */ }}>
     {/* Video wrapper absolutely positioned inside aspect box */}
     <div
      style={{
       position: 'absolute',
       top: '10%',
       // ⭐️ FINAL FIX: Reduced width to 50% and centered (left 25%). This guarantees a gap. ⭐️
       left: '25%',
       width: '50%',
       height: '70%',  // Taller video player
       zIndex: 40,
       pointerEvents: 'auto'
      }}
     >
      <iframe
       src={embedSrc}
       frameBorder="0"
       allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; clipboard-write"
       style={{ width: '100%', height: '100%', display: 'block' }}
       title="Video Player"
       allowFullScreen
       loading="lazy"
       onLoad={() => console.log('Vimeo iframe loaded:', embedSrc)}
       onError={(e) => console.error('Vimeo iframe error', e)}
      />
     </div>

     {/* A transparent overlay */}
     <div style={{ position: 'absolute', inset: 0, zIndex: 10 }} aria-hidden />
    </div>

    {/* Buttons - zIndex: 50 */}
    <div className="absolute" style={{
     bottom: '8%',
     left: '50%',
     transform: 'translateX(-50%)',
     width: '35%',
     display: 'flex',
     justifyContent: 'space-around',
     zIndex: 50
    }}>
     <button
      onClick={handleAskQuestions}
      className={`${buttonSize} flex flex-col items-center justify-center font-extrabold rounded-full shadow-2xl transition duration-300 transform hover:scale-105 text-xs text-center ring-4 ring-white hover:ring-8`}
      style={{ backgroundColor: DarkTeal, color: AccentWhite }}
     >
      <span className="text-3xl">❓</span>
      ASK QUESTIONS
     </button>

     <button
      onClick={handleVoteInPoll}
      className={`${buttonSize} flex flex-col items-center justify-center font-extrabold rounded-full shadow-2xl transition duration-300 transform hover:scale-105 text-xs text-center ring-4 ring-white hover:ring-8`}
      style={{ backgroundColor: LightAqua, color: DarkTeal }}
     >
      <span className="text-3xl">📊</span>
      VOTE IN POLL
     </button>
    </div>
   </div>

   <div className="w-full max-w-screen-xl py-4">
    <div className='flex justify-center items-center text-sm text-gray-400'>
     <span className='mr-4'>Supported By: Zydus</span>
     <span>|</span>
     <span className='ml-4'>iL Insignia Learning</span>
    </div>
   </div>

   {/* Curtain Overlay */}
   {curtainVisible && (
    <CurtainOverlay
     onCloseComplete={handleCurtainClose}
    />
   )}
  </div>
 );
};

export default MovieTheatre;