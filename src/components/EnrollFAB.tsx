import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export function EnrollFAB() {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[60] bg-vibrant-orange text-white p-5 rounded-full shadow-2xl flex items-center gap-2 group border-4 border-white"
    >
      <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform" />
      <span className="font-black pr-2 hidden sm:inline uppercase tracking-tight">Enroll Now</span>
    </motion.button>
  );
}
