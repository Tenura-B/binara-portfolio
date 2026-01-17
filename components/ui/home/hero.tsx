"use client";
import React from "react";
import Arrow from "./Arrow";

export default function Hero() {
  const handleArrowClick = (direction: "left" | "right") => {
    console.log(`Arrow clicked: ${direction}`);
    // You can add navigation or scroll functionality here
  };

  return (
    <main className="relative h-screen w-full bg-black text-white overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/home/potrait.jpg"  // hero image
          alt="Background Portrait"
          className="h-full w-full object-cover opacity-20"
        />
      </div>

      {/* Top Logo with black background */}
      <div className="absolute top-0 w-full z-30 bg-black bg-opacity-70 py-6 flex justify-center">
        <img
          src="/images/home/logo.png"   //logo image
          alt="Logo"
          className="h-10 w-10"
        />
      </div>

      {/* Left and Right Arrows */}
      <Arrow direction="left" onClick={() => handleArrowClick("left")} />
      <Arrow direction="right" onClick={() => handleArrowClick("right")} />

      {/* Bottom Navigation with black background */}
      <nav className="absolute bottom-0 w-full z-30 bg-black bg-opacity-70 py-6">
        <ul className="flex justify-between px-20 text-sm text-red-500">
          <li><a href="#about" className="hover:text-red-300">About Me</a></li>
          <li><a href="#portfolio" className="hover:text-red-300">Portfolio</a></li>
          <li><a href="https://linkedin.com" className="hover:text-red-300">LinkedIn</a></li>
          <li><a href="#social" className="hover:text-red-300">Social Media</a></li>
          <li><a href="#contact" className="hover:text-red-300">Contact</a></li>
        </ul>
      </nav>

    </main>
  );
}
