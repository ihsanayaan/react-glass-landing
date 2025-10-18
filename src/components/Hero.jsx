import React from "react";
import { motion } from "framer-motion";
import BackgroundShapes from "./BackgroundShapes";

const Hero = () => {
  return (
    <section id="home" className="relative flex flex-col md:flex-row items-center justify-between px-10 py-20 gap-10 overflow-hidden">
      <BackgroundShapes />
      <div className="absolute inset-0 -z-20 glow-bg opacity-10"></div>

      <div className="space-y-6 max-w-xl glass p-8 rounded-2xl z-10">
        <motion.h1
          className="text-4xl md:text-5xl font-bold leading-tight text-[#00ADB5]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Crafting Modern, Responsive & Glassmorphic Experiences
        </motion.h1>
        <p className="text-gray-300">
          Transforming ideas into sleek, interactive, and high-performance web
          interfaces.
        </p>
        <button className="bg-[#00ADB5] text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
          Let’s Collaborate
        </button>
      </div>

      <motion.img
        src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
        alt="hero"
        className="w-[350px] md:w-[450px] rounded-2xl glass border border-[#00ADB5]/30 z-10"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
      />
    </section>
  );
};

export default Hero;
