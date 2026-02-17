// Required React imports and hooks
import React, { useEffect, useRef } from "react";
import DisplayHome from "./DisplayHome";
import { Route, Routes, useLocation } from "react-router-dom";
import DisplayAlbum from "./DisplayAlbum";
import { albumsData } from "../assets/assets";

// Display component - Main container for rendering home and album views
function Display() {
  // Reference to the display container for dynamic styling
  const displayref = useRef();
  // Get current location information for routing
  const loc = useLocation();
  // Check if current route is an album view
  const isAlbum = loc.pathname.includes("album");
  // Extract album ID from the URL if we're in album view
  const albumID = isAlbum?loc.pathname.slice(-1):"";
  // Get background color for the current album from albumsData
  const bgclr = albumsData[Number(albumID)].bgColor;

     // Effect hook to handle background color changes
     useEffect(()=>{
      if(isAlbum)
      {
        // Set gradient background for album view
        displayref.current.style.background = `linear-gradient(${bgclr},#121212)`;
      }
      else{
        // Set default background for home view
        displayref.current.style.background = "#121212";
      }
     })
  return (
    // Main display container with responsive styling
    <div
      ref={displayref}
      className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0">
    
      {/* Route configuration for navigation */}
      <Routes>
        {/* Home route - displays main content */}
        <Route path="/" element={<DisplayHome />}></Route>
        {/* Album route - displays specific album content */}
        <Route path="/album/:id" element={<DisplayAlbum />} />
      </Routes>
    </div>
  );
}

// Export the component for use in other parts of the application
export default Display;
