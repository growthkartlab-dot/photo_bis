import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Sneha Rajput",
      role: "Walk-in Customer",
      text: "The most aesthetic photobooth in Raipur! The lighting is so flattering, and the vintage film strip layout is incredibly cute. Worth every penny.",
      rating: 5,
    },
    {
      name: "Karan Dubey",
      role: "Wedding Client",
      text: "Sora De set up at our reception and it was the highlight of the night. Guests couldn't get enough of it. High quality prints instantly!",
      rating: 5,
    },
    {
      name: "Ananya Singh",
      role: "Birthday party",
      text: "Loved the props and the cute packaging they provide for the prints. Such a fun activity to do with friends at Marine Drive.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-sora-black text-sora-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Customer Stories</h2>
          <h3 className="text-4xl font-serif text-white mb-4">Loved by our patrons</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 h-full flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-sora-rose text-sora-rose" />
                ))}
              </div>
              
              <blockquote className="text-gray-300 text-lg flex-grow mb-6">
                "{review.text}"
              </blockquote>
              
              <div className="mt-auto flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-serif text-white font-bold border border-zinc-700">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-white">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
