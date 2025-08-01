import React from 'react'
import './NavBar.css'
import {assets} from '../../assets/assets' // Adjust the path as necessary
const NavBar = () => {
  return (
    <div className='nav-bar'>
        <img src={assets.logo} alt="" className='logo'/>
        <img src={assets.profile_image} alt="" className='profile' />
    </div>
  )
}

export default NavBar