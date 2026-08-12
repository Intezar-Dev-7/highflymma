import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [shouldRemove, setShouldRemove] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setShouldRemove(true);
            setTimeout(onComplete, 500); // Allow fade out to finish
          }, 400);
          return 100;
        }
        // Increment progress naturally
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!shouldRemove && (
        <motion.div
          id="page-loader"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090b] text-[#f4f4f5]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Subtle Film Grain Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZHRoPSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiLz4KPC9zdmc+')] opacity-40 pointer-events-none" />

          {/* Red Atmospheric Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-red-900/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative flex flex-col items-center px-6 text-center max-w-md w-full">
            {/* Header Text Reveal */}
            <motion.div
              initial={{ letterSpacing: "0.1em", opacity: 0, y: 15 }}
              animate={{ letterSpacing: "0.25em", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-extrabold tracking-[0.25em] text-red-650"
            >
              HIGHFLY
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xs font-semibold uppercase tracking-[0.4em] text-zinc-500 mt-2"
            >
              MMA & KICKBOXING ARENA
            </motion.div>

            {/* Progress Container */}
            <div className="w-full h-[2px] bg-zinc-900 overflow-hidden mt-12 rounded-full relative">
              <motion.div
                className="absolute top-0 left-0 h-full bg-red-650 shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Percentage Display */}
            <motion.div
              className="font-mono text-xs text-zinc-500 mt-3 tabular-nums"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {progress}% READY
            </motion.div>

            {/* Tactical Discipline Tag */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0.2, 0.4] }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-16 text-[10px] font-mono tracking-widest text-zinc-600 uppercase"
            >
              [ EST. MAPUSA, GOA ]
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
