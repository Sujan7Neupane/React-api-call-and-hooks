import React from "react";
import { Link } from "react-router";

const Header = () => {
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
        <Link to="/about" className="hover:text-gray-300 transition-colors">
          About
        </Link>
        <Link to="/profile" className="hover:text-gray-300 transition-colors">
          Profile
        </Link>
      </nav>
    </header>
  );
};

export default Header;
