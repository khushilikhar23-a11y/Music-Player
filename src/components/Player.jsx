// Required React imports and assets
import React, { useContext } from "react";
import { assets, songsData } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

// Player component - Controls music playback and displays current track info
const Player = () => {
  // Get player control functions and state from PlayerContext
  const { seekBar, seekBg, play, pause, playStatus, track, time, after, before, seekBgClick } =
    useContext(PlayerContext);
  return (
    // Main player container - fixed height at bottom of screen
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      {/* Left section - Current track info (hidden on mobile) */}
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12" src={track.image} alt="" />
        <div>
          <p>{track.name}</p>
          {/* Truncate description if too long */}
          <p>{track.desc.slice(0, 16) + "..."}</p>
        </div>
      </div>

      {/* Center section - Playback controls and progress bar */}
      <div className="flex flex-col items-center gap-1 m-auto">
        {/* Playback control buttons */}
        <div className="flex gap-4">
          {/* Shuffle button */}
          <img
            className="w-4 cursor-pointer"
            src={assets.shuffle_icon}
            alt=""
          />
          {/* Previous track button */}
          <img onClick={before} className="w-4 cursor-pointer" src={assets.prev_icon} alt="" />
          {/* Play/Pause button - conditional rendering based on playStatus */}
          {playStatus ? (
            <img
              onClick={pause}
              className="w-4 cursor-pointer"
              src={assets.pause_icon}
              alt=""
            />
          ) : (
            <img
              onClick={play}
              className="w-4 cursor-pointer"
              src={assets.play_icon}
              alt=""
            />
          )}
          {/* Next track button */}
          <img onClick={after} className="w-4 cursor-pointer" src={assets.next_icon} alt="" />
          {/* Loop button */}
          <img className="w-4 cursor-pointer" src={assets.loop_icon} alt="" />
        </div>

        {/* Progress bar and time display */}
        <div className="flex items-center gap-5">
          {/* Current time */}
          <p>{time.currentTime.minute}:{time.currentTime.second}</p>
          {/* Progress bar container */}
          <div
            ref={seekBg} onClick={seekBgClick}
            className="w-[60vw] max-w-[500px] bg-gray-300 rounded-full cursor-pointer"
          >
            {/* Progress indicator */}
            <hr
              ref={seekBar}
              className="h-1 border-none w-0 bg-green-800 rounded-full"
            />
          </div>
          {/* Total duration */}
          <p>{time.totalTime.minute}:{time.totalTime.second}</p>
        </div>
      </div>

      {/* Right section - Additional controls (hidden on mobile) */}
      <div className="hidden lg:flex items-center gap-2 opacity-75">
        {/* Additional control icons */}
        <img className="w-4" src={assets.play_icon} alt="" />
        <img className="w-4" src={assets.mic_icon} alt="" />
        <img className="w-4" src={assets.queue_icon} alt="" />
        <img className="w-4" src={assets.speaker_icon} alt="" />
        <img className="w-4" src={assets.volume_icon} alt="" />
        {/* Volume slider */}
        <div className="w-20 bg-slate-50 h-1 rounded"></div>
        {/* Mini player and zoom controls */}
        <img className="w-4" src={assets.mini_player_icon} alt="" />
        <img className="w-4" src={assets.zoom_icon} alt="" />
      </div>
    </div>
  );
};

// Export the component for use in the main application
export default Player;
