import { motion } from "motion/react";
import { BUSINESS_CONFIG } from "../lib/business";
import { Award, ShieldAlert, Sparkles } from "lucide-react";

export default function Team() {
  return (
    <section id="team" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-3 block">
            THE LEADERSHIP
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
            EXPERIENCED <span className="text-red-650">COACHES.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            Learn directly from active fighters and certified coaching mentors. No unqualified instructors; every session is led with technical mastery and strict safety parameters.
          </p>
        </motion.div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl">
          {BUSINESS_CONFIG.coaches.map((coach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
              className="group flex flex-col sm:flex-row bg-zinc-950 border border-zinc-900 overflow-hidden"
            >
              {/* Photo */}
              <div className="relative w-full sm:w-48 h-64 sm:h-auto overflow-hidden shrink-0 bg-zinc-900">
                <img
                  src={coach.image}
                  alt={coach.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-105 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent sm:hidden" />
              </div>

              {/* Bio Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase font-bold block">
                    {coach.role}
                  </span>
                  <h3 className="text-2xl font-black text-white tracking-tight mt-1 uppercase">
                    {coach.name}
                  </h3>
                  <p className="text-zinc-500 text-xs mt-3 leading-relaxed">
                    {coach.bio}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-900/80 pt-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2 font-bold">
                    SPECIALTIES
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {coach.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 font-mono text-[9px] uppercase tracking-wider"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
