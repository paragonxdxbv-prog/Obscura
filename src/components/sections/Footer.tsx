import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 md:px-12 pt-24 pb-12 overflow-hidden">
      {/* Top line draw animation */}
      <motion.div 
        className="w-full h-px bg-white mb-16 origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'circOut' }}
      />

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-32">
        <div className="font-display text-7xl md:text-9xl tracking-widest leading-none">
          OBSCURA
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-6 font-sans text-xs tracking-widest uppercase text-white/60">
          <a href="#" className="hover-underline hover:text-white transition-colors">Collection</a>
          <a href="#" className="hover-underline hover:text-white transition-colors">Lookbook</a>
          <a href="#" className="hover-underline hover:text-white transition-colors">About</a>
          <a href="#" className="hover-underline hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex gap-6 font-sans text-xs tracking-widest uppercase text-white/60">
          <a href="#" className="hover-underline hover:text-white transition-colors">IG</a>
          <a href="#" className="hover-underline hover:text-white transition-colors">TT</a>
          <a href="#" className="hover-underline hover:text-white transition-colors">PIN</a>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 font-sans text-[8px] tracking-[0.4em] uppercase text-neutral-500 border-t border-white/10 pt-8">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
          <span>Real Instagram Content Needed // @obscura</span>
          <span>Arriving in Antwerp / 11:04</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <span>Scroll to explore &rarr;</span>
          <span className="text-white">© 2026 OBSCURA</span>
        </div>
      </div>
    </footer>
  );
}
