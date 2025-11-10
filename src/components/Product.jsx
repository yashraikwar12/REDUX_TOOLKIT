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
    <div className="content">
      {productSelector.length &&
        productSelector.map((val) => {
          return (
            <div className="grid" key={val.id}>
              <img src={val.thumbnail} alt="" />

              <div>
                <div className="title">{val.title}</div>
                <div className="price">Price: Rs {val.price}</div>
                <div className="availabilityStatus">
                  {val.availabilityStatus}
                </div>
                {cartSelector.find((item) => item.id === val.id) ? (
                  <button
                    onClick={() => dispatch(remove(val))}
                    className="btn btn-disable"
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button onClick={() => dispatch(add(val))} className="btn">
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
