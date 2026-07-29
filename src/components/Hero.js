"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import heroImg from "@/assets/parsonalImg.png";
import Image from "next/image";
import { HiDownload } from "react-icons/hi";
import { BsBoxArrowUpRight } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import MagneticWrapper from "@/components/MagneticWrapper";

gsap.registerPlugin(TextPlugin);

const Hero = () => {
  const typingRef = useRef(null);

  useEffect(() => {
    const titles = [
      "React & Next.js",
      "Modern UIs",
      "REST APIs",
    ];
    let mainTl = gsap.timeline({ repeat: -1 });

    titles.forEach((title) => {
      let tl = gsap.timeline({ repeat: 1, yoyo: true, repeatDelay: 1 });
      tl.to(typingRef.current, { duration: 1, text: title, ease: "none" });
      mainTl.add(tl);
    });
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 relative overflow-hidden bg-grid"
    >
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-background/50 to-background pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Open to Internship / Junior Frontend Roles
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="text-gradient">Ashikur Rahman</span>
            </h1>
            <div className="h-8 mb-8">
              <span className="text-2xl md:text-3xl text-foreground/80 font-medium">
                Frontend Developer |{" "}
                <span
                  ref={typingRef}
                  className="text-secondary border-r-2 border-secondary pr-2"
                ></span>
              </span>
            </div>
            <p className="text-foreground/60 text-lg mb-10 max-w-lg leading-relaxed">
              Built 6+ deployed apps with React, Next.js, and REST APIs. Based in Bangladesh | Open to Remote Internships | Reply within 24h.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-4">
                <MagneticWrapper>
                  <motion.a
                    href="https://docs.google.com/document/d/1Vn8onbzJsXJ4JyvW6qJgi_mOZZZjp2UzM43FDCB0hrI/export?format=pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl bg-[#0F172A] text-white font-bold shadow-lg flex items-center gap-2 border border-white/5 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-shadow"
                  >
                    Download Resume <HiDownload className="text-xl" />
                  </motion.a>
                </MagneticWrapper>
                <MagneticWrapper>
                  <motion.a
                    href="#projects"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl glass font-bold border border-white/10 flex items-center gap-2 hover:bg-white/5 transition-all"
                  >
                    View Projects <BsBoxArrowUpRight className="text-lg" />
                  </motion.a>
                </MagneticWrapper>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: <FaGithub />, href: "https://github.com/Ashik2630" },
                  { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/in/ashikur35/" },
                  { icon: <HiOutlineMail />, href: "mailto:ashik426370@gmail.com" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="w-10 h-10 rounded-xl glass border border-white/5 flex items-center justify-center text-foreground/60 hover:text-primary transition-all"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>

              {/* Recruiter Impact Stats Banner */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center hover:border-primary/30 transition-colors">
                  <div className="text-xl font-black text-primary">6+</div>
                  <div className="text-[10px] text-foreground/50 font-bold uppercase tracking-wider">Live Apps</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center hover:border-secondary/30 transition-colors">
                  <div className="text-xl font-black text-secondary">98%</div>
                  <div className="text-[10px] text-foreground/50 font-bold uppercase tracking-wider">Lighthouse Score</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center hover:border-emerald-400/30 transition-colors">
                  <div className="text-xl font-black text-emerald-400">&lt; 24h</div>
                  <div className="text-[10px] text-foreground/50 font-bold uppercase tracking-wider">Reply Time</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative justify-self-center md:justify-self-end"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 via-secondary/20 to-accent/20 blur-2xl animate-pulse-glow" />

            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl glow-ring">
              {/* Replace with actual image later if provided */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <span className="text-9xl">
                  <Image
                    className="w-full mt-25"
                    src={heroImg}
                    alt="heroImg"
                    width={600}
                    height={600}
                    priority
                  />
                </span>
              </div>
            </div>

            {/* Animated decorative elements */}
            <motion.div
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-20 h-20 glass rounded-3xl flex items-center justify-center text-3xl shadow-xl z-20"
            >
              <span className="text-2xl font-bold">N</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-20 h-20 glass rounded-3xl flex items-center justify-center text-3xl shadow-xl z-20"
            >
              ⚛️
            </motion.div>

            <motion.div
              animate={{ y: [0, -15, 0], x: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-20 w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl shadow-xl z-20"
            >
              <span className="text-blue-400">🌊</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 25, 0], x: [0, 15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 -right-20 w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl shadow-xl z-20"
            >
              <span className="text-orange-500 font-bold text-sm">HTML5</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -25, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 left-10 w-14 h-14 glass rounded-2xl flex items-center justify-center text-xl shadow-xl z-20"
            >
              <span className="text-primary font-bold">JS</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30 hover:text-primary transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-current rounded-full"
            />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
