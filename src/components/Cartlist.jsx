import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { remove, res } from "../redux/slice";
import { useNavigate } from "react-router-dom";

const Cartlist = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [cartItems, setCartItems] = useState(cartSelector);

  const handleQuantity = (id, quan) => {
    const quantity = parseInt(quan) > 1 ? parseInt(quan) : 1;
    const cartTemp = cartSelector.map((val) => {
      return val.id == id ? { ...val, quantity } : val;
    });
    console.log(cartTemp[0].quantity);

    setCartItems(cartTemp);
  };
  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const handlePlacedOrder = () => {
    dispatch(res());
    alert("order placed");
    localStorage.clear();
    navigate("/");
  };
  return (
    <div className="max-w-4xl mx-auto mt-28 mb-10 p-6 bg-gray-800 text-gray-100 rounded-xl border border-gray-700 shadow-lg">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-blue-400">
          Your Cart Items
        </h2>
      </div>

      {cartItems.length > 0 ? (
        cartItems.map((val) => (
          <div
            key={val.id}
            className="flex items-center gap-5 bg-gray-900 p-4 mb-5 rounded-lg hover:scale-[1.02] transition-transform duration-200"
          >
            <img
              className="w-24 h-24 rounded-md object-cover border border-gray-700"
              src={val.thumbnail}
              alt={val.title}
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-blue-300">
                {val.title}
              </h3>
              <p className="text-gray-400 text-sm">{val.brand}</p>

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700">
                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  onChange={(e) => handleQuantity(val.id, e.target.value)}
                  className="cart-quantity w-18 h-9 bg-white text-center text-black border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex items-center gap-4">
                  <span className="text-cyan-400 font-semibold text-lg">
                    $
                    {val.quantity
                      ? (val.price * val.quantity).toFixed(2)
                      : val.price}
                  </span>
                  <button
                    onClick={() => {
                      dispatch(remove(val));
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition-transform active:scale-95"
                  >
                    Remove Item
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-400 text-lg mt-10">
          Your cart is empty.
        </p>
      )}

      {cartItems.length > 0 && (
        <div className="flex justify-end items-center gap-3 border-t border-gray-700 pt-5 mt-6 text-xl font-semibold text-blue-400">
          <h3>Total:</h3>
          <span className="text-gray-100">
            $
            {cartItems
              .reduce(
                (acc, val) =>
                  val.quantity
                    ? acc + val.price * val.quantity
                    : acc + val.price,
                0
              )
              .toFixed(2)}
          </span>
        </div>
      )}
      <button
        onClick={() => handlePlacedOrder()}
        className="my-5 mx-5 py-3 px-5 rounded-md bg-red-600"
      >
        Place order
      </button>
    </div>
  );
};

export default Cartlist;
