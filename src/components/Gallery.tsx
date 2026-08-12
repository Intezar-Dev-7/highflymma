import { BUSINESS_CONFIG } from "../lib/business";
import { Instagram, ArrowUpRight, Grid } from "lucide-react";

export default function Gallery() {
  const images = BUSINESS_CONFIG.images.instagramFeed;
  
  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Red light streak */}
      <div className="absolute right-[15%] bottom-0 w-[450px] h-[150px] bg-red-950/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="flex flex-col items-start">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-3 block">
              THE WARRIOR GALLERY
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
              INSIDE THE <span className="text-red-650">ARENA.</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0">
            <a
              href={BUSINESS_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-zinc-950 border border-zinc-900 hover:border-red-950/65 text-zinc-350 hover:text-white font-mono text-xs font-bold uppercase tracking-widest cursor-pointer transition-all duration-350 group"
            >
              <Instagram size={16} className="text-red-500 group-hover:scale-110 transition-transform duration-250" />
              <span>FOLLOW ON INSTAGRAM</span>
              <ArrowUpRight size={14} className="text-zinc-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Premium Visual Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="group relative aspect-square overflow-hidden bg-zinc-900 border border-zinc-950/80 hover:border-red-950/40 transition-all duration-300"
            >
              {/* Image */}
              <img
                src={src}
                alt={`HIGHFLY Training Session ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-500 ease-out brightness-95 group-hover:brightness-105 contrast-105"
              />

              {/* Hover Dark Overlay with Icon */}
              <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-650/80 backdrop-blur-sm text-white flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-350 shadow-lg">
                  <Instagram size={18} />
                </div>
              </div>
              
              {/* Small discrete numbering for rhythmic layout */}
              <div className="absolute bottom-2 right-2 text-[8px] font-mono text-zinc-650 opacity-40 uppercase group-hover:opacity-80 transition-opacity">
                HF // {idx + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Big Premium CTA Banner below the Grid */}
        <div className="mt-12 p-8 sm:p-12 bg-gradient-to-r from-zinc-950 to-zinc-900/60 border border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-8 rounded-sm">
          <div className="max-w-xl text-center sm:text-left">
            <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase font-bold block mb-2">
              STAY CONNECTED
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              FOLLOW OUR COMBAT JOURNEY
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
              Get behind-the-scenes sparring clips, technique tutorials, seminar updates, and daily motivation straight from the training mats in Mapusa.
            </p>
          </div>

          <a
            href={BUSINESS_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-red-650 hover:bg-red-700 text-white font-mono text-xs font-black uppercase tracking-[0.2em] text-center shadow-[0_0_15px_rgba(220,38,38,0.25)] hover:shadow-[0_0_25px_rgba(220,38,38,0.65)] hover:-translate-y-0.5 transition-all duration-300 shrink-0 flex items-center justify-center gap-2"
          >
            <Instagram size={16} />
            <span>FOLLOW @HIGHFLY_MMA_GOA</span>
          </a>
        </div>

      </div>
    </section>
  );
}
