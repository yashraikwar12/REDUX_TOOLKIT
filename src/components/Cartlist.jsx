import React from "react";
import { useSelector } from "react-redux";

const Cartlist = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart Items</h2>
      </div>

      {cartSelector.length > 0 ? (
        cartSelector.map((val) => (
          <div key={val.id} className="cart-item">
            <img
              className="cart-item-image"
              src={val.thumbnail}
              alt={val.title}
            />
            <div className="cart-item-details">
              <h3 className="cart-item-title">{val.title}</h3>
              <p className="cart-item-brand">{val.brand}</p>
              <div className="cart-item-price">
                <span>₹{val.price}</span>
              </div>
              <button className="cart-item-remove-btn">Remove Item</button>
            </div>
          </div>
        ))
      ) : (
        <p className="empty-cart">Your cart is empty.</p>
      )}

      <div className="cart-total-line">
        <h3>Total:</h3>
        <span>
          ₹{cartSelector.reduce((acc, val) => acc + val.price, 0).toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default Cartlist;
