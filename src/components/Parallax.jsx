// components/Parallax.jsx
import { useEffect } from "react";

export default function Parallax() {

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
    <div className="parallax-bg">
      <div data-depth="0.2" className="absolute top-[20%] left-[10%] w-64 h-64 bg-purple-500/10 blur-[120px] rounded-full"></div>
      <div data-depth="0.5" className="absolute top-[60%] right-[10%] w-96 h-96 bg-cyan-400/10 blur-[150px] rounded-full"></div>
      <div data-depth="0.3" className="absolute bottom-[10%] left-[30%] w-48 h-48 bg-purple-500/10 blur-[100px] rounded-full"></div>
    </div>
  );
}