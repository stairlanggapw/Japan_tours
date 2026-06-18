import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Homepage from './components/Homepage'
import About from './components/About'
import Include from './components/Include'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="homepage">
        <Navbar />
        <Homepage/>
      </div>

      <div className="aboutpage">
        <About/>
      </div>

      <div className="toripage">
        <Include/>
        <Contact/>
      </div>

      <div className="footer-bg">
        <Footer/>
      </div>
    </>
  )
}

export default App
