/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import PageLoader from "./components/PageLoader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import WhyHighfly from "./components/WhyHighfly";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] antialiased selection:bg-red-650 selection:text-white">
      {/* 1. Page Reveal Loader Animation */}
      <PageLoader onComplete={() => setIsLoaded(true)} />

      {isLoaded && (
        <div className="flex flex-col min-h-screen relative">
          
          {/* Subtle Ambient Film Grain (Global) */}
          <div className="fixed inset-0 z-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZHRoPSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] opacity-25 pointer-events-none" />

          {/* 2. Primary Navigation */}
          <Header />

          {/* 3. Main content arena */}
          <main className="flex-grow z-10">
            {/* Hero Banner Section */}
            <Hero />

            {/* About / Philosophy section */}
            <About />

            {/* Combat programs (MMA, Kickboxing, BJJ, Strength) */}
            <Programs />

            {/* Brand benefits & discipline standards */}
            <WhyHighfly />

            {/* Leadership and Trainers */}
            <Team />

            {/* Bold Testimonials and Google reviews details */}
            <Testimonials />

            {/* Premium visual grid / IG CTA */}
            <Gallery />

            {/* Hours, Map, Call, and Trial form */}
            <Contact />
          </main>

          {/* 4. Footer */}
          <Footer />

          {/* 5. Fixed Floating Neon green WhatsApp */}
          <FloatingWhatsApp />

        </div>
      )}
    </div>
  );
}

