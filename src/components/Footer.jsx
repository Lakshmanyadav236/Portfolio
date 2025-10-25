import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0a192f] text-gray-400 py-10 overflow-hidden">
      {/* Gradient Divider */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-70"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto text-center px-6"
      >
        {/* Gradient Name */}
        <h3 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
          Lakshminarayana B
        </h3>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://github.com/Lakshmanyadav236"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors duration-300"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>

          <a
            href="https://www.linkedin.com/in/lakshminarayana-borigorla-156887261"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>

          <a
            href="mailto:lakshminarayanaborigorla@gmail.com"
            className="hover:text-cyan-400 transition-colors duration-300"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>

        {/* Divider Line */}
        <div className="w-24 h-[1px] bg-cyan-600/40 mx-auto mb-6"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()}{" "}
          <span className="text-cyan-400 font-medium">
            Lakshminarayana B.
          </span>{" "}
          All Rights Reserved.
        </p>
      </motion.div>

      {/* Subtle Glow Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[400px] h-[200px] bg-cyan-500/10 blur-3xl rounded-full"></div>
    </footer>
  );
}
