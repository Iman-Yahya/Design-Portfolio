"use client";
import React from "react";

const TabButton = ({ active, selectTab, children }) => {
  return (
    <button
      onClick={selectTab}
      className={`text-lg mr-3 pb-1 transition-all duration-300 text-[#ADB7BE] font-normal
        ${
          active
            ? "border-b-4 border-gradient-to-r from-pink-400 to-purple-500 text-pink-400"
            : "border-b-4 border-transparent hover:border-pink-300"
        }`}
    >
      {children}
    </button>
  );
};

export default TabButton;
