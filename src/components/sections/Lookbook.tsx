import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Lookbook() {
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section id="lookbook" ref={targetRef} className="relative h-[250vh] bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="absolute top-20 left-6 md:left-12 z-20">
          <span className="text-[#FF0000] text-[10px] tracking-[0.5em] font-black mb-4 uppercase block">THE VISION</span>
          <h2 className="font-display text-6xl md:text-[8rem] tracking-tighter text-white leading-none">LOOKBOOK<br/>ARCHIVE</h2>
          <div className="mt-8 flex gap-12 items-center">
            <div className="w-32 h-px bg-white/20" />
            <p className="font-sans text-[10px] italic opacity-50 tracking-[0.2em] uppercase">
              Scroll to explore the silhouettes of 2026
            </p>
          </div>
        </div>

        <motion.div 
          style={{ x }} 
          className="flex gap-20 md:gap-60 px-6 md:px-[40vw] h-[70vh] items-center w-max"
        >
          <LookItem 
            height="h-full" 
            width="w-[80vw] sm:w-[50vw] md:w-[40vw] lg:w-[35vw]"
            num="01" 
            img="https://fuga-studios.com/cdn/shop/files/techwear-void-field-coat-schwarz-m-fuga-studios-392.webp?v=1775758261" 
            title="The Void Overcoat"
            desc="Oversized structure. Double-faced wool."
          />
          <LookItem 
            height="h-[70%]" 
            width="w-[70vw] sm:w-[45vw] md:w-[30vw] lg:w-[25vw]"
            num="02" 
            img="https://techwearstorm.com/cdn/shop/files/techwear-t-shirt-kita-storm-583.webp?v=1726995481&width=2048" 
            title="Shattered Knit"
            desc="Hand-distressed. Raw silk blend."
          />
          <LookItem 
            height="h-[90%]" 
            width="w-[85vw] sm:w-[55vw] md:w-[45vw] lg:w-[40vw]"
            num="03" 
            img="https://www.offwrld-techwear.com/cdn/shop/files/techwear-leather-jacket-2.jpg?v=1682970895&width=1200" 
            title="Obsidian Shell"
            desc="Technical membrane. Liquid drape."
          />
          <LookItem 
            height="h-[75%]" 
            width="w-[75vw] sm:w-[40vw] md:w-[25vw] lg:w-[22vw]"
            num="04" 
            img="https://i.etsystatic.com/48732486/r/il/46065e/7116165857/il_794xN.7116165857_k0rd.jpg" 
            title="Shadow Drapery"
            desc="Asymmetric cutting. Zero-waste pattern."
          />
          <LookItem 
            height="h-full" 
            width="w-[80vw] sm:w-[50vw] md:w-[35vw] lg:w-[32vw]"
            num="05" 
            img="https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2023/10/24114759/4-3.jpg" 
            title="Monolith Boots"
            desc="Italian calfskin. Structural platform."
          />
          <div className="w-[30vw]" />
        </motion.div>

        {/* Progress Bar */}
        <div className="absolute bottom-20 left-6 md:left-12 right-6 md:right-12 h-px bg-white/10 overflow-hidden">
          <motion.div 
            className="h-full bg-[#FF0000] origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}

function LookItem({ height, width, num, img, title, desc }: { height: string, width: string, num: string, img: string, title: string, desc: string }) {
  return (
    <div className={`relative ${width} ${height} bg-[#0a0a0a] group cursor-pointer shrink-0`} data-cursor-interact="true">
      <div className="absolute -top-8 -left-4 font-display text-4xl text-white/10 z-20">
        {num}
      </div>

      <div className="w-full h-full overflow-hidden relative">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out" 
          style={{ backgroundImage: `url(${img.startsWith('http') ? img : `https://images.unsplash.com/photo-${img}?auto=format&fit=crop&q=80&w=1200`})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
      </div>
      
      <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
        <h4 className="font-display text-3xl text-white uppercase tracking-tighter mb-2">{title}</h4>
        <p className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 leading-relaxed border-t border-white/10 pt-4">
          {desc}
        </p>
      </div>

      <div className="absolute top-8 right-8">
        <span className="font-sans text-[8px] tracking-[0.4em] uppercase text-white/30 vertical-text">SS2026 // OBSCURA</span>
      </div>
    </div>
  );
}
