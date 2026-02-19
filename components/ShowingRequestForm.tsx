"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ShowingRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    propertyInterest: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-pad bg-black relative overflow-hidden">
      {/* Gold accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(ellipse at center, #C5A55A 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A55A] text-xs tracking-[0.4em] uppercase font-montserrat mb-4">
              Private Access
            </p>
            <h2 className="font-italiana text-5xl md:text-6xl leading-tight mb-6">
              Request a
              <br />
              <span className="gold-text">Private Showing</span>
            </h2>
            <div className="h-px w-16 bg-[#C5A55A] mb-8" />
            <p className="text-white/50 text-sm font-montserrat leading-relaxed tracking-wide mb-8">
              Our team will reach out within 2 hours to arrange a bespoke
              viewing experience tailored entirely to your preferences —
              including private aviation arrangements if needed.
            </p>

            {/* Contact Details */}
            <div className="space-y-4">
              {[
                { label: "Private Line", value: "+1 (800) 589-LUXE" },
                { label: "Email", value: "concierge@luxenest.com" },
                { label: "WhatsApp", value: "+1 (310) 555-0198" },
                { label: "Hours", value: "24/7 by appointment" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-center">
                  <span className="text-[#C5A55A]/60 text-[10px] tracking-[0.3em] uppercase font-montserrat w-24">
                    {item.label}
                  </span>
                  <span className="text-white/70 text-sm font-montserrat">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <div className="w-16 h-16 border border-[#C5A55A] flex items-center justify-center mx-auto mb-6">
                  <span className="text-[#C5A55A] text-2xl">✓</span>
                </div>
                <h3 className="font-italiana text-3xl text-white mb-3">
                  Request Received
                </h3>
                <div className="h-px w-12 bg-[#C5A55A] mx-auto mb-4" />
                <p className="text-white/60 text-sm font-montserrat leading-relaxed">
                  Your request has been received and a member of our concierge
                  team will contact you within 2 hours to arrange your private
                  showing experience.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card p-8 space-y-5"
              >
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="gold-input w-full bg-white/5 border border-white/10 text-white text-sm font-montserrat px-4 py-3 transition-all"
                      placeholder="Alexander"
                    />
                  </div>
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      className="gold-input w-full bg-white/5 border border-white/10 text-white text-sm font-montserrat px-4 py-3 transition-all"
                      placeholder="Whitmore"
                    />
                  </div>
                </div>

                {/* Contact Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="gold-input w-full bg-white/5 border border-white/10 text-white text-sm font-montserrat px-4 py-3 transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="gold-input w-full bg-white/5 border border-white/10 text-white text-sm font-montserrat px-4 py-3 transition-all"
                      placeholder="+1 (310) 555-0100"
                    />
                  </div>
                </div>

                {/* Property Interest */}
                <div>
                  <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                    Property Interest
                  </label>
                  <select
                    name="propertyInterest"
                    value={form.propertyInterest}
                    onChange={handleChange}
                    className="gold-input w-full bg-[#0A0A0A] border border-white/10 text-white/80 text-sm font-montserrat px-4 py-3 transition-all appearance-none"
                  >
                    <option value="">Select a property type</option>
                    <option>Private Estate</option>
                    <option>Penthouse</option>
                    <option>Waterfront Villa</option>
                    <option>Mountain Chalet</option>
                    <option>Off-Market Property</option>
                  </select>
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="gold-input w-full bg-[#0A0A0A] border border-white/10 text-white/80 text-sm font-montserrat px-4 py-3 transition-all appearance-none"
                    >
                      <option value="">Select range</option>
                      <option>$2M – $5M</option>
                      <option>$5M – $10M</option>
                      <option>$10M – $25M</option>
                      <option>$25M+</option>
                      <option>No limit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      className="gold-input w-full bg-[#0A0A0A] border border-white/10 text-white/80 text-sm font-montserrat px-4 py-3 transition-all appearance-none"
                    >
                      <option value="">Select timeline</option>
                      <option>Immediately</option>
                      <option>Within 3 months</option>
                      <option>3–6 months</option>
                      <option>6–12 months</option>
                      <option>Exploring options</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[#C5A55A]/70 text-[10px] tracking-[0.3em] uppercase font-montserrat mb-2">
                    Your Vision
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    className="gold-input w-full bg-white/5 border border-white/10 text-white text-sm font-montserrat px-4 py-3 transition-all resize-none"
                    placeholder="Describe your ideal residence..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#C5A55A] text-black text-xs tracking-[0.3em] uppercase font-montserrat font-semibold hover:bg-[#D4BC80] transition-all duration-300"
                >
                  Request Private Showing
                </button>

                <p className="text-white/30 text-[10px] text-center font-montserrat tracking-wide">
                  All inquiries are handled with absolute discretion and confidentiality.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
