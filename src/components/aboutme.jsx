import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const AboutSection = () => {
  const details = [
    { title: "Name", value: "Chitransh Deval" },
    { title: "Location", value: "Dehradun, India" },
    { title: "Role", value: "React Developer" },
    { title: "Focus", value: "Frontend Development" },
  ];

  const skills = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  return (
    <section
      id="about"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-blue-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/20 blur-[140px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-6 bg-blue-500/30 blur-[120px] rounded-full"></div>

            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.25)]">
              <img
                src="/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Heading */}
          <p className="text-blue-400 font-semibold uppercase tracking-widest mb-3">
            👨‍💻 About Me
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Passionate{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Web Developer
            </span>
          </h2>

          {/* Animated Text */}
          <div className="mt-5 text-xl md:text-3xl font-bold text-slate-300 h-12">
            <TypeAnimation
              sequence={[
                "React Developer",
                2000,
                "Frontend Engineer",
                2000,
                "UI/UX Enthusiast",
                2000,
                "Full Stack Learner",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Description */}
          <p className="mt-6 text-slate-300 text-lg leading-relaxed">
            I am a passionate web developer focused on building modern,
            responsive, and high-performance web applications. I specialize in
            React, Tailwind CSS, and JavaScript. I enjoy transforming ideas into
            clean and scalable digital experiences.
          </p>

          {/* DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {details.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.05 }}
                className="
                  bg-white/5
                  backdrop-blur-lg
                  border border-white/10
                  rounded-2xl
                  p-4
                  shadow-lg
                  hover:border-blue-400/40
                  hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]
                  transition-all duration-300
                "
              >
                <p className="text-sm text-slate-400">{item.title}</p>
                <h4 className="font-bold text-white">{item.value}</h4>
              </motion.div>
            ))}
          </div>

          {/* SKILLS */}
          <div className="flex flex-wrap gap-3 mt-8">
            {skills.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1 }}
                className="
                  px-4 py-2 rounded-full
                  bg-blue-500/10
                  text-blue-300
                  font-semibold
                  border border-blue-500/20
                  hover:bg-blue-500/20
                  transition-all
                  cursor-pointer
                "
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download
              className="
                px-7 py-3
                bg-gradient-to-r from-blue-500 to-cyan-500
                text-white
                rounded-xl
                font-semibold
                shadow-lg
                hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]
                hover:scale-105
                transition-all duration-300
              "
            >
              📄 Download Resume
            </a>

            <a
              href="#contact"
              className="
                px-7 py-3
                border border-white/10
                bg-white/5
                backdrop-blur-md
                text-white
                rounded-xl
                hover:bg-white/10
                hover:scale-105
                transition-all duration-300
              "
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;