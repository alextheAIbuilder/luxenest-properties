"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const listings = [
  {
    id: 1,
    name: "The Bellamy Estate",
    location: "Beverly Hills, CA",
    price: "$18,500,000",
    beds: 8,
    baths: 11,
    sqft: "14,200",
    type: "Estate",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    tag: "Exclusive",
  },
  {
    id: 2,
    name: "Ocean Drive Penthouse",
    location: "Miami Beach, FL",
    price: "$9,750,000",
    beds: 5,
    baths: 6,
    sqft: "7,400",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f28f8f41?w=800&q=80",
    tag: "New Listing",
  },
  {
    id: 3,
    name: "Villa Santorini",
    location: "Palm Beach, FL",
    price: "$24,900,000",
    beds: 10,
    baths: 13,
    sqft: "18,600",
    type: "Villa",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    tag: "Rare Find",
  },
  {
    id: 4,
    name: "The Aspen Chalet",
    location: "Aspen, CO",
    price: "$12,300,000",
    beds: 7,
    baths: 8,
    sqft: "9,800",
    type: "Chalet",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    tag: "Featured",
  },
  {
    id: 5,
    name: "The Manhattan Crown",
    location: "Upper East Side, NY",
    price: "$32,000,000",
    beds: 6,
    baths: 8,
    sqft: "8,900",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tag: "Ultra Luxury",
  },
  {
    id: 6,
    name: "Malibu Cliffside",
    location: "Malibu, CA",
    price: "$21,500,000",
    beds: 9,
    baths: 10,
    sqft: "11,200",
    type: "Waterfront",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    tag: "Oceanfront",
  },
];

export default function FeaturedListings() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="listings" className="section-pad bg-[#060606]">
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
            Curated Collection
          </p>
          <h2 className="font-italiana text-5xl md:text-6xl mb-6">
            Featured Residences
          </h2>
          <div className="gold-divider" />
          <p className="mt-6 text-white/50 text-sm max-w-xl mx-auto font-montserrat tracking-wide leading-relaxed">
            Each property in our portfolio has been personally vetted by our team of
            luxury specialists to meet the highest standards of elegance and refinement.
          </p>
        </motion.div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(listing.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="property-card group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={listing.image}
                  alt={listing.name}
                  className="property-img w-full h-full object-cover transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#C5A55A] text-black text-[10px] tracking-[0.2em] uppercase font-montserrat font-semibold">
                  {listing.tag}
                </div>

                {/* Type */}
                <div className="absolute top-4 right-4 px-3 py-1 border border-white/30 backdrop-blur-sm text-white text-[10px] tracking-[0.2em] uppercase font-montserrat">
                  {listing.type}
                </div>

                {/* Price on hover */}
                <motion.div
                  initial={false}
                  animate={{ opacity: hoveredId === listing.id ? 1 : 0 }}
                  className="absolute bottom-4 left-4 right-4"
                >
                  <button className="w-full py-2.5 bg-[#C5A55A] text-black text-xs tracking-[0.2em] uppercase font-montserrat font-semibold hover:bg-[#D4BC80] transition-colors">
                    Request Private Showing
                  </button>
                </motion.div>
              </div>

              {/* Card Content */}
              <div className="p-5 border border-t-0 border-[#C5A55A]/20 bg-[#0A0A0A]">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-italiana text-xl text-white mb-1">
                      {listing.name}
                    </h3>
                    <p className="text-[#C5A55A]/70 text-xs tracking-widest uppercase font-montserrat">
                      {listing.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-italiana text-xl text-[#C5A55A]">
                      {listing.price}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-4 pt-4 border-t border-[#C5A55A]/10 flex gap-6">
                  {[
                    { label: "Beds", value: listing.beds },
                    { label: "Baths", value: listing.baths },
                    { label: "Sq.Ft", value: listing.sqft },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-white text-sm font-montserrat font-medium">
                        {stat.value}
                      </div>
                      <div className="text-white/40 text-[10px] tracking-widest uppercase font-montserrat">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <a
            href="#"
            className="inline-block px-10 py-4 border border-[#C5A55A] text-[#C5A55A] text-xs tracking-[0.3em] uppercase font-montserrat hover:bg-[#C5A55A] hover:text-black transition-all duration-300"
          >
            View Full Portfolio
          </a>
        </motion.div>
      </div>
    </section>
  );
}
