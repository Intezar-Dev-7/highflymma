import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  ShieldAlert, 
  Phone, 
  ArrowRight, 
  Swords, 
  Zap, 
  Dumbbell, 
  HeartPulse, 
  UserCheck, 
  Users, 
  Flame, 
  ArrowUpRight, 
  Check 
} from "lucide-react";
import { BUSINESS_CONFIG } from "../lib/business";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showOffersModal, setShowOffersModal] = useState(false);

  const getOfferIcon = (id: string) => {
    switch (id) {
      case "mma":
        return <Swords className="text-red-500 shrink-0" size={20} />;
      case "kickboxing":
        return <Flame className="text-red-500 shrink-0" size={20} />;
      case "strength-conditioning":
        return <Zap className="text-red-500 shrink-0" size={20} />;
      case "weight-training":
        return <Dumbbell className="text-red-500 shrink-0" size={20} />;
      case "cardio-fitness":
        return <HeartPulse className="text-red-500 shrink-0" size={20} />;
      case "personal-training":
        return <UserCheck className="text-red-500 shrink-0" size={20} />;
      case "group-workout-classes":
        return <Users className="text-red-500 shrink-0" size={20} />;
      default:
        return <Zap className="text-red-500 shrink-0" size={20} />;
    }
  };

  const handleSelectOfferFromModal = (programId: string) => {
    setShowOffersModal(false);
    
    // Select the program in the booking form
    window.dispatchEvent(new CustomEvent("select-program", { detail: programId }));
    
    // Smoothly scroll to the Contact/Booking form
    const element = document.getElementById("contact");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Monitor scroll for header hide/reveal and blurring
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Add background blur/opacity when scrolled down
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Hide header on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Programs", targetId: "programs" },
    { label: "Why Highfly", targetId: "why-highfly" },
    { label: "Reviews", targetId: "testimonials" },
    { label: "Gallery", targetId: "gallery" },
    { label: "Contact & Hours", targetId: "contact" },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <motion.header
        id="app-header"
        className={`fixed z-40 transition-all duration-300 left-1/2 w-[calc(100%-1.25rem)] sm:w-[calc(100%-2rem)] md:w-[calc(100%-2.5rem)] lg:w-[calc(100%-3rem)] max-w-7xl ${
          scrolled
            ? "top-2.5 sm:top-4 bg-[#09090b]/90 backdrop-blur-xl border border-zinc-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.8)] rounded-xl sm:rounded-2xl lg:rounded-full"
            : "top-2.5 sm:top-4 bg-[#09090b]/60 backdrop-blur-md border border-zinc-900/60 shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-xl sm:rounded-2xl lg:rounded-full"
        }`}
        initial={{ y: 0, x: "-50%" }}
        animate={{ y: visible ? 0 : -150, x: "-50%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="w-full px-3.5 sm:px-5 md:px-6 lg:px-8 h-15 sm:h-16 lg:h-18 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo Brand */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer focus:outline-none group text-left shrink-0"
            aria-label="HIGHFLY MMA Home"
          >
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-red-650 text-white font-black text-sm sm:text-base lg:text-xl tracking-tighter transform skew-x-[-12deg] group-hover:shadow-[0_0_15px_rgba(220,38,38,0.8)] transition-all duration-300">
              HF
            </div>
            <div className="flex flex-col ml-0.5 sm:ml-1">
              <span className="text-base sm:text-lg lg:text-xl font-extrabold tracking-widest text-white leading-none">
                HIGHFLY
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.25em] sm:tracking-[0.3em] text-red-500 font-semibold leading-none mt-1">
                MMA & GYM
              </span>
            </div>
          </button>

          {/* Desktop Navigation (Large screens) */}
          <nav className="hidden lg:flex items-center lg:gap-4 xl:gap-7 shrink-0">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleScrollTo(item.targetId)}
                className="text-zinc-400 hover:text-white font-mono text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest relative py-2 cursor-pointer transition-colors duration-200 group focus:outline-none focus:text-white whitespace-nowrap"
              >
                {item.label}
                {/* Underline Micro Interaction */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Desktop Right Action Buttons */}
          <div className="hidden lg:flex items-center lg:gap-3 xl:gap-4 shrink-0">
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="hidden xl:flex items-center gap-2 text-xs font-mono tracking-wider text-zinc-300 hover:text-red-550 transition-colors py-1 px-3 rounded-full hover:bg-zinc-900/50 whitespace-nowrap"
            >
              <Phone size={13} className="text-red-600 shrink-0" />
              <span>{BUSINESS_CONFIG.contact.phone}</span>
            </a>

            <button
              onClick={() => handleScrollTo("contact")}
              className="relative px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white font-mono text-[11px] xl:text-xs font-bold uppercase tracking-wider xl:tracking-widest rounded-full cursor-pointer transition-all duration-300 shadow-[0_0_10px_rgba(220,38,38,0.2)] hover:shadow-[0_0_20px_rgba(220,38,38,0.6)] hover:-translate-y-0.5 overflow-hidden group flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-red-600 whitespace-nowrap"
            >
              <span>BOOK FREE TRIAL</span>
              <ArrowRight size={13} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Tablet & Mobile Right Actions (below lg) */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3 shrink-0">
            {/* Direct Phone Action */}
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="p-2 sm:px-3.5 sm:py-2 bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white rounded-full hover:border-red-650 transition-colors flex items-center gap-1.5 text-xs font-mono whitespace-nowrap"
              aria-label="Call HIGHFLY"
            >
              <Phone size={14} className="text-red-500 shrink-0" />
              <span className="hidden sm:inline font-medium">{BUSINESS_CONFIG.contact.phone}</span>
            </a>

            {/* Quick Trial Booking on Tablet */}
            <button
              onClick={() => handleScrollTo("contact")}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-red-650 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer transition-all shadow-[0_0_10px_rgba(220,38,38,0.25)] whitespace-nowrap"
            >
              <span>BOOK TRIAL</span>
              <ArrowRight size={13} />
            </button>

            {/* Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 sm:p-2.5 text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800 rounded-full hover:border-zinc-700 focus:outline-none cursor-pointer flex items-center justify-center"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            {/* Backdrop Blur */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Sliding Panel */}
            <motion.div
              className="relative w-full sm:max-w-md bg-[#09090b] border-l border-zinc-850 h-full flex flex-col justify-between p-6 sm:p-8 z-10 overflow-y-auto shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
            >
              {/* Header row in drawer */}
              <div className="flex items-center justify-between pb-5 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-650 text-white font-black text-sm flex items-center justify-center transform skew-x-[-12deg]">
                    HF
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-extrabold tracking-widest text-white leading-none">
                      HIGHFLY
                    </span>
                    <span className="text-[8px] font-mono tracking-[0.25em] text-red-500 font-semibold leading-none mt-0.5">
                      MMA & GYM
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded cursor-pointer"
                  aria-label="Close Navigation"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-4 py-6">
                <span className="text-[10px] font-mono text-red-500 tracking-[0.3em] uppercase font-bold">
                  NAVIGATION MENU
                </span>
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleScrollTo(item.targetId)}
                    className="text-left text-xl sm:text-2xl font-black tracking-wider text-white uppercase hover:text-red-550 focus:text-red-550 transition-colors py-1 cursor-pointer focus:outline-none flex items-center justify-between group"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} className="text-zinc-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {/* Direct Actions in Drawer */}
              <div className="flex flex-col gap-3 pt-6 border-t border-zinc-900">
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="flex items-center justify-center gap-2.5 py-3 w-full border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Phone size={14} className="text-red-500" />
                  <span>CALL: {BUSINESS_CONFIG.contact.phone}</span>
                </a>

                <button
                  onClick={() => handleScrollTo("contact")}
                  className="py-3.5 w-full bg-red-650 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase tracking-widest text-center shadow-[0_4px_15px_rgba(220,38,38,0.3)] transition-colors"
                >
                  BOOK FREE TRIAL
                </button>

                <div className="text-center text-[9px] text-zinc-600 font-mono uppercase tracking-widest mt-1">
                  Mapusa, North Goa • Est. Discipline
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TRAINING OFFER AT ONCE MODAL */}
      <AnimatePresence>
        {showOffersModal && (
          <motion.div
            className="fixed inset-0 z-50 bg-[#09090b]/98 backdrop-blur-md overflow-y-auto flex justify-center py-6 sm:py-10 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="w-full max-w-5xl bg-zinc-950 border border-zinc-900 p-6 md:p-10 my-auto relative">
              {/* Close Button */}
              <button
                onClick={() => setShowOffersModal(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-zinc-400 hover:text-white p-2 border border-zinc-900 bg-zinc-950 hover:bg-zinc-900 cursor-pointer transition-colors"
                aria-label="Close training offer matrix"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="mb-8 pr-12">
                <span className="text-[10px] font-mono tracking-[0.3em] text-red-500 uppercase font-black flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-650"></span>
                  </span>
                  HIGHFLY TRAINING OFFER SHEET
                </span>
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-white mt-2 leading-none">
                  THE TRAINING <span className="text-red-650">MATRIX</span>
                </h3>
                <p className="text-zinc-400 text-xs md:text-sm mt-2 font-mono uppercase tracking-wide">
                  Explore all 7 elite programs curated for combat performance, raw stamina, and personal mastery.
                </p>
              </div>

              {/* Grid of 7 Offers */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {BUSINESS_CONFIG.programs.map((program) => (
                  <div
                    key={program.id}
                    className="group bg-zinc-900/40 hover:bg-zinc-950 border border-zinc-900 hover:border-red-950 p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-zinc-950/65 border border-zinc-900 text-red-550 rounded-sm">
                          {getOfferIcon(program.id)}
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-zinc-500 uppercase block leading-none">
                            {program.focus.join(" • ")}
                          </span>
                          <h4 className="text-base font-black text-white uppercase tracking-tight mt-1 leading-tight">
                            {program.title.replace(" TRAINING", "")}
                          </h4>
                        </div>
                      </div>
                      
                      <p className="text-zinc-400 text-[11px] leading-relaxed mb-4">
                        {program.description}
                      </p>

                      <div className="border-t border-zinc-900/60 pt-3 mb-4">
                        <ul className="space-y-1.5">
                          {program.features.slice(0, 2).map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-[10px] text-zinc-500">
                              <Check size={10} className="text-red-500" />
                              <span className="truncate">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectOfferFromModal(program.id)}
                      className="w-full py-2.5 bg-zinc-900 hover:bg-red-650 text-zinc-300 hover:text-white font-mono text-[9px] font-bold uppercase tracking-widest text-center cursor-pointer border border-zinc-850 hover:border-red-650 transition-all duration-200 flex items-center justify-center gap-1"
                    >
                      <span>BOOK THIS OFFER</span>
                      <ArrowUpRight size={10} />
                    </button>
                    
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-[2px] h-[2px] bg-red-650" />
                  </div>
                ))}
              </div>

              {/* Bottom Info Banner */}
              <div className="mt-8 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[10px] font-mono text-zinc-500 uppercase">
                  Mapusa, North Goa • Pro Grade Gym • Modern Facilities
                </div>
                <button
                  onClick={() => {
                    setShowOffersModal(false);
                    handleScrollTo("contact");
                  }}
                  className="font-mono text-xs font-bold text-red-500 hover:text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <span>REQUEST ALL-ACCESS MEMBERSHIP</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
