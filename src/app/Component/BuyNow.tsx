"use client";
import React, { useState } from 'react';
import { Copy } from 'lucide-react/dist/esm/icons/copy';

export default function BuyNow() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "3rvv3cet65iAhEQWfdr4YTjLqV2rAfIK5QkNmBwpump";

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen sm:min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4 font-['Comic_Sans_MS',_'Chalkboard_SE',_'Arial_Rounded_MT_Bold',_cursive]">
      <div className="w-full max-w-6xl bg-gradient-to-br from-pink-100/50 via-purple-100/30 to-yellow-100/50 rounded-3xl border-4 border-pink-300 p-4 sm:p-6 shadow-xl">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-black text-center mb-4 text-pink-600">
          Buy Now
        </h1>

        {/* Contract Address Section */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 mb-4 shadow-md">
          <label className="block text-gray-500 text-sm sm:text-base font-medium mb-2 text-center">
            Contract Address:
          </label>
          
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={contractAddress}
              readOnly
              className="flex-1 px-2 py-1 sm:px-3 sm:py-2 bg-pink-50 border-2 border-pink-200 rounded-xl text-gray-800 font-mono text-xs focus:outline-none focus:border-pink-400"
            />
            <button
              onClick={handleCopy}
              className="px-2 py-1 sm:px-3 sm:py-2 bg-white border-2 border-pink-300 rounded-xl text-pink-600 font-bold hover:bg-pink-50 transition-all flex items-center gap-1 shadow-sm hover:shadow-md text-xs sm:text-base"
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Buy Button */}
        <div className="flex justify-center">
          <button className="px-6 py-2 sm:px-10 sm:py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-purple-600 text-white font-black rounded-full text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Buy Pawty Cats
          </button>
        </div>
      </div>
    </div>
  );
}