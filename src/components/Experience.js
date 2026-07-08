"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Freelance Web Developer",
    company: "Self-Employed",
    period: "2024 - Present",
    description: "Building responsive, high-performance web applications for various clients. Focusing on modern frontend stacks like React, Next.js, and Tailwind CSS.",
  },
  {
    title: "Frontend Developer Trainee",
    company: "Programming Hero",
    period: "2023 - 2024",
    description: "Completed rigorous web development training. Built 6+ full-stack and frontend projects, mastering REST APIs, state management, and modern UI design.",
  },
  {
    title: "Open Source Contributor",
    company: "GitHub Projects",
    period: "2023 - Present",
    description: "Continuously building and contributing to open-source projects, developing responsive UI components, and exploring advanced Javascript concepts.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/40 text-lg uppercase tracking-[0.3em] text-sm font-bold"
          >
            Work & Learning
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-3xl border border-white/5 hover:border-primary/20 transition-all shadow-lg"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground/90">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="text-foreground/40 text-sm font-bold uppercase tracking-wider mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-foreground/60 leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
