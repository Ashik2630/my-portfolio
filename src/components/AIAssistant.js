"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot, FaPaperPlane, FaTimes, FaUserCheck, FaDownload, FaEnvelope } from "react-icons/fa";

const initialPrompts = [
  "What are Ashik's top technical skills?",
  "Tell me about CareerAI project",
  "Is Ashik available for remote internships?",
  "How can I download his resume?",
];

const knowledgeBase = {
  skills: {
    text: "Ashikur Rahman is a Frontend Developer specializing in React.js, Next.js (App Router), JavaScript (ES6+), Tailwind CSS, Framer Motion, and REST APIs. He also builds Fullstack features with Node.js, Express, and MongoDB.",
    suggestions: ["Tell me about CareerAI project", "Is Ashik available for remote internships?"]
  },
  careerai: {
    text: "CareerAI is an AI-powered resume analysis and career guidance platform built with Next.js, React, Tailwind CSS, and OpenAI APIs. It features real-time ATS scoring, skill gap mapping, and automated roadmaps with a 98/100 Lighthouse performance score!",
    suggestions: ["Is Ashik available for remote internships?", "How can I download his resume?"]
  },
  internship: {
    text: "Yes! Ashik is actively seeking Remote Junior Frontend Developer / Frontend Internships for 2026. He is based in Bangladesh, available in UTC+6 timezone (flexible for US/EU overlaps), and replies within 24 hours.",
    suggestions: ["How can I download his resume?", "What are Ashik's top technical skills?"]
  },
  resume: {
    text: "You can download Ashik's official PDF resume directly from the header or hero button, or view the live Google Document. Would you like to reach out to him via email at ashik426370@gmail.com?",
    suggestions: ["What are Ashik's top technical skills?", "Tell me about CareerAI project"]
  },
  default: {
    text: "Hi! I am Ashik's AI Portfolio Assistant. I can help you learn about his frontend projects, core tech stack, experience, or availability for internships!",
    suggestions: initialPrompts
  }
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 I'm Ashik's AI Portfolio Assistant. Ask me anything about his skills, projects, or availability!",
      time: "Just now"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleQuery = (queryText) => {
    const userMsg = { sender: "user", text: queryText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = knowledgeBase.default;
      const lower = queryText.toLowerCase();

      if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech")) {
        botResponse = knowledgeBase.skills;
      } else if (lower.includes("careerai") || lower.includes("project")) {
        botResponse = knowledgeBase.careerai;
      } else if (lower.includes("intern") || lower.includes("available") || lower.includes("job") || lower.includes("hire")) {
        botResponse = knowledgeBase.internship;
      } else if (lower.includes("resume") || lower.includes("cv") || lower.includes("contact") || lower.includes("email")) {
        botResponse = knowledgeBase.resume;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botResponse.text,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          suggestions: botResponse.suggestions
        }
      ]);
      setIsTyping(false);
    }, 800);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleQuery(input.trim());
  };

  return (
    <>
      {/* Floating Trigger Badge */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-5 py-3.5 rounded-full bg-linear-to-r from-primary via-emerald-500 to-secondary text-white font-bold text-xs uppercase tracking-wider flex items-center gap-3 shadow-[0_0_25px_rgba(16,185,129,0.5)] border border-white/20 cursor-pointer"
        >
          <div className="relative flex items-center justify-center">
            <FaRobot className="text-lg" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
          <span>Ask Ashik AI</span>
        </motion.button>
      </div>

      {/* Popup Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[90vw] max-w-sm h-[480px] z-50 glass rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden bg-black/90"
          >
            {/* Chat Header */}
            <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                  <FaRobot className="text-lg" />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">Ashik AI Assistant</div>
                  <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span> Online • Recruiter Mode
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-foreground/40 hover:text-foreground transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed ${
                      m.sender === "user"
                        ? "bg-primary text-white rounded-br-none"
                        : "bg-white/10 text-foreground/90 border border-white/5 rounded-bl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-foreground/30 mt-1 font-mono">{m.time}</span>

                  {/* Dynamic Suggestions */}
                  {m.suggestions && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {m.suggestions.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => handleQuery(s)}
                          className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-[10px] text-foreground/70 hover:text-primary transition-all text-left cursor-pointer"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-white/5 w-16 text-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.4s]"></span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Action Shortcuts */}
            <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex gap-2 overflow-x-auto">
              <a
                href="https://docs.google.com/document/d/1Vn8onbzJsXJ4JyvW6qJgi_mOZZZjp2UzM43FDCB0hrI/export?format=pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-white/10 text-[10px] font-bold text-foreground/80 hover:text-primary flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <FaDownload /> Get Resume PDF
              </a>
              <a
                href="mailto:ashik426370@gmail.com"
                className="px-3 py-1.5 rounded-xl bg-white/10 text-[10px] font-bold text-foreground/80 hover:text-primary flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <FaEnvelope /> Email Ashik
              </a>
            </div>

            {/* Input Form */}
            <form onSubmit={onSubmit} className="p-3 bg-black border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, resume..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground placeholder-foreground/30 focus:border-primary outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-primary text-white hover:bg-emerald-600 transition-colors cursor-pointer"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
