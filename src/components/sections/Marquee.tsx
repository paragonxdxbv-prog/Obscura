import { motion } from 'motion/react';

export default function Marquee() {
  const row1 = "OBSCURA /// SS 2026 /// WEAR THE DARKNESS /// LIMITED EDITION /// NO RULES /// OBSCURA /// DARK COLLECTION /// ";
  const row2 = "HANDCRAFTED /// AVANT-GARDE /// EDITORIAL /// UNCOMPROMISED /// OBSCURA /// ";

  return (
    <section className="py-24 bg-black overflow-hidden border-y border-white/5">
      <div className="flex flex-col gap-4">
        {/* Row 1 - Left to right */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            className="flex gap-16 font-display text-[11px] md:text-[14px] tracking-[0.5em] uppercase font-bold text-white/60 min-w-full"
            animate={{ x: ['-0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          >
            {/* Repeat content to make infinite loop seamless */}
            <span>{row1}</span>
            <span>{row1}</span>
          </motion.div>
        </div>

        {/* Row 2 - Right to left */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            className="flex gap-16 font-display text-[11px] md:text-[14px] tracking-[0.5em] uppercase font-bold text-white/40 min-w-full mt-2"
            animate={{ x: ['-50%', '-0%'] }}
            transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
          >
            <span>{row2}</span>
            <span>{row2}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
