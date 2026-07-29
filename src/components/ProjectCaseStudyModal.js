"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FaGithub, FaCheckCircle, FaCode, FaChartLine, FaLayerGroup, FaExclamationTriangle, FaRocket } from "react-icons/fa";
import { BsBoxArrowUpRight } from "react-icons/bs";

export default function ProjectCaseStudyModal({ isOpen, onClose, study, project }) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!isOpen || !study) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl max-h-[90vh] glass rounded-3xl border border-white/10 overflow-hidden z-10 flex flex-col shadow-2xl shadow-primary/10"
        >
          {/* Modal Header */}
          <div className="p-6 md:p-8 border-b border-white/10 flex items-start justify-between bg-black/40">
            <div>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                {study.category}
              </span>
              <h2 className="text-3xl font-bold mt-2 text-foreground">{study.title}</h2>
              <p className="text-foreground/60 text-sm mt-1">{study.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-foreground/60 hover:text-foreground transition-all cursor-pointer"
            >
              <IoClose className="text-2xl" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/10 bg-white/5 px-6 md:px-8 gap-4 overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: <FaLayerGroup /> },
              { id: "challenges", label: "Challenges & Roadmap", icon: <FaExclamationTriangle /> },
              { id: "architecture", label: "Architecture", icon: <FaCode /> },
              { id: "metrics", label: "Impact Metrics", icon: <FaChartLine /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-3 border-b-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-foreground/40 hover:text-foreground/80"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 bg-black/20">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                    <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
                      ⚠️ Problem Statement
                    </h4>
                    <p className="text-foreground/70 text-sm leading-relaxed">{study.problem}</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                    <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                      💡 Applied Solution
                    </h4>
                    <p className="text-foreground/70 text-sm leading-relaxed">{study.solution}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Tech Stack Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project?.tech?.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "challenges" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-2">
                    <FaExclamationTriangle /> Challenges Faced During Development
                  </h4>
                  <ul className="space-y-3">
                    {study.challenges?.map((challenge, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-yellow-500/10 text-sm text-foreground/80">
                        <span className="w-2 h-2 rounded-full bg-yellow-400 mt-2 shrink-0"></span>
                        <span>{challenge}</span>
                      </li>
                    )) || (
                      <li className="p-4 rounded-xl bg-white/5 text-sm text-foreground/60">
                        Optimizing state updates and ensuring full responsiveness across target browsers.
                      </li>
                    )}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                    <FaRocket /> Potential Improvements & Future Plans
                  </h4>
                  <ul className="space-y-3">
                    {study.futurePlans?.map((plan, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-emerald-500/10 text-sm text-foreground/80">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0"></span>
                        <span>{plan}</span>
                      </li>
                    )) || (
                      <li className="p-4 rounded-xl bg-white/5 text-sm text-foreground/60">
                        Adding automated end-to-end tests and internationalization support.
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "architecture" && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Architectural Design & Decisions
                  </h4>
                  <ul className="space-y-3">
                    {study.architecture.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 text-sm text-foreground/80">
                        <FaCheckCircle className="text-primary mt-1 shrink-0 text-base" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.snippets && study.snippets.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
                      Core Implementation Snippet ({study.snippets[0].filename})
                    </h4>
                    <pre className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed">
                      <code>{study.snippets[0].code}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

            {activeTab === "metrics" && (
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
                  Quantifiable Performance & Impact
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {study.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center space-y-1 hover:border-primary/40 transition-colors"
                    >
                      <div className="text-3xl font-black text-primary">{m.value}</div>
                      <div className="text-[11px] text-foreground/50 font-bold uppercase tracking-wider">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-white/10 bg-black/40 flex flex-wrap gap-4 items-center justify-between">
            <div className="text-xs text-foreground/40 font-mono">
              Role: <span className="text-foreground/80 font-bold">{study.role}</span>
            </div>
            <div className="flex gap-3">
              {project?.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-5 rounded-xl glass border border-white/10 flex items-center gap-2 text-xs font-bold hover:bg-white/10 transition-all"
                >
                  <FaGithub className="text-base" /> GitHub Repo
                </a>
              )}
              {project?.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-5 rounded-xl bg-primary text-white flex items-center gap-2 text-xs font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all"
                >
                  <BsBoxArrowUpRight className="text-base" /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
