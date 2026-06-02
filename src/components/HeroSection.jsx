import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowDown,
} from "react-icons/fa";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black px-6"
    >
      {/* Background Glow (matching About + Education) */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-blue-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/20 blur-[140px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-blue-400 font-semibold tracking-widest uppercase mb-4"
          >
            👋 Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
          >
            Chitransh{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Deval
            </span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-4xl font-bold text-slate-300 mt-6 h-16"
          >
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Full Stack Developer",
                2000,
                "UI/UX Enthusiast",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 text-slate-300 text-lg leading-relaxed max-w-xl"
          >
            I build modern, responsive, and high-performance web applications
            using React, JavaScript, Tailwind CSS, and modern web technologies.
            Passionate about creating beautiful user experiences and scalable
            digital solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-7 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:scale-105 transition-all duration-300"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 border border-white/10 bg-white/5 text-white rounded-xl hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <FaDownload />
              Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex gap-6 mt-10"
          >
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-slate-300 hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-slate-300 hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
          </motion.div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3 mt-10">
            {[
              "React",
              "JavaScript",
              "Tailwind CSS",
              "Node.js",
              "MongoDB",
              "Git",
            ].map((tech) => (
              <span
                key={tech}
                className="
                  px-4 py-2
                  bg-blue-500/10
                  text-blue-300
                  border border-blue-500/20
                  rounded-full
                  text-sm
                  font-medium
                  hover:bg-blue-500/20
                  transition
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT PROFILE */}
        <div className="relative flex justify-center">

          {/* Floating Labels */}
          <div className="absolute top-10 right-0 bg-white/5 backdrop-blur-lg border border-white/10 px-4 py-2 rounded-xl text-blue-300 hidden md:block">
            ⚛️ React
          </div>

          <div className="absolute bottom-20 left-0 bg-white/5 backdrop-blur-lg border border-white/10 px-4 py-2 rounded-xl text-cyan-300 hidden md:block">
            🎨 Tailwind
          </div>

          <div className="absolute bottom-8 right-10 bg-white/5 backdrop-blur-lg border border-white/10 px-4 py-2 rounded-xl text-purple-300 hidden md:block">
            🚀 Node.js
          </div>

          {/* Profile Image */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.25)]">
              <img
                src="/profile.jpg"
                alt="Chitransh Deval"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <FaArrowDown className="text-2xl text-blue-400" />
      </motion.div>
    </section>
  );
};

export default HeroSection;