import { motion } from 'motion/react';

export default function FeaturedDrop() {
  return (
    <section className="px-6 py-32 md:px-12 bg-black text-white">
      <div className="mb-12">
        <h2 className="font-display text-5xl md:text-7xl">THE DROP</h2>
        <p className="font-sans italic text-sm text-accent mt-2">Limited. Unrepeatable. Yours.</p>
      </div>

      <div className="flex flex-col lg:flex-row w-full border border-white/10 group cursor-pointer" data-cursor-interact="true">
        {/* Left: Image */}
        <div className="w-full lg:w-[60%] relative overflow-hidden bg-[#050505] aspect-[4/5] lg:aspect-auto">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center grayscale"
            style={{ backgroundImage: "url('https://www.aesdes.org/wp-content/uploads/2024/01/techwear-1.jpg')" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>

        {/* Right: Info */}
        <div className="w-full lg:w-[40%] bg-black p-8 md:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
          <span className="font-mono text-[10px] tracking-widest uppercase block mb-2 text-neutral-400">
            [ NEW ARRIVAL ]
          </span>
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight mb-2">SHADOW OVERSIZED HOODIE</h3>
          <p className="font-sans text-[#FF0000] text-xl font-bold mb-8">
            €420
          </p>
          <p className="font-sans text-xs leading-relaxed text-neutral-300 mb-8 max-w-[280px]">
            Heavyweight 500gsm cotton. Dropped shoulders. Zero branding. Zero compromise.
          </p>

          <div className="flex space-x-2 mb-10">
            {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
              <div key={size} className="w-10 h-10 border border-white/20 flex items-center justify-center font-sans text-[10px] hover:bg-white hover:text-black transition-colors">
                {size}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 items-start w-full max-w-[280px]">
            <button className="bg-white text-black font-sans font-black text-[10px] tracking-[0.3em] py-4 uppercase w-full hover:bg-neutral-200 transition-colors">
              ADD TO CART
            </button>
            <a href="#" className="font-sans w-full text-center text-[10px] tracking-widest uppercase hover:opacity-100 opacity-50 transition-opacity pb-1 border-b border-white/20">
              VIEW DETAILS 
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
