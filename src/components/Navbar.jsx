import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { name: "Home", to: "home" },
    { name: "Services", to: "services" },
    { name: "About", to: "about" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-black bg-opacity-80 sticky top-0 z-50 backdrop-blur-md">
      <h1 className="text-2xl font-bold text-[#00ADB5]">ReactAgency</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-gray-300">
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              smooth
              duration={500}
              offset={-70}
              className="hover:text-[#00ADB5] cursor-pointer transition"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <div
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-gray-300 cursor-pointer"
      >
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-[#0d0d0d] text-center py-6 space-y-6 md:hidden shadow-lg border-t border-gray-800">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={500}
              offset={-70}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 text-lg hover:text-[#00ADB5]
              cursor-pointer transition"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
