import React from 'react'
import {
  FaInstagram,
  FaFacebookF,
  FaTelegramPlane,
  FaYoutube,
  FaGoogle,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-950 py-12 text-white">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <p className="text-sm text-white/80">
          Privacy Policy
          <span className="mx-3">|</span>
          Terms of Use
          <span className="mx-3">|</span>
          Contact Support
        </p>

        <p className="text-sm text-white/60 mt-2">
          Copyright © JapanTours.com. All Rights Reserved
          <span className="mx-2">|</span>
          Designed by{" "}
          <a
            href="https://stairlanggapw.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition"
          >
            stairlanggapw.github.io
          </a>
        </p>

        <div className="flex justify-center gap-4 mt-6">

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white
              text-amber-400
              flex items-center justify-center
              transition
              cursor-pointer
              hover:-translate-y-1
            "
          >
            <FaFacebookF />
          </button>

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white
              text-amber-400
              flex items-center justify-center
              transition
              cursor-pointer
              hover:-translate-y-1
            "
          >
            <FaInstagram />
          </button>

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white
              text-amber-400
              flex items-center justify-center
              transition
              cursor-pointer
              hover:-translate-y-1
            "
          >
            <FaGoogle />
          </button>

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white
              text-amber-400
              flex items-center justify-center
              transition
              cursor-pointer
              hover:-translate-y-1
            "
          >
            <FaTelegramPlane />
          </button>

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white
              text-amber-400
              flex items-center justify-center
              transition
              cursor-pointer
              hover:-translate-y-1
            "
          >
            <FaYoutube />
          </button>

        </div>

      </div>

    </footer>
  )
}

export default Footer;