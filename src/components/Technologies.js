"use client";

import { motion } from "framer-motion";
import githubImg from "@/assets/github.png";
import Image from "next/image";
import Marquee from "@/components/Marquee";

const technologies = [
  { name: "JavaScript", icon: "JS", color: "text-[#F7DF1E]" },
  { name: "React", icon: "⚛️", color: "text-[#61DAFB]" },
  { name: "Next.js", icon: "N", color: "text-white" },
  { name: "Node.js", icon: "JS", color: "text-[#339933]" },
  { name: "Express.js", icon: "ex", color: "text-white" },
  { name: "MongoDB", icon: "🍃", color: "text-[#47A248]" },
  { name: "Tailwind CSS", icon: "🌊", color: "text-[#06B6D4]" },
  { name: "GitHub", icon: githubImg, color: "text-white" },
  { name: "Better Auth", icon: "🛡️", color: "text-primary" },
];

const Technologies = () => {
  return (
    <section id="technologies" className="py-24 relative bg-black/20 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Technologies</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/40 text-lg uppercase tracking-[0.3em] text-sm font-bold"
          >
            Tech Stack
          </motion.p>
        </div>

        {/* Infinite Marquee */}
        <Marquee
          items={technologies.map((t) => t.name)}
          speed={25}
        />

        <div className="max-w-5xl mx-auto mt-12">
          {/* First Row: 5 items */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {technologies.slice(0, 5).map((tech, idx) => (
              <TechCard key={tech.name} tech={tech} idx={idx} />
            ))}
          </div>

          {/* Second Row: 4 items (Centered) */}
          <div className="flex flex-wrap justify-center gap-8">
            {technologies.slice(5).map((tech, idx) => (
              <div key={tech.name} className="w-full sm:w-[calc(50%-1rem)] md:w-[calc(20%-1.6rem)]">
                <TechCard tech={tech} idx={idx + 5} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TechCard = ({ tech, idx }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
    whileHover={{ y: -8, scale: 1.05 }}
    className="flex flex-col items-center group cursor-default"
  >
    <div className="w-24 h-24 rounded-full glass border border-white/5 flex items-center justify-center mb-4 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-all duration-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className={`text-3xl font-bold ${tech.color} z-10 transition-transform duration-500 group-hover:scale-110 flex items-center justify-center`}>
        {tech.name === "GitHub" ? (
          <Image 
            src={tech.icon} 
            alt="GitHub" 
            width={40} 
            height={40} 
            className="invert"
          />
        ) : tech.name === "Next.js" ? (
          <span>N</span>
        ) : tech.name === "Express.js" ? (
          <span className="text-2xl">ex</span>
        ) : (
          tech.icon
        )}
      </div>
    </div>
    <span className="text-[10px] font-bold text-foreground/40 group-hover:text-foreground transition-colors uppercase tracking-[0.2em]">
      {tech.name}
    </span>
  </motion.div>
);

export default Technologies;
