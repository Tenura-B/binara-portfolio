"use client";

import React from 'react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-10 bg-transparent py-4 px-8 flex justify-between items-center">
      <div className="text-white text-xl font-bold">My Portfolio</div>
      <div className="flex space-x-6">
        <a href="#home" className="text-white hover:text-gray-300 transition">Home</a>
        <a href="#about" className="text-white hover:text-gray-300 transition">About</a>
        <a href="#projects" className="text-white hover:text-gray-300 transition">Projects</a>
        <a href="#contact" className="text-white hover:text-gray-300 transition">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;