import { useEffect, useState } from "react";

export default function App() {
  const words = ["Architect", "Engineer", "Designer", "Problem Solver"];
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i];

    const timeout = setTimeout(() => {
      if (!del) {
        setText(word.substring(0, text.length + 1));
        if (text === word) setDel(true);
      } else {
        setText(word.substring(0, text.length - 1));
        if (text === "") {
          setDel(false);
          setI((prev) => (prev + 1) % words.length);
        }
      }
    }, del ? 70 : 150);

    return () => clearTimeout(timeout);
  }, [text, del]);

  // Parallax
  useEffect(() => {
    const move = (e) => {
      document.querySelectorAll("[data-depth]").forEach((el) => {
        const depth = el.getAttribute("data-depth");
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        el.style.transform = `translate3d(${x * depth}px, ${y * depth}px,0)`;
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* PARALLAX */}
      <div className="parallax-bg">
        <div data-depth="0.2" className="absolute top-[20%] left-[10%] w-64 h-64 bg-purple-500/10 blur-[120px] rounded-full"></div>
        <div data-depth="0.5" className="absolute top-[60%] right-[10%] w-96 h-96 bg-cyan-400/10 blur-[150px] rounded-full"></div>
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl z-50">
        <nav className="max-w-[1280px] mx-auto flex justify-between px-8 h-20 items-center">
          <h1 className="text-purple-400 font-black">DevPortfolio</h1>
          <button className="bg-purple-500 px-6 py-2 rounded-full breathe-glow">
            Hire Me
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="pt-40 max-w-[1280px] mx-auto px-8 flex flex-col md:flex-row gap-12 items-center">

        <div className="space-y-6">
          <h1 className="text-6xl font-bold">
            Frontend{" "}
            <span className="text-purple-400 typing-cursor">
              {text}
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl">
            High-end frontend development with animations & performance.
          </p>

          <button className="bg-purple-500 px-8 py-4 rounded-xl breathe-glow">
            View Projects
          </button>
        </div>

        <div className="glass-panel p-10 rounded-full">
          <img
            src="https://source.unsplash.com/400x400?developer"
            className="rounded-full opacity-70"
          />
        </div>

      </section>
    </div>
  );
}