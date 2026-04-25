import { motion } from 'motion/react';

export default function MaterialsCraft() {
  return (
    <section className="relative flex flex-col lg:flex-row min-h-screen bg-black overflow-hidden border-y border-white/10">
      {/* Background Texture/Detail */}
      <div className="absolute inset-0 opacity-10 grayscale pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://tokyotechwear.co.uk/cdn/shop/files/tokyo_techwear_a1814cc7-b44f-42c4-ae2a-35d3f00de49a.jpg?crop=center&height=1080&v=1704112972&width=1900')] bg-cover bg-fixed bg-center" />
      </div>

      {/* Left: Stats & Visual */}
      <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-white/10 z-10 bg-black/40 backdrop-blur-sm">
        <div className="relative">
          <motion.div 
            className="absolute -top-20 -left-10 text-[20rem] md:text-[35rem] font-display text-white/[0.04] leading-none select-none pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          >
            47
          </motion.div>
          
          <div className="relative pt-12">
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-neutral-500 block mb-2">METRICS OF ARTISTRY</span>
            <div className="h-px w-24 bg-[#FF0000] mb-8" />
            <p className="font-sans text-[12px] uppercase tracking-widest text-white/50">
              Handcrafted steps per garment
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
          <Stat value="100%" label="Natural fabrics" sub="Sourced from heritage mills" />
          <Stat value="0" label="Compromises" sub="Pure architectural vision" />
          <Stat value="12" label="Countries" sub="Global sourcing network" />
          <Stat value="280h" label="Tailoring" sub="Average time per couture piece" />
        </div>
      </div>

      {/* Right: Narrative & Detail */}
      <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center relative z-10">
        <div className="max-w-xl">
          <span className="font-sans font-black text-[10px] uppercase tracking-[0.5em] text-[#FF0000] mb-12 block">
            [ THE ATELIER ]
          </span>
          
          <motion.h3 
            className="font-display text-4xl md:text-6xl text-white tracking-tighter mb-12 leading-[0.9]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            REJECTING THE<br/>INDUSTRIAL.<br/><span className="italic font-light">EMBRACING THE RAW.</span>
          </motion.h3>

          <motion.div 
            className="flex gap-8 mb-16"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="w-px h-32 bg-white/10" />
            <p className="font-sans text-sm md:text-base leading-relaxed text-neutral-400">
              Every OBSCURA piece is assembled by hand in our Antwerp atelier. We reject the mechanical speed of fast fashion in favor of surgical precision. Our garments aren't just worn; they are inhabited. Constructed with a reverence for the material that bordered on the obsessive.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-16 border-t border-white/5 pt-12">
            <ConstructionStep num="01" title="Topological Mapping" desc="Body scanning for zero-point fit." />
            <ConstructionStep num="02" title="Manual Shearling" desc="Precision cutting of raw hides." />
            <ConstructionStep num="03" title="Atomic Stitching" desc="High-density bonded seams." />
            <ConstructionStep num="04" title="Void Dyeing" desc="Carbon-infused pigment bath." />
          </div>

          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.5 }}
          >
            <button className="group flex items-center gap-4 font-sans text-[10px] tracking-[0.4em] uppercase text-white hover:text-[#FF0000] transition-colors">
              <span className="border-b border-white/20 pb-1 group-hover:border-[#FF0000]">DOCUMENTATION</span>
              <span className="text-lg">///</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
            </button>
          </motion.div>
        </div>

        {/* Floating Detail Image */}
        <motion.div 
          className="absolute bottom-12 right-12 w-32 h-48 border border-white/10 hidden xl:block grayscale opacity-40 hover:opacity-100 transition-opacity"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.4, scale: 1 }}
          viewport={{ once: true }}
        >
          <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=400" alt="Material Detail" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label, sub }: { value: string, label: string, sub: string }) {
  return (
    <motion.div 
      className="flex flex-col group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <span className="font-display text-5xl md:text-7xl group-hover:text-[#FF0000] transition-colors">{value}</span>
      <span className="font-sans text-[10px] font-bold uppercase tracking-widest mt-2">{label}</span>
      <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 mt-1">{sub}</span>
    </motion.div>
  );
}

function ConstructionStep({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#FF0000] font-black">{num} // PHASE</span>
      <h5 className="font-display text-xl text-white uppercase tracking-tighter">{title}</h5>
      <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">{desc}</p>
    </div>
  );
}
