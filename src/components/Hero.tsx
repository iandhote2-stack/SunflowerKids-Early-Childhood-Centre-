import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Decorative Background Shapes */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-20 -left-20 w-80 h-80 bg-vibrant-yellow opacity-40 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[400px] -right-20 w-64 h-64 bg-vibrant-sky opacity-30 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-[800px] h-40 bg-vibrant-green opacity-20 rounded-[100%] blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-block bg-vibrant-green text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
            Enrolling for Summer 2024
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-vibrant-amber leading-[1.05] tracking-tight">
            Where Every <br />
            <span className="text-vibrant-orange">Bloom</span> Finds Its Way.
          </h1>
          <p className="text-xl text-vibrant-amber/80 leading-relaxed max-w-md font-medium">
            A play-based sanctuary where curiosity leads the way. We nurture big dreams in the smallest of hearts.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-vibrant-orange text-white px-10 py-5 rounded-full font-black shadow-xl shadow-vibrant-orange/20 transform hover:scale-105 active:scale-95 transition-all text-lg flex items-center gap-2 group">
              Start Your Journey <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="flex gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i + 10}`}
                  className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm"
                  alt="Reviewer"
                />
              ))}
            </div>
            <p className="text-sm font-bold text-vibrant-amber self-center">Join 120+ happy families</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative grid grid-cols-2 gap-6"
        >
          {/* Replicating the card grid from design for the hero visual */}
          <div className="bg-white p-6 rounded-[40px] shadow-xl border-b-8 border-vibrant-yellow transform -rotate-2 hover:rotate-0 transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-vibrant-yellow/10 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold">🎨</div>
            <h3 className="text-xl font-bold text-vibrant-amber mb-1 uppercase tracking-tight">Creative Arts</h3>
            <p className="text-sm text-vibrant-amber/70 font-medium">Unleashing beautiful imaginations daily.</p>
          </div>
          
          <div className="bg-white p-6 rounded-[40px] shadow-xl border-b-8 border-vibrant-sky transform rotate-2 hover:rotate-0 transition-transform cursor-pointer sm:mt-8">
            <div className="w-12 h-12 bg-vibrant-sky/10 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold">🌱</div>
            <h3 className="text-xl font-bold text-vibrant-amber mb-1 uppercase tracking-tight">Eco-Garden</h3>
            <p className="text-sm text-vibrant-amber/70 font-medium">Learning where our food comes from.</p>
          </div>

          <div className="bg-white p-6 rounded-[40px] shadow-xl border-b-8 border-vibrant-green transform rotate-1 hover:rotate-0 transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-vibrant-green/10 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold">🧩</div>
            <h3 className="text-xl font-bold text-vibrant-amber mb-1 uppercase tracking-tight">Logic Labs</h3>
            <p className="text-sm text-vibrant-amber/70 font-medium">Building blocks of STEM through play.</p>
          </div>

          <div className="bg-white p-6 rounded-[40px] shadow-xl border-b-8 border-vibrant-orange transform -rotate-1 hover:rotate-0 transition-transform cursor-pointer sm:mt-8">
            <div className="w-12 h-12 bg-vibrant-orange/10 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold">🥁</div>
            <h3 className="text-xl font-bold text-vibrant-amber mb-1 uppercase tracking-tight">Music Circle</h3>
            <p className="text-sm text-vibrant-amber/70 font-medium">Rhythm and movement to find our beat.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
