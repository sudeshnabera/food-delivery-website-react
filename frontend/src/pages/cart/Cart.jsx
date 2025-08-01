import React, { useContext } from 'react'
import './Cart.css' 
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { food_list,cartItems,removeFromCart,getTotalCartAmount,url } = useContext(StoreContext);

  const navigate = useNavigate();
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br/>
        <hr/>
        {food_list.map((item, index) => {
            if(cartItems[item._id] > 0) {
              return (
                <div>
                    <div className="cart-items-title cart-item-items" key={index}>
                      <img src={url+"/images/"+item.image} alt={item.name} className='cart-item-image' />
                      <p className='cart-item-title'>{item.name}</p>
                      <p className='cart-item-price'>${item.price}</p>
                      <p className='cart-item-total'>{ cartItems[item._id]}</p>
                      <p className='cart-item-total'>${(item.price * cartItems[item._id]).toFixed(2)}</p>
                      <p className='cart-item-remove' onClick={() => removeFromCart(item._id)}>X</p>
                    </div>
                    <hr />
                </div>
              )
            }
        })}
      </div>
      <div className="cart-bottom">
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
            <button onClick={()=>navigate('/place-order')} className='cart-checkout-button'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have promo code, Enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder='Enter Promo Code' />
              <button>Apply</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart