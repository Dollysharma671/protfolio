import { motion } from "framer-motion";
import { Mail, Share2, Send } from "lucide-react";

export default function Contact() {
  return (
    <section className="relative w-full bg-[#05070d] text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[400px] w-[400px] bg-purple-600/10 blur-[140px] rounded-full" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[400px] w-[400px] bg-violet-600/10 blur-[140px] rounded-full" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Build Something
          </h2>

          <p className="text-gray-400 mt-6 max-w-md">
            I am currently open for freelance opportunities and full-time positions.
            If you have a project that needs a sophisticated touch, let's connect.
          </p>

          {/* EMAIL */}
          <div className="flex items-center gap-4 mt-10">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Mail className="text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Email</p>
              <p className="text-lg font-medium">dollysharma3106@gmail.com</p>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="flex items-center gap-4 mt-8">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Share2 className="text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Follow</p>
              <p className="text-gray-300 mt-1">
                Twitter &nbsp; LinkedIn &nbsp; Github
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.5)]">

            {/* INPUTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="text-xs text-gray-500">NAME</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-gray-300 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500">EMAIL</label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-gray-300 outline-none focus:border-purple-500"
                />
              </div>

            </div>

            {/* MESSAGE */}
            <div className="mt-6">
              <label className="text-xs text-gray-500">MESSAGE</label>
              <textarea
                rows="5"
                placeholder="Tell me about your project..."
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-gray-300 outline-none focus:border-purple-500"
              />
            </div>

            {/* BUTTON */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="mt-6 w-full py-4 rounded-xl 
              bg-gradient-to-r from-purple-500 to-violet-500 
              text-white font-medium flex items-center justify-center gap-2
              shadow-[0_10px_40px_rgba(168,85,247,0.4)]"
            >
              Send Message <Send size={18} />
            </motion.button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}