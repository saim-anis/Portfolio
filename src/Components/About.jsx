import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom';


const About = () => {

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
        <section id="me" className="bg-blue-800 px-6 py-2 max-h-[900px] max-w-7xl mx-auto">
  <div className=" sm:grid-col grid w-full mt-[2%]  px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-10 lg:grid-cols-12">
    <div className="mr-auto lg:col-span-7 text-left gap-7">
      <h1 className="max-w-2xl mb-4 text-5xl font-extrabold tracking-tight leading-none">
        <span className='text-white'>Who I Am</span>
      </h1>
      <p className="max-w-2xl mb-6 font-light text-gray-200 lg:mb-8 ">
      I'm a Software Engineer and Full Stack Developer passionate about building efficient, scalable, and user-friendly web applications. I specialize in creating modern digital solutions that deliver real value to users and businesses. <br /> <br />

Currently, I’m working as a Full Stack Developer at Saylani Tech Limited, where I contribute to the development of Learning Management Systems and other large-scale web platforms. Over the course of my journey, I’ve successfully completed more than 50 projects, ranging from frontend interfaces to full-stack applications.
      </p>
     </div>
     
    
    <div className='max-w-2xl sm:grid-col grid  lg:py-16 lg:grid-cols lg:col-span-5 '>
        <h2 className='font-bold text-2xl font-san-serif text-black  mb-2.5'>Education</h2>
        {/* <hr className='w-[110px]' /> */}
 <div className='w-full flex flex-col border-l-3 border-white p-2 '> 
            <h1 className='font-bold text-white'>Govt Boys Degree College </h1>
            <h2 className='text-gray-500'>Intermediate in Computer Science</h2>
        <p className='text-gray-500'>2024 - in progress</p>
        </div>
        <div className='w-full flex flex-col border-l-3 border-white my-4 p-2 '> 
            <h1 className='font-bold text-white'>Saylani Mass IT Training (SMIT)</h1>
            <h2 className='text-gray-500'>Mern Stack Development</h2>
        <p className='text-gray-500'>2024 - 2025</p>
        </div>








        
        
    </div>
  </div>
</section>

    </div>
  )
}

export default About