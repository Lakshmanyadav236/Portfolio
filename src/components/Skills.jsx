import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "Python", "JavaScript", "Basics of Java"],
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "PHP", "ReactJS", "Express", "Node.js", "Bootstrap"],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "Machine Learning",
      skills: ["NumPy", "Pandas", "Data Visualization"],
    },
    {
      title: "Platforms",
      skills: ["Ubuntu", "Windows"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-8 bg-[#0a192f] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-[#0a192f] to-black opacity-90 pointer-events-none"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-cyan-400 text-center tracking-widest uppercase">
          My Skills
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#122341] to-[#0e1a30] p-6 rounded-2xl shadow-lg border border-cyan-700/40 hover:shadow-cyan-500/30 hover:border-cyan-400 transition-all duration-300 backdrop-blur-sm"
            >
              <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    className="bg-[#0a192f] text-white px-4 py-2 rounded-md text-sm font-medium border border-cyan-700 hover:bg-cyan-500 hover:text-black transition-all duration-300 shadow-md shadow-cyan-900/30"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
