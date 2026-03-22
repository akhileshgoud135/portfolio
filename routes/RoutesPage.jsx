import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import About from '../components/About'
import Home from '../components/Home'
import Certificates from '../components/Certificates'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import MainLayout from '../Layout/MainLayout'

const RoutesPage = () => {
  return (
    <div>
         
      <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="skills" element={<Skills />} />
        <Route path="projects" element={<Projects />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
         
    </div>
  )
}

export default RoutesPage