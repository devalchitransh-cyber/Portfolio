import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-black via-slate-900 to-slate-950"
    >
      {/* Glow */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-blue-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/20 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 uppercase tracking-widest font-semibold">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mt-3">
            Get In{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Info */}
          <div className="space-y-6">

            <p className="text-slate-300">
              I’m always open to discussing new projects, freelance work or
              collaborations.
            </p>

            <div className="flex items-center gap-3 text-slate-300">
              <FaEnvelope className="text-blue-400" />
              <span>yourmail@example.com</span>
            </div>

            <div className="flex gap-6 mt-6 text-2xl">
              <a href="#" className="text-slate-300 hover:text-blue-400">
                <FaGithub />
              </a>
              <a href="#" className="text-slate-300 hover:text-blue-400">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-white/5
              backdrop-blur-lg
              border border-white/10
              rounded-2xl
              p-6
              space-y-4
            "
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/10 text-white outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/10 text-white outline-none"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-black/30 border border-white/10 text-white outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;