import { BUSINESS_CONFIG } from "../lib/business";
import { Instagram, Phone, MapPin, Mail, Compass } from "lucide-react";

export default function Footer() {
  const contact = BUSINESS_CONFIG.contact;

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#09090b] border-t border-zinc-900/60 pt-16 pb-12 overflow-hidden">
      {/* Decorative large font overlay */}
      <div className="absolute right-[5%] bottom-[-5%] select-none pointer-events-none z-0 opacity-[0.02] hidden md:block">
        <span className="font-black text-[22vw] text-white uppercase tracking-tighter leading-none">
          HIGHFLY
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900/40">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 cursor-pointer focus:outline-none text-left"
            >
              <div className="relative flex items-center justify-center w-8 h-8 bg-red-650 text-white font-black text-lg transform skew-x-[-12deg]">
                HF
              </div>
              <span className="text-lg font-black tracking-widest text-white">
                HIGHFLY MMA & GYM
              </span>
            </button>
            <p className="mt-4 text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-sm">
              The premier combat martial arts and kickboxing training floor in Mapusa, Goa. Focused entirely on authentic athletic conditioning and tactical progression.
            </p>
            
            <div className="flex items-center gap-3.5 mt-6">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-red-950/60 flex items-center justify-center transition-colors duration-250"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href={contact.phoneHref}
                className="w-8 h-8 rounded-sm bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-red-950/60 flex items-center justify-center transition-colors duration-250"
                aria-label="Call HIGHFLY MMA"
              >
                <Phone size={14} />
              </a>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-red-950/60 flex items-center justify-center transition-colors duration-250"
                aria-label="Get directions to Highfly MMA"
              >
                <MapPin size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 flex flex-col items-start">
            <h4 className="text-white font-mono text-[10px] uppercase tracking-widest font-extrabold mb-4">
              ARENA PATHWAYS
            </h4>
            <div className="flex flex-col gap-2.5">
              {["programs", "about", "why-highfly", "testimonials", "gallery", "contact"].map((id) => (
                <button
                  key={id}
                  onClick={() => handleScrollTo(id)}
                  className="text-left text-zinc-500 hover:text-white font-mono text-xs uppercase tracking-widest cursor-pointer transition-colors duration-200"
                >
                  {id.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Contact details list */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <h4 className="text-white font-mono text-[10px] uppercase tracking-widest font-extrabold mb-1">
              THE BRIEFING
            </h4>
            
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div className="text-zinc-500 text-xs">
                <span className="font-bold text-zinc-350 block">ADDRESS:</span>
                Near Alankar Theatre, Mapusa, Goa 403507
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div className="text-zinc-500 text-xs">
                <span className="font-bold text-zinc-350 block">PHONE:</span>
                {contact.phone}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div className="text-zinc-500 text-xs">
                <span className="font-bold text-zinc-350 block">EMAIL:</span>
                {contact.email}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} HIGHFLY MMA & GYM. ALL RIGHTS RESERVED.
          </div>
          <div>
            FORGED IN GOA • MADE IN DISCIPLINE
          </div>
        </div>

      </div>
    </footer>
  );
}
