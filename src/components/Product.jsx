import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slice";
import { fetchProducts } from "../redux/productSlice";

const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.product.items);
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <div className="flex flex-wrap justify-center mt-24 gap-6 px-6">
      {productSelector.length > 0 &&
        productSelector.map((val) => {
          const inCart = cartSelector.find((item) => item.id === val.id);
          return (
            <div
              key={val.id}
              className="bg-gray-800 text-gray-100 w-64 rounded-xl shadow-md  transition-transform hover:-translate-y-2 overflow-hidden flex flex-col"
            >
              <img
                src={val.thumbnail}
                alt={val.title}
                className="w-full h-48 object-cover"
              />

              <div className="flex flex-col justify-between grow p-4">
                <div>
                  <h3 className="text-lg font-semibold text-blue-400">
                    {val.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Price:{" "}
                    <span className="text-cyan-400 font-semibold">
                      Rs {val.price}
                    </span>
                  </p>
                  <p
                    className={`text-sm ${
                      val.availabilityStatus === "In Stock"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {val.availabilityStatus}
                  </p>
                </div>

                {inCart ? (
                  <button
                    onClick={() => dispatch(remove(val))}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-gray-200 py-2 rounded-md mt-4 font-medium transition-transform active:scale-95"
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    onClick={() => dispatch(add(val))}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mt-4 font-medium transition-transform active:scale-95"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Product;
