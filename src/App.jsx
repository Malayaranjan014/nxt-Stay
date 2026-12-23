import React from 'react'
import Navbar from './components/Navbar'
import { useLocation } from 'react-router-dom'

const App = () => {

  const isOwnerPath=useLocation().pathname.includes("owner"); 
      // the condition return true false show the ui based on the ownerpath result if ower it hide  


  return (

    
    <div>
      { !isOwnerPath && <Navbar /> }
    </div>
  )
}

export default App
