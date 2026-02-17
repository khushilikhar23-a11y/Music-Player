// Required imports for React and navigation
import React from 'react'
import { useNavigate } from 'react-router-dom'

// AlbumItems component - Displays individual album with image, name and description
// Props:
// - id: unique identifier for the album
// - image: album cover image URL
// - name: album name
// - desc: album description
const AlbumItems = (props) => {
    // Hook for programmatic navigation
    const nav = useNavigate()
  return (
    // Container div with click handler to navigate to album details
    // Styling includes hover effect and cursor pointer
    <div onClick={()=>nav(`/album/${props.id}`)} className='min-w-[200px] max-w-[300px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>
        {/* Album cover image */}
        <img className='rounded' src={props.image} alt="" />
        {/* Album name with bold styling */}
        <p className='font-bold mt-2 mb-1'>{props.name}</p>
        {/* Album description in lighter color */}
        <p className='text-slate-200 text-sm'>{props.desc}</p>
    </div>
  )
}

// Export the component for use in other parts of the application
export default AlbumItems