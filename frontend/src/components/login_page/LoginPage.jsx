import React, { useContext } from 'react'
import './LoginPage.css' // Assuming you have a CSS file for styling
import { assets } from '../../assets/assets';
import { useState } from 'react';
import { StoreContext } from "../../context/StoreContext";
import { toast } from 'react-toastify'
import axios from 'axios';

const LoginPage = ({setShowLoginPage}) => {

    const { url,token,setToken  } = useContext(StoreContext);
    const [currentState, setCurrentState] = useState('Login');
    
    const [data, setData] = useState({
        name: '',
        email: '',
        password: ''})

    const handleSubmit = (e) => {
        e.preventDefault();
       const name = e.target.name
       const value = e.target.value
        setData(data => ({
            ...data,
            [name]: value
          
        }));
    };  
    
    const handleLogin = async (e) => {
        e.preventDefault();
        let apiUrl = url;
        if (currentState === "Login") {
            apiUrl += '/api/user/login';
        }else {
            apiUrl += '/api/user/register';
        }
        const response = await axios.post(apiUrl, data);
        if (response.data.success) {
            setToken(response.data.token);
            localStorage.setItem('token', response.data.token);
            setShowLoginPage(false);
            toast.success('Created Account Successfully');
        } else {
            toast.error('Login Failed');
        }
       
    }

  return (
    <div className='login-page'>
        <form onSubmit={handleLogin} className='login-page-contaner'>
            <div className='login-page-title'>
                <h2>{currentState}</h2>
                <img src={assets.cross_icon} onClick={()=>setShowLoginPage(false)} alt="" />
            </div>
            <div className="login-page-inputs">
                {currentState === "Login" ?  <></> 
                : <input type="text" name='name' onChange={handleSubmit} value={data.name} placeholder='Your Name' required />  }
                
                <input type="email"  name='email' onChange={handleSubmit} value={data.email} placeholder='Your Email' required />
                <input type="password"  name='password' onChange={handleSubmit} value={data.password} placeholder='password' required />
                <button type='submit'>{currentState === "Sign Up" ? "Create Account" : "Login"}</button>
                <div className="login-page-condition">
                    <input type="checkbox" id="terms" required/>
                    <p>By continuing, i agree to the terms of use & privacy Policy</p>
                </div>
                {currentState === "Login" ? 
                <p>Create a New account? <span onClick={()=>setCurrentState('Sign Up')}>Click Here</span></p> :                
                <p>Already have an account? <span onClick={()=>setCurrentState('Login')}>Login Here</span> </p>
                }
                
            </div>
        </form>
    </div>
  )
}

export default LoginPage