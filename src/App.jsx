

// import Navbar from "./components/Navbar";
// import Parallax from "./components/Parallax";
// import Hero from "./components/Hero";
// import Projects from "./components/Projects";
// import About from "./components/About";
// import TechStack from "./components/TechStack";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";

// export default function App() {
//   return (
//     <div className="w-full min-h-screen bg-[#05070d] text-white overflow-x-hidden">

//       {/* GLOBAL BACKGROUND */}
//       <Parallax />

//       <Navbar />

//       {/* MAIN WRAPPER (FIXED) */}
//       <main className="w-full pt-40 ">

//         <section className="w-full">
//           <Hero />
//         </section>

//         <section className="w-full">
//           <About />
//         </section>

//         <section className="w-full]">
//           <Projects />
//         </section>

//         <TechStack/>
//         <Contact/>
//         <Footer/>

//        </main>
//      </div>  
//       );
//  }

import Navbar from "./components/Navbar";
import Parallax from "./components/Parallax";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#05070d] text-white overflow-x-hidden">

      {/* GLOBAL BACKGROUND */}
      <Parallax />

      <Navbar />

      {/* MAIN WRAPPER */}
      <main className="w-full pt-40">

        {/* HERO */}
        <section className="w-full">
          <Hero />
        </section>

        {/* ABOUT */}
        <section id="about" className="w-full scroll-mt-24">
          <About />
        </section>

        {/* PROJECTS */}
        <section id="work" className="w-full scroll-mt-24">
          <Projects />
        </section>

        {/* TECH STACK */}
        <section id="skills" className="w-full scroll-mt-24">
          <TechStack />
        </section>

        {/* CONTACT */}
        <section id="contact" className="w-full scroll-mt-24">
          <Contact />
        </section>

        {/* FOOTER */}
        <Footer />

      </main>
    </div>
  );
}