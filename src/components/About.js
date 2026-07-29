"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const stats = [
  { label: "Deployed Projects", value: "6", color: "text-primary" },
  { label: "Years Learning", value: "2+", color: "text-secondary" },
  { label: "Core Technologies", value: "8", color: "text-accent" },
  { label: "Availability", value: "Remote", color: "text-primary" },
];

const highlights = [
  {
    title: "🚀 My Programming Journey",
    description: "My coding adventure began with curiosity about how web pages come to life. Starting with core HTML, CSS, and JavaScript, I fell in love with frontend development. Over the last 2+ years, I've built 6+ full-featured web applications, mastering React, Next.js, and modern CSS architecture."
  },
  {
    title: "💡 What I Enjoy Building",
    description: "I thrive on building responsive, high-performance web applications with fluid micro-animations (Framer Motion & GSAP), clean glassmorphic designs, state management, and seamlessly integrating REST APIs."
  },
  {
    title: "🎨 Hobbies & Beyond Code",
    description: "When I'm not writing code, you can find me playing cricket and football, sketching digital UI concepts, exploring eco-tourism destinations across Bangladesh, or catching up on tech podcasts and gaming."
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            About <span className="text-primary">Me</span>
          </motion.h2>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full mb-4"></div>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Get to know my journey, passion for development, and what keeps me energized outside programming.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column: Detailed Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/20 transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Personality & Stats */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5, borderColor: "rgba(16,185,129,0.3)" }}
                  className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center group hover:border-primary/20 transition-all duration-500 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`text-4xl font-bold mb-2 ${stat.color} group-hover:scale-110 transition-transform relative z-10`}>
                    {stat.label === "Availability" ? stat.value : <AnimatedCounter value={stat.value} />}
                  </div>
                  <div className="text-sm font-medium text-foreground/40 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Personality Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 to-transparent relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-3">
                <span className="text-3xl">🌟</span>
                <h4 className="text-xl font-bold">Personality & Work Ethic</h4>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                I am curious, disciplined, and an empathetic team player. I love continuous learning, taking feedback constructively, and bringing positive energy to every collaborative engineering team.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
