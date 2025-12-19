// import { Routes, Route, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react"; 

// import TopNav from "./components/NavigationMenu/TopNav";
// import MainHeader from "./components/zydus/MainHeader";
// import AboutSection from "./components/zydus/AboutSection";
// import Cases from "./components/zydus/Cases";
// import Footer from "./components/zydus/Footer";
// import LoginModal from "./components/zydus/LoginModal";
// import RegisterModal from "./components/zydus/RegisterModal";
// import LandingZydus from "./components/zydus/LandingZydus";

// import Dashboard from "./pages/Dashboard";
// import Report from "./pages/Reports";
// import Sidenav from "./components/NavigationMenu/Sidenav";

// function App() {
//  const navigate = useNavigate();

//  // === Theme State & Logic ===
//  const [theme, setTheme] = useState(() => {
//   const storedTheme = localStorage.getItem('theme');
//   return storedTheme ? storedTheme : 'light';
//  });

//  const toggleTheme = () => {
//   setTheme(prevTheme => {
//    const newTheme = prevTheme === 'light' ? 'dark' : 'light';
//    localStorage.setItem('theme', newTheme);
//    return newTheme;
//   });
//  };

//  // Apply theme class to the <html> element
//  useEffect(() => {
//   const root = window.document.documentElement;
//   root.classList.remove('light', 'dark');
//   root.classList.add(theme);
//  }, [theme]);
//  // ===========================

//  // === Modal and Navigation States (Original) ===
//  const [isModalOpen, setIsModalOpen] = useState(false);
//  const [isOpen, setIsOpen] = useState(false);
//  const [isLoginOpen, setIsLoginOpen] = useState(false);
//  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

//  const openLogin = () => {
//   setIsLoginOpen(true);
//   setIsRegisterOpen(false);
//  };

//  const openRegister = () => {
//   setIsRegisterOpen(true);
//   setIsLoginOpen(false);
//  };

//  // 🔥 REDIRECT AFTER LOGIN
//  const handleLoginSuccess = () => {
//   setIsModalOpen(false);
//   navigate("/zydus-cases"); 
//  };

//  return (
//   // ✅ FIX: Add base background and dark mode background to the top-level div.
//   // This ensures the entire page area under the header is the correct color.
//   <div className="relative min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500"> 
//    <Routes>
//     <Route
//      path="/"
//      element={
//       <>
//        <MainHeader 
//         onLoginClick={() => setIsModalOpen(true)}
//         currentTheme={theme}
//         onToggleTheme={toggleTheme}
//        />
       
//        <AboutSection />
//        <Cases />
//        <Footer />

//        {/* ... Modals (unchanged) ... */}
//        <LoginModal 
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onOpenRegister={openRegister}
//         onLoginSuccess={handleLoginSuccess}
//        />

//        <RegisterModal
//         isOpen={isRegisterOpen}
//         onClose={() => setIsRegisterOpen(false)}
//         onOpenLogin={openLogin}
//        />
//       </>
//      }
//     />

//     {/* ... Other Routes (unchanged) ... */}
//     <Route path="/zydus-cases" element={<LandingZydus />} />

//     <Route
//      path="*"
//      element={
//       <>
//        <Sidenav isOpen={isOpen} setIsOpen={setIsOpen} />
//        <TopNav setIsOpen={setIsOpen} />

//        <main className="pt-20 px-6">
//         <Routes>
//          <Route path="/dashboard" element={<Dashboard />} />
//          <Route path="/reports" element={<Report />} />
//         </Routes>
//        </main>
//       </>
//      }
//     />
//    </Routes>
//   </div>
//  );
// }

// export default App;


import React from 'react';
import MovieTheatre from './movie-theatre/MovieTheatreEmbed'; // Import the component we created
import './index.css'; // Ensure your Tailwind CSS styles are imported (usually done here or in main.jsx)

function App() {
  // 🎥 IMPORTANT: Replace this placeholder with your actual Vimeo embed URL.
  // This URL must be the embed link (usually starting with https://player.vimeo.com/video/...)
  // and NOT the regular watch page URL.
  const liveVimeoUrl = "https://player.vimeo.com/video/90617432";

  return (
    <div className="App">
      {/* The MovieTheatre component handles the entire cinema background, 
        screen, buttons, and the Vimeo embed itself. 
      */}
      <MovieTheatre vimeoEmbedUrl={liveVimeoUrl} />
    </div>
  );
}

export default App;