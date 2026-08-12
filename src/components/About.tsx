import { motion } from "motion/react";
import { Star, Shield, Users, Target, Award } from "lucide-react";
import { BUSINESS_CONFIG } from "../lib/business";

export default function About() {
  const stats = [
    { value: "5.0 ★", label: "Google Rating", desc: "125 Reviews" },
    { value: "100%", label: "Authentic Training", desc: "No Gimmicks" },
    { value: "1:1", label: "Focused Coaching", desc: "For Every Level" },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-[5%] top-[10%] w-[400px] h-[400px] bg-zinc-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Bold Typography & Philosophy */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-start"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-3">
              THE HIGHFLY PHILOSOPHY
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
              MORE THAN <span className="text-red-650">A GYM.</span>
            </h2>
            <p className="mt-6 text-zinc-450 text-base sm:text-lg leading-relaxed max-w-2xl">
              At HIGHFLY MMA & GYM, we don't do commercial gimmicks or flashy distractions. We build a raw, structured, and disciplined space where standard people achieve elite mental and physical capacities.
            </p>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              Whether you want to learn clinical kickboxing combinations, master the intricate mechanics of ground grappling, or build bulletproof structural conditioning, our training floor is configured to push you beyond your perceived boundaries.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 w-full">
              <div className="flex gap-4 p-5 bg-zinc-950 border border-zinc-900 rounded-sm">
                <div className="text-red-550 shrink-0">
                  <Shield size={22} />
                </div>
                <div>
                  <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold">
                    UNCOMPROMISING DISCIPLINE
                  </h4>
                  <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                    Respect the mats, respect your coaches, and respect your peers. We train with technical control and complete focus.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-zinc-950 border border-zinc-900 rounded-sm">
                <div className="text-red-550 shrink-0">
                  <Users size={22} />
                </div>
                <div>
                  <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold">
                    ELITE FIGHT FAMILY
                  </h4>
                  <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                    No egos tolerated here. We support every single member on their path to strength, confidence, and skill acquisition.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Google Social Proof / Ratings */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <div className="relative p-8 sm:p-10 bg-zinc-950 border-2 border-zinc-900 shadow-2xl rounded-sm overflow-hidden group">
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-950/20 blur-2xl rounded-full" />
              
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-2">
                VERIFIED SOCIAL PROOF
              </span>
              
              <div className="flex items-center gap-1.5 text-yellow-500 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} fill="currentColor" />
                ))}
              </div>

              {/* Huge Google Rating Title */}
              <div className="mt-4">
                <span className="block text-5xl sm:text-6xl font-black text-white tracking-tighter leading-none">
                  {BUSINESS_CONFIG.rating.score} ★
                </span>
                <span className="block text-lg sm:text-xl font-bold font-mono tracking-wider text-red-550 uppercase mt-2">
                  {BUSINESS_CONFIG.rating.count} Google Reviews
                </span>
              </div>

              <div className="h-[1px] bg-zinc-900 my-6" />

              <p className="text-zinc-450 text-xs sm:text-sm leading-relaxed italic">
                "HIGHFLY MMA is the most authentic combat center near Mapusa. Highly motivating environment, incredibly skilled and supportive coaches, and clean training surfaces."
              </p>

              {/* Direct Link to Reviews */}
              <a
                href={BUSINESS_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 font-mono text-xs text-white hover:text-red-550 font-bold uppercase tracking-wider group/link transition-colors duration-250 cursor-pointer"
              >
                <span>VERIFY ON GOOGLE BUSINESS</span>
                <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            {/* Numerical Stats Bar */}
            <div className="grid grid-cols-3 gap-4 mt-6 text-center">
              {stats.map((stat, i) => (
                <div key={i} className="p-4 bg-zinc-950/40 border border-zinc-900/60 rounded-sm">
                  <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 mt-1">{stat.label}</div>
                  <div className="text-[8px] font-mono text-zinc-650 uppercase mt-0.5">{stat.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
