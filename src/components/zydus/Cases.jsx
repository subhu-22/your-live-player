import React, { useState } from "react";

const caseData = [
  {
    id: 1,
    title: "Case 1:",
    image: "src/images/case-1.jpeg",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s",
  },
  {
    id: 2,
    title: "Case 2:",
    image: "src/images/case-2.jpeg",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s",
  },
  {
    id: 3,
    title: "Case 3:",
    image: "src/images/case-3.jpeg",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s",
  },
  {
    id: 4,
    title: "Case 4:",
    image: "src/images/case-4.jpeg",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s",
  },
];

const Cases = () => {
  const [expanded, setExpanded] = useState({}); // track per-card expansion

  const toggleDesc = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // const backgroundStyle = {
  //   background: "linear-gradient(90deg, #009297 0%, #003335 100%)",
  //   borderTopRightRadius: "90px",
  // };

  return (
    <section
      className={`
        py-20 pl-4 pr-0 sm:px-6 lg:pl-8 lg:pr-0 text-white overflow-hidden 
        /* 1. APPLY LIGHT MODE BACKGROUND VIA CLASS */
        bg-gradient-to-r from-[#00999e] to-[#01191C] 
        /* 2. APPLY DARK MODE BACKGROUND OVERRIDE */
        dark:bg-[#006975] dark:from-[#006975] dark:to-[#01191C] 
        transition-colors duration-500
      `}
      style={{ borderTopRightRadius: "90px" }}
    >
      <div className="max-w-7xl mx-auto pr-4 sm:pr-6 lg:pr-8">
        <header className="mb-12 max-w-7xl">
          <h2 className="text-4xl font-bold mb-3">Virtual Cases</h2>
          <p className="text-lg text-gray-300">
            <span className="font-semibold">Instructions for Certification:</span>{" "}
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caseData.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-white dark:bg-gray-700 
                    text-gray-800 dark:text-gray-100
                    relative rounded-xl overflow-hidden shadow-2xl 
                    transition-transform duration-300 hover:scale-[1.03] 
                    hover:shadow-cyan-400/50 
                    dark:hover:shadow-primary/50"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseItem.image}
                  alt={caseItem.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/600x400/808080/FFFFFF?text=Case+Image+Error";
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-[#468f97] dark:text-primary-light">
                  {caseItem.title}
                </h3>

      <div className="relative">
       <p
        className={`text-sm text-gray-600 transition-all dark:text-gray-300 duration-300 ${
            expanded[caseItem.id] ? "" : "line-clamp-4" }`} >
        {caseItem.description}
      </p>

    {/* The 'more...' button is absolutely positioned and only rendered if collapsed */}
    {!expanded[caseItem.id] && (
    <button
        className={`
            absolute right-0 bottom-0 
            text-teal-600 dark:text-primary 
            text-xs hover:underline 
            pl-4
            /* ✅ FIX: Add semi-transparent background that matches the card */
            bg-white/80 dark:bg-gray-700/80 
        `}
        style={{ 
            lineHeight: '1.25rem' 
        }}
        onClick={() => toggleDesc(caseItem.id)}
    >
        more...
    </button>
)}
                        </div>

{/* The 'less...' button appears *after* the main text when it's expanded */}
      {expanded[caseItem.id] && (
        <button
        // Now acts as a block element below the fully expanded text
        className="text-teal-600 dark:text-primary text-xs block w-full text-end hover:underline mb-4"
        onClick={() => toggleDesc(caseItem.id)}
         >
        less...
        </button>
           )}

{/* Your "Access Now" button or other content follows here */}

               <div className="mt-8">

                 <button className=" absolute bottom-4 left-4 px-2 py-1 mt-4 text-white text-sm font-semibold rounded-full bg-[#468f97] hover:bg-[#004D54] transition-colors shadow-md shadow-[#006975]/40">
                  Access Now
                </button>
               </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
