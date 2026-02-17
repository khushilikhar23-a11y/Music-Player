// Required React import and video asset
import React from 'react'
import background from '../assets/background-intro.mp4'

// Opening component - Displays a full-screen video intro/loading screen
const Opening = () => {
  return (
    // Full-screen container with dark background and centered content
    <div className='h-screen bg-[#121212] flex items-center justify-center'>
        {/* Auto-playing background video with blend effect
            - width: 75% of container
            - object-cover: maintains aspect ratio
            - mix-blend-screen: creates a light blend effect
            - autoPlay, loop, muted: video properties for continuous silent playback
        */}
        <video className='w-[75%] object-cover mix-blend-screen' src={background} preload='auto' autoPlay loop muted></video>
    </div>
  )
}

// Export the component for use in other parts of the application
export default Opening