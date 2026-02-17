// Required React imports and assets
import React from 'react'
import {assets} from '../assets/assets' 
import { useNavigate } from 'react-router-dom'

// Sidebar component - Navigation and library management sidebar
const Sidebar = () => {
    // Hook for programmatic navigation
    const nav = useNavigate();
  return (
    // Main sidebar container - hidden on mobile, visible on large screens
    <div className='w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex'>
        {/* Top navigation section */}
        <div className='bg-[#121212] h-[15%] rounded flex flex-col justify-around'>
            {/* Home navigation button */}
            <div onClick={()=>nav('/')} className='flex items-center gap-3 pl-8 cursor-pointer'> {/* Home button */}
                <img className='w-6' src={assets.home_icon} alt="" /> {/* Home icon */}
                <p className='font-bold'>Home</p> {/* Home label */}
            </div>
            {/* Search navigation button */}
            <div className='flex items-center gap-3 pl-8 cursor-pointer'> {/* Search button */}
                <img className='w-6' src={assets.search_icon} alt="" /> {/* Search icon */}
                <p className='font-bold'>Search</p> {/* Search label */}
            </div>
        </div>

        {/* Library section - takes up remaining height */}
        <div className='bg-[#121212] h-[85%] rounded'>
            {/* Library header with controls */}
            <div className='p-4 flex items-center justify-between'>
                {/* Library title and icon */}
                <div className='flex items-center gap-3'> {/* Action icons */}
                    <img className='w-8' src={assets.stack_icon} alt="" /> {/* Stack icon */}
                    <p className='font-semibold'>Your Library</p> {/* Library title */}
                </div>
                {/* Library action buttons */}
                <div className='flex items-center gap-3'> {/* Action icons */}
                <img className='w-5' src={assets.arrow_icon} alt="" /> {/* Arrow icon */}
                <img className='w-5' src={assets.plus_icon} alt="" /> {/* Plus icon */}
            </div>
            </div>

            {/* Playlist creation card */}
            <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4'>
                <h1>Create your first Playlist</h1>
                <p className='font-light'>it's easy we will help you</p>
                <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>Create playlist</button>
            </div>

            {/* Podcast discovery card */}
            <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4 mt-4'>{/* Podcast discovery section */}
                <h1>Find some Podcasts to Follow</h1> {/* Podcast title */}
                <p className='font-light'>we'll keep you update on new episodes</p> {/* Podcast description */}
                <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>Browse Podcasts</button> {/* Browse button */}
            </div>
        </div>
    </div>
  )
}

// Export the component for use in the main application
export default Sidebar