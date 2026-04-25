import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image Placeholder */}
      <motion.div
        className="absolute inset-0 z-0 flex items-center justify-center grayscale"
        style={{ y }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 4, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity" style={{ backgroundImage: "url('https://tokyotechwear.co.uk/cdn/shop/files/tokyo_techwear_a1814cc7-b44f-42c4-ae2a-35d3f00de49a.jpg?crop=center&height=1080&v=1704112972&width=1900')" }} />
        <div className="w-full h-full bg-gradient-to-t from-black via-black/20 to-black flex justify-center items-center z-10">
        </div>
      </motion.div>

      <motion.div 
        className="absolute inset-0 z-10 flex flex-col justify-end px-6 pb-12 md:px-12 md:pb-24"
        style={{ opacity }}
      >
        <div className="relative">
          <motion.div 
            className="text-[#FF0000] text-[10px] tracking-[0.3em] font-bold uppercase w-fit mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.5, type: 'spring' }}
          >
            SS 2026 COLLECTION
          </motion.div>

          <motion.div className="overflow-hidden">
            <motion.h1 
              className="font-display text-[7rem] lg:text-[10rem] leading-[0.85] font-black tracking-tighter text-white w-full uppercase mb-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 2.4, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            >
              WEAR THE<br />DARKNESS.
            </motion.h1>
          </motion.div>

          <motion.p 
            className="font-sans text-[12px] opacity-70 tracking-widest text-accent italic max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
          >
            New collection. No rules. No apologies.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 right-6 md:right-12 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1 }}
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase rotate-90 origin-right translate-x-3 mb-10 text-white/80">
            Scroll
          </span>
          <motion.div 
            className="w-[1px] h-16 bg-white/20 relative overflow-hidden"
          >
            <motion.div 
              className="w-full bg-white absolute top-0"
              animate={{ height: ['0%', '100%', '0%'], top: ['0%', '0%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
