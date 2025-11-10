import React from "react";
import Cart from "./Cart";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <header>
        <div className="logo">REDUX-TOOLKIT</div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/">Products</Link>
            </li>
          </ul>
        </nav>
        <Cart />
      </header>
    </div>
  );
};

export default Header;
