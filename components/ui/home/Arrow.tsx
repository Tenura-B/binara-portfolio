"use client";

import React from "react";

interface ArrowProps {
  direction: "left" | "right";
  onClick: () => void;
}

const Arrow: React.FC<ArrowProps> = ({ direction, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-30 cursor-pointer 
        bg-transparent    /* ensure no background */
        ${direction === "left" ? "left-12" : "right-12"}`}
    >
      <img
        src="/images/home/arrow2.png"
        alt={`${direction} arrow`}
        className={`w-20 h-auto 
          bg-transparent    /* ensure no white bg */
          pointer-events-auto
          ${direction === "left" ? "-scale-x-100" : ""}
        `}
      />
    </div>
  );
};

export default Arrow;
