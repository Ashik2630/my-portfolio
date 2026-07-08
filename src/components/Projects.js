"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import dragonNews from "@/assets/projects/dragon_news.png";
import swiftEcommerce from "@/assets/projects/swift_ecommerce.png";
import techWeb from "@/assets/projects/tech_web.png";
import architectG3 from "@/assets/projects/architect_g3.png";
import digitools from "@/assets/projects/digitools.png";
import { FaGithub  } from "react-icons/fa";
import { BsBoxArrowUpRight } from "react-icons/bs";
import SpotlightCard from "@/components/SpotlightCard";


const projects = [
  {
    name: "Dragon News Web (Featured)",
    description: "Problem: Users needed a modern news reading experience without clutter.\nContribution: Built frontend, integrated fetching & categories.\nResult: Fast load time, mobile-first responsive.",
    tech: ["React", "Node.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/Ashik2630/Dragon-News-Web",
    live: "https://dragon-news-web.vercel.app",
    image: dragonNews,
    color: "from-orange-500/20 to-transparent",
  },
  {
    name: "SwiftCart E-Commerce (Featured)",
    description: "Problem: Needed a seamless shopping cart system.\nContribution: Implemented persistent storage and dynamic checkout flow.\nResult: Cart persists via localStorage, smooth UX.",
    tech: [ "React", "Tailwind CSS", "Framer Motion", "React Icons"],
    github: "https://github.com/Ashik2630/SwiftCart-E-Commerce",
    live: "https://ashik2630.github.io/SwiftCart-E-Commerce/",
    image: swiftEcommerce,
    color: "from-blue-500/20 to-transparent",
  },
  {
    name: "Digital Life Lesson",
    description: "A comprehensive platform for digital life lessons featuring a user-friendly frontend client and a robust backend server.",
    tech: ["React", "Node.js", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/Ashik2630/DigiLifeLessonClient",
    live: "https://digital-life-lessons-client-mu.vercel.app",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070",
    color: "from-purple-500/20 to-transparent",
  },
  {
    name: "Idea Vault",
    description: "Securely store, organize, and manage your creative ideas. Built with a focus on seamless user experience and modern UI.",
    tech: ["React", "Tailwind CSS", "Express.js", "Vercel"],
    github: "https://github.com/Ashik2630/ideavault-client",
    live: "https://ideavault-client-phi.vercel.app",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070",
    color: "from-indigo-500/20 to-transparent",
  },
  {
    name: "BPL Dream 11 Team",
    description: "Build and manage your fantasy cricket team for the BPL tournament with dynamic player selection and responsive layout.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/Ashik2630/BPL-Dream-11-Cricket-Team",
    live: "https://bpl-dream-11-cricket-team.vercel.app",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2067",
    color: "from-green-500/20 to-transparent",
  },
  {
    name: "DigiTools Pro",
    description: "A comprehensive digital utilities platform offering AI-powered writing assistants, social media content generators, and specialized gadget tools.",
    tech: ["React", "JavaScript", "Tailwind CSS", "AOS"],
    github: "https://github.com/Ashik2630/A6-Digitools-Platform",
    live: "https://vermillion-horse-be9e72.netlify.app/",
    image: digitools,
    color: "from-emerald-500/20 to-transparent",
  },
  {
    name: "KeenKeeper",
    description: "An advanced relationship management dashboard that helps users track interactions with friends and family through automated reminders and interaction stats.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/Ashik2630/keen-keeper",
    live: "https://keen-keeper-jc1z.vercel.app/",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070",
    color: "from-blue-500/20 to-transparent",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/40 text-lg uppercase tracking-[0.3em] font-bold"
          >
            Recent Works
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {projects.map((project, idx) => (
            <SpotlightCard key={project.name}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col glass rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 group h-full"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden p-3">
                <div className="w-full h-full rounded-[1.8rem] overflow-hidden relative">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-linear-to-t ${project.color} opacity-60`}></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-6 whitespace-pre-line line-clamp-none min-h-[5rem]">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span 
                      key={t} 
                      className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-foreground/40 border border-white/5 group-hover:border-primary/20 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-auto flex gap-3">
                  <motion.a 
                    href={project.github} 
                    target="_blank"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 px-4 rounded-2xl glass border border-white/10 flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/5 transition-all"
                  >
                    <span className="flex items-center gap-2"><FaGithub className="text-xl"/> GitHub</span>
                  </motion.a>
                  <motion.a 
                    href={project.live} 
                    target="_blank"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 px-4 rounded-2xl bg-primary text-white flex items-center justify-center gap-2 text-xs font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                  >
                    <span className="flex gap-2 items-center"><BsBoxArrowUpRight className="text-lg" /> Live Demo  </span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
            </SpotlightCard>
          ))}
        </div>

        {/* View More Placeholder */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
          <a href="https://github.com/Ashik2630?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors font-bold uppercase tracking-widest text-sm">
            <span>View More Projects</span>
            <span className="text-xl">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
