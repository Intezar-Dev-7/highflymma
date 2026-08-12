import { motion } from "motion/react";
import { ShieldCheck, Flame, Trophy, HeartHandshake } from "lucide-react";

export default function WhyHighfly() {
  const values = [
    {
      icon: <Trophy size={28} />,
      title: "RING & CAGE PROS",
      desc: "Our coaches are active competitors and ring tacticians. You get real knowledge, practical skillsets, and battlefield-tested mechanics."
    },
    {
      icon: <Flame size={28} />,
      title: "UNMATCHED CONDITIONING",
      desc: "Train with authentic battle rigs, premium heavy bags, and high-impact functional strength equipment to forge top-tier athletic stamina."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "HYGIENIC FIGHT ENVIROMENT",
      desc: "Our mats are thoroughly sanitized daily. We maintain crisp hygiene, protective padded walls, and elite security gear for safe training."
    },
    {
      icon: <HeartHandshake size={28} />,
      title: "ZERO EGOS, PURE FOCUS",
      desc: "Bullying or toxic behavior has zero place here. Beginners work directly alongside pro combatants in a mutually supportive, high-octane family."
    }
  ];

  return (
    <section id="why-highfly" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Red Radial Glow */}
      <div className="absolute left-[10%] top-[40%] w-[350px] h-[350px] bg-red-950/10 blur-[100px] rounded-full pointer-events-none" />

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
            THE REVOLUTION
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
            UNCOMPROMISING <span className="text-red-650">DISCIPLINE.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            We don't offer general gym setups. We run a dedicated martial arts academy engineered for authentic skill progression, deep physical conditioning, and structured self-defense.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              className="p-6 sm:p-8 bg-zinc-950 border border-zinc-900 hover:border-red-950/40 hover:shadow-[0_4px_25px_rgba(220,38,38,0.05)] transition-all duration-300 rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="text-red-600 mb-6 bg-red-950/20 w-12 h-12 flex items-center justify-center rounded-sm">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold tracking-wider font-mono text-white uppercase">
                  {val.title}
                </h3>
                <p className="text-zinc-500 text-xs mt-3 leading-relaxed">
                  {val.desc}
                </p>
              </div>
              
              <div className="mt-6 text-[10px] font-mono text-zinc-700 font-bold uppercase tracking-widest">
                HF // MODULE {idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
