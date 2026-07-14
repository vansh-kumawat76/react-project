import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

const buttonHandler = () => {
  setTimeout(() => {
    navigate('/login');
  }, 3000);
  
}
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center rounded-1xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer">
          Cockpits
        </h1>

        {/* Menu */}
        <div className="flex items-center gap-8 text-white font-medium">
          <Link
            to="/"
            className="hover:text-cyan-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-cyan-400 transition duration-300"
          >
            About
          </Link>

          <Link
            to="/support"
            className="hover:text-cyan-400 transition duration-300"
          >
            Support
          </Link>

          <Link
            to="/team"
            className="hover:text-cyan-400 transition duration-300"
          >
            Teams
          </Link>

          <Link
            to="/blog"
            className="hover:text-cyan-400 transition duration-300"
          >
            Blogs
          </Link>
        </div>

        {/* Button */}
        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-300 font-semibold shadow-lg" 
        onClick={buttonHandler}
        >
          Login
        </button>
      </nav>
    </header>
  );
};

export default Header;