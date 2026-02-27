import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
        <footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
  <div className="w-full max-w-screen-7xl mx-auto p-4 md:py-8">
    <div className="sm:flex sm:items-center sm:justify-between">
     {/* Logo */}
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="flex gap-1.5">
            <div className="font-bold text-blue-700 text-xl">{"<"}</div>
            <div>
              <span className="self-center text-xl text-black font-bold whitespace-nowrap">
                Muhammad Saim
              </span>
            </div>
            <div className="font-bold text-blue-700 text-xl">{"/>"}</div>
          </div>
        </a>
       <ul
                  className="font-medium flex  gap-4 px-4 md:p-0 mt-4 border md:border-0 rounded-lg bg-gray-100 
                  md:flex-row md:space-x-8 md:mt-0 md:bg-transparent"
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
    <hr className="my-6 border-default sm:mx-auto lg:my-8 " />
    <span className="block text-sm  text-center">
      © {new Date().getFullYear()}{" "}
      <a href="#" className="hover:underline">
        Saim Dev™
      </a>
      . All Rights Reserved.
    </span>
  </div>
</footer>

    </div>
  )
}

export default Footer