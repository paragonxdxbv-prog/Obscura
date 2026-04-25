import { motion } from 'motion/react';

const lines = [
  "We don't follow trends.",
  "We don't chase approval.",
  "We build clothes for people",
  "who never needed either."
];

export default function BrandStatement() {
  return (
    <section className="h-[40vh] flex items-center justify-center bg-black px-6 md:px-12">
      <div className="flex flex-col items-center justify-center text-center max-w-4xl">
        {lines.map((line, i) => (
          <div key={i} className="overflow-hidden mb-2">
            <motion.h2
              className="font-display text-4xl md:text-6xl lg:text-8xl text-white tracking-tighter"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.6, 
                delay: i * 0.2, 
                ease: [0.33, 1, 0.68, 1] // Brutal ease out
              }}
            >
              {line}
            </motion.h2>
          </div>
        ))}
        
        {/* Red concluding line */}
        <div className="overflow-hidden mt-8 md:mt-12">
          <motion.p
            className="font-display text-3xl md:text-5xl lg:text-6xl text-[#FF0000] tracking-tighter"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 0.6, 
              delay: lines.length * 0.2 + 0.4, 
              ease: [0.33, 1, 0.68, 1] 
            }}
          >
            THIS IS OBSCURA.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
