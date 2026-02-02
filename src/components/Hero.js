import React from 'react';
import Image from "next/image";
import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

function Hero() {
  return (
    <section className="flex flex-col items-center text-center mt-8 px-4">
      <h1 className="text-5xl md:text-6xl font-serif font-bold text-blue-200 tracking-wide">
        John Wick
      </h1>
      <h2 className="text-xl md:text-2xl font-semibold mt-2 text-white">
        Actor and Artist
      </h2>
      
      <p className="max-w-2xl mt-4 text-xs md:text-sm text-gray-300 leading-relaxed">
        John Wick is a 2014 American neo-noir action thriller film directed by Chad 
        Stahelski (in his directorial debut) from a screenplay by Derek Kolstad.
      </p>

      {/* Social Icons */}
      <div className="flex gap-8 mt-6">
        <a href="#" className="bg-white p-1 rounded hover:bg-gray-200 transition">
           <FaFacebookF className="text-black text-lg" />
        </a>
        <a href="#" className="bg-white p-1 rounded hover:bg-gray-200 transition">
           <FaYoutube className="text-black text-lg" />
        </a>
        <a href="#" className="bg-white p-1 rounded hover:bg-gray-200 transition">
           <FaLinkedinIn className="text-black text-lg" />
        </a>
      </div>

      {/* Avatar Image */}
      <div className="mt-10 relative">
        <div className="w-48 h-48 md:w-56 md:h-56 bg-white rounded-full flex items-center justify-center overflow-hidden border-4 border-white mx-auto relative z-10">
           <Image 
             src="/screenshot.png"
             alt="Profile Avatar"
             width={224}
             height={224}
             className="object-cover"
           />
        </div>
      </div>
    </section>
  );
}

export default Hero;
