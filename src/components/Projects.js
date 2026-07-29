"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { BsBoxArrowUpRight, BsArrowRight, BsBook } from "react-icons/bs";
import SpotlightCard from "@/components/SpotlightCard";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";
import { featuredProjects, allProjects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudiesData";

const filterCategories = ["All", "Next.js", "React", "Tailwind CSS", "MongoDB", "AI / OpenAI"];

const Projects = () => {
  const [selectedTech, setSelectedTech] = useState("All");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const displayedProjects = selectedTech === "All"
    ? featuredProjects
    : allProjects.filter((p) => p.tech.includes(selectedTech));

  return (
    <section id="projects" className="py-24 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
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
            className="text-foreground/40 text-lg uppercase tracking-[0.3em] font-bold mb-8"
          >
            Featured Works & Case Studies
          </motion.p>

          {/* Interactive Technology Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {filterCategories.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedTech === tech
                    ? "bg-primary text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                    : "bg-white/5 border border-white/10 text-foreground/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Grid for Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, idx) => {
            const hasCaseStudy = !!caseStudies[project.id];

            return (
              <SpotlightCard key={project.id}>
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
                      <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60`}></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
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

                    {/* Action Buttons */}
                    <div className="mt-auto flex flex-col gap-2">
                      {hasCaseStudy && (
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-primary/30 text-primary text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer mb-1 shadow-xs"
                        >
                          <BsBook className="text-sm" /> Read Full Case Study
                        </button>
                      )}
                      <div className="flex gap-2">
                        <motion.a 
                          href={project.github} 
                          target="_blank"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 py-2.5 px-3 rounded-xl glass border border-white/10 flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/5 transition-all"
                        >
                          <FaGithub className="text-base"/> GitHub
                        </motion.a>
                        <motion.a 
                          href={project.live} 
                          target="_blank"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-primary text-white flex items-center justify-center gap-2 text-xs font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                        >
                          <BsBoxArrowUpRight className="text-base" /> Live Demo
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* View More Button linking to /projects page */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center flex flex-col items-center gap-4"
        >
          <Link
            href="/projects"
            className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-foreground font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center gap-3 group shadow-lg hover:shadow-primary/20"
          >
            <span>View All ({allProjects.length}) Projects</span>
            <BsArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Case Study Modal */}
        <ProjectCaseStudyModal
          isOpen={!!activeModalProject}
          onClose={() => setActiveModalProject(null)}
          study={activeModalProject ? caseStudies[activeModalProject.id] : null}
          project={activeModalProject}
        />
      </div>
    </section>
  );
};

export default Projects;



