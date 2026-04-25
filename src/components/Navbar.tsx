import { motion } from "motion/react";
import { NAVIGATION } from "../constants";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl px-8 py-4 flex items-center justify-between shadow-sm border border-vibrant-amber/5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-vibrant-yellow rounded-full border-4 border-white flex items-center justify-center shadow-sm">
            <div className="w-6 h-6 bg-vibrant-orange rounded-full"></div>
          </div>
          <span className="text-2xl font-black text-vibrant-amber tracking-tight hidden sm:block">
            SunflowerKids
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAVIGATION.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-vibrant-amber font-bold hover:text-vibrant-orange transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button className="bg-vibrant-orange text-white px-6 py-2.5 rounded-full font-bold shadow-lg transform hover:scale-105 active:scale-95 transition-all">
            Book a Tour
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-600 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 bg-white/95 backdrop-blur-lg rounded-2xl p-6 flex flex-col gap-4 shadow-2xl border border-vibrant-amber/10"
        >
          {NAVIGATION.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-vibrant-amber hover:text-vibrant-orange font-bold text-lg border-b border-vibrant-amber/5 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <button className="bg-vibrant-orange text-white px-6 py-4 rounded-full font-bold shadow-md w-full mt-2">
            Book a Tour
          </button>
        </motion.div>
      )}
    </nav>
  );
}
