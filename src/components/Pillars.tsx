import { motion } from "motion/react";
import { PILLARS } from "../constants";

export function Pillars() {
  return (
    <section id="philosophy" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">Our Core Pillars</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto italic">
            Philosophy grounded in nature, nurture, and the joy of discovery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, index) => {
            const borderColors = [
              "border-vibrant-yellow",
              "border-rose-400",
              "border-vibrant-green",
              "border-vibrant-sky"
            ];
            const rotations = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-1"];
            
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`vibrant-card ${borderColors[index % 4]} ${rotations[index % 4]} hover:rotate-0 flex flex-col items-center text-center`}
              >
                <div className="w-16 h-16 bg-vibrant-amber/5 rounded-2xl flex items-center justify-center mb-6 grow-0 transition-transform group-hover:scale-110">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-black mb-3 text-vibrant-amber tracking-tight uppercase">{pillar.title}</h3>
                <p className="text-vibrant-amber/70 font-medium leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
