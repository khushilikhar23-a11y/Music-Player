// Required React imports and hooks
import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

// Navbar component - Contains navigation controls and user options
const Navbar = () => {
    // Hook for programmatic navigation
    const nav = useNavigate()
  return (
    <>
    {/* Top navigation bar with navigation controls and user options */}
    <div className='w-full flex justify-between items-center font-semibold'>
        {/* Navigation arrows section */}
        <div className='flex items-center gap-2'>
            {/* Back navigation button */}
            <img onClick={()=>nav(-1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_left} alt="" />
            {/* Forward navigation button */}
            <img onClick={()=>nav(1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_right} alt="" />
        </div>
        {/* User options section */}
        <div className='flex items-center gap-4'>
            {/* Premium subscription button - hidden on mobile */}
            <p className='bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer'>Explore Premium</p>
            {/* Install app button */}
            <p className='bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer'>Install App</p>
            {/* User profile avatar */}
            <p className='bg-orange-500 text-black w-7 h-7 rounded-full flex items-center justify-center cursor-pointer'>K</p>
        </div>
        
    </div>
    {/* Content filter options */}
    <div className='flex items-center gap-2 mt-4'>
        {/* Filter buttons for different content types */}
        <p className='bg-white text-black px-4 py-1 rounded-2xl cursor-pointer'>All</p> {/* All content filter */}
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Music</p> {/* Music content filter */}
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Podcasts</p> {/* Podcasts content filter */}
    </div>
    </>
  )
}

// Export the component for use in other parts of the application
export default Navbar