"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCheckBadge } from "react-icons/hi2";
import { FaLaptopCode, FaServer, FaTools } from "react-icons/fa";

const skillCategories = [
  
  {
    id: "frontend",
    title: "Frontend Development",
    icon: <FaLaptopCode />,
    description: "Building responsive, animated, and accessible user interfaces.",
    skills: [
      { name: "HTML5 & CSS3", level: "Advanced", progress: 95 },
      { name: "Tailwind CSS", level: "Advanced", progress: 90 },
      { name: "JavaScript (ES6+)", level: "Advanced", progress: 85 },
      { name: "React.js", level: "Intermediate", progress: 80 },
      { name: "Next.js", level: "Intermediate", progress: 75 },
    ]
  },
  {
    id: "backend",
    title: "Backend & Database",
    icon: <FaServer />,
    description: "Developing REST APIs, server routing, and database management.",
    skills: [
      { name: "Node.js", level: "Intermediate", progress: 65 },
      { name: "Express.js", level: "Intermediate", progress: 65 },
      { name: "MongoDB", level: "Intermediate", progress: 60 },
      { name: "REST APIs", level: "Advanced", progress: 80 },
    ]
  },
  {
    id: "tools",
    title: "Tools & Authentication",
    icon: <FaTools />,
    description: "Version control, deployment platforms, and security tools.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", progress: 85 },
      { name: "Vercel & Netlify", level: "Advanced", progress: 90 },
      { name: "Better Auth / Firebase", level: "Intermediate", progress: 60 },
      { name: "VS Code & Figma", level: "Advanced", progress: 85 },
    ]
  }
];

const SkillBar = ({ skill, idx }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.08 * idx, duration: 0.4 }}
    className="group/item"
  >
    <div className="flex gap-4 items-start mb-3">
      <div className="text-primary text-2xl mt-0.5 group-hover/item:scale-125 transition-transform duration-300">
        <HiOutlineCheckBadge />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-bold text-lg leading-none group-hover/item:text-primary transition-colors">
            {skill.name}
          </h4>
          <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">
            {skill.level}
          </span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 + idx * 0.05, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full relative"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse-glow rounded-full" />
          </motion.div>
        </div>
      </div>
    </div>
  </motion.div>
);

const TechnicalSkills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <section id="skills" className="py-24 bg-black/40 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/2 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/40 text-sm uppercase tracking-[0.3em] font-bold"
          >
            Technical Proficiency & Categorized Stack
          </motion.p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                  : "glass text-foreground/60 hover:text-white border border-white/10"
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    : "glass text-foreground/60 hover:text-white border border-white/10"
                }`}
              >
                {cat.icon} {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories
            .filter((cat) => activeCategory === "all" || activeCategory === cat.id)
            .map((cat, catIdx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.15 }}
                className="glass p-8 rounded-3xl border border-white/10 hover:border-primary/30 transition-all duration-500 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary text-xl border border-primary/20">
                      {cat.icon}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{cat.title}</h3>
                  </div>
                  <p className="text-foreground/50 text-xs mb-8 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="space-y-6">
                    {cat.skills.map((skill, idx) => (
                      <SkillBar key={skill.name} skill={skill} idx={idx} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
