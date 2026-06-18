import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTelegramPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="relative px-8 text-white -mt-30" id="contact">
        <div className="max-w-7xl mx-auto">

            <div className="flex flex-col lg:flex-row items-start justify-between gap-12">

                <div
                    className="
                    w-full
                    max-w-[500px]
                    bg-white/10
                    backdrop-blur-md
                    border border-white/10
                    rounded-[30px]
                    p-8
                    "
                >
                    <h2 className="text-4xl font-light leading-tight mb-10">
                    Want to join us,
                    <br />
                    but still have questions?
                    </h2>

                    <form className="flex flex-col gap-6">

                    <div>
                        <label className="block text-white/70 mb-2">
                        Your name
                        </label>

                        <input
                        type="text"
                        className="
                            w-full
                            bg-transparent
                            border-b
                            border-white/40
                            pb-2
                            outline-none
                            focus:border-amber-400
                        "
                        />
                    </div>

                    <div>
                        <label className="block text-white/70 mb-2">
                        Phone number
                        </label>

                        <input
                        type="text"
                        className="
                            w-full
                            bg-transparent
                            border-b
                            border-white/40
                            pb-2
                            outline-none
                            focus:border-amber-400
                        "
                        />
                    </div>

                    <div>
                        <label className="block text-white/70 mb-2">
                        Comment
                        </label>

                        <textarea
                        rows="2"
                        className="
                            w-full
                            bg-transparent
                            border-b
                            border-white/40
                            pb-2
                            outline-none
                            resize-none
                            focus:border-amber-400
                        "
                        />
                    </div>

                    <button
                        className="
                        mt-2
                        bg-white
                        text-black
                        py-3
                        rounded-lg
                        text-lg
                        hover:bg-amber-400
                        transition
                        cursor-pointer
                        "
                    >
                        Send
                    </button>

                    </form>
                </div>

                <div className="flex flex-col gap-6 mt-20">
                    <div className="flex justify-end gap-4">

                        <button className="w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition">
                            <FaInstagram />
                        </button>

                        <button className="w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition">
                            <FaFacebookF />
                        </button>

                        <button className="w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition">
                            <FaTelegramPlane />
                        </button>

                    </div>

                    <iframe
                        title="Japan Map"
                        src="https://maps.google.com/maps?q=Tokyo&t=&z=5&ie=UTF8&iwloc=&output=embed"
                        className="
                            w-[700px]
                            h-[400px]
                            rounded-3xl
                            border
                            border-white/10
                        "
                    />
                </div>

            </div>
        </div>
    </section>
  );
}

export default Contact;