import { BUSINESS_CONFIG } from "../lib/business";
import { Star, MessageSquare, ShieldAlert, ArrowUpRight } from "lucide-react";

export default function Testimonials() {
  const rating = BUSINESS_CONFIG.rating;

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 bg-[#09090b] border-t border-zinc-950 overflow-hidden">
      {/* Decorative Red Ambient Glow */}
      <div className="absolute left-[20%] top-[30%] w-[350px] h-[350px] bg-red-950/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-3 block">
            SOCIAL PROOF & CITATIONS
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
            REVIEWS & <span className="text-red-650">RATINGS.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            We are proud to maintain a perfect record of client satisfaction in Mapusa, Goa. Read verified user summaries below straight from our Google Business Profile.
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Bold Google Rating Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 bg-zinc-950 border-2 border-zinc-900 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-950/20 blur-3xl pointer-events-none" />
            
            <div>
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold block mb-4">
                OFFICIAL CITATION
              </span>
              
              {/* Google Brand Logo or Tag */}
              <div className="flex items-center gap-2 mb-6">
                <span className="font-bold text-zinc-300 font-sans text-lg tracking-tight">
                  Google <span className="text-zinc-500">Business</span>
                </span>
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              </div>

              {/* Bold Display of Rating */}
              <div className="flex items-baseline gap-2">
                <span className="text-6xl sm:text-7xl font-black tracking-tight text-white leading-none">
                  {rating.score}
                </span>
                <span className="text-3xl text-yellow-500">★</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase mt-4">
                {rating.count} Google Reviews
              </h4>
              
              <p className="text-zinc-500 text-xs sm:text-sm mt-4 leading-relaxed">
                100% of our reviews carry a 5-star rating. Rated near Mapusa, Goa for premium athletic training, coaching quality, cleanliness, and welcoming combat family atmosphere.
              </p>
            </div>

            <div className="mt-12 pt-6 border-t border-zinc-900">
              <a
                href={BUSINESS_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-zinc-900 hover:bg-red-650 text-zinc-300 hover:text-white font-mono text-xs font-bold uppercase tracking-widest text-center cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 border border-zinc-850 hover:border-red-650"
              >
                <span>READ ALL GOOGLE REVIEWS</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Verified Sentiments List with Automatic Slow Scrolling */}
          <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-12 bg-zinc-950/50 border border-zinc-900 rounded-sm relative overflow-hidden h-[540px]">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase font-bold block mb-4">
                VERIFIED SENTIMENTS FROM REVIEWS
              </span>

              {/* Viewport for the automatic floating reviews */}
              <div className="relative h-[340px] overflow-hidden mt-2">
                {/* Fade Overlays */}
                <div className="absolute top-0 left-0 right-0 h-14 bg-gradient-to-b from-zinc-950 to-transparent z-10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-zinc-950 to-transparent z-10 pointer-events-none" />

                {/* Animated Track with pause on hover */}
                <div className="flex flex-col gap-4 animate-scroll-up hover:[animation-play-state:paused] py-4 cursor-grab active:cursor-grabbing">
                  {[...rating.sentiments, ...rating.sentiments].map((sentiment, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-5 bg-zinc-950/90 border border-zinc-900 border-l-2 border-l-red-650 transition-all duration-300 hover:bg-zinc-900 hover:border-zinc-800"
                    >
                      <div className="text-yellow-500 shrink-0 mt-0.5">
                        <Star size={14} fill="currentColor" />
                      </div>
                      <div className="flex-1">
                        <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-medium">
                          "{sentiment}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
