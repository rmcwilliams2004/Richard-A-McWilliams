
import React from 'react';

export const AdBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-2 text-center border-b border-gray-600 animate-fade-in">
      <p className="text-xs text-gray-400">
        SPONSORED: Get 20% off high-precision 3D scanning with code <span className="text-brand-cyan font-bold">FORGE20</span>. 
        <button className="ml-4 underline hover:text-white transition">Remove Ads</button>
      </p>
    </div>
  );
};
