// Required React imports and context
import React, { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext'

// SongItems component - Displays individual song with image, name, and description
// Props:
// - id: unique identifier for the song
// - image: song thumbnail URL
// - name: song name
// - desc: song description/artist
const SongItems = (props) => {
  // Get playWithId function from PlayerContext to handle song playback
  const {playWithId} = useContext(PlayerContext);
  return (
    // Container div with click handler to play the song
    // Styling includes hover effect and cursor pointer
    <div onClick={()=>playWithId(props.id)} className='max-w-[200px0 min-h-[100px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>
        {/* Song thumbnail with fixed dimensions */}
        <img className='rounded min-w-[155px] max-h-[189px]' src={props.image} alt="" />
        {/* Song name with bold styling */}
        <p className='font-bold mt-2 mb-1'>{props.name}</p>
        {/* Song description/artist name in lighter color */}
        <p className='text-slate-200 text-sm'>{props.desc}</p>
    </div>
  )
}

// Export the component for use in other parts of the application
export default SongItems