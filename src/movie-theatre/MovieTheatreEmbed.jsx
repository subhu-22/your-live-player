import React, { useState, useEffect } from 'react';
import CinematicBackground from './images/2take.png';
import CurtainOverlay from './CurtainOverlay';
import LogoA from './images/iL-Logo.png'; 
import LogoB from './images/iL-Logo.png'; 

const UnfoldingBanner = ({ logos = [] }) => {
  const [isUnfolded, setIsUnfolded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsUnfolded(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`
        w-full flex flex-col items-center theatre-sway
        transition-all duration-[2000ms] ease-out origin-top
        ${isUnfolded ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'}
      `}
    >
      {/* Shortened Hanging String to save vertical space */}
      <div className="w-[2px] h-4 lg:h-8 bg-gradient-to-b from-transparent to-yellow-600/50 flex-shrink-0" />
      
      {/* Banner Body: Removed overflow-auto to prevent scrollbars */}
      <div className="w-full bg-white/10 backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.5)] rounded-b-lg border-x border-b border-white/20 p-2 lg:p-4 flex flex-col items-center gap-2 lg:gap-6 overflow-hidden">
        {logos.map((logo, index) => (
          <React.Fragment key={index}>
            <img 
              src={logo.src} 
              alt={logo.alt} 
              /* h-10: Small enough for laptop screens to fit 3 logos
                 lg:h-20: Larger for big desktop monitors
              */
              className="w-auto h-10 lg:h-20 object-contain filter drop-shadow-md transition-all duration-500" 
            />
            {index < logos.length - 1 && (
              <div className="w-full h-[1px] bg-white/10 shadow-sm flex-shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// Sub-component for Desktop Buttons
const ActionButton = ({ icon, label, color, textColor = "text-white" }) => (
  <button className="group flex flex-col items-center gap-3">
    <div className={`w-16  h-16 lg:w-20 lg:h-20 ${color} ${textColor} rounded-full flex items-center justify-center text-3xl shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-2 border-white/30 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] relative overflow-hidden`}>
       <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 skew-y-12 translate-y-[-50%]" />
       {icon}
    </div>
    <span className="text-white text-[10px] font-black uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 shadow-lg">
      {label}
    </span>
  </button>
);

const MovieTheatre = ({ vimeoEmbedUrl = 'https://player.vimeo.com/video/90617432' }) => {
  const [curtainVisible, setCurtainVisible] = useState(true);
  const [bannersVisible, setBannersVisible] = useState(false);
  const [question, setQuestion] = useState("");

  const handleCurtainClose = () => {
    setCurtainVisible(false);
    setTimeout(() => setBannersVisible(true), 200);
  };

  // Define your logo groups here
  const leftLogos = [
    { src: LogoA, alt: "Primary Client" },
    { src: LogoB, alt: "Partner 1" },
    { src: LogoB, alt: "Partner 1" }

  ];

  const rightLogos = [
    { src: LogoB, alt: "Primary Brand" },
    { src: LogoA, alt: "Partner 2" }
  ];

  const embedSrc = `${vimeoEmbedUrl}${vimeoEmbedUrl.includes('?') ? '&' : '?'}muted=0&autoplay=0`;

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative font-sans">
      
      {/* 1. LIGHTING OVERLAY */}
      <div className="absolute inset-0 z-[5] pointer-events-none bg-[radial-gradient(circle_at_50%_40%,transparent_20%,rgba(0,0,0,0.8)_80%)]" />

      {/* BACKGROUND LAYER */}
      <div 
        className="absolute inset-0 z-0 opacity-80"
        style={{ 
          backgroundImage: `url(${CinematicBackground})`, 
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* --- DESKTOP CONTENT --- */}
      <div className="hidden md:flex relative z-10 w-full h-full flex-col items-center">
        <button className="absolute top-6 right-10 bg-gradient-to-b from-purple-900 to-purple-950 text-white px-8 py-2 rounded-full text-xs font-black transition-all shadow-[0_5px_15px_rgba(0,0,0,0.4)] border border-white/10 hover:border-white/40 uppercase tracking-widest z-50 active:translate-y-1">
          Home
        </button>

     {/* Inside MovieTheatre, find this div and update the mt and h classes */}
<div className="relative w-full max-w-[1400px] h-[60%] mt-[6%] lg:mt-[8%] flex items-start justify-center gap-4 lg:gap-10 px-10">
  {bannersVisible && (
    <>
      {/* Left Banner: w-24 for laptops, w-44 for large screens */}
      <div className="w-24 lg:w-44 flex-shrink-0 self-start">
        <UnfoldingBanner logos={leftLogos} />
      </div>

      {/* Video Player (Self-center keeps it vertically middle of the stage) */}
      <div className="flex-grow aspect-video relative self-center group">
        <div className="absolute -inset-4 bg-gradient-to-br from-[#d4af37] via-[#f7e08a] to-[#8a6d3b] rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.8)]" />
                <div className="absolute -inset-1 bg-[#111] rounded-sm shadow-inner" />
                <div className="relative w-full h-full bg-black overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,1)]">
                  <iframe src={embedSrc} className="w-full h-full" allowFullScreen title="Video Player" />
                </div>
                <div className="absolute -bottom-10 left-10 right-10 h-20 bg-blue-500/10 blur-[60px] pointer-events-none transition-opacity duration-1000 group-hover:bg-blue-500/20" />
      </div>

      {/* Right Banner */}
      <div className="w-24 lg:w-44 flex-shrink-0 self-start">
        <UnfoldingBanner logos={rightLogos} />
      </div>
    </>
  )}
</div>

        <div className="absolute bottom-[10%] flex justify-center gap-16 lg:gap-24">
          <ActionButton icon="❓" label="Ask Questions" color="bg-[#006064]" />
          <ActionButton icon="📊" label="Agenda" color="bg-[#4DB6AC]" textColor="text-[#006064]" />
        </div>

        <div className="absolute bottom-0 w-full h-[5%] bg-gradient-to-t from-white/10 to-transparent blur-xl" />
      </div>

      {/* --- MOBILE CONTENT (Matching your screenshot) --- */}
      <div className="md:hidden relative z-10 w-full min-h-screen flex flex-col bg-black">
        <div className="w-full bg-white py-2 px-4 flex justify-between items-center border-b border-gray-200">
          <img src={LogoA} alt="Logo" className="h-6 object-contain" />
          <div className="text-[10px] text-center font-bold text-[#003d4d] leading-tight uppercase">
            20th Dialogue<br/>Optimizing Obesity Management
          </div>
          <img src={LogoB} alt="Logo" className="h-6 object-contain" />
        </div>

        <div className="w-full aspect-video bg-black relative shadow-2xl">
          <iframe src={embedSrc} className="w-full h-full" title="Mobile Player" />
          <button className="absolute top-2 right-2 bg-purple-800/90 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Home
          </button>
        </div>

        <div className="flex-grow p-4 flex flex-col justify-start mt-4">
          <div className="w-full bg-[#444] rounded-sm p-6 shadow-2xl border border-white/5">
            <h2 className="text-white text-center font-medium text-lg mb-4">
              Have a query? Fill in details below
            </h2>
            <textarea 
              className="w-full h-44 bg-[#003d4d] text-white p-4 rounded-md border border-white/20 outline-none focus:ring-1 focus:ring-white/50 transition-all placeholder:text-gray-400 text-lg mb-6"
              placeholder="Type Your Question Here"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="flex gap-3">
              <button className="flex-1 bg-purple-800 hover:bg-purple-700 text-white py-3 rounded-md font-bold text-xs uppercase tracking-tight shadow-lg transition-colors">
                Submit your question
              </button>
              <button className="flex-1 bg-purple-800 hover:bg-purple-700 text-white py-3 rounded-md font-bold text-xs uppercase tracking-tight shadow-lg transition-colors">
                Agenda
              </button>
            </div>
            {!question && <p className="text-red-500 text-[11px] mt-4 font-medium">Please enter question.</p>}
          </div>
        </div>
      </div>

      {curtainVisible && <CurtainOverlay onCloseComplete={handleCurtainClose} />}
    </div>
  );
};

export default MovieTheatre;