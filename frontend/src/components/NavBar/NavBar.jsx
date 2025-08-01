import React from 'react'
import './NavBar.css' // Assuming you have a CSS file for styling
import {assets} from '../../assets/assets' // Adjust the path as necessary
import { useState, useContext } from 'react'
import { Link } from 'react-router-dom';
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from 'react-router-dom';

const NavBar = ({setShowLoginPage}) => {
  const navigate = useNavigate();
  const { getTotalCartAmount,token,setToken } = useContext(StoreContext);
  const [menu, setMenu] = useState("home");
  const logout = () => {
    localStorage.removeItem("token")
    setToken("");
    navigate("/");
  }
  return (
    <div className='nav-bar'>
       <Link to="/"> <img src={assets.logo} alt="" className='logo'/></Link>
      <ul className='navbar-menu'>
        <li className={menu==='home' ? 'active':""} onClick={() => setMenu("home")} >Home</li>
        <li className={menu==='menu'? 'active':'' } onClick={() => setMenu("menu")}>Menu</li>
        <li className={menu==='mobile-app'? 'active':''} onClick={() => setMenu("mobile-app")}>Mobile-App</li>
        <li className={menu==='contact-us'? 'active':''} onClick={() => setMenu("contact-us")}>Contact Us</li>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt="" />
        <div className='search-bar-icon'>
            <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
            
            <div className={getTotalCartAmount() === 0 ?"" : "dot"}></div>
        </div>
        {!token ? <button onClick={()=>setShowLoginPage(true)}> Sign In</button> :
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <div className="profile-dropdown">
              <ul>
                <li onClick={()=>navigate('/my/orders')}>
                  <img src={assets.bag_icon} alt="" />
                  <p>Orders</p>
                </li>
                <hr />
                <li onClick={logout}>
                  <img src={assets.logout_icon} alt="" />
                  <p>Logout</p>
                </li>
              </ul>
            </div>
          </div>
        }
     </div>
    </div>
  )
}

export default NavBar