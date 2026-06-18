import React from 'react'
import assets from '../assets/assets'

function Navbar() {
  return (
    <nav className="pt-5 px-16">
        <div className="flex items-center justify-between px-8 py-1 rounded-full bg-white/30 backdrop-blur-lg border-none">
            
            <h2 className="flex items-center gap-2 text-white text-lg font-semibold">
                <img src={assets.global} alt="globe" className="w-5 h-5 invert" />
                JAPAN TOURS
            </h2>

            <ul className="flex gap-10 text-white/80">
                <a href="#home">
                    <li className="relative cursor-pointer after:absolute after:left-0 after:-bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                        Home
                    </li>
                </a>
                <a href="#about">
                    <li className="relative cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                        About
                    </li>
                </a>
                <a href="#include">
                    <li className="relative cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                        Include
                    </li>
                </a>
                <a href="#contact">
                    <li className="relative cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                        Contact
                    </li>
                </a>
            </ul>

            <button className="px-5 py-1.5 outline-none border border-white text-white rounded-full hover:bg-white hover:text-black transition duration-300">
                Book
            </button>

        </div>
    </nav>
  )
}

export default Navbar