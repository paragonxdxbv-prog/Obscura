import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 500); // Wait for fade out
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const letters = 'OBSCURA'.split('');

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-center items-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="relative font-display text-[5rem] md:text-[8rem] text-white tracking-widest overflow-hidden h-fit flex">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.1,
              delay: i * 0.1,
              type: 'spring',
              stiffness: 500,
              damping: 15,
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
      <motion.div 
        className="h-1 bg-red mt-4 ml-2" // using strict red --color-red definition via tailwind red default or custom if needed
        initial={{ width: 0 }}
        animate={{ width: '40%' }} // arbitrary width under text
        transition={{ delay: 0.5, duration: 1, ease: 'circOut' }}
        style={{ backgroundColor: '#FF0000' }}
      />
    </motion.div>
  );
}
