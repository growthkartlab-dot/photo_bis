import { motion } from 'motion/react';
import { Camera, Image, Heart, MapPin, Star, Users } from 'lucide-react';

export default function WhySoraDe() {
  const reasons = [
    {
      icon: <Image className="w-6 h-6 text-sora-rose" />,
      title: "Instant High-Quality Prints",
      description: "Walk out with beautiful, glossy photo strips in seconds. No waiting required."
    },
    {
      icon: <Heart className="w-6 h-6 text-sora-rose" />,
      title: "Handmade Keepsakes",
      description: "More than just photos—we craft bespoke frames and albums for your memories."
    },
    {
      icon: <Users className="w-6 h-6 text-sora-rose" />,
      title: "Perfect for Everyone",
      description: "Whether it's a date night, family outing, or hanging with besties, it's a vibe."
    },
    {
      icon: <Star className="w-6 h-6 text-sora-rose" />,
      title: "Premium Experience",
      description: "Aesthetically pleasing studio, fun props, and flattering professional lighting."
    },
    {
      icon: <MapPin className="w-6 h-6 text-sora-rose" />,
      title: "Prime Location",
      description: "Located right at Spree Walk, Marine Drive—Raipur's favorite hangout spot."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Why Choose Us</h2>
          <h3 className="text-4xl font-serif text-sora-black mb-6">More than just a picture. It's a crafted moment.</h3>
          <p className="text-gray-600">
            We've elevated the photobooth experience. Step into our studio and leave with something tangible to hold onto forever.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-sora-cream border border-sora-pink/50 hover:shadow-lg hover:border-sora-rose/30 transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <h4 className="text-xl font-semibold text-sora-black mb-3">{reason.title}</h4>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
          
          {/* Visual element filling the 6th slot on large screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block relative p-8 rounded-2xl bg-sora-rose overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1530103862676-de8892bc952f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
            <div className="relative z-10 flex flex-col h-full justify-between items-center text-center">
              <Camera size={48} className="text-white/80" />
              <div>
                <p className="text-white font-serif text-2xl italic">Ready to smile?</p>
                <p className="text-white/80 text-sm mt-2">Available for walk-ins today.</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
