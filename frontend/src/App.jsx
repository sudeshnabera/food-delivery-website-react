import React from 'react'
import { useState } from 'react'
import './App.css' // Assuming you have a CSS file for styling
import NavBar from './components/NavBar/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Cart from './pages/cart/Cart'
import PlaceOrder from './pages/place_order/PlaceOrder'
import Footer from './components/footer/Footer'
import LoginPage from './components/login_page/LoginPage'
import Verify from "./pages/verify/Verify"
import { ToastContainer } from 'react-toastify';
import MyOrder from './pages/my_order/MyOrder'


const App = () => {
  const [showLoginPage, setShowLoginPage] = useState(false)

  return (
    <>
    <ToastContainer />
    { showLoginPage ? <LoginPage setShowLoginPage={setShowLoginPage}/> : <></> }
      <div className='app'>
        <NavBar setShowLoginPage={setShowLoginPage}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/my/orders" element={<MyOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  
    
  )
}

export default App