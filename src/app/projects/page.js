"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaArrowLeft } from "react-icons/fa";
import { BsBoxArrowUpRight } from "react-icons/bs";
import SpotlightCard from "@/components/SpotlightCard";
import ParticleBackground from "@/components/ParticleBackground";
import Footer from "@/components/Footer";
import { allProjects } from "@/data/projects";

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-black text-foreground">
      <ParticleBackground />

      {/* Decorative background blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>

      {/* Header Bar */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold transition-all hover:scale-105"
          >
            <FaArrowLeft className="text-xs" /> Back to Portfolio
          </Link>
          <div className="text-xl font-bold text-gradient">
            All <span className="text-primary">Projects</span>
          </div>
        </div>
      </header>

      {/* Main Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              All <span className="text-gradient">Projects</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-foreground/50 text-lg uppercase tracking-[0.3em] font-bold"
            >
              Comprehensive Archive of My Work ({allProjects.length} Projects)
            </motion.p>
          </div>

          {/* Grid of All Projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, idx) => (
              <SpotlightCard key={project.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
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
                      <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60`}></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                    </div>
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
                        <span className="flex gap-2 items-center"><BsBoxArrowUpRight className="text-lg" /> Live Demo</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all"
            >
              <FaArrowLeft /> Back to Main Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
