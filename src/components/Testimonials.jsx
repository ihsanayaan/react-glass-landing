import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    feedback:
      "Amazing collaboration! Their designs elevated our product’s UX completely.",
  },
  {
    name: "David Lee",
    role: "Startup Founder",
    feedback:
      "Pixel-perfect design and fast delivery. Truly professional work!",
  },
  {
    name: "Aisha Ahmed",
    role: "CEO, UXify",
    feedback:
      "They understand user-centric design deeply. Highly recommended.",
  },
];

const Testimonials = () => (
  <section className="py-20 px-10 text-center">
    <h2 className="text-3xl font-bold mb-10 text-[#00ADB5]">Testimonials</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <motion.div
          key={i}
          className="bg-[#1a1a1a] p-8 rounded-2xl hover:bg-[#222] transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
        >
          <p className="text-gray-300 mb-6 italic">“{t.feedback}”</p>
          <h3 className="text-lg font-semibold text-[#00ADB5]">{t.name}</h3>
          <p className="text-sm text-gray-500">{t.role}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Testimonials;
