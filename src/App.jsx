import React from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from './Components/About'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Footer from './Components/Footer'
import Contactus from './Components/Contactus'
import Certificates from './Components/Certificates'





const App = () => {

<Routes>
  
    <Route path="/about" element={<About />} />
      
  </Routes>
  

  return (
    
    <div >
      
      <Header/>
      <Hero />
      <About/>
      <Skills />
      <Projects />
      <Certificates />
      <Contactus/>
      <Footer />
    </div>
  )
}

export default App