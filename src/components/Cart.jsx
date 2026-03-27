import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <Link
      to="/cart"
      className="relative flex items-center justify-center text-2xl text-blue-400 hover:text-blue-300 transition-colors duration-200"
    >
      <span role="img" aria-label="cart">
        🛒
      </span>

      <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-md">
        {cartSelector.length ? cartSelector.length : "0"}
      </span>
    </Link>
  );
};

export default Cart;
