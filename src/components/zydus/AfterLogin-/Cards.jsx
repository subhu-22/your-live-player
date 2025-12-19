// Cards.jsx
import React from 'react';

// Mock data for the cases, using generic placeholder images
const caseData = [
  {
    id: 1,
    title: "Case 1:",
    image: "src/images/case-1.jpeg", // Placeholder image for an elderly man
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s"
  },
  {
    id: 2,
    title: "Case 2:",
    image: "src/images/case-2.jpeg", // Placeholder image for an older woman with glasses
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s"
  },
  {
    id: 3,
    title: "Case 3:",
    image: "src/images/case-3.jpeg", // Placeholder image for a middle-aged man
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s"
  },
  {
    id: 4,
    title: "Case 4:",
    image: "src/images/case-4.jpeg", // Placeholder image for a middle-aged woman
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s"
  },
];

const Cards = () => {

  return (
    // Main Section Container with gradient background and the custom top-right rounded corner
    // We add pr-0 to the outer padding on larger screens so the rounding is flush with the edge.
    <section 
      className="py-20 pl-4 pr-0 sm:px-6 lg:pl-8 lg:pr-0 text-white overflow-hidden" 
 
    >
      <div className="max-w-7xl mx-auto pr-4 sm:pr-6 lg:pr-8"> {/* Internal padding applied to content */}
        
        {/* Header Content */}
        <header className="mb-12 max-w-7xl">
          <h2 className="text-4xl font-bold mb-3 text-primary">
            Virtual Cases
          </h2>
          <p className="text-sm text-primary font-semibold mt-4">
             Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </header>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caseData.map((caseItem) => (
            <div 
              key={caseItem.id} 
              className="bg-white text-gray-800 rounded-xl overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-[1.03] hover:shadow-cyan-400/50"
            >
              {/* Image with dark overlay (for the fading effect in the design) */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={caseItem.image} 
                  alt={`Patient for ${caseItem.title}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/808080/FFFFFF?text=Case+Image+Error" }}
                />
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              </div>

              {/* Case Text Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-[#468f97]">{caseItem.title}</h3>
                <p className="text-sm  mb-4 text-gray-600">
                  {caseItem.description}
                </p>

                {/* Button */}
                <button className="px-2 py-1 mt-4 text-white text-sm font-semibold rounded-full bg-[#468f97] hover:bg-[#004D54] transition-colors shadow-md shadow-[#006975]/40">
                  Access Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;