

import { motion } from "framer-motion";
import { FaReact, FaJs, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiSupabase, SiNextdotjs } from "react-icons/si";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const techStack = [
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React", icon: <FaReact /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Supabase", icon: <SiSupabase /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
];

export default function TechStack() {
  return (
    <section className="relative w-full bg-[#05070d] text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[350px] w-[350px] md:h-[500px] md:w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[350px] w-[350px] md:h-[500px] md:w-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      {/* CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 w-full px-4 sm:px-6 md:px-12 lg:px-20 py-16 sm:py-20 md:py-28"
      >

        {/* TITLE */}
        <motion.div variants={item} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Technical Stack
          </h2>
          <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg">
            Tools & technologies I use to build modern web apps
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 
        gap-4 sm:gap-5 md:gap-6 lg:gap-6 
        max-w-6xl mx-auto">

          {techStack.map((tech, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 18,
              }}
              className="group relative p-5 sm:p-6 rounded-xl sm:rounded-2xl
              border border-white/10 
              hover:border-purple-500/60 
              bg-white/5 backdrop-blur-xl 
              shadow-[0_8px_25px_rgba(0,0,0,0.35)]
              hover:shadow-[0_18px_45px_rgba(168,85,247,0.2)]
              flex flex-col items-center justify-center
              transition-colors duration-300"
            >

              {/* ICON */}
              <motion.div
                whileHover={
                  tech.name === "React"
                    ? { rotate: 360 }
                    : {}
                }
                transition={{
                  duration: 1.2,
                  ease: "linear",
                }}
                className="text-2xl sm:text-3xl text-white/60 group-hover:text-purple-400 transition-colors duration-300"
              >
                {tech.icon}
              </motion.div>

              {/* NAME */}
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                {tech.name}
              </p>

              {/* GLOW */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-purple-500/10 blur-xl" />

            </motion.div>
          ))}

        </div>
      </motion.div>
    </section>
  );
}