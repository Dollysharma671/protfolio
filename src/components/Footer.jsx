export default function Footer() {
  return (
    <footer className="relative w-full bg-[#04050a] text-white overflow-hidden">

      {/* TOP BORDER GLOW LINE */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* LEFT LOGO */}
        <h1 className="text-xl md:text-2xl font-bold text-purple-500">
          DollyPortfolio
        </h1>

        {/* CENTER TEXT */}
        <p className="text-gray-500 text-xs sm:text-sm text-center">
          © 2024 Developer Portfolio. Engineered for Excellence.
        </p>

        {/* RIGHT LINKS */}
        <div className="flex gap-6 text-xs sm:text-sm tracking-widest text-gray-400">

          <a
            href="#"
            className="hover:text-purple-400 transition duration-300"
          >
            GITHUB
          </a>

          <a
            href="#"
            className="hover:text-purple-400 transition duration-300"
          >
            LINKEDIN
          </a>

          <a
            href="#"
            className="hover:text-purple-400 transition duration-300"
          >
            TWITTER
          </a>

        </div>

      </div>
    </footer>
  );
}