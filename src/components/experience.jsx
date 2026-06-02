import { motion } from "framer-motion";

const ExperienceSection = () => {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "Self Projects / Freelance",
      period: "2024 - Present",
      description:
        "Built multiple responsive web applications using React, Tailwind CSS, and modern JavaScript. Focused on UI/UX and performance optimization.",
    },
    {
      role: "React Developer",
      company: "Personal Portfolio Projects",
      period: "2023 - 2024",
      description:
        "Developed reusable components, modern UI layouts, and interactive dashboards using React ecosystem.",
    },
    {
      role: "Web Development Learner",
      company: "Self Learning Journey",
      period: "2022 - 2023",
      description:
        "Learned HTML, CSS, JavaScript, React and built strong fundamentals in frontend development.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black"
    >
      {/* Glow Background */}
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
            Experience
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mt-3">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 ml-3 md:ml-10">

          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-12 ml-6"
            >
              {/* Dot */}
              <span className="absolute -left-3 w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]"></span>

              {/* Card */}
              <div
                className="
                  bg-white/5
                  backdrop-blur-lg
                  border border-white/10
                  rounded-2xl
                  p-6
                  hover:border-blue-400/40
                  hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]
                  transition-all
                  duration-300
                "
              >
                <h3 className="text-xl font-bold text-white">
                  {item.role}
                </h3>

                <p className="text-blue-400 font-medium mt-1">
                  {item.company}
                </p>

                <span className="text-sm text-slate-400">
                  {item.period}
                </span>

                <p className="text-slate-300 mt-4 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;