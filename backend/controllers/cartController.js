import express from "express";
import userModel from "../models/userModel.js";

// add items to user cart
const addToCart = async (req, res) => {
    
    try {
        let userData = await userModel.findById(req.body.userId );
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }
        let cartItems =  await userData.cartData;
        if (!cartItems[req.body.itemId]) {
            cartItems[req.body.itemId] = 1;
        }else {
            cartItems[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: cartItems });
         res.json({ success: true, message: "Added to cart" });
    }catch (error) {
        return res.json({ success: false, message: "Server error" });
    }
}

// removed items from user cart
const removeFromCart = async (req, res) => {
    try{
        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }
        let cartItems = await userData.cartData;
         console.log(cartItems);
        if (cartItems[req.body.itemId]>0) {
            cartItems[req.body.itemId] -= 1;
            return res.json({ success: false, message: "Item not found in cart" });
        }
       await userModel.findByIdAndUpdate(req.body.userId, { cartData: cartItems })
        res.json({ success: true, message: "Remove from cart" });
    }catch (error) {
        return res.json({ success: false, message: "Server error" });
    }
}

// get user cart items
const getCartItems = async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    } 
   
    
    let cartItems = await userData.cartData;
     console.log(cartItems);
     res.json({ success: true, cartItems });
    }catch (error) {
        return res.json({ success: false, message: "Server error" });
    }  
}

export { addToCart, removeFromCart, getCartItems };