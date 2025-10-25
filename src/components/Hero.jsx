import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-start px-8 sm:px-16 bg-gradient-to-b from-[#0a192f] via-[#112240] to-[#1a2e4f] text-white relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.15),_transparent_60%)] pointer-events-none"></div>

      {/* Full Right-Side Line with Separated Segments at Icons */}
      <div className="absolute top-0 bottom-0 right-8 h-full flex flex-col items-center justify-between z-10">
        {/* Top segment */}
        <div className="w-[2px] flex-1 bg-cyan-400/50"></div>

        {/* Icons with transparent gaps */}
        <div className="flex flex-col items-center gap-6 relative z-10">
          <motion.a
            href="https://github.com/Lakshmanyadav236"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: "#22d3ee" }}
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 bg-[#0a192f] rounded-full p-1"
            aria-label="GitHub"
          >
            <Github size={28} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/lakshminarayana-borigorla-156887261"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: "#22d3ee" }}
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 bg-[#0a192f] rounded-full p-1"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </motion.a>

          <motion.a
            href="mailto:lakshminarayanaborigorla@gmail.com"
            whileHover={{ scale: 1.2, color: "#22d3ee" }}
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 bg-[#0a192f] rounded-full p-1"
            aria-label="Email"
          >
            <Mail size={28} />
          </motion.a>
        </div>

        {/* Bottom segment */}
        <div className="w-[2px] flex-1 bg-cyan-400/50"></div>
      </div>

      {/* Hero Text Content */}
      <motion.h1
        className="text-4xl sm:text-6xl font-extrabold mb-4 leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
          Borigorla Lakshminarayana
        </span>
      </motion.h1>

      <motion.h2
        className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        MERN Stack Developer | Machine Learning Enthusiast
      </motion.h2>

      <motion.p
        className="max-w-2xl text-gray-400 mb-8 text-lg leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        I craft <span className="text-cyan-400 font-semibold">modern and scalable web apps</span> using
        <strong> MongoDB</strong>, <strong>Express</strong>, <strong>React</strong>, and
        <strong> Node.js</strong>, and develop <strong>machine learning</strong> solutions with
        Python, TensorFlow, and Keras — creating seamless digital experiences with performance in mind.
      </motion.p>

      <motion.div
        className="flex gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <a
          href="#projects"
          className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-md shadow-lg hover:shadow-cyan-400/50 hover:scale-105 transition-all duration-300"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-md hover:bg-cyan-400 hover:text-black hover:scale-105 transition-all duration-300"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
