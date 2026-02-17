import { createContext, useEffect, useRef, useState } from "react"; // React imports for context, state, effects, and refs /}
import { songsData } from "../assets/assets"; // Importing song data from assets

export const PlayerContext = createContext(); // Creating PlayerContext for global state management

// PlayerContextProvider component - Provides player state and functions to child components

const PlayerContextProvider = (props) => { // Props will contain child components
  const audioRef = useRef(); // Reference to the audio element
  const seekBg = useRef(); // Reference to the seek bar background
  const seekBar = useRef(); // Reference to the seek bar

  const [track, setTrack] = useState(songsData[4]); // Current track state initialized to the 5th song
  const [playStatus, setPlayStatus] = useState(false); // Playback status state (playing or paused)
  const [time, setTime] = useState({ // Time state for current and total time of the track
    currentTime: { // Current playback time
      second: " --",
      minute: "-- ",
    },
    totalTime: {  // Total duration of the track
      second: " --",
      minute: "-- ",
    },
  });

  useEffect(()=>{ // Effect hook to update time and seek bar as the track plays
    setTimeout(()=>{ // Timeout to periodically update
        audioRef.current.ontimeupdate = ()=>{ // Event handler for time updates
            seekBar.current.style.width = ((audioRef.current.currentTime / audioRef.current.duration)*100)+ "%" // Update seek bar width
            setTime({ /// Update time state with current and total time
                currentTime: { // Current time calculation
                  second: Math.floor(audioRef.current.currentTime % 60), // Seconds part
                  minute: Math.floor(audioRef.current.currentTime / 60), // Minutes part
                },
                totalTime: { // Total time calculation
                    second: Math.floor(audioRef.current.duration % 60), // Seconds part
                    minute: Math.floor(audioRef.current.duration / 60), // Minutes part
                },
              })
        }
    },1000) // Update every second
  },[audioRef]) // Dependency array to run effect when audioRef changes

  const play= ()=>{ // Function to play the audio
    audioRef.current.play(); // Start playback
    setPlayStatus(true); // Update play status to true
  }
  const pause= ()=>{ // Function to pause the audio
    audioRef.current.pause(); // Pause playback
    setPlayStatus(false); // Update play status to false
  }

  const playWithId = async (id)=>{ // Function to play a specific track by ID
    await setTrack(songsData[id]) // Set the current track to the selected song
    await audioRef.current.play(); // Start playback
    setPlayStatus(true); // Update play status to true
  }

  const before = async ()=>{ // Function to play the previous track
    if(track.id > 0) // Check if not the first track
    {
        await setTrack(songsData[track.id -1]) // Set to previous track
        await audioRef.current.play(); // Start playback
        setPlayStatus(true); // Update play status to true
    }
  }
  const after = async ()=>{ // Function to play the next track
    if(track.id < songsData.length - 1) // Check if not the last track
    {
        await setTrack(songsData[track.id + 1]) // Set to next track
        await audioRef.current.play(); // Start playback
        setPlayStatus(true); // Update play status to true
    }
  }

  const seekBgClick = async (e)=>{ // Function to handle clicks on the seek bar background
   audioRef.current.currentTime = ((e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration) // Calculate and set new current time based on click position
  }
  const contextValue = { // Context value object containing state and functions to be provided
    audioRef,
    seekBg,
    seekBar,
    track,
    playStatus,
    time,
    setTrack,
    setPlayStatus,
    setTime,
    play,
    pause,
    playWithId,
    before,
    after,
    seekBgClick
  };

  return (
    <PlayerContext.Provider value={contextValue}> {/** Context provider for player state and functions */}
      {props.children} {/* Render child components */}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider; // Exporting PlayerContextProvider for use in the application
