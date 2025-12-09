import React from "react";
import {Menu, UserRound } from "lucide-react";
import {ThemeToggle} from "../ThemeToggle";

export default function TopNav({ setIsOpen}) {

  
  return (
    <div className="fixed w-full top-0 z-40 bg-cyan-600 dark:bg-slate-950 shadow p-2 flex items-center justify-between transition-colors">

      {/* Hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 pl-11 rounded dark:hover:bg-gray-800"
      >
        <Menu className="w-7 h-7 text-gray-200" />
      </button>

      {/* Center Logo */}
      <h1 className="text-2xl font-bold text-white tracking-wide">
        Zydus
      </h1>

      {/* Right Icons */}
     <div className="flex items-center space-x-4">

  {/* Theme Toggle */}
  <ThemeToggle />

  {/* Profile */}
  <div className="flex items-center gap-2 dark:hover:bg-gray-800 p-2 pr-12 rounded-lg transition cursor-pointer">

    {/* Profile Image instead of Lucide icon */}
    <img
      src="https://cdn-icons-png.freepik.com/256/3135/3135823.png?semt=ais_white_label"        // <-- change to your image path
      alt="Profile"
      className="w-9 h-9 rounded-full object-cover border-2 border-white dark:border-gray-700"
    />

    <span className="hidden sm:block font-medium text-gray-200">
      Dr. Smith
    </span>
  </div>

</div>

    </div>
  );
}
