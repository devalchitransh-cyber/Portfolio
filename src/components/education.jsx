import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor of Technology (CSE)",
    institute: "DIT University, Dehradun",
    year: "2022 - 2026",
    score: "CGPA: 8.5",
    description:
      "Specialized in Full Stack Development, Data Structures & Algorithms, and Software Engineering.",
  },
  {
    degree: "Senior Secondary (12th)",
    institute: "ABC Senior Secondary School",
    year: "2021 - 2022",
    score: "85%",
    description:
      "Completed Science stream with Computer Science and Mathematics.",
  },
  {
    degree: "Secondary (10th)",
    institute: "ABC Public School",
    year: "2019 - 2020",
    score: "88%",
    description:
      "Built a strong academic foundation in Science and Mathematics.",
  },
];

const EducationSection = () => {
  return (
    <section
      id="education"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black"
    >
      {/* Background Blur */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 uppercase tracking-[4px] font-semibold">
            Education
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white mt-3">
            Academic Journey
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-400 -translate-x-1/2" />

          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -80 : 80,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className={`relative mb-12 flex ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-blue-500 rounded-full border-4 border-slate-950 shadow-[0_0_25px_#3b82f6]" />

              {/* Card */}
              <div className="w-full md:w-[46%] group">
                <div
                  className="
                  backdrop-blur-lg
                  bg-white/5
                  border border-white/10
                  rounded-3xl
                  p-7
                  transition-all
                  duration-500
                  hover:border-blue-400/40
                  hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
                  hover:-translate-y-2
                "
                >
                  <span className="inline-block px-4 py-1 rounded-full text-sm bg-blue-500/20 text-blue-300 mb-4">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-bold text-white">
                    {item.degree}
                  </h3>

                  <p className="text-blue-400 mt-2 font-medium">
                    {item.institute}
                  </p>

                  <div className="mt-4 inline-flex px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-sm">
                    {item.score}
                  </div>

                  <p className="text-slate-300 mt-5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;