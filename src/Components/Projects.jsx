 import React from 'react'
import Aiagency from "../asset/projects/AI-agency.png"
import doctorweb from "../asset/projects/doctor-app-saas.png"
import makaan from "../asset/projects/makaan.png"
import { Link } from 'react-router-dom'
const Projects= () => {
  return (
      <section className='w-full max-w-7xl mx-auto px-4 my-8 '>
            <div  id="work" className='my-2.5 py-10 px-4 gap-3'>
<h1 className='text-center text-black text-4xl font-bold'>Projects</h1>
</div>

<div className='grid grid-cols-1  lg:grid-cols-2 md:grid-cols-1 min-w-fit gap-2'>
    
      <div className=" block max-w-full p-6 border border-black rounded-3xl shadow-xs">
        <a href="#">
          <img className="rounded w-full hover:scale-105 transition-all duration-200" src={Aiagency} alt="" />
        </a>
        <a href="#">
          <h5 className="mt-6 mb-2 text-2xl font-bold tracking-tight text-heading">AI Automation Agency Website</h5>
        </a>
        <p className="mb-6  text-gray-600">Designed Xtract, a modern B2B SaaS AI automation agency website featuring a sleek, responsive, and SEO-friendly layout, built to showcase AI solutions with smooth animations and a conversion-focused user experience. The design emphasizes clarity, modern visuals, and strong branding to position the agency as a trustworthy AI partner for businesses.
<br /> <br />
The website was strategically structured to highlight key AI services, communicate the brand’s value proposition, and drive lead generation through well-placed calls to action.</p>
        <Link to={'https://saim-anis.github.io/AI-Agency-Website/'} className="inline-flex items-center text-body border-2    shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Live 
          <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m14 0-4 4m4-4-4-4" /></svg></Link>
      </div>
      <div className=" block max-w-full p-6 border border-black rounded-3xl shadow-xs">
        <a href="#">
          <img className="rounded w-full hover:scale-105 transition-all duration-200 " src={doctorweb} alt="" />
        </a>
        <a href="#">
          <h5 className="mt-6 mb-2 text-2xl font-bold tracking-tight text-heading">Hospital Appointment System</h5>
        </a>
        <p className="mb-6 text-gray-600">Designed and developed a Doctor Appointment Management System from scratch, enable patients to book appointments, view doctor availability, and manage schedules in real time. Built dedicated dashboards for doctors and admins to handle appointments, patient records, and availability efficiently. <br /> <br /> Implemented global state management using Redux for seamless data flow developed the frontend with JavaScript + React to ensure type safety, scalability, and maintainable code. Integrated a Node.js backend for secure, dynamic data handling and real-time updates.</p>
        <Link to={'https://doctor-apointment-system.vercel.app'} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium  shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Live 
          <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m14 0-4 4m4-4-4-4" /></svg></Link>
       
      </div>



 <div className=" block max-w-full p-6 border border-black rounded-3xl shadow-xs">
        <a href="#">
          <img className="rounded w-full hover:scale-105 transition-all duration-200 " src={makaan} alt="" />
        </a>
        <a href="#">
          <h5 className="mt-6 mb-2 text-2xl font-bold tracking-tight text-heading">Real Estate Property Management</h5>
        </a>
        <p className="mb-6 text-gray-600">Designed and developed a Real Estate Property Management Website from scratch, enabling users to browse properties, view detailed listings, and filter results based on location, price, and property type. The platform provides a smooth experience for buyers and renters while helping agents showcase properties effectively.
 <br /> <br />
Implemented a clean and responsive frontend using JavaScript and React to ensure scalability and maintainable code. Focused on SEO-friendly structure, fast performance, and intuitive UI/UX design, with backend integration to handle dynamic property data and inquiry management efficiently.</p>
        <Link to={'https://saim-anis.github.io/Makaan-website/'} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium  shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Live 
          <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m14 0-4 4m4-4-4-4" /></svg></Link>
       
      </div>





</div>
</section>
  )
}

export default Projects
