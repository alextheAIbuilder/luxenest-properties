"use client";

import { motion } from "framer-motion";

const agents = [
  {
    name: "Victoria Ashford",
    title: "Principal Broker & Founder",
    speciality: "Trophy Estates · International",
    sales: "$1.8B",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    bio: "With over 28 years curating extraordinary acquisitions for royalty, tech titans, and global executives, Victoria defines the LuxeNest standard.",
    awards: ["Forbes Top 100", "WSJ #1 Luxury Broker"],
  },
  {
    name: "Sebastian Montague",
    title: "Senior Partner",
    speciality: "Penthouses · Urban Estates",
    sales: "$920M",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    bio: "A former architect turned luxury specialist, Sebastian brings unparalleled spatial intelligence to every transaction, placing clients in properties that speak to their vision.",
    awards: ["REALM Global", "RealTrends Top 250"],
  },
  {
    name: "Isabelle Laurent",
    title: "Director of International Sales",
    speciality: "European · Waterfront",
    sales: "$680M",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
    bio: "Bilingual and globally connected, Isabelle brings an international flair to the American luxury market, bridging buyers from Paris, London, and Dubai.",
    awards: ["CLHMS Guild", "International Luxury Award"],
  },
];

export default function AgentTeam() {
  return (
    <section id="team" className="section-pad bg-black">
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
            The Team
          </p>
          <h2 className="font-italiana text-5xl md:text-6xl mb-6">
            Luxury Specialists
          </h2>
          <div className="gold-divider" />
          <p className="mt-6 text-white/50 text-sm max-w-xl mx-auto font-montserrat tracking-wide leading-relaxed">
            Our advisors are not merely agents — they are trusted partners with
            deep expertise in the art of extraordinary real estate.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group"
            >
              {/* Photo */}
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Sales volume badge */}
                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm border border-[#C5A55A]/40 px-4 py-2 text-center">
                  <div className="font-italiana text-xl text-[#C5A55A]">
                    {agent.sales}
                  </div>
                  <div className="text-white/50 text-[9px] tracking-[0.2em] uppercase font-montserrat">
                    In Sales
                  </div>
                </div>

                {/* Gold corner accent */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#C5A55A]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#C5A55A]" />
              </div>

              {/* Info */}
              <div>
                <h3 className="font-italiana text-2xl text-white mb-1">
                  {agent.name}
                </h3>
                <p className="text-[#C5A55A] text-xs tracking-widest uppercase font-montserrat mb-1">
                  {agent.title}
                </p>
                <p className="text-white/40 text-xs tracking-wide font-montserrat mb-4">
                  {agent.speciality}
                </p>
                <p className="text-white/60 text-xs font-montserrat leading-relaxed mb-4">
                  {agent.bio}
                </p>

                {/* Awards */}
                <div className="flex flex-wrap gap-2">
                  {agent.awards.map((award) => (
                    <span
                      key={award}
                      className="px-2 py-1 border border-[#C5A55A]/30 text-[#C5A55A]/70 text-[9px] tracking-[0.15em] uppercase font-montserrat"
                    >
                      {award}
                    </span>
                  ))}
                </div>

                {/* Contact */}
                <button className="mt-5 w-full py-3 border border-[#C5A55A]/30 text-[#C5A55A] text-xs tracking-[0.2em] uppercase font-montserrat hover:border-[#C5A55A] hover:bg-[#C5A55A]/5 transition-all duration-300">
                  Connect
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
