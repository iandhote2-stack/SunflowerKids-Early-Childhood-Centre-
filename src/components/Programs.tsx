import { motion } from "motion/react";
import { PROGRAMS } from "../constants";

export function Programs() {
  return (
    <section id="programs" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4 text-slate-900">Tailored Programs</h2>
            <p className="text-slate-600 text-lg max-w-lg">
              Learning paths designed specifically for every developmental milestone.
            </p>
          </div>
          <button className="text-sunflower-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View Detailed Curriculum <span>→</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PROGRAMS.map((program, index) => {
             const borderColors = [
              "border-vibrant-sky",
              "border-vibrant-orange",
              "border-vibrant-green"
            ];
            
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-[40px] overflow-hidden shadow-lg border-b-8 ${borderColors[index % 3]} group cursor-pointer`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-sm font-black text-vibrant-orange uppercase">
                    {program.age}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-vibrant-amber tracking-tight">{program.title}</h3>
                  <p className="text-vibrant-amber/70 font-medium mb-6 line-clamp-2">{program.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-vibrant-amber/40 uppercase tracking-widest">Learn More</span>
                    <div className="w-10 h-10 rounded-full bg-vibrant-orange/10 flex items-center justify-center text-vibrant-orange group-hover:bg-vibrant-orange group-hover:text-white transition-colors">
                      +
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
