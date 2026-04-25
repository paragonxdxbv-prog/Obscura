import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function Cursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('data-cursor-interact') === 'true'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 pointer-events-none z-[9999] rounded-full mix-blend-difference -translate-x-1/2 -translate-y-1/2 bg-white"
      animate={{
        x: position.x,
        y: position.y,
        backgroundColor: isHovering ? '#FF0000' : '#FFFFFF',
        scale: isHovering ? 5 : 1,
      }}
      transition={{ type: 'spring', stiffness: 1000, damping: 40, mass: 0.1 }}
    />
  );
}
