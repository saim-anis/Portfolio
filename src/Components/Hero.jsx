import React, { useEffect } from 'react'
import heroimage from "../asset/Profile-image.jpg"
import { Link, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedin  } from "react-icons/fa";
import { SiGmail } from "react-icons/si";


const Hero = () => {


const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <div>
        <section id="home" className="bg-white  max-w-7xl mx-auto mt-32">
  <div className=" sm:grid-col grid  justify-center  px-4 py-20  lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
    <div className="mr-auto lg:col-span-7 text-left gap-7 mt-5">
      <h1 className="max-w-2xl mb-4 text-5xl font-extrabold tracking-tight leading-none dark:text-white">
        I'm <span className='text-blue-800'>Muhammad Saim</span>
      </h1>
      <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">
       Working on full-stack web development projects using MongoDB, Express.js, React, and Node.js (MERN stack), gaining practical experience in building scalable applications for both web and mobile platforms. Utilizing React Native to develop smooth and visually appealing mobile UIs across Android and iOS devices.
      </p>
      <div className='flex gap-5'>
        <Link  className="inline-flex items-center justify-center px-3 py-3  text-3xl text-center text-gray-900 border border-gray-300 rounded-full hover:text-blue-800 hover:scale-110 transition-all duration-100 " to={'https://github.com/saim-anis'}>
      
        
      
      <FaGithub />
      </Link>
      
       <Link  className="inline-flex items-center justify-center px-3 py-3  text-3xl text-center text-gray-900 border border-gray-300 rounded-full hover:text-blue-800 hover:scale-110 transition-all duration-100 " to={'https://www.linkedin.com/in/saim-anis-650a41312/'}>
      
        
      
       <FaLinkedin/>
      </Link>
      
      
      <a
  href="mailto:saimjj4501@gmail.com"
  className="inline-flex items-center justify-center px-3 py-3 text-3xl text-center text-gray-900 border border-gray-300 rounded-full hover:text-blue-800 hover:scale-110 transition-all duration-100"
>
  <SiGmail />
</a>

      
      </div>
     
    </div>
    <div className=" lg:col-span-5 lg:flex -mt-10">
      <img className='rounded-3xl w-[400px] h-[400px]'
        src={heroimage}
        alt="mockup"
      />
    </div>
  </div>
</section>

    </div>
  )
}

export default Hero