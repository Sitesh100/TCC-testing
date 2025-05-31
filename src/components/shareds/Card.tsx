import React from 'react';

interface CardProps {
  text: string;
  bgColor: string;
  index: number;
}

export const Card: React.FC<CardProps> = ({ text, bgColor, index }) => {
  return (
    <div
      className="group p-6 rounded-2xl text-black w-full max-w-[280px] h-[220px] flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-gray-200 hover:-translate-y-2 animate-fade-in-up"
      style={{ 
        backgroundColor: bgColor,
        animationDelay: `${index * 100}ms`
      }}
    >
      <div className="relative overflow-hidden">
        <p className="text-[18px] lg:text-[19px] text-center font-semibold text-gray-800 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
          {text}
        </p>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg"></div>
      </div>
      
      <div className="flex justify-center">
        <button className="relative text-sm font-bold text-gray-700 hover:text-gray-900 transition-all duration-300 group-hover:scale-110 overflow-hidden">
          <span className="relative z-10">View More</span>
          {/* <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-500"></div> */}
          <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
            →
          </div>
        </button>
      </div>
    </div>
  );
};