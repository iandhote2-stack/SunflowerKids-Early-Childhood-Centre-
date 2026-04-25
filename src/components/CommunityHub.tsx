import { motion } from "motion/react";
import { TESTIMONIALS } from "../constants";
import { Star, MessageCircle, Calendar } from "lucide-react";

export function CommunityHub() {
  return (
    <section id="community" className="py-24 bg-vibrant-yellow/10 rounded-[4rem] mx-6 mb-24 overflow-hidden border-4 border-white shadow-inner">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-5xl md:text-6xl mb-8 text-vibrant-amber leading-tight font-black uppercase tracking-tight">
              A Village For <br />
              <span className="text-vibrant-orange italic">Every Family</span>
            </h2>
            <p className="text-xl text-vibrant-amber/80 mb-10 leading-relaxed font-medium">
              We believe in the power of community. Join our parent workshops, family gardening days, 
              and local cultural celebrations.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-white rounded-[2rem] shadow-md border-b-4 border-vibrant-green">
                <div className="w-14 h-14 bg-vibrant-green/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Calendar className="text-vibrant-green w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-vibrant-amber uppercase tracking-tight">Family Gardening Day</h4>
                  <p className="text-sm text-vibrant-amber/60 font-bold">Every first Saturday of the month</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-white rounded-[2rem] shadow-md border-b-4 border-vibrant-orange">
                <div className="w-14 h-14 bg-vibrant-orange/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MessageCircle className="text-vibrant-orange w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-vibrant-amber uppercase tracking-tight">Monthly Parent Hub</h4>
                  <p className="text-sm text-vibrant-amber/60 font-bold">Early cognitive development talks</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8 relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/40 rounded-full blur-3xl -z-10" />
            
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`bg-white p-10 rounded-[3rem] shadow-2xl border-b-8 ${i % 2 === 0 ? 'border-vibrant-yellow rotate-2' : 'border-vibrant-sky -rotate-2'} ${i % 2 === 1 ? 'sm:mt-16' : ''}`}
              >
                <div className="flex mb-6 gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-vibrant-yellow text-vibrant-yellow" />
                  ))}
                </div>
                <p className="text-vibrant-amber italic mb-8 leading-relaxed font-medium">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-vibrant-amber/10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i + 22}`} alt="Avatar" />
                  </div>
                  <div>
                    <h5 className="font-black text-vibrant-amber leading-none uppercase tracking-tight">{t.author}</h5>
                    <span className="text-xs text-vibrant-amber/50 font-black uppercase tracking-wider">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
