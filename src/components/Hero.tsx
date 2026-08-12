import { motion } from "motion/react";
import { ArrowRight, ShieldAlert, Award, Compass } from "lucide-react";
import { BUSINESS_CONFIG } from "../lib/business";

export default function Hero() {
  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#09090b] pt-20 overflow-hidden"
    >
      {/* 1. Hero Image Background with Dark Mask & Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={BUSINESS_CONFIG.images.heroBg}
          alt="HIGHFLY MMA Gym Cage & Heavy Bags"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center contrast-110 brightness-[0.65]"
        />
        {/* Radical Vignette & Glowing Atmospheric Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-[#09090b]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-transparent to-[#09090b]" />
        
        {/* Red Atmospheric Glow (Z-axis ambient light) */}
        <div className="absolute top-[35%] left-[20%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-red-800/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-red-950/20 blur-[100px] rounded-full pointer-events-none" />
      </div>

      {/* 2. Film Grain Overlay */}
      <div className="absolute inset-0 z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZHRoPSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDI1Ii8+Cjwvc3ZnPg==')] pointer-events-none" />

      {/* 3. Massive background display typography */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 select-none pointer-events-none z-10 overflow-hidden w-full text-center hidden xl:block opacity-5">
        <span className="font-black text-[12vw] tracking-tighter text-white uppercase leading-none">
          ARENA
        </span>
      </div>

      {/* 4. Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 flex flex-col justify-center items-start text-left w-full h-full">
        {/* Location Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-4 bg-red-950/40 border border-red-900/40 px-3.5 py-1.5 rounded-sm"
        >
          <span className="w-2 h-2 rounded-full bg-red-650 animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-red-400">
            MAPUSA, GOA • ESTABLISHED DISCIPLINE
          </span>
        </motion.div>

        {/* Massive Condensed Headline */}
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black tracking-tighter uppercase text-white leading-[0.9] select-none"
          >
            FORGED <span className="text-red-650">IN FIGHT.</span>
            <br />
            STEP INTO <span className="text-zinc-300">THE ARENA.</span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 text-zinc-400 text-base sm:text-lg md:text-xl font-medium tracking-wide max-w-2xl leading-relaxed"
        >
          Train under professional martial arts coaching near Mapusa. Muay Thai, Kickboxing, Grappling, and high-intensity tactical fitness designed to build absolute power and resilience.
        </motion.p>

        {/* Interactive Badges / Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-wrap gap-x-8 gap-y-3 mt-8 border-t border-b border-zinc-900 py-4 w-full max-w-2xl"
        >
          <div className="flex items-center gap-2.5">
            <Award size={18} className="text-red-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">
              Elite Ring Coaching
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Compass size={18} className="text-red-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">
              Beginner to Pro Levels
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="text-red-500 font-bold text-sm">5.0 ★</div>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">
              125 Google Reviews
            </span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-10 w-full sm:w-auto"
        >
          {/* Main Booking Trigger */}
          <button
            onClick={handleScrollToContact}
            className="group relative px-8 py-4 bg-red-650 hover:bg-red-700 text-white font-mono text-sm font-black uppercase tracking-[0.2em] cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.35)] hover:shadow-[0_0_25px_rgba(220,38,38,0.7)] hover:-translate-y-0.5 overflow-hidden focus:outline-none focus:ring-2 focus:ring-red-650 flex items-center justify-center gap-2"
          >
            <span>CLAIM FREE TRIAL SESSION</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform duration-300" />
          </button>

          {/* Social Proof Link */}
          <a
            href={BUSINESS_CONFIG.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 border border-zinc-800 bg-zinc-950/60 backdrop-blur-sm text-zinc-300 hover:text-white hover:border-zinc-700 font-mono text-sm uppercase tracking-widest hover:bg-zinc-900/50 transition-all duration-300"
          >
            <span>DISCUSS PLANS</span>
          </a>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-zinc-900/30 hidden md:block" />
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-zinc-900/30 hidden md:block" />
    </section>
  );
}
