import React, { useState } from "react";
import { NavLink ,Link } from "react-router-dom";
import Contactus from "./Contactus";

const Header = () => {
  const [open, setOpen] = useState(false);
 const [isActive, setisActive] = useState(false);
  return (
    <nav className="bg-white fixed w-full z-20 top-0 start-0 border-b border-blue-300 shadow-sm">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4 ">

        {/* Logo */}
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="flex gap-1.5">
            <div className="font-bold text-blue-700 text-xl">{"<"}</div>
            <div>
              <span className="self-center text-xl text-gray-800 font-bold whitespace-nowrap">
                Muhammad Saim
              </span>
            </div>
            <div className="font-bold text-blue-700 text-xl">{"/>"}</div>
          </div>
        </a>

        {/* Buttons Right */}
        <div className="inline-flex md:order-2 space-x-3 md:space-x-0">

          {/* Contact Button */}
          
          <button
            type="button"
            className="cursor-pointer text-white bg-blue-700 hover:bg-blue-800 border border-transparent shadow-sm font-medium rounded-lg text-sm px-4 py-2"
            
          >
            Contact Me
          </button>
          

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            type="button"
            className="inline-flex  items-center p-2 w-10 h-10 justify-center text-sm text-gray-700 rounded-lg md:hidden hover:bg-gray-200"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

       
        <div
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${
            open ? "block" : "hidden"
          }`}
        >
          <ul
            className="font-medium flex flex-col p-4 md:p-0 mt-4 border md:border-0 rounded-lg bg-gray-100 
            md:flex-row md:space-x-8 md:mt-0 md:bg-transparent sm:gap-0 md:gap-0 lg:gap-0 gap-10  text-start"
          >
            <NavLink
              to="/#home"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : "text-black"
              
              }
            >
              Home
            </NavLink>

           
            <NavLink
              to="/about#me"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : "text-black"
              }
            >
              About
            </NavLink>
           

            <NavLink
              to="/skills#skills"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : "text-black"
              }
            >
              Skills
            </NavLink>

             <NavLink
              to="/exp"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : "text-black"
              }
            >
             Experience
            </NavLink>

             <NavLink
              to="/projects#work"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : "text-black"
              }
            >
              Projects
            </NavLink>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
