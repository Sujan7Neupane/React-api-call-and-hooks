import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { CartContext } from "../context/cartContext";

const Header = () => {
  const { cart } = useContext(CartContext);
  return (
    <header className="flex bg-purple-600 text-white shadow justify-between px-5 h-15 items-center">
      <h1 className="text-xl font-bold">Todo</h1>

      <nav className="flex items-center gap-6 text-sm font-medium">
        <Link to="/" className="hover:text-gray-300 transition-colors">
          Home
        </Link>
        <Link to="/contact" className="hover:text-gray-300 transition-colors">
          Contact
        </Link>
        <Link to="/product" className="hover:text-gray-300 transition-colors">
          Product
        </Link>
        <Link to="/about" className="hover:text-gray-300 transition-colors">
          About
        </Link>
        <Link to="/profile" className="hover:text-gray-300 transition-colors">
          Profile
        </Link>
        <Link
          to="/cart"
          className="flex items-center gap-2 hover:text-gray-300 transition-colors"
        >
          Cart
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {cart.length}
          </span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
