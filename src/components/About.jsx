import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-8 bg-gradient-to-b from-[#0d1b2a] via-[#122341] to-[#1b263b] text-gray-200"
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Animated Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        {/* Intro Paragraph */}
        <motion.p
          className="text-lg md:text-xl mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Hi, I'm{" "}
          <strong className="text-cyan-400">Borigorla Lakshminarayana</strong>, a
          passionate <strong>Frontend Developer</strong> who loves creating
          modern, responsive, and user-friendly web applications using{" "}
          <strong>React.js</strong> and <strong>Tailwind CSS</strong>.
        </motion.p>

        {/* Skillset Paragraph */}
        <motion.p
          className="text-lg md:text-xl mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          I have hands-on experience in{" "}
          <strong>Web Development</strong>, <strong>Databases</strong>, and{" "}
          <strong>Machine Learning</strong>. My focus is always on{" "}
          <span className="text-cyan-400 font-semibold">
            performance, scalability, and great user experience
          </span>
          .
        </motion.p>

        {/* Personal Qualities */}
        <motion.p
          className="text-lg md:text-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Beyond coding, I’m a{" "}
          <span className="text-cyan-300 font-medium">
            proactive learner, team player, and problem solver
          </span>
          , always exploring new technologies to enhance my skills and craft
          better digital experiences.
        </motion.p>
      </div>
    </section>
  );
}
