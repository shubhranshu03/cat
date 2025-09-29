import React from 'react';

export default function ReadyToPawty() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4 font-['Comic_Sans_MS',_'Chalkboard_SE',_'Arial_Rounded_MT_Bold',_cursive]">
      <div className="w-full max-w-6xl bg-gradient-to-br from-pink-100/50 via-purple-100/30 to-yellow-100/50 rounded-3xl border-4 border-pink-300 p-8 shadow-xl">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-center mb-6 text-pink-600">
          Ready to Pawty?
        </h1>

        {/* Subtitle */}
        <p className="text-center text-gray-600 text-base mb-8 max-w-2xl mx-auto leading-relaxed">
          Don&apos;t miss out on the most adorable memecoin adventure. Join our community of cat lovers and crypto enthusiasts!
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-2">
          <button className="px-6 py-2 bg-white border-3 border-blue-400 text-blue-500 font-black rounded-full text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            View Stream
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-black rounded-full text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Buy
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black rounded-full text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Chart
          </button>
        </div>
      </div>
    </div>
  );
}