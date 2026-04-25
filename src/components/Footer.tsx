import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-vibrant-amber text-white rounded-t-[4rem] pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-vibrant-yellow rounded-full border-4 border-white flex items-center justify-center shadow-sm">
                <div className="w-6 h-6 bg-vibrant-orange rounded-full"></div>
              </div>
              <span className="font-display font-black text-2xl uppercase tracking-tight">SunflowerKids</span>
            </div>
            <p className="text-white/70 leading-relaxed font-bold">
              Cultivating the minds and hearts of our future leaders through 
              interactive play and community-centered education.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-vibrant-orange transition-colors border border-white/10">
                <Instagram size={24} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-vibrant-orange transition-colors border border-white/10">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-xl mb-8 uppercase tracking-tight">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-white/70 font-bold">
                <MapPin className="text-vibrant-yellow shrink-0" />
                <span>123 Sunny Lane, Bloomsville, BV 4567</span>
              </li>
              <li className="flex gap-3 text-white/70 font-bold">
                <Phone className="text-vibrant-yellow shrink-0" />
                <span>+1 (555) TREE-HUG</span>
              </li>
              <li className="flex gap-3 text-white/70 font-bold">
                <Mail className="text-vibrant-yellow shrink-0" />
                <span>hello@sunflowerkids.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xl mb-8 uppercase tracking-tight">Programs</h4>
            <ul className="space-y-3 text-white/70 font-bold">
              <li><a href="#" className="hover:text-vibrant-orange transition-colors">Infant Seedlings</a></li>
              <li><a href="#" className="hover:text-vibrant-orange transition-colors">Toddler Sprouts</a></li>
              <li><a href="#" className="hover:text-vibrant-orange transition-colors">Preschool Sunflowers</a></li>
              <li><a href="#" className="hover:text-vibrant-orange transition-colors">Holiday Programs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xl mb-8 uppercase tracking-tight">Newsletter</h4>
            <p className="text-white/70 mb-6 text-sm font-bold">Join our mailing list for community updates and parenting tips.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-white/10 border-none rounded-2xl px-6 py-4 text-white placeholder:text-white/30 focus:ring-4 focus:ring-vibrant-orange/50"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-vibrant-orange hover:bg-vibrant-orange/80 px-6 rounded-xl font-black uppercase text-xs transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm font-black uppercase tracking-widest">
          <p>© 2026 SunflowerKids Early Childhood Centre.</p>
          <div className="flex gap-8 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
