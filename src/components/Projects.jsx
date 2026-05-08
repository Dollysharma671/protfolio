

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Projects = () => {
  const projects = [
    {
      title: "Legal.so Platform",
      desc: "Modern legal services web platform with clean UI.",
      img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200",
      tech: ["React", "Next.js"],
    },
    {
      title: "Play School Portal",
      desc: "Management system for students, teachers and attendance.",
      img: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=1200",
      tech: ["Next.js", "Tailwind"],
    },
    {
      title: "Todo App",
      desc: "Minimal productivity app with smooth UX.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
      tech: ["React", "Tailwind"],
    },
    {
      title: "MediLab System",
      desc: "Healthcare dashboard for managing reports and data.",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200",
      tech: ["Next.js", "Tailwind"],
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }} // 🔥 CHANGE
      className="relative w-full min-h-screen bg-[#05070d] text-white overflow-hidden"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute left-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]" />
        <div className="absolute right-[-180px] bottom-[-180px] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[150px]" />
      </div>

      {/* CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }} // 🔥 CHANGE
        className="relative z-10 w-full px-4 sm:px-6 md:px-10 lg:px-20 py-20 md:py-28"
      >

        {/* TITLE */}
        <motion.div variants={item} className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold">
            Projects
          </h2>
          <p className="text-gray-400 mt-3 md:mt-4 text-base md:text-lg">
            Some of my real-world applications
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 max-w-6xl mx-auto">

          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="group w-full bg-white/5 border border-white/15 hover:border-purple-500/40 rounded-2xl overflow-hidden backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.4)]"
            >

              {/* IMAGE */}
              <div className="relative h-48 sm:h-56 md:h-72 w-full overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/60" />

                {/* TECH TAGS */}
                <div className="absolute top-3 right-3 md:top-4 md:right-4 flex gap-2 flex-wrap justify-end">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className={`
                        px-3 py-1 text-[11px] md:text-xs rounded-full
                        text-white font-medium backdrop-blur-md
                        shadow-[0_0_18px_rgba(168,85,247,0.35)]
                        ${
                          t === "React"
                            ? "bg-gradient-to-r from-blue-500/30 to-cyan-500/30"
                            : t === "Next.js"
                            ? "bg-gradient-to-r from-emerald-500/30 to-green-500/30"
                            : "bg-gradient-to-r from-white/10 to-white/5"
                        }
                      `}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-4 md:p-6">
                <h3 className="text-xl md:text-2xl font-semibold group-hover:text-purple-400 transition">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-2 text-xs md:text-sm leading-5 md:leading-6">
                  {project.desc}
                </p>

                <div className="mt-4 md:mt-5 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-violet-400 transition-all duration-500" />
              </div>

            </motion.div>
          ))}

        </div>
      </motion.div>
    </motion.section>
  );
};

export default Projects;