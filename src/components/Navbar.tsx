import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['COLLECTION', 'LOOKBOOK', 'ABOUT', 'CONTACT'];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 transition-all duration-300 ${
          scrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2, duration: 0.8, ease: 'easeOut' }}
      >
        {/* Left */}
        <div className="flex-1">
          <a href="#" className="font-display text-[1.1rem]xl font-black tracking-tighter uppercase leading-none text-white hover:text-accent transition-colors">
            OBSCURA
          </a>
        </div>

        {/* Center - Desktop */}
        <div className="hidden md:flex flex-1 justify-center space-x-12">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] uppercase font-medium font-sans tracking-[0.2em] hover:line-through">
              {link}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <button className="hidden md:block bg-[#FF0000] text-white font-sans text-[10px] font-bold tracking-[0.2em] px-8 py-2 uppercase hover:opacity-90 transition-opacity">
            SHOP
          </button>
          
          <button 
            className="md:hidden text-white" 
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 bg-black z-[60] flex flex-col justify-center items-center"
        initial={{ opacity: 0, pointerEvents: 'none' }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0, 
          pointerEvents: mobileMenuOpen ? 'auto' : 'none' 
        }}
        transition={{ duration: 0.3 }}
      >
        <button 
          className="absolute top-6 right-6 text-white"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
        
        <div className="flex flex-col items-center space-y-10">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="font-display text-5xl tracking-widest text-white hover-underline pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button className="bg-[#FF0000] w-full text-white font-bold font-sans tracking-widest px-12 py-4 mt-8 uppercase">
            SHOP NOW
          </button>
        </div>
      </motion.div>
    </>
  );
}
