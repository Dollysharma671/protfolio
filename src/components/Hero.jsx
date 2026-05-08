


// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// export default function Hero() {
//   const words = ["Architect", "Engineer", "Designer", "Problem Solver"];
//   const [text, setText] = useState("");
//   const [wordIndex, setWordIndex] = useState(0);
//   const [isDeleting, setIsDeleting] = useState(false);

//   useEffect(() => {
//     const current = words[wordIndex];

//     const timeout = setTimeout(() => {
//       if (!isDeleting) {
//         setText(current.substring(0, text.length + 1));
//         if (text === current) {
//           setTimeout(() => setIsDeleting(true), 2000);
//         }
//       } else {
//         setText(current.substring(0, text.length - 1));
//         if (text === "") {
//           setIsDeleting(false);
//           setWordIndex((prev) => (prev + 1) % words.length);
//         }
//       }
//     }, isDeleting ? 60 : 120);

//     return () => clearTimeout(timeout);
//   }, [text, isDeleting]);

//   return (
//     <section className="relative min-h-[85vh] flex items-center">

//       {/* CONTAINER */}
//       <div className="relative max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between 
//       gap-16 md:gap-24 px-4 sm:px-6 lg:px-12">

//         {/* LEFT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="w-full md:w-1/2 space-y-5 sm:space-y-6 text-left"
//         >

//           {/* Badge */}
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full 
//           bg-purple-500/10 border border-purple-500/20 
//           text-purple-400 text-xs sm:text-sm">
//             <span className="relative flex h-2 w-2">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
//             </span>
//             Available for projects
//           </div>

//           {/* HEADING FIX */}
//           <h1 className="text-[20px] sm:text-[26px] md:text-[34px] lg:text-[44px]
//           font-bold leading-[1.25] text-white">

//             {/* 🔥 SINGLE LINE FIX */}
//             <span className="whitespace-nowrap">
//               Frontend{" "}
//               <span className="text-purple-400 border-r-2 border-purple-400 pr-1">
//                 {text}
//               </span>
//             </span>

//             {/* SECOND LINE */}
//             <br />
//             <span className="block mt-1">
//               Crafting Pixel-Perfect Experiences
//             </span>

//           </h1>

//           {/* DESCRIPTION */}
//           <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl">
//             High-end architectural frontend development focusing on clean code,
//             performant interactions, and sophisticated aesthetics.
//           </p>

//           {/* BUTTONS */}
//           <div className="flex flex-row gap-3 sm:gap-4 pt-4 justify-start">

//             <motion.button
//               whileHover={{ scale: 1.08 }}
//               whileTap={{ scale: 0.94 }}
//               transition={{ type: "spring", stiffness: 260, damping: 15 }}
//               className="flex-1 sm:flex-none bg-purple-500 px-6 sm:px-8 py-3 sm:py-4 
//               rounded-xl text-white 
//               shadow-[0_10px_40px_rgba(168,85,247,0.4)]"
//             >
//               View Projects
//             </motion.button>

//             <button
//               className="flex-1 sm:flex-none bg-white/5 border border-white/10 
//               px-6 sm:px-8 py-3 sm:py-4 rounded-xl 
//               backdrop-blur-xl hover:bg-white/10 transition"
//             >
//               Resume
//             </button>

//           </div>
//         </motion.div>

//         {/* RIGHT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.85 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1 }}
//           className="w-full md:w-1/2 relative flex justify-center"
//         >

//           <div className="absolute w-[300px] sm:w-[400px] md:w-[560px] aspect-square 
//           bg-purple-500/20 blur-[120px] rounded-full"></div>

//           <motion.div
//             animate={{ y: [0, -10, 0] }}
//             transition={{ duration: 4, repeat: Infinity }}
//             className="aspect-square 
//             w-[260px] sm:w-[340px] md:w-[440px] lg:w-[520px]
//             rounded-full overflow-hidden relative 
//             border border-white/20 
//             bg-white/5 backdrop-blur-xl
//             shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
//           >
//             <img
//               src="https://images.stockcake.com/public/8/a/3/8a3153e6-e583-4794-a630-e8d611b9abbc_large/coding-in-dark-stockcake.jpg"
//               className="w-full h-full object-cover 
//               opacity-80 grayscale 
//               hover:grayscale-0 hover:scale-105 
//               transition duration-700"
//               alt="developer"
//             />
//           </motion.div>

//         </motion.div>

//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const words = ["Architect", "Engineer", "Designer", "Problem Solver"];
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.substring(0, text.length + 1));
        if (text === current) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setText(current.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [text, isDeleting]);

  return (
    <section className="relative min-h-[85vh] flex items-center border-b-0 overflow-hidden">

      <div className="relative max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between 
      gap-16 md:gap-24 px-4 sm:px-6 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 space-y-5 sm:space-y-6 text-left"
        >

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full 
          bg-purple-500/10 border border-purple-500/20 
          text-purple-400 text-xs sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
            </span>
            Available for projects
          </div>

          <h1 className="text-[20px] sm:text-[26px] md:text-[34px] lg:text-[44px]
          font-bold leading-[1.25] text-white">

            <span className="whitespace-nowrap">
              Frontend{" "}
              <span className="text-purple-400 border-r-2 border-purple-400 pr-1">
                {text}
              </span>
            </span>

            <br />
            <span className="block mt-1">
              Crafting Pixel-Perfect Experiences
            </span>

          </h1>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl">
            High-end architectural frontend development focusing on clean code,
            performant interactions, and sophisticated aesthetics.
          </p>

          <div className="flex flex-row gap-3 sm:gap-4 pt-4 justify-start">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 260, damping: 15 }}
              className="flex-1 sm:flex-none bg-purple-500 px-6 sm:px-8 py-3 sm:py-4 
              rounded-xl text-white 
              shadow-[0_10px_40px_rgba(168,85,247,0.4)]"
            >
              View Projects
            </motion.button>

            <button
              className="flex-1 sm:flex-none bg-white/5 border border-white/10 
              px-6 sm:px-8 py-3 sm:py-4 rounded-xl 
              backdrop-blur-xl hover:bg-white/10 transition"
            >
              Resume
            </button>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 relative flex justify-center"
        >

          <div className="absolute w-[300px] sm:w-[400px] md:w-[560px] aspect-square 
          bg-purple-500/20 blur-[120px] rounded-full"></div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="aspect-square 
            w-[260px] sm:w-[340px] md:w-[440px] lg:w-[520px]
            rounded-full overflow-hidden relative 
            border border-white/20 
            bg-white/5 backdrop-blur-xl
            shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          >
            <img
              src="https://images.stockcake.com/public/8/a/3/8a3153e6-e583-4794-a630-e8d611b9abbc_large/coding-in-dark-stockcake.jpg"
              className="w-full h-full object-cover 
              opacity-80 grayscale 
              hover:grayscale-0 hover:scale-105 
              transition duration-700"
              alt="developer"
            />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}