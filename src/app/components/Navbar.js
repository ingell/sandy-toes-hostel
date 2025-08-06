"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="fixed w-full bottom-0 md:top-0 md:bottom-auto z-50 bg-[var(--background)] shadow-2xl shadow-black/90 rounded-t-2xl md:rounded-full">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl italic text-black ">Sandy Toes Hostel</h1>

        {/* Nav Menu */}
        <div
          className={`fixed md:static bottom-0 left-0 w-full md:w-auto md:flex transition-all shadow-2xl shadow-black/90  duration-500 z-40 bg-[#f6ca83] px-6 pt-6 md:px-0 md:pt-0 rounded-t-2xl md:rounded-none shadow-md md:shadow-none ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <ul className="grid grid-row-3 gap-5 md:flex md:space-x-6 text-lg text-center md:text-left text-gray-700 font-semibold  md:flex-row p-4 ">
            <li>
              <a
                href="#home"
                className="flex flex-col items-center hover:text-[#A9B2FF]"
              >
                <span>Activaties</span>
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="flex flex-col items-center hover:text-[#A9B2FF]"
              >
                <span>Accom</span>
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="flex flex-col items-center hover:text-[#A9B2FF]"
              >
                <span>About</span>
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="flex flex-col items-center hover:text-[#A9B2FF]"
              >
                <span>Book</span>
              </a>
            </li>
          </ul>
          <button
            onClick={toggleMenu}
            className="absolute right-4 bottom-2 text-xl md:hidden text-gray-700 hover:text-[#A9B2FF]"
          >
            ×
          </button>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center space-x-4">
          {/* Mobile Nav Toggle */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 text-xl hover:text-[#A9B2FF]"
          >
            ☰
          </button>
        </div>
      </nav>
    </header>
  );
}
