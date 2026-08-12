import { motion } from "motion/react";
import { Check } from "lucide-react";
import { BUSINESS_CONFIG } from "../lib/business";

export default function Programs() {
  const programs = BUSINESS_CONFIG.programs;

  return (
    <section id="programs" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Decorative large font overlay */}
      <div className="absolute left-[3%] top-1/4 select-none pointer-events-none z-0 hidden lg:block opacity-5">
        <span className="font-black text-[15vw] text-zinc-900 uppercase tracking-tighter leading-none">
          TRAIN
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex flex-col items-start">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-3">
              CHOOSE YOUR WEAPON
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
              STEP INTO <span className="text-red-650">THE ARENA.</span>
            </h2>
          </div>
        </motion.div>

        {/* Programs Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group flex flex-col bg-zinc-950 border border-zinc-900/80 hover:border-red-950/60 transition-all duration-300 overflow-hidden"
            >
              {/* Image Container with zoom action */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-zinc-900">
                <img
                  src={program.image}
                  alt={program.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-out brightness-95 group-hover:brightness-105 contrast-105"
                />
                
                {/* Visual image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Focal Tags */}
                <div className="absolute top-4 right-4 flex gap-1.5">
                  {program.focus.map((f, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-zinc-950/80 backdrop-blur-md text-white font-mono text-[9px] uppercase tracking-wider border border-zinc-800"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Left side Accent Indicator */}
                <div className="absolute left-0 bottom-0 top-0 w-[4px] bg-red-650 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
              </div>

              {/* Text / Information Area */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold block">
                    {program.tagline}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase mt-1">
                    {program.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="h-[1px] bg-zinc-900 my-6" />

                  {/* Highlights Checklist */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-zinc-400 text-xs">
                        <Check size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
