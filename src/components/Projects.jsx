import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "SuKam Speciality Website 🌐 (Live)",
      image: "/images/Screenshot 2025-10-25 223958.png",
      tech: "React, Tailwind CSS, HTML, CSS, JavaScript",
      details: [
        "Designed and deployed a responsive company website for SuKam Speciality.",
        "Implemented smooth navigation and modern UI using React + Tailwind CSS.",
        "Optimized for SEO, mobile performance, and accessibility.",
      ],
      liveLink: "https://sukamspeciality.in",
      codeLink: "https://github.com/your-github-repo-link",
    },
    {
      title: "Speech Emotion Recognition using CNN – RGUKT (Apr 2024)",
      image: "/images/Screenshot 2024-11-29 010908.png",
      tech: "Python, TensorFlow, Keras, Librosa, scikit-learn",
      details: [
        "Developed a model to classify emotions from speech data using audio signal processing.",
        "Applied Conv1D and LSTM layers for feature extraction and classification.",
        "Integrated noise reduction and feature scaling for improved model accuracy.",
      ],
      liveLink: null,
      codeLink: "https://github.com/Lakshmanyadav236/Speech_Emotion_Recognition_CNN",
    },
  ];

  return (
    <section id="projects" className="py-24 px-8 bg-[#0a192f] relative overflow-hidden">
      {/* Subtle Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-[#0a192f] to-black opacity-90"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-14 text-center text-cyan-400 uppercase tracking-widest">
          Projects
        </h2>

        <div className="grid sm:grid-cols-2 gap-10">
          {projects.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group bg-gradient-to-br from-[#122341]/90 to-[#0e1a2f]/90 rounded-2xl p-6 shadow-lg border border-cyan-800/40 hover:border-cyan-400 transition-all duration-500 hover:shadow-cyan-400/30 overflow-hidden"
            >
              {/* Image */}
              <div className="relative mb-5 overflow-hidden rounded-lg">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-48 object-cover rounded-md group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {proj.title}
              </h3>
              <p className="text-cyan-400 font-semibold mb-3">{proj.tech}</p>

              {/* Description */}
              <ul className="text-gray-300 list-disc list-inside space-y-1 mb-4 text-sm">
                {proj.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>

              {/* Links */}
              <div className="flex items-center gap-4 mt-4">
                {proj.liveLink && (
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-4 py-2 rounded-lg transition duration-300 shadow-md"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
                {proj.codeLink && (
                  <a
                    href={proj.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-transparent border border-cyan-500 hover:bg-cyan-500 hover:text-black text-cyan-400 px-4 py-2 rounded-lg transition duration-300"
                  >
                    <Github size={18} />
                    Code
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
