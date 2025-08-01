import React,{ useContext } from 'react'
import './FoodItem.css' // Assuming you have a CSS file for styling
import { assets } from '../../assets/assets'
import { StoreContext } from "../../context/StoreContext";


const FoodItem = ({id,name,image,description,price}) => {

  const { cartItems, addToCart, removeFromCart,url } = useContext(StoreContext);

  return (
    <div className='food-item'>
        <div className='food-item-image-container'>
            <img className='food-item-image' src={url+"/images/"+image} alt='' />  
            {!cartItems[id] ? <img className="add"  onClick={()=>addToCart(id)} src={assets.add_icon_white} /> : 
            <div className='food-item-counter'>
              <img src={assets.remove_icon_red} alt="" onClick={()=>removeFromCart(id)}/>
              <p>{cartItems[id]}</p>
              <img src={assets.add_icon_green} alt="" onClick={()=>addToCart(id)}/>
            </div>  }
        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt='star' className='food-item-rating-star'/>
            </div>
            <p className="food-item-desc">{description}</p>
            <p className="food-item-price">{price}</p>
        </div>
    </div>
  )
}

export default FoodItem