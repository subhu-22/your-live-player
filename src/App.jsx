

import React from 'react';
import MovieTheatre from './movie-theatre/MovieTheatreEmbed'; // Import the component we created
// import './index.css'; // Ensure your Tailwind CSS styles are imported (usually done here or in main.jsx)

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