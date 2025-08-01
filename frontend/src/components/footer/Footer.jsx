import React from 'react'
import './Footer.css' // Assuming you have a CSS file for styling
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src = {assets.logo} alt="logo" className='footer-logo' />
                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout</p>
                <div className="footer-social-icon">
                    <img src={assets.facebook_icon} alt="facebook" />
                    
                    <img src={assets.twitter_icon} alt="twitter" />
                    <img src={assets.linkedin_icon} alt="instagram" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 1234567890</li>
                    <li>contact@tomato.com</li>
                </ul> 
            </div>
        </div>
        <hr />
        <div className="footer-copyright">
            <p>Copyright 2025 © Tomato.com - All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer