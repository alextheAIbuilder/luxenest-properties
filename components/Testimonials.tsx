"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    name: "James & Eleanor Harrington",
    title: "Beverly Hills Estate · $22M",
    quote:
      "Victoria and her team understood our vision before we even articulated it. The process of acquiring our Beverly Hills estate was seamless, discreet, and frankly, a pleasure. LuxeNest operates at a completely different level.",
    avatar: "JH",
    stars: 5,
  },
  {
    name: "Marcus Chen",
    title: "Manhattan Penthouse · $34M",
    quote:
      "I've purchased properties in Hong Kong, London, and Singapore. The LuxeNest experience surpassed all of them. Sebastian's architectural background and market insight are unmatched. I won't work with anyone else.",
    avatar: "MC",
    stars: 5,
  },
  {
    name: "The Al-Rashid Family",
    title: "Palm Beach Villa · $28M",
    quote:
      "Isabelle made our international acquisition feel effortless. From the private helicopter tour to the seamless closing, every detail was handled with extraordinary care. Our new Palm Beach home is beyond our dreams.",
    avatar: "AR",
    stars: 5,
  },
  {
    name: "Dr. Sophia Vanthorpe",
    title: "Malibu Cliffside · $19M",
    quote:
      "I was skeptical that any agency could meet my exacting standards. LuxeNest not only met them — they redefined them. The level of discretion, expertise, and genuine care is something I will always treasure.",
    avatar: "SV",
    stars: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-pad bg-[#060606] relative overflow-hidden">
      {/* Background quote mark */}
      <div
        className="absolute top-20 left-10 text-[20rem] font-italiana text-white/2 select-none pointer-events-none leading-none"
        aria-hidden
      >
        &ldquo;
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#C5A55A] text-xs tracking-[0.4em] uppercase font-montserrat mb-4">
            Testimonials
          </p>
          <h2 className="font-italiana text-5xl md:text-6xl mb-6">
            Client Stories
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: testimonials[active].stars }).map((_, i) => (
              <span key={i} className="text-[#C5A55A] text-xl">★</span>
            ))}
          </div>

          {/* Quote */}
          <blockquote className="font-italiana text-2xl md:text-3xl text-white/90 leading-relaxed mb-10 italic">
            &ldquo;{testimonials[active].quote}&rdquo;
          </blockquote>

          {/* Attribution */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C5A55A] flex items-center justify-center">
              <span className="text-black font-montserrat font-semibold text-sm">
                {testimonials[active].avatar}
              </span>
            </div>
            <div className="text-left">
              <div className="text-white font-montserrat font-medium text-sm">
                {testimonials[active].name}
              </div>
              <div className="text-[#C5A55A]/70 text-xs tracking-wide font-montserrat">
                {testimonials[active].title}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 ${
                i === active
                  ? "w-8 h-1 bg-[#C5A55A]"
                  : "w-2 h-1 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* All testimonials preview (small) */}
        <div className="mt-16 grid md:grid-cols-4 gap-px bg-[#C5A55A]/10">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`p-6 text-left transition-all duration-300 ${
                i === active
                  ? "bg-[#C5A55A]/10"
                  : "bg-[#0A0A0A] hover:bg-[#0F0F0F]"
              }`}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-[#C5A55A] text-xs">★</span>
                ))}
              </div>
              <p className="text-white/60 text-[11px] font-montserrat leading-relaxed mb-3 line-clamp-2">
                {t.quote}
              </p>
              <div className="text-[#C5A55A]/70 text-[10px] tracking-widest uppercase font-montserrat">
                {t.name}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
