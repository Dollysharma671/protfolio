

import { motion } from "framer-motion";

// Desktop animations
const leftVariant = {
  hidden: { opacity: 0, x: -80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const rightVariant = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const About = () => {
  const skills = [
    { name: "React", percentage: 95 },
    { name: "Tailwind", percentage: 98 },
    { name: "Framer Motion", percentage: 85 },
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#05070d] text-white overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-[-150px] top-[-150px] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[140px]" />
        <div className="absolute right-[-150px] bottom-[-150px] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-20 py-24">
        
        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">
            About Me
          </h2>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            Modern frontend developer focused on UI & performance
          </p>
        </div>

        {/* GRID */}
        <div className="grid w-full lg:grid-cols-2 gap-14 lg:gap-16 items-start">
          
          {/* LEFT */}
          <motion.div
            variants={leftVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }} // 🔥 repeat animation
            className="w-full"
          >
            <p className="text-gray-300 text-base sm:text-lg leading-7 sm:leading-8">
              I build scalable, high-performance frontend applications with
              clean UI and smooth interactions. My focus is on modern design
              systems and user experience.
            </p>

            {/* SKILLS */}
            <div className="mt-10 space-y-6">
              {skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-purple-400 text-sm sm:text-base">
                      {skill.name}
                    </span>
                    <span className="text-gray-400 text-sm">
                      {skill.percentage}%
                    </span>
                  </div>

                  <div className="h-2 bg-[#1b1b24] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      transition={{ duration: 1.2 }}
                      viewport={{ once: false }} // 🔥 repeat bar animation
                      className="h-full bg-gradient-to-r from-purple-500 to-violet-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            variants={rightVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }} // 🔥 repeat animation
            className="w-full mt-6 lg:mt-0"
          >
            <div className="w-full bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.4)] mt-10">
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-5">
                Technical Consultant
              </h3>

              <p className="text-gray-300 text-base sm:text-lg leading-7 sm:leading-8">
                I specialize in building high-performance frontend architectures. 
                From scalable design systems to complex data visualization, I ensure 
                every line of code serves a purpose and every interaction feels fluid.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;

