import React from 'react'
import git from '../asset/git.png'
import javascript from "../asset/js.png"
import ts from "../asset/typescript.png"
import nodejs from "../asset/nodejs.png"
import react from "../asset/reactjs.png"
import css from "../asset/css-3.png"
import html from "../asset/html-5.png"
import redux from "../asset/redux-original.svg"
import firebase from "../asset/firebase.png"
import sass from "../asset/sass-original.svg"
import tailwind from "../asset/tailwind.svg"
import bootstrap from "../asset/bootstrap.svg"
import chart from "../asset/chartjs.svg"
import mongodb from "../asset/mongodb.svg"




const Skills = () => {
 
  return (
    <div>
        <section className='w-full max-w-7xl mx-auto px-4 my-8 '>
            <div id='skills' className='my-2.5 py-10 px-4 gap-3'>
<h1 className='text-center text-black text-4xl font-bold'>Skills I Have</h1>
<div className='grid  grid-cols-3 md:grid-cols-5  lg:grid-cols-8  justify-center gap-5 my-2.5 py-10 ' >


{/* ------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={javascript} alt="" />
     <h1 className='text-center mt-3 text-blue-700'>Javascript</h1></div> 
     {/* -------------- */}
{/* ------------- */}
{/* ------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={ts} alt="" />
     <h1 className='text-center mt-3 text-blue-700'>Typescript</h1></div> 
     {/* -------------- */}
     {/* ------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={react} alt="" />
     <h1 className='text-center mt-3 text-blue-700'>React js</h1></div> 
     {/* -------------- */}
     {/* ------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={nodejs} alt="" />
     <h1 className='text-center mt-3 text-blue-700'>Node</h1></div> 
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={git} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Git</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={redux} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Redux</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={firebase} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Firebase</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={mongodb} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Mongodb</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={tailwind} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Tailwind</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={sass} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>SaSS</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={bootstrap} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Bootstrap</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={html} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Html</h1></div> 
     {/* -------------- */}
     {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={chart} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>Chart js</h1></div> 
     {/* -------------- */}
   {/* -------------- */}
     <div className='border border-gray-200 py-5 rounded-2xl flex flex-col justify-center items-center h-28 w-28  hover:scale-120 transition-all'><img className='animate-bounce w-16 hover:rotate-4 transition-all'  src={css} alt="" />
     <h1 className='text-center mt-3  text-blue-700'>CSS</h1></div> 
     {/* -------------- */}
  


</div>
            </div>
        </section>
    </div>
  )
}

export default Skills