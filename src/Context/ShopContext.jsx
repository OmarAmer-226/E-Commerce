import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length; index++) {
    //all_product.forEach((product) => {cart[product.id] = 0;}دي بديل افضل من ال foor loop
    cart[index] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [cartItems, setCartItem] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItem((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1,
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({     // استخدمت call back fun عشان react state asynchronous ,ولو حصل تحديث كتير بسرعة ال prev يضمن ان كل تحديث شغال علي احدث state
      ...prev,
      [itemId]: prev[itemId] > 0 ? prev[itemId] - 1 : 0,   //setCartItem((prev)=>({...prev,[itemId]:prev[itemId]-1}))دة ممكن يرجع سالب
    }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) { 
        let itemInfo = all_product.find(
          (product) => product.id === Number(item),   // استخدمت نمبر عشان الkey بيرجع string
        );
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItems = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItems += cartItems[item];
      }
    }
    return totalItems;
  };

  const ContextValue = {
    getTotalCartItems,
    getTotalCartAmount,
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
  };
  return (
    <ShopContext.Provider value={ContextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};
export default ShopContextProvider;
