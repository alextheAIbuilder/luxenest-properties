import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060606] border-t border-[#C5A55A]/20">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 border border-[#C5A55A] rotate-45 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#C5A55A] rotate-0" />
              </div>
              <span className="font-italiana text-xl tracking-widest gold-shimmer">
                LuxeNest
              </span>
            </div>
            <p className="text-white/40 text-xs font-montserrat leading-relaxed mb-5">
              The world&apos;s premier luxury real estate brokerage. Curating
              extraordinary homes since 1994.
            </p>
            <div className="flex gap-3">
              {["in", "ig", "fb", "yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 border border-[#C5A55A]/30 flex items-center justify-center text-[#C5A55A]/60 text-[10px] uppercase font-montserrat hover:border-[#C5A55A] hover:text-[#C5A55A] transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-[#C5A55A] text-[10px] tracking-[0.3em] uppercase font-montserrat mb-5">
              Properties
            </h4>
            <ul className="space-y-2.5">
              {["Estates", "Penthouses", "Waterfront", "Mountain Retreats", "Historic Homes", "Off-Market"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-xs font-montserrat hover:text-[#C5A55A] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets */}
          <div>
            <h4 className="text-[#C5A55A] text-[10px] tracking-[0.3em] uppercase font-montserrat mb-5">
              Markets
            </h4>
            <ul className="space-y-2.5">
              {["Beverly Hills", "Manhattan", "Palm Beach", "Malibu", "Aspen", "Miami Beach"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-xs font-montserrat hover:text-[#C5A55A] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#C5A55A] text-[10px] tracking-[0.3em] uppercase font-montserrat mb-5">
              Company
            </h4>
            <ul className="space-y-2.5">
              {["About LuxeNest", "Our Team", "Concierge Services", "Press Room", "Careers", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-xs font-montserrat hover:text-[#C5A55A] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#C5A55A]/30 to-transparent" />
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-white/30 text-[11px] font-montserrat tracking-wide">
          © {year} LuxeNest Properties, LLC. All rights reserved.
        </p>
        <p className="text-white/20 text-[11px] font-montserrat">
          Licensed Real Estate Broker · Equal Housing Opportunity
        </p>
      </div>
    </footer>
  );
}
