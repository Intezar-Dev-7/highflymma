import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, MapPin, Calendar, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { BUSINESS_CONFIG } from "../lib/business";

export default function Contact() {
  const contact = BUSINESS_CONFIG.contact;
  const hours = BUSINESS_CONFIG.hours;

  // Local state for the Trial Booking Form
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    program: "mma",
    experience: "beginner",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    const handleSelectProgram = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData(prev => ({ ...prev, program: customEvent.detail }));
      }
    };
    window.addEventListener("select-program", handleSelectProgram);
    return () => window.removeEventListener("select-program", handleSelectProgram);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in all required fields.");
      return;
    }
    
    setIsSubmitting(true);

    const programObj = BUSINESS_CONFIG.programs.find(p => p.id === formData.program);
    const programTitle = programObj ? programObj.title : formData.program;
    
    // Create pre-filled WhatsApp message string
    const textMessage = `🔥 *HIGHFLY MMA & GYM - NEW TRIAL BOOKING* 🔥\n\n` +
                        `👤 *Name:* ${formData.name}\n` +
                        `📞 *Phone/WhatsApp:* ${formData.phone}\n` +
                        `🥋 *Training Track:* ${programTitle}\n` +
                        `📈 *Experience Level:* ${formData.experience.toUpperCase()}\n\n` +
                        `⚡ _Request submitted from HIGHFLY Website. Ready to start!_`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/919764742219?text=${encodedText}`;
    
    // Show success feedback and open WhatsApp instantly
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }, 800);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-[-10%] top-[30%] w-[500px] h-[500px] bg-red-950/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute left-[-5%] bottom-0 w-[400px] h-[400px] bg-zinc-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Massive Final CTA Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-red-500 uppercase mb-3 block">
            NO MORE EXCUSES // DO NOT DELAY
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase text-white leading-none">
            READY TO <span className="text-red-650">FIGHT?</span>
          </h2>
          <p className="mt-4 text-zinc-350 text-lg sm:text-2xl font-mono uppercase tracking-widest font-bold">
            "Your first round starts here."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1 (lg:col-span-4): Location & Clickable Primary Actions */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Info panel 1: Address */}
            <div className="p-6 sm:p-8 bg-zinc-950 border border-zinc-900 rounded-sm">
              <div className="text-red-600 mb-4">
                <MapPin size={24} />
              </div>
              <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold">
                ARENA LOCATION
              </h4>
              <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                Near Alankar Theatre,
                <br />
                Near Cine Alankar,
                <br />
                Mapusa, Goa 403507
              </p>
              <span className="text-[10px] font-mono text-zinc-650 uppercase tracking-widest block mt-3">
                {contact.addressNotes}
              </span>
            </div>

            {/* Info panel 2: Clickable Buttons for CALL, WHATSAPP, DIRECTIONS */}
            <div className="p-6 sm:p-8 bg-zinc-950 border border-zinc-900 rounded-sm flex flex-col gap-4">
              <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold mb-2">
                DIRECT CONTACT CHANNELS
              </h4>

              {/* CALL NOW */}
              <a
                href={contact.phoneHref}
                className="group w-full py-4 bg-zinc-900 hover:bg-red-650 text-zinc-300 hover:text-white font-mono text-xs font-bold uppercase tracking-widest text-center cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 border border-zinc-850 hover:border-red-650"
              >
                <Phone size={14} className="text-red-500 group-hover:text-white" />
                <span>CALL NOW: {contact.phone}</span>
              </a>

              {/* WHATSAPP */}
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full py-4 bg-[#052e16]/60 hover:bg-green-600 text-green-300 hover:text-white font-mono text-xs font-bold uppercase tracking-widest text-center cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 border border-green-950 hover:border-green-600 shadow-[0_0_10px_rgba(34,197,94,0.1)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  className="fill-current text-green-400 group-hover:text-white transition-colors duration-300"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>WHATSAPP CHAT</span>
              </a>

              {/* GET DIRECTIONS */}
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full py-4 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-white font-mono text-xs font-bold uppercase tracking-widest text-center cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 border border-zinc-900 hover:border-zinc-700"
              >
                <MapPin size={14} className="text-zinc-500 group-hover:text-white" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>

          </div>

          {/* Column 2 (lg:col-span-4): Configurable Business Hours */}
          <div className="lg:col-span-4">
            <div className="p-6 sm:p-8 bg-zinc-950 border border-zinc-900 rounded-sm">
              <div className="flex items-center gap-2.5 mb-6">
                <Clock size={20} className="text-red-500" />
                <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold">
                  TRAINING HOURS
                </h4>
              </div>

              {/* Hours Table */}
              <div className="flex flex-col gap-4">
                {hours.map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-b border-zinc-900/60 last:border-b-0 ${
                      item.closed ? "opacity-45" : ""
                    }`}
                  >
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wide text-zinc-300">
                      {item.day}
                    </span>
                    
                    <div className="flex flex-col items-start sm:items-end mt-1 sm:mt-0 font-mono text-[11px] text-zinc-400">
                      {item.closed ? (
                        <span className="text-red-500 font-bold tracking-widest">CLOSED</span>
                      ) : (
                        <>
                          <span className="leading-normal">{item.morning}</span>
                          <span className="leading-normal">{item.evening}</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3 (lg:col-span-4): Interactive Booking Form */}
          <div className="lg:col-span-4">
            <div className="p-6 sm:p-8 bg-zinc-950 border-2 border-zinc-900 rounded-sm">
              <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold mb-6">
                FREE TRIAL SESSION
              </h4>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-8"
                >
                  <div className="text-green-500 mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h5 className="text-white font-bold text-lg uppercase">
                    SESSION REGISTERED!
                  </h5>
                  <p className="text-zinc-400 text-xs mt-3 leading-relaxed max-w-xs">
                    Welcome to the arena, <strong>{formData.name}</strong>. Our staff will ping you on <strong>{formData.phone}</strong> shortly to confirm.
                  </p>
                  
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", phone: "", program: "mma", experience: "beginner", agree: true });
                    }}
                    className="mt-6 font-mono text-[10px] text-red-500 hover:text-white uppercase font-bold tracking-widest"
                  >
                    REGISTER ANOTHER ATHLETE
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name-input" className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      YOUR FULL NAME *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Naik"
                      className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-850 text-white placeholder-zinc-650 font-mono text-xs uppercase tracking-wider focus:outline-none focus:border-red-600 rounded-none"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone-input" className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      PHONE / WHATSAPP NUMBER *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-850 text-white placeholder-zinc-650 font-mono text-xs uppercase tracking-wider focus:outline-none focus:border-red-600 rounded-none"
                    />
                  </div>

                  {/* Program Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="program-select" className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      CHOOSE TRAINING TRACK
                    </label>
                    <select
                      id="program-select"
                      name="program"
                      value={formData.program}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-850 text-white font-mono text-xs uppercase tracking-wider focus:outline-none focus:border-red-600 rounded-none"
                    >
                      <option value="mma">Mixed Martial Arts (MMA) Training</option>
                      <option value="kickboxing">Kickboxing</option>
                      <option value="strength-conditioning">Strength and Conditioning</option>
                      <option value="weight-training">Weight Training</option>
                      <option value="cardio-fitness">Cardio Fitness</option>
                      <option value="personal-training">Personal Training</option>
                      <option value="group-workout-classes">Group Workout Classes</option>
                    </select>
                  </div>

                  {/* Experience Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="experience-select" className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      EXPERIENCE LEVEL
                    </label>
                    <select
                      id="experience-select"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-850 text-white font-mono text-xs uppercase tracking-wider focus:outline-none focus:border-red-600 rounded-none"
                    >
                      <option value="beginner">Beginner (No background)</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="competitor">Competitor / Pro</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-4 py-3.5 w-full bg-red-650 hover:bg-red-700 disabled:opacity-50 text-white font-mono text-xs font-black uppercase tracking-[0.2em] text-center cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.25)] hover:shadow-[0_0_25px_rgba(220,38,38,0.65)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    <span>{isSubmitting ? "PROCESSING..." : "SUBMIT TACTICAL ENTRY"}</span>
                    <Send size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Interactive Google Map Section with custom black-ops overlay styling */}
        <motion.div 
          className="mt-16 bg-zinc-950 border border-zinc-900 p-2 sm:p-3 rounded-sm overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="p-4 sm:p-6 border-b border-zinc-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0a0a0c]">
            <div>
              <h4 className="text-xl font-black text-white uppercase tracking-tight mt-1 leading-tight">
                LOCATE THE HIGHFLY HQ
              </h4>
              <p className="text-zinc-500 text-xs mt-1 font-mono uppercase tracking-wider">
                Located near Cine Alankar / Alankar Theatre, Mapusa, Goa. Visit the floor for your free session.
              </p>
            </div>
            <a
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-zinc-900 hover:bg-red-650 border border-zinc-800 hover:border-red-650 text-zinc-300 hover:text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 self-start sm:self-center"
            >
              <span>OPEN IN GOOGLE MAPS</span>
              <MapPin size={12} />
            </a>
          </div>
          <div className="relative w-full h-[320px] sm:h-[420px] bg-[#09090b] overflow-hidden">
            <iframe
              title="HIGHFLY MMA Mapusa Goa Arena Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3842.1106886477123!2d73.811776!3d15.602538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfebbc637a7f4b%3A0xe67756f10bf8b584!2sHIGHFLY%20MMA%20CLUB%20AND%20FITNESS%20CENTRE!5e0!3m2!1sen!2sin!4v1786443300000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) grayscale(50%)" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
