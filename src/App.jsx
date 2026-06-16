import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Homepage from './components/Homepage'

function App() {
  return (
    <>
      <div className="homepage">
        <Navbar />
        <Homepage/>
      </div>

      <div className="aboutpage">
        {/* About Content */}
      </div>

      <div className="yoshidapage">
        {/* Yoshida Content */}
      </div>
    </>
  )
}

export default App
