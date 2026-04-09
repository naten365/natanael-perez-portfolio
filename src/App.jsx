// React Components
import { useState } from 'react'

// Components whose function is to be sections
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'

// Styles
import './index.css'
import './App.css'

function App() {

  return (
    <>
     <Header/>
     <Hero/>
     <Projects/>
     <Experience/>
     <Footer/>
    </>
  )
}

export default App
