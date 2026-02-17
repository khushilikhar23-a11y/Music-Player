// Required React imports and components
import React, { useContext } from 'react'
import Sidebar from './Sidebar'
import Player from './Player'
import Display from './Display'
import { PlayerContext } from '../context/PlayerContext'

// Home component - Main layout container for the music player application
const Home = () => {
  // Get audio reference and current track from PlayerContext
  const {audioRef,track}= useContext(PlayerContext)
  return (
    // Main container with full screen height and black background
    <div className='h-screen bg-black'>
        {/* Content container taking 90% of screen height */}
        <div className='h-[90%] flex'>
            {/* Navigation sidebar component */}
            <Sidebar/>
            {/* Main content display area */}
            <Display/>
        </div>
        {/* Music player controls fixed at bottom */}
        <Player/>
        {/* Hidden audio element for music playback
            - Controlled via audioRef
            - Source set from current track
            - Preloaded for instant playback
        */}
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
    </div>
  )
}

// Export the component for use as the main application layout
export default Home