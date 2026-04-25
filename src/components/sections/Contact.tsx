import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-black text-white">
      <div className="mb-20">
        <h2 className="font-display text-5xl md:text-7xl tracking-tighter">REACH US</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-16 md:gap-32 w-full max-w-6xl">
        {/* Left Col */}
        <motion.div 
          className="flex flex-col flex-1 gap-12 font-sans tracking-[0.2em] text-[10px] uppercase"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <p className="text-white/40 mb-2 text-xs">EMAIL</p>
            <a href="mailto:obscura@studio.com" className="hover-underline">obscura@studio.com</a>
          </div>
          <div>
            <p className="text-white/40 mb-2 text-xs">PHONE</p>
            <p>+32 2 000 0000</p>
          </div>
          <div>
            <p className="text-white/40 mb-2 text-xs">ATELIER</p>
            <p>Rue Dansaert 44, Brussels</p>
          </div>
          <div>
            <p className="text-white/40 mb-2 text-xs">HOURS</p>
            <p>Mon—Sat 11:00—19:00</p>
          </div>

          <button className="border border-white hover:bg-white hover:text-black py-4 w-full md:w-fit md:px-12 text-xs font-bold transition-colors mt-6">
            BOOK A FITTING
          </button>
        </motion.div>

        {/* Right Col */}
        <motion.div 
          className="flex flex-col flex-1 justify-between gap-16"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="font-sans text-[12px] italic opacity-80 leading-relaxed max-w-sm">
            For wholesale, press and collaborations — reach us directly. We respond within 24 hours.
          </p>

          <div className="flex gap-8 font-sans text-[10px] tracking-[0.3em] uppercase">
            <a href="#" className="hover:opacity-100 opacity-60 transition-opacity border-b border-transparent hover:border-white pb-1">IG</a>
            <a href="#" className="hover:opacity-100 opacity-60 transition-opacity border-b border-transparent hover:border-white pb-1">TikTok</a>
            <a href="#" className="hover:opacity-100 opacity-60 transition-opacity border-b border-transparent hover:border-white pb-1">Pinterest</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
