import React from 'react'
import Navbar from './components/Navbar'
import { Route,Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home';
import Footer from './components/Footer';
import AllRooms from './pages/AllRooms';
import RoomDetails from './pages/RoomDetails';
import MyBooking from './pages/MyBooking';
import HotelRegistation from './components/HotelRegistation';
import Layout from './pages/hotelOwner/Layout';
import Dashboard from './pages/hotelOwner/Dashboard';
import Addroom from './pages/hotelOwner/Addroom';
import ListRoom from './pages/hotelOwner/ListRoom';

const App = () => {

  const isOwnerPath=useLocation().pathname.includes("owner"); 
      // the condition return true false show the ui based on the ownerpath result if ower it hide  


  return (

    
    <div>
      { !isOwnerPath && <Navbar /> }

      {/* for register popup */}
      { false && <HotelRegistation />}

      {/* for different navigates routes  */}
      <div className='min-h-[70vh]'>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<AllRooms />} />
            <Route path="/room/:id" element={<RoomDetails />} />
            <Route path="/my-bookings" element={<MyBooking />} />
            <Route path='/owner' element={<Layout />}>

                <Route index element={<Dashboard />} />
                <Route path='add-room' element={<Addroom />} />
                <Route path='list-room' element={<ListRoom  />} />




            </Route>

        </Routes>


      </div>

      <Footer />

    </div>
  )
}

export default App
