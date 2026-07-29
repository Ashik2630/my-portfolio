"use client";

import { motion } from "framer-motion";
import nameImg from '@/assets/name.png'
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-white/5 bg-black/50 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-2xl font-bold text-gradient mb-4"
            >
              <Image src={nameImg} alt="nameImg" width={110} height={120}/>
            </motion.div>
            <p className="text-foreground/40 text-sm max-w-xs leading-relaxed">
              Modern Web Developer specializing in high-performance digital experiences. Crafting the future of the web, one pixel at a time.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 col-span-1 md:col-span-2 justify-end">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/30">Navigation</span>
              <nav className="flex flex-col gap-2">
                <a href="#home" className="text-sm text-foreground/60 hover:text-primary transition-colors">Home</a>
                <a href="#about" className="text-sm text-foreground/60 hover:text-primary transition-colors">About</a>
                <a href="#skills" className="text-sm text-foreground/60 hover:text-primary transition-colors">Skills</a>
                <a href="#projects" className="text-sm text-foreground/60 hover:text-primary transition-colors">Projects</a>
              </nav>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/30">Connect</span>
              <nav className="flex flex-col gap-2">
                <a href="https://github.com/Ashik2630" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-primary transition-colors">GitHub</a>
                <a href="https://www.linkedin.com/in/ashikur35/" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/60 hover:text-primary transition-colors">LinkedIn</a>
                <a href="mailto:ashik426370@gmail.com" className="text-sm text-foreground/60 hover:text-primary transition-colors">Email</a>
              </nav>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-foreground/40 text-xs tracking-wide">
            © {currentYear} Ashikur Rahman. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-foreground/30 text-xs">
            <span>Built with</span>
            <span className="text-primary font-bold">Next.js</span>
            <span>&</span>
            <span className="text-secondary font-bold">Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
