import React, {useEffect} from "react";
import "./PlaceOrder.css"; 
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {

  const { getTotalCartAmount,token,url,cartItems,food_list } = useContext(StoreContext);
  const [data, sateData] = useState({
    firstName : "",
    lastName: "",
    email: "",
    street:"",
    city:"",
    state : "",
    zipCode : "",
    country : "",
    phone:'',
  })

  const onChnageHandeler = (e)=>{
    const name = e.target.name
    const value = e.target.value
    sateData({
      ...data,
      [name]:value,

     })
  }
   const handleSubmit = async (e) => {
    e.preventDefault();
    // send `data` to backend
    let orderItems = []
    food_list.map((item)=>{
      if(cartItems[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id]
        orderItems.push(itemInfo)
      }
    })
    let orderData = {
      address : data,
      items : orderItems,
      amount : getTotalCartAmount()+2
    }
    let responce = await axios.post(url+'/api/order/place',orderData,{
      headers:{token}
    })
    if(responce.data.success){
      const session_url = responce.data.session_url
      window.location.replace(session_url)
    }else{
      alert("error")
    }
  };
  const navigate = useNavigate()
  useEffect(()=>{
   if(!token){
      navigate('/cart')
   }else if(getTotalCartAmount()===0){
    navigate('/cart')
   }

  },[token])
  return (
    <form className="place-order" onSubmit={handleSubmit}>
      <div className="place-order-left">
        <p className="title">Delivary Information</p>
        <div className="multi-fields">
          <input required value={data.firstName} name="firstName" onChange={onChnageHandeler} type="text" placeholder="First Name" />
          <input required name="lastName"  value={data.lastName} onChange={onChnageHandeler} type="text" placeholder="Last Name" />
        </div>
        <input required name="email"  value={data.email} type="email" onChange={onChnageHandeler} placeholder="Email Address" />
        <input required type="text"  value={data.street} name="street" onChange={onChnageHandeler} id="" placeholder="Street" />
        <div className="multi-fields">
          <input required name="city"  value={data.city} onChange={onChnageHandeler} type="text" placeholder="City" />
          <input required name="state"  value={data.state} onChange={onChnageHandeler} type="text" placeholder="State" />
        </div>
        <div className="multi-fields">
          <input required name="zipCode"  value={data.zipCode} onChange={onChnageHandeler} type="text" placeholder="Zip Code" />
          <input required name="country"  value={data.country} onChange={onChnageHandeler} type="text" placeholder="Country" />
        </div>
        <input required name="phone"  value={data.phone} onChange={onChnageHandeler} type="text" placeholder="Phone"/>
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-detailes">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-detailes">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() ===0 ? 0 : 2 }</p>
            </div>
            <hr />
            <div className="cart-total-detailes">
              <b>Total</b>
              <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+2}</b>
            </div>
            <button type="submit">PROCEED TO PAYMENT</button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
