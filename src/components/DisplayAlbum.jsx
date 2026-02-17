// Required React imports and components
import React, { useContext } from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'
import { albumsData, assets, songsData } from '../assets/assets';
import { PlayerContext } from '../context/PlayerContext';

// DisplayAlbum component - Shows detailed view of an album with its songs
const DisplayAlbum = () => {
   // Get album ID from URL parameters
   const {id} = useParams();
   // Get album data using the ID
   const albumDatalocal = albumsData[id];
   // Get playWithId function from PlayerContext for playing songs
   const {playWithId} = useContext(PlayerContext);
   
  return (
    <>
    {/* Navigation bar component */}
    <Navbar/>
    {/* Album header section with image and details */}
    <div className='mt-10 flex gap-8 flex-col md:flex-row md:items-end'>
        {/* Album cover image */}
        <img className='w-48 rounded' src={albumDatalocal.image} alt="" />
        {/* Album information container */}
        <div className='flex flex-col'>
            <p>Playlist</p>
            {/* Album name with responsive font size */}
            <h2 className='text-4xl font-bold mb-4 md:text-6xl'>
                {albumDatalocal.name}
            </h2>
            {/* Album description */}
            <h4>{albumDatalocal.desc}</h4>
            {/* Additional album stats */}
            <p className='mt-2'>
                <img className='inline-block w-5' src={assets.spotify_logo} alt="" />
                <b> Spotify Clone</b> 33,62,251 likes | 
                <b> 50 Songs </b>| about 2hr 35 min
            </p>
        </div>
    </div>
    {/* Song list header with responsive columns */}
    <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
        <p><b className='mr-4'>#</b>Title</p>
        <p>Album</p>
        <p className='hidden md:block'>Date Added</p>
        <img className='m-auto w-4' src={assets.clock_icon} alt="" />
    </div>
    <hr />
    {/* Map through songs and display each song row */}
    {
        songsData.map((item,index)=>(
            // Song row container with click handler for playing
            <div onClick={()=>playWithId(item.id)} key={index} className='grid grid-cols-3 sm:grid-cols-4 gap-3 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer'>
                {/* Song number, thumbnail and name */}
                <p className='text-white'>
                    <b className='mr-4 text-[#a7a7a7]'>{index+1}</b> {/* Song index */}
                    <img className='inline w-10 mr-5' src={item.image} alt="" /> {/* Song thumbnail */}
                    {item.name}
                </p>
                {/* Album name */}
                <p className='text-[15px]'>{albumDatalocal.name}</p>
                {/* Date added - static for demo */}
                <p className='text-[15px]'>3 days ago</p>
                {/* Song duration */}
                <p className='text-[15px] text-center'>{item.duration}</p>
            </div>
        ))
    }
    </>
  )
}

// Export the component for use in other parts of the application
export default DisplayAlbum