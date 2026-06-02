import { motion } from "framer-motion";

const SkillSection = () => {
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Node.js", level: 75 },
    { name: "MongoDB", level: 70 },
    { name: "Git & GitHub", level: 85 },
    { name: "UI/UX Design", level: 80 },
    { name: "Responsive Design", level: 90 },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black"
    >
      {/* Background Glow */}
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
            Skills
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mt-3">
            My Technical{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-2xl
                p-5
                hover:border-blue-400/40
                hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]
                transition-all
                duration-300
              "
            >
              {/* Skill Header */}
              <div className="flex justify-between mb-2">
                <span className="text-white font-semibold">
                  {skill.name}
                </span>
                <span className="text-blue-400 text-sm">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-400 rounded-full"
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mt-16 text-slate-400"
        >
          Constantly learning and improving my development skills 🚀
        </motion.div>
      </div>
    </section>
  );
};

export default SkillSection;