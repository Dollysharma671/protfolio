// components/Navbar.jsx
export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#131313]/80 backdrop-blur-xl">
      <nav className="max-w-[1280px] mx-auto flex justify-between items-center px-8 h-20">
        <div className="text-xl font-black tracking-tighter text-purple-400">
          DollyPortfolio
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#work" className="text-purple-400 border-b-2 border-purple-400 pb-1">Work</a>
          <a href="#skills" className="text-gray-400 hover:text-white">Skills</a>
          <a href="#about" className="text-gray-400 hover:text-white">About</a>
          <a href="#contact" className="text-gray-400 hover:text-white">Contact</a>
        </div>

        <button className="bg-purple-500 px-6 py-2 rounded-full breathe-glow text-purple-300">
          Hire Me
        </button>
      </nav>
    </header>
  );
}