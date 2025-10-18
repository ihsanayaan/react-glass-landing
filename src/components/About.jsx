import React from "react";
import { motion } from "framer-motion";
import BackgroundShapes from "./BackgroundShapes";

const About = () => {
  return (
    <section id="about" className="relative flex flex-col md:flex-row items-center justify-between px-10 py-20 gap-10 overflow-hidden">
      <BackgroundShapes />

      <motion.img
        src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
        alt="About"
        className="w-[350px] md:w-[450px] rounded-2xl glass border border-[#00ADB5]/30"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
      />

      <motion.div
        className="glass p-8 rounded-2xl max-w-xl text-center md:text-left space-y-6"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <h2 className="text-3xl font-bold text-[#00ADB5]">About Us</h2>
        <p className="text-gray-300 leading-relaxed">
          We are a creative team blending UI/UX design and frontend engineering
          to deliver pixel-perfect, performance-driven digital experiences.
        </p>
        <button className="bg-[#00ADB5] text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90">
          Learn More
        </button>
      </motion.div>
    </section>
  );
};

export default About;
