"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaGlobe, FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    formData.append("access_key", "b7783d84-dc41-411e-9176-9a9a730d9189");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        e.target.reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        console.error("Error", data);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error", error);
      alert("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <p className="text-foreground/60">Have a project in mind? Let's build something amazing together.</p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-5">
                {/* Email */}
                <a href="mailto:ashik426370@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <div className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Email Address</div>
                    <div className="font-medium text-base group-hover:text-primary transition-colors">ashik426370@gmail.com</div>
                  </div>
                </a>

                {/* Phone */}
                <a href="tel:+8801983767817" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <FaPhoneAlt className="text-lg" />
                  </div>
                  <div>
                    <div className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Phone Number</div>
                    <div className="font-medium text-base group-hover:text-emerald-400 transition-colors">+880 1983-767817</div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a href="https://wa.me/8801983767817" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-green-500 group-hover:bg-green-600 group-hover:text-white transition-all">
                    <FaWhatsapp className="text-xl" />
                  </div>
                  <div>
                    <div className="text-xs text-foreground/50 font-bold uppercase tracking-wider">WhatsApp</div>
                    <div className="font-medium text-base group-hover:text-green-400 transition-colors">+880 1983-767817</div>
                  </div>
                </a>

                {/* Social Media */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                    <FaGlobe className="text-xl" />
                  </div>
                  <div>
                    <div className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Social Media</div>
                    <div className="flex gap-4 mt-1">
                      <a href="https://github.com/Ashik2630" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-medium flex items-center gap-1"><FaGithub /> GitHub</a>
                      <a href="https://www.linkedin.com/in/ashikur35/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-medium flex items-center gap-1"><FaLinkedin /> LinkedIn</a>
                      <a href="https://www.facebook.com/md.sabbir.468349" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-medium flex items-center gap-1"><FaFacebook /> Facebook</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 glass rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">"</div>
              <p className="italic text-foreground/60 mb-4 relative z-10">
                I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              <div className="font-bold relative z-10">- Ashikur Rahman</div>
            </div>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="glass p-8 rounded-3xl border border-white/10 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium px-1">Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Enter Your Name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary focus:shadow-[0_0_20px_rgba(16,185,129,0.1)] outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium px-1">Email</label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="Enter Your Email"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary focus:shadow-[0_0_20px_rgba(16,185,129,0.1)] outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium px-1">Message</label>
                    <textarea
                      required
                      name="message"
                      rows="4"
                      placeholder="How can I help you?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                  <motion.button
                    disabled={isLoading}
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(16,185,129,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass p-12 rounded-3xl border border-primary/20 text-center h-full flex flex-col items-center justify-center"
                >
                  <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center text-4xl mb-6">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-foreground/60">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
