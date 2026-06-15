import { motion } from 'motion/react';
import { Sparkles, Calendar, Building, GraduationCap, PartyPopper } from 'lucide-react';

export default function Events() {
  const eventTypes = [
    { icon: <Sparkles size={24} />, name: "Weddings & Reception", desc: "Elegant setups to match your decor." },
    { icon: <Calendar size={24} />, name: "Birthday Parties", desc: "Fun props and templates for all ages." },
    { icon: <Building size={24} />, name: "Corporate Events", desc: "Brand activation and employee engagement." },
    { icon: <GraduationCap size={24} />, name: "College Festivals", desc: "High-volume, high-energy booths." },
    { icon: <PartyPopper size={24} />, name: "Private Parties", desc: "Intimate and customized experiences." },
  ];

  return (
    <section id="events" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Events & Rentals</h2>
            <h3 className="text-4xl sm:text-5xl font-serif text-sora-black mb-6 leading-tight">Bring Sora De to your next big event.</h3>
            <p className="text-gray-600 text-lg mb-8">
              Want the magic of instant photo prints at your venue? We provide full-service photobooth setups for events across Raipur and Chhattisgarh.
            </p>
            
            <div className="space-y-6 mb-10">
              {eventTypes.map((event, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sora-pink rounded-full flex items-center justify-center text-sora-rose shrink-0 border border-white shadow-sm">
                    {event.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sora-black text-lg">{event.name}</h4>
                    <p className="text-gray-500 text-sm mt-1">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-sora-cream p-8 sm:p-10 rounded-3xl shadow-lg border border-sora-pink"
          >
            <div className="text-center mb-8">
              <h4 className="text-2xl font-serif text-sora-black mb-2">Request a Quote</h4>
              <p className="text-gray-500 text-sm">Fill out the details and we'll get back to you with pricing.</p>
            </div>
            
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sora-rose/50" placeholder="Jane Doe" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Phone</label>
                  <input type="tel" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sora-rose/50" placeholder="+91 00000 00000" required />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Event Date</label>
                <input type="date" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-sora-rose/50" required />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Event Type</label>
                <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-sora-rose/50">
                  <option>Wedding Details</option>
                  <option>Birthday Party</option>
                  <option>Corporate Event</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Additional Details</label>
                <textarea rows={3} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sora-rose/50" placeholder="Tell us about the guest count, venue, etc."></textarea>
              </div>
              
              <button type="submit" className="w-full bg-sora-black text-white font-medium py-3.5 rounded-lg hover:bg-zinc-800 transition-colors">
                Send Inquiry
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
