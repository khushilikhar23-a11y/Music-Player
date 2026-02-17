import React, { useEffect, useState } from 'react'
import Home from './components/Home'
import Opening from './components/Opening'

function App() {

 const [isSplashVisible, setSplashVisible] = useState(true); {/* Splash screen visibility state , setSplashVisible function to update visibility */}

 useEffect(()=>{
  const timer = setTimeout(()=>{
    setSplashVisible(false);
  },4000)

  return ()=> clearTimeout(timer); {/* Cleanup timeout on unmount */}
 },[])


  return (
    <>
    {isSplashVisible && <Opening/>} {/* Render Opening component if splash is visible */}
    <Home/>
    </>
  )
}

export default App