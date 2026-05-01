"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    period: "2021 - 2023",
    title: "Secondary School Certificate (SSC)",
    institution: "Santipur High School",
    description: "Completed secondary education with a focus on science and foundational programming concepts.",
    side: "left",
  },
  {
    period: "2023 - 2025",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Khilgaon Model College",
    description: "Pursuing higher secondary education with a major in Science, enhancing analytical and problem-solving skills.",
    side: "right",
  },
  {
    period: "2026 - Present",
    title: "Bachelor's Degree",
    institution: "Khilgaon Model College",
    description: "Currently pursuing a Bachelor's degree, focusing on advanced web technologies and software engineering.",
    side: "left",
  },
];

const Resume = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="resume" ref={containerRef} className="py-24 relative overflow-hidden bg-black/30">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Education</span>
          </motion.h2>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Line (Background) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2 hidden md:block"></div>
          
          {/* Central Line (Animated Progress) */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary origin-top -translate-x-1/2 hidden md:block z-0"
          ></motion.div>

          <div className="space-y-12 md:space-y-0 relative z-10">
            {education.map((item, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center justify-between w-full mb-12 md:mb-24 ${item.side === "right" ? "md:flex-row-reverse" : ""}`}>
                {/* Content Box */}
                <motion.div
                  initial={{ opacity: 0, x: item.side === "left" ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`w-full md:w-[45%] glass p-8 rounded-3xl border border-white/10 hover:border-primary/30 transition-all group relative overflow-hidden`}
                >
                  <div className={`absolute top-1/2 ${item.side === "left" ? "-right-3" : "-left-3"} -translate-y-1/2 w-6 h-6 glass border border-white/20 rotate-45 hidden md:block group-hover:bg-primary/20 transition-colors`}></div>
                  
                  {/* Decorative glow background */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>

                  <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4 border border-primary/20 relative z-10">
                    {item.period}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors relative z-10">
                    {item.title}
                  </h3>
                  <div className="text-secondary font-semibold text-sm mb-4 relative z-10">
                    {item.institution}
                  </div>
                  <p className="text-foreground/60 leading-relaxed text-sm relative z-10">
                    {item.description}
                  </p>
                </motion.div>

                {/* Dot on timeline */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.4 }}
                  className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-4 border-primary z-20 hidden md:block shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                >
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></div>
                </motion.div>

                {/* Spacer for other side */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
