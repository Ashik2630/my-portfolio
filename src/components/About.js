"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const stats = [
  { label: "Deployed Projects", value: "6", color: "text-primary" },
  { label: "Years Learning", value: "2+", color: "text-secondary" },
  { label: "Core Technologies", value: "8", color: "text-accent" },
  { label: "Availability", value: "Remote", color: "text-primary" },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-5xl font-bold mb-4">
                About <span className="text-primary">Me</span>
              </h2>
              <div className="w-20 h-1 bg-primary/40 rounded-full mb-8"></div>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                I am a passionate Frontend Developer skilled in building modern,
                responsive, and user-friendly web applications. I work with
                <span className="text-white font-medium"> HTML5, CSS3, JavaScript (ES6), React.js, and Next.js</span>,
                along with modern UI tools like <span className="text-primary">Tailwind CSS, DaisyUI, and HeroUI</span>.
                I enjoy creating clean interfaces with smooth animations and focus
                on performance, usability, and detail. Currently, I am enhancing
                my skills in advanced frontend technologies and building
                professional portfolio projects.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Stats Grid */}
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
        </div>
      </div>
    </section>
  );
};

export default About;
