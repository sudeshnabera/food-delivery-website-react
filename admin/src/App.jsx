import React from 'react'
import NavBar from './components/nav_bar/NavBar'
import SideBar from './components/side_bar/SideBar'
import { Route, Routes } from 'react-router-dom'
import Add from './pages/add/add'
import List from './pages/list/list'
import Orders from './pages/orders/Orders'
 import { ToastContainer } from 'react-toastify';

const App = () => {
  const url = 'http://localhost:4000'
  return (
    <div>
      <ToastContainer />
      <NavBar />
      <hr />
      <div className="app-content">
        <SideBar />
        <Routes>
          <Route path='/add' element={<Add url= {url}/>}/>
          <Route path='/list' element={<List url= {url}/>}/>
          <Route path='/orders' element={<Orders url= {url}/>}/>
        </Routes>
      </div>

    </div>

  )
}

export default App