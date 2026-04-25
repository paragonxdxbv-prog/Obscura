import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#050505] text-white flex flex-col items-center justify-center border-b border-white/10">
      <motion.div 
        className="max-w-2xl w-full text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h2 className="font-display text-6xl md:text-8xl mb-6 tracking-tighter">JOIN THE DARKNESS.</h2>
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-70 mb-16">
          Early access. Limited drops. No spam.
        </p>

        <form className="flex flex-col sm:flex-row gap-6 w-full max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <div className="relative flex-1">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full bg-transparent border-b border-white/30 py-4 font-sans text-[12px] tracking-[0.2em] text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
              required
            />
          </div>
          <button 
            type="submit" 
            className="bg-white text-black font-sans text-[10px] tracking-[0.3em] font-black px-10 py-4 uppercase hover:bg-neutral-200 transition-colors"
          >
            ENTER
          </button>
        </form>

        <p className="font-sans text-[10px] tracking-widest text-white/30 mt-8">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
}
