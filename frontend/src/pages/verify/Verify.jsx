import React, { useEffect } from 'react'
import "./Verify.css"
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'

const Verify = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    const {url} = useContext(StoreContext)
    const navigate = useNavigate();

    const verifyPayment = async ()=>{
      const responce = await axios.post(url+"/api/order/verify",{success,orderId})
      if (responce.data.success) {
        navigate("/my/orders")
      }else{
        navigate("/")
      }
    }
    useEffect(()=>{
      verifyPayment()
    },[])
  return (
    <div className='verify'>
        <div className="spinner">
            
        </div>
    </div>
  )
}

export default Verify