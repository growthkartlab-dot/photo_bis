import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80",
      alt: "Group of friends",
      caption: "Besties",
      height: "h-64"
    },
    {
      src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80",
      alt: "Birthday party",
      caption: "Celebrations",
      height: "h-80"
    },
    {
      src: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80",
      alt: "Couple polaroid",
      caption: "Dates",
      height: "h-72"
    },
    {
      src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80",
      alt: "Photostrip",
      caption: "Analog Vibes",
      height: "h-96"
    },
    {
      src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80",
      alt: "Friends having fun",
      caption: "Candid",
      height: "h-64"
    },
    {
      src: "https://images.unsplash.com/photo-1530103862676-de8892bc952f?auto=format&fit=crop&q=80",
      alt: "Holding photos",
      caption: "Keepsakes",
      height: "h-80"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Studio Gallery</h2>
            <h3 className="text-4xl font-serif text-sora-black leading-tight">Authentic moments, <br/>beautifully captured.</h3>
          </div>
          <a href="https://instagram.com/sorade.in" target="_blank" rel="noreferrer" className="text-sora-black font-medium border-b border-sora-black pb-1 hover:text-sora-rose hover:border-sora-rose transition-colors">
            Follow @sorade.in
          </a>
        </div>

        <div className="masonry-grid">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="masonry-item relative group overflow-hidden rounded-xl bg-gray-100"
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                loading="lazy"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-serif italic text-xl tracking-wide">{image.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
