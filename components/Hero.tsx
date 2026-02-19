"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const propertyTypes = ["All Properties", "Estate", "Penthouse", "Villa", "Waterfront", "Historic"];
const priceRanges = ["Any Price", "$2M – $5M", "$5M – $10M", "$10M – $25M", "$25M+"];
const locations = ["Any Location", "Beverly Hills", "Manhattan", "Palm Beach", "Malibu", "Aspen", "Monaco"];

export default function Hero() {
  const [propType, setPropType] = useState("All Properties");
  const [price, setPrice] = useState("Any Price");
  const [location, setLocation] = useState("Any Location");

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90&auto=format')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(197,165,90,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(197,165,90,0.3) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto w-full">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center justify-center gap-4"
        >
          <div className="h-px w-16 bg-[#C5A55A]" />
          <span className="text-[#C5A55A] text-xs tracking-[0.4em] uppercase font-montserrat">
            Est. 1994 · Ultra-Luxury Real Estate
          </span>
          <div className="h-px w-16 bg-[#C5A55A]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-italiana text-5xl md:text-7xl lg:text-8xl leading-tight mb-4"
        >
          Extraordinary Homes
          <br />
          <span className="gold-shimmer">for Extraordinary Lives</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-montserrat text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed tracking-wide"
        >
          Three decades of curating the world&apos;s most exceptional residences.
          Where architecture meets artistry and every address tells a story.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-black/60 backdrop-blur-md border border-[#C5A55A]/30 p-1.5 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-1">
            {/* Location */}
            <div className="flex-1 relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent text-white/80 text-xs tracking-widest uppercase px-5 py-4 appearance-none cursor-pointer font-montserrat border-r border-[#C5A55A]/20 focus:outline-none focus:text-[#C5A55A] transition-colors"
              >
                {locations.map((l) => (
                  <option key={l} value={l} className="bg-black text-white">
                    {l}
                  </option>
                ))}
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C5A55A] text-xs pointer-events-none">▾</span>
            </div>

            {/* Property Type */}
            <div className="flex-1 relative">
              <select
                value={propType}
                onChange={(e) => setPropType(e.target.value)}
                className="w-full bg-transparent text-white/80 text-xs tracking-widest uppercase px-5 py-4 appearance-none cursor-pointer font-montserrat border-r border-[#C5A55A]/20 focus:outline-none focus:text-[#C5A55A] transition-colors"
              >
                {propertyTypes.map((p) => (
                  <option key={p} value={p} className="bg-black text-white">
                    {p}
                  </option>
                ))}
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C5A55A] text-xs pointer-events-none">▾</span>
            </div>

            {/* Price Range */}
            <div className="flex-1 relative">
              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-transparent text-white/80 text-xs tracking-widest uppercase px-5 py-4 appearance-none cursor-pointer font-montserrat focus:outline-none focus:text-[#C5A55A] transition-colors"
              >
                {priceRanges.map((p) => (
                  <option key={p} value={p} className="bg-black text-white">
                    {p}
                  </option>
                ))}
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C5A55A] text-xs pointer-events-none">▾</span>
            </div>

            {/* Search Button */}
            <button className="bg-[#C5A55A] text-black text-xs tracking-[0.3em] uppercase font-montserrat font-semibold px-8 py-4 hover:bg-[#D4BC80] transition-colors duration-300">
              Search
            </button>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-12"
        >
          {[
            { value: "$4.2B+", label: "In Sales Volume" },
            { value: "1,200+", label: "Estates Sold" },
            { value: "42", label: "Markets Worldwide" },
            { value: "30", label: "Years of Excellence" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-italiana text-3xl text-[#C5A55A] mb-1">
                {stat.value}
              </div>
              <div className="text-white/50 text-xs tracking-[0.2em] uppercase font-montserrat">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#C5A55A]/60 text-[10px] tracking-[0.3em] uppercase font-montserrat">
          Discover
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#C5A55A] to-transparent"
        />
      </motion.div>
    </section>
  );
}
