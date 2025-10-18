import React from "react";
import { FaPaintBrush, FaCode, FaLightbulb } from "react-icons/fa";
import BackgroundShapes from "./BackgroundShapes";

const services = [
  { icon: <FaPaintBrush size={40} />, title: "UI/UX Design", desc: "Clean, modern, and intuitive designs." },
  { icon: <FaCode size={40} />, title: "Web Development", desc: "Responsive and scalable web apps." },
  { icon: <FaLightbulb size={40} />, title: "Branding", desc: "Strong identity and visual consistency." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 px-10 text-center relative overflow-hidden">
      <BackgroundShapes />
      <h2 className="text-3xl font-bold mb-10 text-[#00ADB5]">Our Services</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={i} className="glass p-8 rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg">
            <div className="text-[#00ADB5] mb-4 flex justify-center drop-shadow-lg">{s.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
