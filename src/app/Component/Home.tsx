import React from 'react';
// Add Image import
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white font-['Comic_Sans_MS',_'Chalkboard_SE',_'Arial_Rounded_MT_Bold',_cursive]">
      {/* Colorful dots decoration */}
      <div className="flex flex-wrap justify-center sm:justify-around gap-2 py-4 px-4">
        <div className="w-3 h-3 rounded-full bg-pink-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-purple-400"></div>
        <div className="w-3 h-3 rounded-full bg-orange-400"></div>
        <div className="w-3 h-3 rounded-full bg-pink-300"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
        <div className="w-3 h-3 rounded-full bg-purple-200"></div>
        <div className="w-3 h-3 rounded-full bg-orange-300"></div>
        <div className="w-3 h-3 rounded-full bg-pink-200"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-purple-300"></div>
        <div className="w-3 h-3 rounded-full bg-orange-400"></div>
      </div>

      {/* Horizontal line */}
      <div className="w-full h-px bg-pink-200"></div>

      {/* Main content */}
      <div className="flex flex-col items-center justify-center px-4 py-21 sm:py-16">
        {/* Cat image with circular frame */}
        <div className="relative mb-10 sm:mb-12 animate-[bounce_3s_ease-in-out_infinite]">
          <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-pink-300">
            <Image 
              src="/cat.jpg" 
              alt="Colorful cat" 
              width={192}
              height={192}
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover"
            />
          </div>
        </div>

        {/* Main heading */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-center mb-4 leading-tight break-words"
          style={{
            background: 'linear-gradient(to right, #ec4899, #a855f7, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Welcome to the Ultimate Cat Pawty
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 text-center max-w-xl px-4">
          Streaming cats, playing, partying, and purring — 24/7.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto max-w-xs sm:max-w-none px-4">
          <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#ec4899] via-[#a855f7] to-[#ec4899] text-white font-black rounded-full text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Join the Pawty Now
          </button>
          <button className="w-full sm:w-auto px-6 py-3 bg-white text-pink-600 font-black rounded-full text-sm sm:text-base border-2 border-pink-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Watch Live Stream
          </button>
        </div>
      </div>
    </div>
  );
}
