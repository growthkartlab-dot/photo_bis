import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    package: 'Classic Package'
  });

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    // Build WhatsApp Message
    const text = `Hi Sora De! I'd like to book a studio session.%0A%0A*Name:* ${formData.name}%0A*Date:* ${formData.date}%0A*Time:* ${formData.time}%0A*Package:* ${formData.package}%0A%0APlease confirm my slot! ✨`;
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank');
  };

  return (
    <section id="book" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sora-pink rounded-full blur-[120px] opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Reserve Your Spot</h2>
        <h3 className="text-4xl sm:text-5xl font-serif text-sora-black mb-6">Let's craft your moment.</h3>
        <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Skip the line by booking in advance. Fill out the details below and we'll confirm your slot instantly via WhatsApp.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sora-cream p-8 sm:p-12 rounded-[2rem] shadow-xl shadow-sora-pink/30 border border-sora-pink"
        >
          <form className="space-y-6 text-left" onSubmit={handleBooking}>
            <div className="grid md:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-sm font-medium text-sora-black mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sora-rose/50 transition-shadow" 
                  placeholder="What should we call you?" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-sora-black mb-2">Package Selection</label>
                <select 
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sora-rose/50 transition-shadow"
                  value={formData.package}
                  onChange={(e) => setFormData({...formData, package: e.target.value})}
                >
                  <option>Classic Package (₹499)</option>
                  <option>Premium Package (₹899)</option>
                  <option>Quick Click (₹299)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-sora-black mb-2">Preferred Date</label>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-gray-700 font-sans focus:outline-none focus:ring-2 focus:ring-sora-rose/50 transition-shadow" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-sora-black mb-2">Preferred Time</label>
                <input 
                  type="time" 
                  required
                  min="17:00" max="22:30"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-gray-700 font-sans focus:outline-none focus:ring-2 focus:ring-sora-rose/50 transition-shadow" 
                />
              </div>

            </div>

            <div className="pt-4 flex justify-center">
              <button 
                type="submit" 
                className="bg-[#25D366] text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-[#128C7E] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-green-500/30 flex items-center gap-3"
              >
                <MessageCircle fill="currentColor" size={24} />
                Book via WhatsApp
              </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">
              Clicking this will open WhatsApp with your pre-filled booking details.
            </p>

          </form>
        </motion.div>

      </div>
    </section>
  );
}
