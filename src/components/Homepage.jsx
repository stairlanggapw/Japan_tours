import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTelegramPlane,
} from "react-icons/fa";
import assets from '../assets/assets'

function Homepage() {
  const destinations = [
    {
        image: assets.tokyo,
        title: "Tokyo",
        desc: "Modern Culture",
    },
    {
        image: assets.kyoto,
        title: "Kyoto",
        desc: "Ancient Temples",
    },
    {
        image: assets.osaka,
        title: "Osaka",
        desc: "Street Life",
    },
    {
        image: assets.ramen,
        title: "Ramen",
        desc: "Food Journey",
    },
    {
        image: assets.sakura,
        title: "Sakura",
        desc: "Spring Season",
    },
  ];

  return (
    <section className="relative min-h-screen px-16 pt-20" id="home">
      <div>
        <h1 className="hero-title text-white/70 font-bold text-[10rem] leading-none">
          JAPAN
        </h1>

        <p className="mt-4 font-bold text-gray uppercase tracking-[0.3em] text-sm">
          Discover The Land Of The Rising Sun
        </p>
      </div>

      <div className="absolute right-16 -translate-y-1/1 flex flex-col gap-4">
        <button className="w-15 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition">
          <FaInstagram />
        </button>

        <button className="w-15 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition">
          <FaFacebookF />
        </button>

        <button className="w-15 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition">
          <FaTelegramPlane />
        </button>
      </div>

      <div className="absolute bottom-10 left-16 right-16 flex items-end gap-5">
        <div className="flex gap-4 overflow-x-auto">
          {destinations.map((item, index) => (
            <div
                key={index}
                className="cursor-cell w-40 h-60 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md flex flex-col justify-end p-4 hover:-translate-y-2 transition duration-300 relative overflow-hidden border-none"
            >
                <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="relative z-10">
                <h3 className="text-white font-semibold">
                    {item.title}
                </h3>

                <p className="text-white/70 text-sm">
                    {item.desc}
                </p>
                </div>
            </div>
            ))}
        </div>

        <button className="bg-white transition-color text-black px-10 py-4 cursor-pointer font-semibold hover:-translate-y-1 hover:bg-gray-200 transition">
          Book →
        </button>
      </div>
    </section>
  );
}

export default Homepage;