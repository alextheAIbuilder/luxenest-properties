"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const metrics = [
  { label: "Beverly Hills", value: 94, change: "+12.4%", price: "$8.2M avg" },
  { label: "Manhattan", value: 87, change: "+9.1%", price: "$11.5M avg" },
  { label: "Palm Beach", value: 91, change: "+18.3%", price: "$6.7M avg" },
  { label: "Malibu", value: 78, change: "+7.6%", price: "$9.1M avg" },
  { label: "Aspen", value: 83, change: "+15.2%", price: "$7.4M avg" },
];

const quarterlyData = [
  { quarter: "Q1 '24", sales: 68, volume: 3.2 },
  { quarter: "Q2 '24", sales: 82, volume: 4.1 },
  { quarter: "Q3 '24", sales: 91, volume: 4.8 },
  { quarter: "Q4 '24", sales: 77, volume: 3.9 },
  { quarter: "Q1 '25", sales: 95, volume: 5.4 },
  { quarter: "Q2 '25", sales: 110, volume: 6.2 },
];

function AnimatedBar({ value, delay }: { value: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex-1 flex flex-col items-center gap-2">
      <div className="w-full h-32 flex items-end justify-center">
        <motion.div
          initial={{ height: 0 }}
          animate={inView ? { height: `${value}%` } : { height: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="w-full max-w-[40px] bg-gradient-to-t from-[#C5A55A] to-[#E8D5A3] rounded-t-sm"
        />
      </div>
    </div>
  );
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function MarketInsights() {
  return (
    <section id="insights" className="section-pad bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#C5A55A] text-xs tracking-[0.4em] uppercase font-montserrat mb-4">
            Intelligence
          </p>
          <h2 className="font-italiana text-5xl md:text-6xl mb-6">
            Market Insights
          </h2>
          <div className="gold-divider" />
          <p className="mt-6 text-white/50 text-sm max-w-xl mx-auto font-montserrat tracking-wide leading-relaxed">
            Stay ahead with exclusive data on ultra-luxury market trends across
            the world&apos;s most coveted addresses.
          </p>
        </motion.div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#C5A55A]/10 mb-16">
          {[
            { label: "Market Index", value: 94, suffix: "", prefix: "" },
            { label: "YoY Growth", value: 12, suffix: "%", prefix: "+" },
            { label: "Active Listings", value: 247, suffix: "", prefix: "" },
            { label: "Avg Days on Market", value: 38, suffix: " days", prefix: "" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0A0A0A] p-8 text-center"
            >
              <div className="font-italiana text-5xl text-[#C5A55A] mb-2">
                {metric.prefix}
                <CountUp target={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-white/40 text-xs tracking-[0.2em] uppercase font-montserrat">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Bar Chart - Quarterly Sales */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <h3 className="font-italiana text-2xl text-white mb-1">
              Quarterly Sales Performance
            </h3>
            <p className="text-white/40 text-xs font-montserrat tracking-wide mb-8">
              Number of closings per quarter
            </p>
            <div className="flex items-end gap-3 h-36">
              {quarterlyData.map((d, i) => (
                <div key={d.quarter} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full h-32 flex items-end justify-center">
                    <AnimatedBar value={(d.sales / 110) * 100} delay={i * 0.1} />
                  </div>
                  <span className="text-white/40 text-[9px] tracking-wide font-montserrat uppercase">
                    {d.quarter}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Market Demand by Region */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <h3 className="font-italiana text-2xl text-white mb-1">
              Demand Index by Market
            </h3>
            <p className="text-white/40 text-xs font-montserrat tracking-wide mb-8">
              Buyer demand score (0–100)
            </p>
            <div className="space-y-5">
              {metrics.map((m, i) => (
                <div key={m.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white text-xs font-montserrat tracking-wide">
                      {m.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[#C5A55A] text-xs font-montserrat">{m.change}</span>
                      <span className="text-white/40 text-xs font-montserrat">{m.price}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#C5A55A] to-[#E8D5A3] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom insight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            {
              icon: "↑",
              title: "Rising Markets",
              desc: "Palm Beach and Aspen lead with 15–18% YoY appreciation, driven by continued migration of ultra-HNW buyers.",
            },
            {
              icon: "◆",
              title: "Supply Constraints",
              desc: "Trophy properties under $25M continue to see bidding activity, with inventory down 22% from prior year.",
            },
            {
              icon: "→",
              title: "Global Demand",
              desc: "International buyers now represent 31% of $10M+ transactions, led by European and Middle Eastern investors.",
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="text-[#C5A55A] text-2xl mb-3">{card.icon}</div>
              <h4 className="font-italiana text-xl text-white mb-2">{card.title}</h4>
              <p className="text-white/50 text-xs font-montserrat leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
