import React from 'react';

// Placeholder URLs for the logos
const ZYDUS_LOGO_URL = "src/images/ZydusFooter.png";
const INSIGNIA_LOGO_URL = "https://placehold.co/70x70/FFFFFF/000000?text=IL";


const Footer = () => {
  return (
    // Footer container with subtle light gray background and generous padding
    <footer className="bg-white dark:bg-[#111827] border-t border-gray-100 dark:border-gray-700 py-3 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content Row: Stacks vertically on small screens, side-by-side on md+ */}
        <div className="flex flex-col md:flex-row md:space-x-10">
          
          {/* Left Column: Supported By & Logos */}
          <div className="md:w-1/4 mb-8 md:mb-0 flex-shrink-0">
            <div className="flex items-center space-x-4 mt-8">
              
              {/* Zydus Logo */}
              <div className="flex flex-col items-center">
                <img 
                  src={ZYDUS_LOGO_URL} 
                  alt="Zydus Dedicated To Life" 
                  className="h-20 w-auto"
                  onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/150x50/F3E8FF/5B21B6?text=ZYDUS"}}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Copyright and Disclaimer Text */}
          <div className="md:w-3/4 space-y-2 text-sm">
            
            {/* Copyright Text */}
            <p className="text-gray-700 dark:text-gray-500 leading-relaxed">
              Copyright. All rights reserved. No part of this website may be reproduced, stored in retrieval system, tapes, discs, microfilms, etc., or transmitted in any form or by any means electronic, 
              mechanical, photocopies, recording or otherwise, without the written permission of Insignia Learning. 
              <a href="#" className="text-blue-600 dark:text-blue-700 hover:text-blue-800 dark:hover:text-blue-500 ml-1">Privacy Policy</a> | 
              <a href="#" className="text-blue-600 dark:text-blue-700 hover:text-blue-800 dark:hover:text-blue-500 ml-1">Contact Us</a>
            </p>

            {/* Disclaimer Text */}
            <p className="text-gray-600 dark:text-gray-500 leading-relaxed">
              Disclaimer. All content in this website is copyright of CHEST and no content maybe reproduced in any manner whatsoever without the written permission of CHEST or Insignia Learning. 
              The views, if any, expressed in this website are not influenced by any opinion. Although all reasonable care has been taken in compiling and checking the contents of this website, the 
              author(s) or Zydus or its directors, employees or agents shall not be responsible or liable in any manner whatsoever and howsoever for any death, injury, or damage to any person in view 
              of any error, omission, or inaccuracies.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;