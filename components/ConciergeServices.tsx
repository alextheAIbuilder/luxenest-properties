"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "White Glove Advisory",
    desc: "Dedicated advisors available 24/7 to guide you through every step of acquiring or selling your exceptional property.",
    icon: "◇",
  },
  {
    number: "02",
    title: "Private Property Tours",
    desc: "Helicopter arrivals, sunset viewings, and bespoke itineraries. We craft unforgettable property experiences.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Global Network Access",
    desc: "Tap into our exclusive network of off-market listings spanning 42 markets across 6 continents.",
    icon: "◉",
  },
  {
    number: "04",
    title: "Lifestyle Integration",
    desc: "Private aviation, yacht charters, art curation, and interior design introductions — we orchestrate your new life.",
    icon: "◎",
  },
  {
    number: "05",
    title: "Investment Intelligence",
    desc: "Proprietary market data, tax optimization strategies, and portfolio diversification guidance for seasoned collectors.",
    icon: "◊",
  },
  {
    number: "06",
    title: "Relocation Management",
    desc: "Seamless transitions with private school placements, executive staffing, and full property management services.",
    icon: "◍",
  },
];

export default function ConciergeServices() {
  return (
    <section id="concierge" className="section-pad bg-[#060606] relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
        style={{
          background: "radial-gradient(circle, #C5A55A 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5"
        style={{
          background: "radial-gradient(circle, #C5A55A 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A55A] text-xs tracking-[0.4em] uppercase font-montserrat mb-4">
              Bespoke Services
            </p>
            <h2 className="font-italiana text-5xl md:text-6xl leading-tight mb-6">
              The LuxeNest
              <br />
              <span className="gold-text">Concierge</span>
            </h2>
            <div className="h-px w-16 bg-[#C5A55A] mb-6" />
            <p className="text-white/50 text-sm font-montserrat leading-relaxed tracking-wide">
              Our concierge division redefines what it means to acquire a luxury
              property. From the moment you engage with us, every detail is
              attended to with the same care and precision you expect from the
              world&apos;s finest hotels and private clubs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80"
              alt="Luxury interior"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute inset-0 border border-[#C5A55A]/20" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C5A55A]/10" />

            {/* Award badge */}
            <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm border border-[#C5A55A]/40 p-4 text-center">
              <div className="text-[#C5A55A] font-italiana text-3xl">★★★★★</div>
              <div className="text-white text-xs tracking-widest uppercase font-montserrat mt-1">
                Forbes Five Star
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C5A55A]/10">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#0A0A0A] p-8 hover:bg-[#0F0F0F] transition-colors duration-300 group"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-[#C5A55A]/30 text-xs tracking-[0.3em] font-montserrat">
                  {service.number}
                </span>
                <span className="text-[#C5A55A] text-2xl group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-italiana text-2xl text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/50 text-xs font-montserrat leading-relaxed tracking-wide">
                {service.desc}
              </p>
              <div className="mt-6 h-px bg-gradient-to-r from-[#C5A55A]/0 via-[#C5A55A]/30 to-transparent group-hover:via-[#C5A55A]/60 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
