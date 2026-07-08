"use client";

import { motion } from "framer-motion";
import { HiOutlineCheckBadge } from "react-icons/hi2";

const frontendSkills = [
  { name: "HTML5 & CSS", level: "Advanced", progress: 95 },
  { name: "Tailwind CSS", level: "Advanced", progress: 90 },
  { name: "JavaScript", level: "Advanced", progress: 85 },
  { name: "React.js", level: "Intermediate", progress: 75 },
  { name: "Next.js", level: "Intermediate", progress: 70 },
  { name: "Node.js", level: "Learning", progress: 40 },
  { name: "MongoDB", level: "Learning", progress: 35 },
  { name: "Better Auth", level: "Learning", progress: 30 },
];

const SkillBar = ({ skill, idx }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 * idx, duration: 0.5 }}
    className="group/item"
  >
    <div className="flex gap-4 items-start mb-3">
      <div className="text-primary text-2xl mt-0.5 group-hover/item:scale-125 transition-transform duration-300">
        <HiOutlineCheckBadge />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-bold text-xl leading-none group-hover/item:text-primary transition-colors">
            {skill.name}
          </h4>
          <span className="text-xs text-foreground/40 font-bold uppercase tracking-widest">
            {skill.level}
          </span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse-glow rounded-full" />
          </motion.div>
        </div>
      </div>
    </div>
  </motion.div>
);

const TechnicalSkills = () => {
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
            className="text-foreground/40 text-lg uppercase tracking-[0.3em] text-sm font-bold"
          >
            Technical Proficiency
          </motion.p>
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="glass p-10 md:p-16 rounded-[3rem] border border-white/5 hover:border-primary/20 transition-all duration-700 shadow-2xl relative group"
          >
            <div className="absolute inset-0 rounded-[3rem] bg-linear-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 -z-10"></div>

            <h3 className="text-3xl font-bold mb-16 text-center text-foreground/90 tracking-tight">
              Frontend <span className="text-primary">Development</span>
            </h3>
            
            <div className="grid grid-cols-1 gap-y-8">
              {frontendSkills.map((skill, idx) => (
                <SkillBar key={skill.name} skill={skill} idx={idx} />
              ))}
            </div>

            <div className="mt-16 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
