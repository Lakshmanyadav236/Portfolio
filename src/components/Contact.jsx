import { motion } from "framer-motion";
import { Mail, Send, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-8 bg-gradient-to-b from-[#0a192f] via-[#0f2442] to-[#132e52] text-white relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* 🌟 Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="text-gray-300 mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          I’d love to hear from you! Whether you have a project idea, a collaboration, or just want to say hello —
          feel free to reach out.
        </motion.p>

        {/* 📨 Contact Info */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center items-center gap-8 mb-12 text-gray-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <Mail className="text-cyan-400" />
            <a
              href="mailto:lakshminarayanaborigorla@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              lakshminarayanaborigorla@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.open('https://www.google.com/maps?q=Andhra+Pradesh,+India', '_blank')}>
  <MapPin className="text-cyan-400" />
  <span>Andhra Pradesh, India</span>
</div>

        </motion.div>

        {/* 📬 Contact Form */}
        <motion.form
          className="max-w-2xl mx-auto flex flex-col gap-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            className="p-4 rounded-lg bg-[#122341] text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            type="text"
            placeholder="Your Name"
            required
          />
          <input
            className="p-4 rounded-lg bg-[#122341] text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            type="email"
            placeholder="Your Email"
            required
          />
          <textarea
            className="p-4 rounded-lg bg-[#122341] text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            placeholder="Your Message"
            rows="5"
            required
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white py-3 px-8 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-cyan-500/40"
          >
            Send Message
            <Send size={18} />
          </button>
        </motion.form>
      </div>

      {/* Decorative glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
    </section>
  );
}
