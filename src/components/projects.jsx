import { motion } from "framer-motion";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern developer portfolio built using React, Tailwind CSS, and Framer Motion.",
      tech: ["React", "Tailwind", "Framer Motion"],
      link: "#",
    },
    {
      title: "E-Commerce UI",
      description:
        "Responsive e-commerce frontend with modern UI and product filtering system.",
      tech: ["React", "Redux", "Tailwind"],
      link: "#",
    },
    {
      title: "Dashboard UI",
      description:
        "Admin dashboard with charts, analytics and reusable components.",
      tech: ["React", "Chart.js", "Tailwind"],
      link: "#",
    },
    {
      title: "Blog Platform",
      description:
        "Full-stack blog application with authentication and CRUD features.",
      tech: ["MERN Stack"],
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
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
            Projects
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mt-3">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Work
            </span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="
                group
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-2xl
                p-6
                hover:border-blue-400/40
                hover:shadow-[0_0_35px_rgba(59,130,246,0.25)]
                transition-all
                duration-300
              "
            >
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition">
                {project.title}
              </h3>

              <p className="text-slate-300 mt-3 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full border border-blue-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Button */}
              <a
                href={project.link}
                className="inline-block mt-5 text-blue-400 hover:text-blue-300 font-medium"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;