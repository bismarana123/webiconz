import React, { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom"; // Import Link from react-router-dom

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClick = (link) => {
    setActiveLink(link);
    setIsOpen(false); // Close the menu when a link is clicked
  };

  return (
    <nav className="fixed top-11 left-0 w-full bg-white border-gray-200 shadow-md z-50">
      <div className="max-w-screen-xl mx-auto flex flex-wrap items-center sm:space-x-[10%] md:justify-between p-5">
        {/* Logo */}
        <a href="#" className="flex items-center md:space-x-3 rtl:space-x-reverse">
          <img className="" src="/images/logo.png" alt="Logo" />
        </a>

        {/* Hamburger Icon for Small Screens */}
        <button
          onClick={toggleMenu}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`w-full md:flex md:w-auto ${isOpen ? "block" : "hidden"} md:block`}>
          <ul className="flex items-center flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            {['Home', 'Services', 'Portfolio', 'About', 'Blog', 'Contact'].map((link) => (
              <li key={link}>
                <Link
                  to={`/${link.toLowerCase()}`} // Update path according to your routes
                  onClick={() => handleClick(link)}
                  className={`pb-2 hover:border-b-2 hover:border-grn ${activeLink === link ? 'border-b-2 border-grn' : ''}`}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          <button className="flex items-center ml-5 bg-grn p-3 rounded text-white font-semibold text-sm border border-grn hover:bg-white hover:text-grn">
            GET A QUOTE
            <IoIosArrowForward className="ml-2 size-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
