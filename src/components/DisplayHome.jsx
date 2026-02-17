// Required React imports and components
import React from "react";
import Navbar from "./Navbar";
import { albumsData, songsData } from "../assets/assets";
import AlbumItems from "./AlbumItems";
import SongItems from "./SongItems";

// DisplayHome component - Main home page display with playlists and recently played songs
const DisplayHome = () => {
  return (
    <>
      {/* Navigation bar at the top */}
      <Navbar />
      
      {/* Top Playlists Section */}
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Your Top Playlist</h1>
        {/* Horizontally scrollable container for albums */}
        <div className="flex overflow-auto">
          {/* Map through album data to create album cards */}
          {albumsData.map((item, index) => (
            <AlbumItems
              key={index}
              name={item.name}    // Album name
              desc={item.desc}    // Album description
              id={item.id}        // Unique album identifier
              image={item.image}  // Album cover image
            />
          ))}
        </div>
      </div>

      {/* Recently Played Section */}
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Recently Played</h1>
        {/* Horizontally scrollable container for songs */}
        <div className="flex overflow-auto">
          {/* Map through songs data to create song cards */}
          {songsData.map((item, index) => (
            <SongItems
              key={index}
              name={item.name}    // Song name
              desc={item.desc}    // Song description/artist
              id={item.id}        // Unique song identifier
              image={item.image}  // Song thumbnail
            />
          ))}
        </div>
      </div>
    </>
  );
};

// Export the component for use in the main display area
export default DisplayHome;
