// import Section from "../components/Section";
// import Card from "../components/Card";
// import ThreeScene from "../components/ThreeScene";
// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <div className="pt-24">

//       {/* HERO */}
//       <Section>
//         <div className="grid md:grid-cols-2 gap-10 items-center">
          
//           <div>
//             <motion.h1 
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="text-4xl md:text-6xl font-bold"
//             >
//               Frontend Developer
//             </motion.h1>

//             <p className="mt-4 text-gray-400">
//               Building modern, animated, and interactive web experiences.
//             </p>
//           </div>

//           <ThreeScene />
//         </div>
//       </Section>

//       {/* PROJECTS */}
//       <Section>
//         <h2 className="text-3xl mb-8">Projects</h2>

//         <div className="grid md:grid-cols-3 gap-6">
//           {[1,2,3].map((item) => (
//             <Card key={item}>
//               <img
//                 src={`https://source.unsplash.com/random/400x300?tech=${item}`}
//                 className="rounded-lg mb-4"
//               />
//               <h3 className="text-xl">Project {item}</h3>
//             </Card>
//           ))}
//         </div>
//       </Section>

//     </div>
//   );
// }

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">

      <div className="glass-panel p-10 rounded-2xl ambient-glow max-w-5xl w-full">

        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Frontend Developer
        </motion.h1>

        <p className="text-gray-400 mt-4 max-w-xl">
          Building modern, animated, and interactive web experiences.
        </p>

        <button className="mt-6 px-6 py-3 border border-white/20 rounded-lg border-glow breathe-glow">
          View Work
        </button>

      </div>

    </div>
  );
}