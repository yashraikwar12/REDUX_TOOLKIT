import React from "react";
import Cart from "./Cart";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-900 text-gray-100 shadow-lg border-b border-gray-700 flex justify-between items-center px-10 py-4">
      <div className="text-2xl font-bold text-blue-400 tracking-wide cursor-pointer">
        E-commerce Store
      </div>
<div className="flex gap-3.5 items-center">
      <nav>
        <ul className="flex gap-8 text-gray-300">
          <li>
            <Link
              to="/"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Home
            </Link>
          </li>
        </ul>
      </nav>
      <div>
        <Cart />
      </div>
</div>
    </header>
  );
};

export default Header;
