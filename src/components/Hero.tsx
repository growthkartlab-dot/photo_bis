import { motion } from 'motion/react';
import { ArrowRight, Image as ImageIcon, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenStudio: () => void;
}

export default function Hero({ onOpenStudio }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-grid-pattern">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-sora-cream/40 via-transparent to-sora-cream z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left pt-10 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sora-pink text-sora-black text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-sora-rose rounded-full animate-pulse"></span>
              Raipur's First Aesthetic Photobooth
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-sora-black leading-[1.1] mb-6">
              Create <br className="hidden lg:block" />
              Memories <span className="italic text-sora-rose">You'll Keep</span> Forever.
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Raipur's premium photobooth experience for friends, couples, families, and special occasions. Handcrafted keepsakes, instant prints, and unforgettable vibes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={onOpenStudio}
                className="w-full sm:w-auto px-8 py-4 bg-sora-rose text-white rounded-full font-medium hover:bg-rose-400 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-sora-rose/20"
              >
                <Sparkles size={18} className="group-hover:scale-110 transition-transform" />
                Open Studio App
              </button>
              <a 
                href="#book"
                className="w-full sm:w-auto px-8 py-4 bg-sora-black text-white rounded-full font-medium hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group"
              >
                Book Your Session
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="Customer" 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">Loved by <span className="font-semibold text-sora-black">1000+</span> customers</p>
            </div>
          </motion.div>

          {/* Right Images Column (Collage/Polaroid style) */}
          <div className="relative h-[500px] lg:h-[600px] w-full hidden md:block">
            <motion.div
              initial={{ opacity: 0, rotate: -10, x: -50 }}
              animate={{ opacity: 1, rotate: -6, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute top-10 right-20 w-48 lg:w-56 bg-white p-3 pb-12 shadow-xl rounded-sm z-20"
            >
              <img 
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80" 
                alt="Photobooth strip" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <p className="absolute bottom-4 left-0 right-0 text-center font-serif text-sm italic text-gray-600">Besties '23</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: 10, y: 50 }}
              animate={{ opacity: 1, rotate: 6, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute bottom-10 left-10 w-56 lg:w-64 bg-white p-3 pb-12 shadow-2xl rounded-sm z-30"
            >
              <img 
                src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80" 
                alt="Couple" 
                className="w-full h-auto aspect-square object-cover"
              />
              <p className="absolute bottom-4 left-0 right-0 text-center font-serif text-sm italic text-gray-600">Anniversary</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/2 w-64 lg:w-72 bg-sora-cream p-4 shadow-2xl rounded-xl z-10 border border-sora-pink/50"
            >
              <img 
                src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80" 
                alt="Friends group" 
                className="w-full h-auto object-cover rounded-md"
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
