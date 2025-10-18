import React from "react";
import { motion } from "framer-motion";
import BackgroundShapes from "./BackgroundShapes";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-10 text-center relative overflow-hidden">
      <BackgroundShapes />
      <motion.h2
        className="text-3xl font-bold mb-10 text-[#00ADB5]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Contact Us
      </motion.h2>
      <form className="max-w-lg mx-auto space-y-6 glass p-8 rounded-2xl">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full bg-transparent text-white p-3 rounded-lg border border-gray-700 focus:border-[#00ADB5] outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-transparent text-white p-3 rounded-lg border border-gray-700 focus:border-[#00ADB5] outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full bg-transparent text-white p-3 rounded-lg border border-gray-700 focus:border-[#00ADB5] outline-none"
        ></textarea>
        <button className="bg-[#00ADB5] text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
